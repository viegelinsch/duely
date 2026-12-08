/**
 * T14: the server answers 200 only for the paths in `app-paths.json` and 404
 * for every other navigation. Two lists that disagree would publish a page with
 * a 404 status, so this spec proves the list and the route table agree.
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { routes } from './app.routes';
import appPaths from './app-paths.json';

/** The route that renders the not-found view; the server answers it with 404. */
const NOT_FOUND_PATH = '404';

/** The route that redirects to the not-found view. */
const WILDCARD_PATH = '**';

describe('app-paths.json', () => {
  const routed = routes
    .map(route => route.path ?? '')
    .filter(path => path !== WILDCARD_PATH && path !== NOT_FOUND_PATH)
    .sort();
  const listed = [...appPaths].sort();

  it('lists every page route', () => {
    for (const path of routed) {
      expect(listed, `no entry for the route "${path}"`).toContain(path);
    }
  });

  it('lists no path that no route serves', () => {
    for (const path of listed) {
      expect(routed, `no route serves "${path}"`).toContain(path);
    }
  });

  it('leaves the not-found answer and the wildcard out of the list', () => {
    expect(appPaths).not.toContain(NOT_FOUND_PATH);
    expect(routes.some(route => route.path === WILDCARD_PATH)).toBe(true);
  });
});
