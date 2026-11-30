import type { APIRoute } from 'astro';
import { count } from '../lib/count';
import { PLATFORMS } from '../config';

/** "Raven for another system": the dialog on every page (src/layouts/Base.astro) posts here which systems the visitor
 *  wants Raven on. Each one is counted in Vercel Web Analytics as the event "Platform request" with the platform, so
 *  the requests can be set side by side and the next system chosen by them. Nothing else is kept: no address, no
 *  message. Only the systems the dialog offers are counted, whatever is sent. */
export const prerender = false;

const KNOWN = new Set<string>(PLATFORMS.map((p) => p.id));

export const POST: APIRoute = async ({ request }) => {
  let wanted: unknown;
  try {
    wanted = (await request.json())?.platforms;
  } catch {
    return new Response(null, { status: 400 });
  }
  const platforms = [...new Set(Array.isArray(wanted) ? wanted : [])].filter((p): p is string => typeof p === 'string' && KNOWN.has(p));
  if (!platforms.length) return new Response(null, { status: 400 });
  await Promise.race([
    Promise.all(platforms.map((platform) => count(request, 'Platform request', { platform }))),
    new Promise((done) => setTimeout(done, 2500)),
  ]);
  return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
};
