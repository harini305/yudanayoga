'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { hero } from '@/data/content';
import { threadReveal } from '@/lib/thread';

gsap.registerPlugin(useGSAP);

/*
  Infinity-thread reveal (hero-transitions log, 11 Dec 2026).
  Purpose: each new photo is "drawn in" by the brand's own single gold line.
  1. the logo's heart-infinity stroke draws itself in gold (0.7s, power1.inOut);
  2. the same path, used as an SVG mask stroke, widens until the incoming photo covers the frame
     (1.5s, power3.inOut) while the gold line fades;
  3. the base <img> swaps underneath (already decoded) and the overlay is removed.
  Every change moves the loop: rotation, mirror, size and centre (kept over floor, sky or mandala).
  Ken Burns: one wrapper, 1 -> 1.035 over 9s, sine.inOut yoyo. Reduced motion: 0.8s opacity fade.
*/
const HOLD = 6.5;
const srcFor = (s, mobile) => `${s.src}${mobile ? '-m' : ''}.webp`;

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    (ctx, contextSafe) => {
      const frame = root.current.querySelector('.hero__zoom');
      const base = root.current.querySelector('.hero__img');
      const source = root.current.querySelector('.hero__img-src');
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const mobileMq = window.matchMedia('(max-width: 899px)');
      let i = 0;
      let busy = false;
      let timer;
      let alive = true;

      if (!reduce) gsap.to(frame, { scale: 1.035, duration: 9, ease: 'sine.inOut', yoyo: true, repeat: -1, force3D: true });

      const schedule = () => {
        clearTimeout(timer);
        timer = setTimeout(change, HOLD * 1000);
      };

      const change = contextSafe(async () => {
        if (!alive || busy) return;
        if (document.hidden) return schedule();
        busy = true;
        const nextI = (i + 1) % hero.slides.length;
        const slide = hero.slides[nextI];
        const url = srcFor(slide, mobileMq.matches);
        const cleanup = await threadReveal(frame, url, slide.thread, { reduce });
        if (!alive) return cleanup();
        // swap the base underneath (same decoded file), then drop the overlay
        source.setAttribute('srcset', srcFor(slide, true));
        base.setAttribute('src', srcFor(slide, false));
        base.setAttribute('alt', slide.alt);
        try { await base.decode(); } catch (e) { /* noop */ }
        cleanup();
        i = nextI;
        busy = false;
        warmNext();
        schedule();
      });

      // fetch only the next slide, and only after the page has loaded (saves requests for short visits)
      const warmed = new Set();
      const warmNext = () => {
        const url = srcFor(hero.slides[(i + 1) % hero.slides.length], mobileMq.matches);
        if (warmed.has(url)) return;
        warmed.add(url);
        const im = new Image();
        im.src = url;
      };
      let warm;
      const onLoad = () => { warm = setTimeout(warmNext, 800); };
      if (document.readyState === 'complete') onLoad();
      else window.addEventListener('load', onLoad, { once: true });
      schedule();
      const onVis = () => !document.hidden && !busy && schedule();
      document.addEventListener('visibilitychange', onVis);
      return () => {
        alive = false;
        clearTimeout(timer);
        clearTimeout(warm);
        window.removeEventListener('load', onLoad);
        document.removeEventListener('visibilitychange', onVis);
      };
    },
    { scope: root }
  );

  const first = hero.slides[0];
  return (
    <section id="home" className="hero" ref={root} aria-label="Home">
      <div className="hero__frame" data-clip="up">
        <div className="hero__zoom">
          <picture>
            <source className="hero__img-src" media="(max-width: 899px)" srcSet={srcFor(first, true)} />
            <img className="hero__img" src={srcFor(first, false)} alt={first.alt} fetchPriority="high" />
          </picture>
        </div>
        <div className="hero__shade" aria-hidden="true" />
      </div>

      <div className="hero__content wrap">
        <div className="hero__text">
          <h1 className="hero__title" data-split>{hero.title}</h1>
          <p className="hero__lead" data-split="p">{hero.lead}</p>
          <div className="hero__ctas" data-reveal>
            <a className="btn btn--gold" href="#contact">Book now</a>
            <a className="btn btn--line-light" href="#dates">Dates & fees</a>
          </div>
        </div>
        <ul className="pillars" data-reveal>
          {hero.pillars.map((p) => (
            <li key={p.title} className="pillar" tabIndex={0}>
              <span className="pillar__title">{p.title}</span>
              <span className="pillar__text">{p.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
