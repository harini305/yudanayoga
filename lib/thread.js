import gsap from 'gsap';

// heart-infinity stroke traced from the logo mark (source crop 434 x 305)
export const THREAD_PATH =
  'M36 92 C6 108 10 160 70 165 C130 172 190 135 232 105 C285 72 360 52 405 85 C432 105 428 160 370 172 C310 182 262 150 232 105 C190 50 150 16 100 22 C55 28 40 72 75 120 C115 175 185 222 215 258 C268 205 330 160 352 110 C380 50 365 14 320 16 C275 18 250 60 232 105';
const PCX = 219;
const PCY = 137;
const PH = 245;
const NS = 'http://www.w3.org/2000/svg';

/*
  Reveal `url` over `frame` along the gold thread, then resolve (the caller swaps its base image
  and calls the returned cleanup). t = { cx, cy, rot, mirror, size } in frame fractions.
  draw/widen are durations in seconds. Reduced motion: plain opacity fade.
*/
export async function threadReveal(frame, url, t, { draw = 0.7, widen = 1.5, fade = 0.8, reduce = false, line = 2.6 } = {}) {
  const pre = new Image();
  pre.src = url;
  try { await pre.decode(); } catch (e) { /* the browser still paints it */ }

  const w = frame.offsetWidth;
  const h = frame.offsetHeight;
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'thread-svg');
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.setAttribute('aria-hidden', 'true');
  const id = `thread-${Math.random().toString(36).slice(2, 8)}`;
  const img = `<image href="${url}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"`;

  if (reduce) {
    svg.innerHTML = `${img} opacity="0"/>`;
    frame.appendChild(svg);
    await gsap.to(svg.querySelector('image'), { opacity: 1, duration: fade, ease: 'sine.inOut' });
    return () => svg.remove();
  }

  const s = (t.size * Math.min(w, h)) / PH;
  const tr = `translate(${t.cx * w} ${t.cy * h}) rotate(${t.rot}) scale(${t.mirror ? -s : s} ${s}) translate(${-PCX} ${-PCY})`;
  const diag = Math.hypot(w, h);
  svg.innerHTML =
    `<defs><mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}">` +
    `<path class="m" d="${THREAD_PATH}" transform="${tr}" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round"/>` +
    `</mask></defs>${img} mask="url(#${id})"/>` +
    `<path class="g" d="${THREAD_PATH}" transform="${tr}" fill="none" stroke="#DFB158" stroke-linecap="round" stroke-linejoin="round"/>`;
  frame.appendChild(svg);
  const m = svg.querySelector('.m');
  const g = svg.querySelector('.g');
  const len = g.getTotalLength();
  gsap.set([m, g], { strokeDasharray: len, strokeDashoffset: len });
  gsap.set(m, { attr: { 'stroke-width': 10 / s } });
  gsap.set(g, { attr: { 'stroke-width': line / s } });
  await gsap
    .timeline()
    .to([m, g], { strokeDashoffset: 0, duration: draw, ease: 'power1.inOut' })
    .to(m, { attr: { 'stroke-width': (2.1 * diag) / s }, duration: widen, ease: 'power3.inOut' })
    .to(g, { opacity: 0, duration: widen * 0.4, ease: 'sine.out' }, `<${widen * 0.1}`);
  return () => svg.remove();
}
