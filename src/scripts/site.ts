import { track } from '@vercel/analytics';

// A click on a download button is counted here too (event "Download click", with the button it came from): on the
// visitor of the page view, so set against the visitors it says how many download. /download counts on the server,
// from outside the site and past blockers, and is the more easily fooled (src/lib/count.ts).
document.addEventListener('click', (e) => {
  const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="/download"]');
  if (!a) return;
  track('Download click', { from: new URL(a.href).searchParams.get('from') ?? 'link' });
});

// The demos (src/components/Demo.astro) act only while they are on screen: .playing lets their animations run.
const stage = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) target.classList.toggle('playing', isIntersecting);
}, { threshold: 0.3 });
document.querySelectorAll('[data-demo]').forEach((demo) => stage.observe(demo));

// The crow's clip in the hero plays while it is on screen, and stays on its first frame for people who asked for
// less motion. Its frames are stabilised in time (design/crow/nero3d/prod/motion/work/stabilize.py in the app's
// repository): rendered frame by frame without that, the facets and the red rim flicker.
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
const clips = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    const clip = target as HTMLVideoElement;
    if (isIntersecting && !calm.matches) clip.play().catch(() => {});
    else clip.pause();
  }
}, { threshold: 0.25 });
document.querySelectorAll('video[data-clip]').forEach((clip) => clips.observe(clip));
