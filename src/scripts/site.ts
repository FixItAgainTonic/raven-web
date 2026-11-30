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

// "Other systems?" opens the dialog that asks which system the visitor wants Raven on (src/layouts/Base.astro). The
// answer goes to /wanted, which counts it (src/pages/wanted.ts). Nothing is remembered in the browser, so the dialog
// asks again on the next visit.
const wanted = document.querySelector<HTMLDialogElement>('#wanted');
if (wanted) {
  const ask = wanted.querySelector<HTMLFormElement>('.ask')!;
  const thanks = wanted.querySelector<HTMLFormElement>('.thanks')!;
  const send = wanted.querySelector<HTMLButtonElement>('.send')!;
  const error = wanted.querySelector<HTMLElement>('.error')!;
  const picked = () => [...ask.querySelectorAll<HTMLInputElement>('input[name="platform"]:checked')].map((box) => box.value);

  for (const opener of document.querySelectorAll('[data-wanted]')) {
    opener.addEventListener('click', () => {
      ask.reset();
      ask.hidden = false;
      thanks.hidden = true;
      error.hidden = true;
      send.disabled = true;
      wanted.showModal();
    });
  }
  ask.addEventListener('change', () => { send.disabled = picked().length === 0; });
  // a click on the dimmed page around the dialog closes it
  wanted.addEventListener('click', (e) => { if (e.target === wanted) wanted.close(); });
  send.addEventListener('click', async () => {
    send.disabled = true;
    error.hidden = true;
    try {
      const res = await fetch('/wanted', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ platforms: picked() }) });
      if (!res.ok) throw new Error(String(res.status));
      ask.hidden = true;
      thanks.hidden = false;
      thanks.querySelector<HTMLButtonElement>('button')?.focus();
    } catch {
      error.hidden = false;
      send.disabled = false;
    }
  });
}

// The crow's clips play while they are on screen, and stay on their first frame for people who asked for less motion.
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
const clips = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    const clip = target as HTMLVideoElement;
    if (isIntersecting && !calm.matches) clip.play().catch(() => {});
    else clip.pause();
  }
}, { threshold: 0.25 });
document.querySelectorAll('video[data-clip]').forEach((clip) => clips.observe(clip));
