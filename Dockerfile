# Duely v2.0 - Modern Development & Production Container
# Multi-stage build for optimized production image
#
# The Node bases are arguments with tag defaults, not literals, so this file reads as
# names: `node:26-slim` for the build and development stages and `node:26-alpine` for
# the runtime. No digest is pinned in this file or in docker-compose.yml - KL50
# removed the pins on 2026-12-05, reversing the pinning half of KL46 - so a build
# takes each tag as the registry resolves it, and `--pull` forces that check. A base
# refresh is a rebuild followed by a rescan (KL48 is the last one, measured before and
# after), not a hash edit. `--build-arg NODE_BASE=...` still overrides a single build.
#
# The build and development stages stay on Debian slim: development installs the
# apt packages, Xvfb and GTK stack the deb packaging needs. The runtime stage runs
# on Alpine: the same recipe there ships zero scan rows against 51 on slim, and
# 117 MB less (KL46, measured 2026-12-04; KL04 holds the slim baseline,
# base-13.8-trivy-summary.txt).

ARG NODE_BASE=node:26-slim
ARG NODE_RUNTIME_BASE=node:26-alpine

# Stage 1: Build environment
FROM ${NODE_BASE} AS builder

LABEL maintainer="Duely Developer Team"
LABEL description="Modern build environment for Duely v2.0"

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install dependencies and explicitly provision Electron's lazy binary download.
RUN npm ci && node -e "require('electron')"

# Copy source code
COPY . .

# Build the application. `build:prod` runs scripts/build.mjs, which bundles
# electron/main.ts and server/app.ts with the esbuild Node API and delegates the
# two Angular static bundles to `ng build --configuration production`.
RUN npm run build:prod

# Stage 2: Production runtime (server only)
FROM ${NODE_RUNTIME_BASE} AS production-server

LABEL maintainer="Duely Developer Team"
LABEL description="Production runtime for Duely Server v2.0"

WORKDIR /app

# Install the runtime from the server's own manifest, which declares exactly what
# dist/server/app.js keeps external: express and compression. The root manifest
# would also install the client-side tree (Angular, the holiday chain,
# ical-generator) that this process never loads - 38 packages, measured in
# .git/duely-batch-20261127/kl04/install-composition.txt. The lock keeps the
# install reproducible; it resolves six patch/minor bumps above the root lock's
# closure, recorded in the same directory as closure-diff.txt.
# `--ignore-scripts` is safe here because that closure is pure JavaScript; a
# future dependency with a native install step must revisit this flag.
COPY server/package.json server/package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund --ignore-scripts

# npm is the last thing this stage needs it for. The server command is `node`, and
# the image healthcheck is `node -e`; nothing at runtime shells out to npm. It
# carries six high findings of its own (undici, brace-expansion), so it is removed
# from the runtime filesystem rather than shipped.
RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx

# Copy built artifacts from builder
COPY --from=builder /app/dist/server ./dist/server

# The runtime stage distributes the MPL-2.0 licence with the artefact.
COPY LICENSE ./LICENSE

EXPOSE 8000

# T15: the probe lives in the image, so `docker run`, Compose and any registry
# consumer inherit the same command. Node is the runtime this stage ships; curl
# is not, and npm is removed above. The port is the server's own default, and a
# failure prints the reason before it exits non-zero.
HEALTHCHECK --interval=30s --timeout=10s --retries=3 --start-period=40s \
  CMD node -e 'fetch("http://127.0.0.1:" + (process.env.PORT ?? 8000) + "/health.json").then(r => { if (r.ok) return; console.error("health check: HTTP " + r.status); process.exit(1); }).catch(e => { console.error("health check: " + (e.cause?.message ?? e.message)); process.exit(1); })'

USER node

CMD ["node", "./dist/server/app.js"]

# Stage 3: Development environment
FROM ${NODE_BASE} AS development

LABEL maintainer="Duely Developer Team"
LABEL description="Development environment for Duely v2.0"

WORKDIR /app

# Install system dependencies for development
# xz-utils and binutils supply the compressor (`tar -J`) and the `ar` archiver
# that electron-builder's fpm-based deb target invokes; node:26-slim ships
# neither. zlib1g-dev supplies the unversioned `libz.so` the AppImage runtime is
# linked against, which the packaging acceptance needs to run
# `--appimage-extract` against the artifact it just built.
RUN apt-get update && apt-get install -y \
    git \
    vim \
    curl \
    ca-certificates \
    libgtk-3-0 \
    xvfb \
    xauth \
    xz-utils \
    binutils \
    zlib1g-dev \
    && rm -rf /var/lib/apt/lists/*

# Copy package files
COPY package.json package-lock.json ./

# Install all dependencies (including devDependencies)
RUN npm ci

# Provision Playwright Chromium + OS-level libraries (libnss3, libatk, libgbm, …).
# Pinned to the exact @playwright/test version installed by npm ci above — the
# lockfile determines the browser revision. Layer cache busts on lockfile change,
# so a Playwright version bump always re-downloads the matching browser.
# The assertion at the end hard-fails the build on any driver/browser mismatch.
RUN PW_PKG_VERSION=$(node -p "require('./node_modules/@playwright/test/package.json').version") \
    && echo "Provisioning Chromium for @playwright/test ${PW_PKG_VERSION}" \
    && npx playwright install --with-deps chromium \
    && INSTALLED_VERSION=$(npx playwright --version | grep -oP '[\d.]+') \
    && if [ "$INSTALLED_VERSION" != "$PW_PKG_VERSION" ]; then \
         echo "FATAL: Playwright driver ${INSTALLED_VERSION} != package ${PW_PKG_VERSION}"; exit 1; \
       fi \
    && echo "Playwright ${INSTALLED_VERSION} — Chromium provisioned OK"

# Fail provisioning if Electron extraction or required shared libraries are missing.
# Electron 45 lazily downloads on first require; provision before capturing its path.
# Desktop launch, protocol and packaging acceptance remain separate verification.
RUN set -eux; \
    node -e "require('electron')"; \
    ELECTRON_BINARY=$(node -p "require('electron')"); \
    test -x "$ELECTRON_BINARY"; \
    ldd "$ELECTRON_BINARY" > /tmp/electron-libraries.txt 2>&1 \
      || { cat /tmp/electron-libraries.txt; exit 1; }; \
    if grep -q 'not found' /tmp/electron-libraries.txt; then \
      cat /tmp/electron-libraries.txt; exit 1; \
    fi

# Copy source code
COPY . .

# Expose ports for development server
EXPOSE 8000 4200 49152

# Default command for development: the Angular dev server on the published port
# 4200, with hot reload and the SPA history fallback. `npm run build:watch`
# remains available for iterating on the two Node-side bundles.
CMD ["npm", "run", "serve"]
