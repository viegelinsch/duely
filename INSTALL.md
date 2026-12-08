# Duely Installation

## Prerequisites

Install Git and Docker with Docker Compose, and check out the repository. Run the commands below
from the repository root, not the retired SVN `trunk/source` directory. Dependency installation,
builds, linting, type-checks and tests must run inside Docker; do not install a second host toolchain.
Python 2.7 and `windows-build-tools` are no longer required.

The root, `server/` and `electron/` manifests require Node `^26.0.0` and npm `^11.20.0`. The
`Dockerfile`'s build and development stages start from `node:26-slim`; the production runtime starts
from `node:26-alpine`. Neither base is pinned by digest, so a build takes each tag as the registry
resolves it at build time and `docker compose build --pull` forces a fresh check; build through Compose
as shown below. Check the actual runtime with
`docker compose run --rm duely-dev node --version`. If Docker is unavailable, stop rather than
falling back to host execution.

## Development server

```bash
docker compose build duely-dev
docker compose run --rm --service-ports duely-dev \
  npm run serve -- --host 0.0.0.0
```

Open `http://localhost:4200` and stop with Ctrl+C when finished. The explicit host binding and
`--service-ports` are needed for host-browser access: plain `ng serve` binds to localhost **inside**
the container. Playwright can use that default because it starts the server in its own container.
Source is bind-mounted at `/app`; dependencies live in an anonymous `/app/node_modules` volume.
Rebuild `duely-dev` after changing dependencies. Chromium and its OS dependencies are baked into
that image, so no separate Playwright browser installation is needed.

## Builds and outputs

```bash
docker compose run --rm duely-dev npm run build:prod
```

This writes generated output into the bind-mounted `dist/`. `scripts/build.mjs` bundles the two
Node entry points with esbuild (`format: cjs`, `platform: node`, `target: node24`) and invokes
Angular's `@angular/build:application` builder for the clients. The script accepts
`--mode development|production`, `--target all|server|electron` and `--watch`; npm scripts supply
these options (see README).

| Output | Purpose |
|---|---|
| `dist/server/app.js` | Express entry; runtime dependencies such as Express/compression remain external |
| `dist/server/package.json` | Copied server runtime manifest |
| `dist/server/static/browser/` | Angular client served by Express |
| `dist/electron/index.js` | Electron main-process CJS bundle; Electron remains external |
| `dist/electron/static/browser/` | Client loaded by Electron |
| `dist/electron/{package.json,manifest.json,LICENSE}` | Copied desktop metadata/licence |

Plain `build` emits the server distribution and Electron main bundle but **skips** Electron static
files/manifests. Use `build:electron` or a production Electron/all build before attempting
`start:electron`. `build:watch` watches only `server/app.ts` and `electron/main.ts`; client hot reload
uses `serve` and does not write to `dist/`. Builds clean generated static output and assert the
nested `browser/index.html` path. `dist/` is git-excluded.

Angular writes `3rdpartylicenses.txt` (production only) and `prerendered-routes.json` one level
**above** `browser/`, at each static output root. Preserve those artefacts in distribution; copying
only `browser/` can omit licence notices. The production Docker image copies the **entire** server
distribution, including these files. Express does not serve the licence text: since KL40
`/3rdpartylicenses.txt` is a 404 like any other missing asset, and the notice is retained in the
distribution rather than exposed (see the build facts in [the overview](docs/architecture/OVERVIEW.md)).

## Production container

```bash
docker compose build duely-prod
docker compose up duely-prod
```

