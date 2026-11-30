import { track } from '@vercel/analytics';

// A click on a download button is counted here too (event "Download click", with the button it came from): on the
// visitor of the page view, so set against the visitors it says how many download. /download counts on the server,
// from outside the site and past blockers, and is the more easily fooled (src/lib/count.ts).
document.addEventListener('click', (e) => {
  const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="/download"]');
  if (!a) return;
  track('Download click', { from: new URL(a.href).searchParams.get('from') ?? 'link' });
});

// Nero's clips (src/components/Nero.astro) play while they are on screen and rest when they aren't. Asked for less
// motion, they stay on their first frame. Pointing at a download button next to one starts it over: he noticed.
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
const clips = [...document.querySelectorAll<HTMLVideoElement>('video[data-nero]')];
const watch = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    const clip = target as HTMLVideoElement;
    if (isIntersecting && !calm.matches) clip.play().catch(() => {});
    else clip.pause();
  }
}, { threshold: 0.25 });
clips.forEach((clip) => watch.observe(clip));
calm.addEventListener('change', () => clips.forEach((clip) => { watch.unobserve(clip); watch.observe(clip); }));

for (const button of document.querySelectorAll<HTMLAnchorElement>('section a.button')) {
  const clip = button.closest('section')?.querySelector<HTMLVideoElement>('video[data-nero]');
  if (clip) button.addEventListener('pointerenter', () => { if (!calm.matches) { clip.currentTime = 0; clip.play().catch(() => {}); } });
}
