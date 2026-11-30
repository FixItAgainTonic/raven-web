import type { APIRoute } from 'astro';
import feed from '../../updates/mac-arm64.json?raw';
import { count } from '../../lib/count';

/** The update feed of Raven for Apple Silicon, /updates/mac-arm64.json: every installed copy has this address written
 *  inside it, so it never moves. Rendered on request so that each check is counted (Vercel Web Analytics, event
 *  "Update check", with the app's version): every running Raven asks once a day, so a day's checks are about the copies
 *  in use that day. Nothing tells one Mac from another: the count keeps the version alone, as the privacy page says.
 *
 *  The feed itself is src/updates/mac-arm64.json (Squirrel.Mac's "json" format), rewritten and pushed by the app's
 *  release script (scripts/release.js in the raven repository): every push redeploys, and the feed served is the one
 *  built in. */
export const prerender = false;

/** Raven's own check names the app and its version ("Raven/0.2.0 Updater"): only those are counted. The download that
 *  follows asks for the feed again as "Raven/0.2.0 CFNetwork/…", and a browser or a crawler may pass by: served, not counted. */
const APP = /^Raven\/(\S+)\s+Updater$/;

/** Asked again every time: nothing is kept by the CDN. */
const HEADERS = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=0, must-revalidate' };

/** The longest a check waits for its count: an update is never held up by the statistics. */
const COUNT_WAIT_MS = 1500;

export const GET: APIRoute = async ({ request }) => {
  const version = APP.exec(request.headers.get('user-agent') ?? '')?.[1];
  if (version) {
    await Promise.race([count(request, 'Update check', { version }), new Promise((done) => setTimeout(done, COUNT_WAIT_MS))]);
  }
  return new Response(feed, { headers: HEADERS });
};

export const HEAD: APIRoute = () => new Response(null, { headers: HEADERS });