Open `http://localhost:8000`. The production stage installs runtime dependencies and runs
`node ./dist/server/app.js` as the `node` user. `NODE_ENV=production` enables compression;
`server/app.ts` uses `Number(process.env.PORT ?? 8000)` and serves `static/browser` relative to the
built server entry. Only a browser navigation receives the application document: GET or HEAD, an
`Accept` that negotiates to `text/html`, a last path segment without a dot and nothing below
`/assets`. A missing asset, a dotted path and every other method are 404. A listed page answers 200;
an unknown extensionless route answers 404 with the same application document, so the not-found view
starts and returns home after a delay (T14 supersedes the KL40 200 decision; [Testing
Guide](docs/TESTING_GUIDE.md#kl40-verification)). Deep multi-segment URLs depend on the root
`<base href="/">`, so a green root-page probe does not establish all routing behaviour.

The image owns its probe (T15). `HEALTHCHECK` runs `node -e` against `GET /health.json`, reads the port
from `PORT` with the same 8000 default, and prints `health check:` with the reason before it exits
non-zero. `docker run` and Compose both report that status, so no Compose block is needed.

## Pinned deployment settings

A deployment sets its calendar identity with environment variables. The host publishes them at
`GET /config.json`, and the browser treats each value as authoritative (T16,
[ADR-0009](docs/adr/0009-pinned-deployment-identity.md)).

| Variable | Setting |
|---|---|
| `DUELY_CALENDAR_NAME` | Calendar name |
| `DUELY_CALENDAR_PRODID` | Product ID |
| `DUELY_CALENDAR_URL` | Calendar URL |
| `DUELY_TIMEZONE` | Time zone: `floating` or an `Intl` name |
| `DUELY_COUNTRY` | Country code, e.g. `DE` |
| `DUELY_STATE` | State code, e.g. `NI` (Niedersachsen) |
| `DUELY_REGION` | Region code, e.g. `A` (Stadt Augsburg) |
| `DUELY_DEBUG` | `ACTIVATED` or `DEACTIVATED` |

```bash
docker run -d -p 8000:8000 -e NODE_ENV=production \
  -e DUELY_CALENDAR_NAME="Example Calendar" \
  -e DUELY_CALENDAR_PRODID="//Example//Calendar//EN" duely-prod
curl -s http://localhost:8000/config.json
```

The location values are holiday-catalogue codes, not names. The settings dropdowns store the same
codes and show their names. Only some states have a region: for `DE` only Bavaria does, and `A` is the
city of Augsburg. Niedersachsen has none. An unknown code does not fail: the catalogue then returns
country-wide holidays.

The settings page shows a pinned field as text, with the note `Set by the operator`. The other fields
stay editable. A pinned value outranks the value a visitor stored. The stored blob is not rewritten, so
removing the variable restores the visitor's own choice. `color`, `language` and `theme mode` are never
pinned.

A blank value, a control character and an unknown `DUELY_DEBUG` word are refused and omitted. The server
prints the served map at start-up. The desktop app never reads the document. Its scheme answers 404 for
`config.json`, so a packaged app keeps its own settings.

## Publishing a legal notice

`/legal` ships a placeholder. An operator replaces it with their own notice by publishing one
file in the deployed assets directory: no rebuild, no server route, no new dependency.

| Deployment | File to publish |
|---|---|
| Production container / PM2 | `dist/server/static/browser/assets/legal-notice.json` (in the container: `/app/dist/server/static/browser/assets/`) |
| Desktop build | `dist/electron/static/browser/assets/legal-notice.json`, beside the Electron main bundle |

The file is a JSON object whose keys are language codes and whose values are HTML fragments:

```json
{
  "en": "<p>Operator name<br>Street<br>City</p>",
  "de": "<p>Betreiber<br>Straße<br>Ort</p>"
}
```

`client/assets/legal-notice.example.json` has the same shape and is copied into every build, so
copying it to `legal-notice.json` in the deployed `assets/` directory is a valid starting point.

What the page does with the file:

- It uses the entry for the active language. Without one, it uses the first entry the file
  declares. Without any usable entry, the shipped placeholder and its hint return.
- An entry that is missing, blank or not a string is ignored.
- The fragment is sanitised by Angular rather than trusted: `<script>`, event handlers such as
  `onerror` and `javascript:` URLs are removed, while ordinary markup (`<p>`, `<b>`, `<a href>`,
  lists, tables) is kept. The author is whoever can write the deployed assets directory.
- The file is read once per session. A language switch re-selects from the copy already read; a
  page load picks up a new file; deleting it restores the placeholder.
- A published file is served as a plain asset. A missing one answers 404 — the desktop protocol and,
  since KL40, the server both do — which restores the placeholder.
- A rebuild or redeploy replaces `assets/`, so keep the notice with the deployment configuration
  and publish it again afterwards.

Nothing here is a compliance statement: the page renders what the operator publishes.

## Tests and verification

```bash
docker compose run --rm duely-dev npm test
docker compose run --rm duely-dev npx playwright test
```

The deferred unit baseline is **24 failed / 49 passed (73 specs)**, not a fully green test suite.
See `docs/TESTING_GUIDE.md` for type-checks, temporary probe builds, failing-name capture and the scope
of the recorded browser results. No new runtime verification was performed for this documentation
consolidation.

## Optional deployment with PM2

The production container above is the documented container path. The retained non-container PM2
guidance is an alternative for a **deployment machine**, not permission to build/test on the
development host. It has not been re-verified by this consolidation. Deploy the complete built
`dist/server/` distribution, install its copied manifest's runtime dependencies, and configure PM2
on that deployment machine before starting `app.js`. Node must satisfy the application's engine
requirement; compression requires `NODE_ENV=production`.

## Proxy traffic

Set up a reverse proxy to forward traffic to the Node server. The following retained examples are
configuration sketches, not complete or newly verified TLS deployments; adapt hostnames, ports,
certificates and headers to the deployment environment.

### Apache2

```
<VirtualHost *:80/443>
  ServerName example.com
  ServerAlias mysub.example.com

  RequestHeader set X-Forwarded-Proto "https"
  ProxyRequests Off
  AllowEncodedSlashes NoDecode
  ProxyPass / http://127.0.0.1:8000/ nocanon retry=0
  ProxyPassReverse / http://127.0.0.1:8000/

  [...]
</VirtualHost>
```


### Nginx

```
upstream duely_express_upstream {
  server 127.0.0.1:8000;
  keepalive 64;
}

server {
  listen 80;
  server_name example.com;

  location / {
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header Host $http_host;
    proxy_set_header X-NginX-Proxy true;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_max_temp_file_size 0;
    proxy_pass http://duely_express_upstream/;
    proxy_redirect off;
    proxy_read_timeout 240s;
  }
}
```

## Package Electron as an application

The repository defines no npm packaging script for platform installers/binaries.
`docker compose run --rm duely-dev npm run build:electron:prod` emits `dist/electron/`, not an
installable application. Existing electron-builder configuration does not prove working packaging.
Desktop launch and the save dialogue are verified on Linux only; desktop storage stays inactive by
design (`isElectron` is `false`, [ADR-0005](docs/adr/0005-one-save-boundary.md)), and macOS/Windows
remain unverified ([ADR-0003](docs/adr/0003-browser-and-platform-scope.md)). A successful build or
path assertion is not a desktop-runtime verification.

## Full command overview

See `README.md` for npm scripts and current UI development guidance; `docs/TESTING_GUIDE.md` for Docker
verification, `docs/LIMITATIONS.md` for deferred/accepted work and `docs/adr/` for the decisions
behind it.
