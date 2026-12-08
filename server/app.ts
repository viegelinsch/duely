/**
 * This files creates a minimalistic Express server that
 * server the static Angular files to the client
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import compression from 'compression';
import express, { type Application, type Request } from 'express';
import os from 'os';
import path from 'path';

import appPaths from '../client/app/app-paths.json';

/**
 * retrieves network ip addresses to show to the administrator
 * @return An array of the used network addresses
 */
function getIPAddresses(): string[] {
  const network = os.networkInterfaces();
  const addresses: string[] = [];
  Object.keys(network).forEach((name) => {
    const interfaces = network[name];
    if (interfaces === undefined) {
      return;
    }
    interfaces.forEach((iface) => {
      if (iface.internal !== false || iface.family !== 'IPv4') {
        return;
      } else {
        addresses.push(iface.address);
      }
    });
  });
  return addresses;
}

/**
 * The Express application that creates the server
 */
const app: Application = express();

/**
 * The port the app should listen to
 * Can be entered via node environments,
 * defaults to port 8000
 */
const port: number = Number(process.env.PORT ?? 8000);
/**
 * The mode used by the server
 * "production" enables compression
 */
const mode = process.env.NODE_ENV || 'development';

/**
 * Computed directory of static files independent of operating system
 */
const files: string = path.resolve(__dirname, 'static', 'browser');

/**
 * The application document, served for client-side routes
 */
const indexFile: string = path.join(files, 'index.html');

/**
 * Requests below this prefix can only ever be assets, so a miss there stays a
 * 404 instead of becoming the application document
 */
const assetsPrefix = '/assets';

/**
 * The page paths the client router serves. Express reads them from one file
 * because no other source exists: the Angular build emits no route manifest,
 * and a second list inside this server would drift from the router (T14).
 */
const pagePaths = new Set<string>(appPaths);

/**
 * Decodes a request path once
 * @param urlPath The path as Express parsed it, still percent-encoded
 * @return The decoded path, or null when the escape sequence is invalid
 */
function decodePath(urlPath: string): string | null {
  try {
    return decodeURIComponent(urlPath);
  } catch {
    return null;
  }
}

/**
 * The decoded path of a request the Angular router owns (KL40), or null. A
 * navigation is GET or HEAD, an Accept header that negotiates to text/html (an
 * absent header or the wildcard media range accepts it), a last segment without
 * a dot and nothing below the assets prefix. Every other unmatched request is a
 * real 404, as the dev server and the desktop app:// protocol already answer.
 * @param req The incoming request
 * @return The decoded path, or null when the request is not a navigation
 */
function navigationPath(req: Request): string | null {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return null;
  }
  const decoded = decodePath(req.path);
  if (decoded === null) {
    return null;
  }
  if (decoded === assetsPrefix || decoded.startsWith(`${assetsPrefix}/`)) {
    return null;
  }
  const lastSegment = decoded.slice(decoded.lastIndexOf('/') + 1);
  if (lastSegment.includes('.')) {
    return null;
  }
  return req.accepts('html') === 'html' ? decoded : null;
}

/**
 * Reduces a navigation path to the key the page list holds, so `/` is the empty
 * path and a trailing slash names the same page.
 * @param path The decoded request path
 * @return The key to compare against the page list
 */
function pageKey(path: string): string {
  return path.replace(/^\//, '').replace(/\/$/, '');
}

/**
 * The settings a deployment pins through the environment (T16). Colour,
 * language and theme mode are absent on purpose: a deployment sets identity,
 * and the browser keeps its own presentation.
 */
const pinnedVariables: Readonly<Record<string, string>> = {
  calendarName: 'DUELY_CALENDAR_NAME',
  calendarProdId: 'DUELY_CALENDAR_PRODID',
  calendarUrl: 'DUELY_CALENDAR_URL',
  timeZone: 'DUELY_TIMEZONE',
  country: 'DUELY_COUNTRY',
  state: 'DUELY_STATE',
  region: 'DUELY_REGION',
  debug: 'DUELY_DEBUG'
};

/**
 * @param text A candidate value
 * @return True when the text holds a control character
 */
function hasControlCharacter(text: string): boolean {
  for (const character of text) {
    const code = character.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      return true;
    }
  }
  return false;
}

/**
 * Reads the pinned map from the environment. A blank value, a control
 * character or an unknown debug word is refused, so a malformed variable never
 * reaches a calendar field. Values are trimmed here, once.
 * @param env The process environment
 * @return The settings this deployment pins, in declaration order
 */
function pinnedSettings(env: Readonly<Record<string, string | undefined>>): Record<string, string> {
  const pinned: Record<string, string> = {};
  for (const [key, variable] of Object.entries(pinnedVariables)) {
    const raw = env[variable];
    if (raw === undefined) {
      continue;
    }
    const value = raw.trim();
    if (value === '' || hasControlCharacter(raw)) {
      continue;
    }
    if (key === 'debug' && value !== 'ACTIVATED' && value !== 'DEACTIVATED') {
      continue;
    }
    pinned[key] = value;
  }
  return pinned;
}

const pinned = pinnedSettings(process.env);

if (mode === 'production') {
  app.use(compression());
}

/**
 * The pinned map (T16). It answers `{}` when the deployment pins nothing, so a
 * browser can always read the document. The dotted name keeps it outside the
 * navigation contract, like `/health.json`.
 */
app.get('/config.json', (_req, res) => {
  res.status(200).set('Cache-Control', 'no-store').json(pinned);
});

/**
 * The health answer (T15). The dotted name keeps it outside the navigation
 * contract: a request for a missing `/health.json` answers 404 text/plain and
 * never the application document, so a probe cannot mistake a fallback for
 * this route.
 */
app.get('/health.json', (_req, res) => {
  res.status(200).set('Cache-Control', 'no-store').json({ status: 'ok', mode });
});

app.use(express.static(files));

/**
 * Answer a page the router serves, and every other path with 404. T14: an
 * unlisted path still receives the application document, so the not-found view
 * boots and takes the visitor home after a delay. KL40 kept the status at 200
 * only because this server held no route list.
 */
app.use((req, res) => {
  const path = navigationPath(req);
  if (path === null) {
    res.status(404).type('text/plain').send('Not Found\n');
    return;
  }
  res.status(pagePaths.has(pageKey(path)) ? 200 : 404).sendFile(indexFile);
});

/**
 * Start the server and catch messages on the specified port
 */
app.listen(port, () => {
  console.info('Server running in %s mode', mode);
  console.info('Pinned settings: %s',
    Object.keys(pinned).length === 0 ? 'none' : JSON.stringify(pinned));
  const addresses = getIPAddresses();
  addresses.forEach((address) => {
    console.info('Access server on http://%s:%d', address, port);
  });
});
