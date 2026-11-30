import type { APIRoute } from 'astro';
import { DMG_URL } from '../config';
import { count, isNavigation, redirect } from '../lib/count';

/** Rendered on request: it counts the download (Vercel Web Analytics, event "Download", with the button it came from)
 *  and sends the browser on to the disk image. Only a browser following a link is counted; anything else is sent on
 *  all the same. The page counts the clicks on its own buttons too (event "Download click", src/scripts/site.ts), on
 *  the same visitor as the page view. Updates don't pass through here: installed copies fetch the zip named in the
 *  feed. A failed count never stops the download. */
export const prerender = false;

export const GET: APIRoute = async ({ request, url }) => {
  if (isNavigation(request)) await count(request, 'Download', { from: url.searchParams.get('from') ?? 'link' });
  return redirect(DMG_URL);
};
