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
 * Whether the Angular router owns this request (KL40): GET or HEAD, an Accept
 * header that negotiates to text/html (an absent header or the wildcard media
 * range accepts it), a last segment without a dot and nothing below the assets
 * prefix. Every other unmatched request is a real 404, as the dev server and the
 * desktop app:// protocol already answer.
 * @param req The incoming request
 * @return True when the request is a browser navigation
 */
function isNavigation(req: Request): boolean {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return false;
  }
  const decoded = decodePath(req.path);
  if (decoded === null) {
    return false;
  }
  if (decoded === assetsPrefix || decoded.startsWith(`${assetsPrefix}/`)) {
    return false;
  }
  const lastSegment = decoded.slice(decoded.lastIndexOf('/') + 1);
  if (lastSegment.includes('.')) {
    return false;
  }
  return req.accepts('html') === 'html';
}

if (mode === 'production') {
  app.use(compression());
}

app.use(express.static(files));

/**
 * Let the angular router handle navigations and answer everything else with a
 * genuine 404, so a missing asset can no longer return the page
 */
app.use((req, res) => {
  if (isNavigation(req)) {
    res.sendFile(indexFile);
    return;
  }
  res.status(404).type('text/plain').send('Not Found\n');
});

/**
 * Start the server and catch messages on the specified port
 */
app.listen(port, () => {
  console.info('Server running in %s mode', mode);
  const addresses = getIPAddresses();
  addresses.forEach((address) => {
    console.info('Access server on http://%s:%d', address, port);
  });
});
