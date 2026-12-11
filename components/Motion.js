'use client';
import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import { contacts } from '@/data/content';
import Icon from './Icons';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/*
  Reveal system. Purpose: each section arrives as one composed gesture the first time it is seen.
  - [data-clip="up|down|left|right"] photos open with clip-path from that edge (1.15s power3.inOut, 90ms stagger)
    while the photo inside settles from 1.22 to 1 (1.5s power3.out): a counter-zoom.
  - [data-split] headings: lines rise from behind masks (1s power4.out, 90ms per line).
    [data-split="p"] lead paragraphs: the same, softer and later (0.8s power3.out, 50ms per line).
    Split after fonts load; reverted when the section finishes, so text reflows normally on resize.
  - [data-reveal] blocks fade up 24px (0.7s power2.out, 60ms stagger).
  Only opacity, transform and clip-path move. Hidden only while html.js-motion is set (never under reduced motion).
  Failsafe: at 2s, and on every scroll end, any section on screen that has not revealed is played.
*/
const CLIP = {
  up: 'inset(100% 0% 0% 0%)',
  down: 'inset(0% 0% 100% 0%)',
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
};
const OPEN = 'inset(0% 0% 0% 0%)';

export default function Motion() {
  const [wa, setWa] = useState(false);

  useGSAP(() => {
    const html = document.documentElement;
    if (!html.classList.contains('js-motion')) return;
    window.__motion = 1;
    const played = new Set();
    let ready = false;

    const play = (sec) => {
      if (!ready || played.has(sec)) return;
      played.add(sec);
      const clips = [...sec.querySelectorAll('[data-clip]')];
      const splitEls = [...sec.querySelectorAll('[data-split]')];
      const items = sec.querySelectorAll('[data-reveal]');
      const splits = [];
      const tl = gsap.timeline({
        onComplete: () => {
          sec.classList.add('is-revealed');
          splits.forEach((st) => st.revert());
          gsap.set(splitEls, { clearProps: 'visibility' });
        },
      });

      clips.forEach((el, i) => {
        const at = i * 0.09;
        tl.fromTo(el, { clipPath: CLIP[el.dataset.clip] || CLIP.up }, { clipPath: OPEN, duration: 1.15, ease: 'power3.inOut', clearProps: 'clipPath' }, at);
        const img = el.querySelector('img');
        if (img) tl.fromTo(img, { scale: 1.22 }, { scale: 1, duration: 1.5, ease: 'power3.out', clearProps: 'transform' }, at);
      });

      let h = 0;
      let p = 0;
      splitEls.forEach((el) => {
        const soft = el.dataset.split === 'p';
        const st = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'sline' });
        splits.push(st);
        gsap.set(el, { visibility: 'visible' });
        tl.fromTo(
          st.lines,
          { yPercent: soft ? 100 : 115 },
          soft
            ? { yPercent: 0, duration: 0.8, ease: 'power3.out', stagger: 0.05 }
            : { yPercent: 0, duration: 1, ease: 'power4.out', stagger: 0.09 },
          soft ? 0.3 + 0.08 * p++ : 0.05 + 0.15 * h++
        );
      });

      if (items.length) tl.to(items, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.06, clearProps: 'opacity,transform' }, 0.35);
    };

    const secs = gsap.utils.toArray('main > section');
    const failsafe = () => secs.forEach((sec) => {
      const r = sec.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) play(sec);
    });
    let t;
    // split only once the real fonts are in, so the line breaks match what is shown
    document.fonts.ready.then(() => {
      ready = true;
      secs.forEach((sec) => {
        if (sec.id === 'home') return play(sec);
        ScrollTrigger.create({ trigger: sec, start: 'top 80%', once: true, onEnter: () => play(sec) });
      });
      t = setTimeout(failsafe, 2000);
    });
    ScrollTrigger.addEventListener('scrollEnd', failsafe);
    return () => { clearTimeout(t); ScrollTrigger.removeEventListener('scrollEnd', failsafe); };
  });

  // floating WhatsApp: hidden over the hero and the footer
  useEffect(() => {
    const hero = document.getElementById('home');
    const footer = document.querySelector('.footer');
    let heroOn = true;
    let footOn = false;
    const sync = () => setWa(!heroOn && !footOn);
    const ho = new IntersectionObserver(([e]) => { heroOn = e.isIntersecting; sync(); }, { threshold: 0.15 });
    const fo = new IntersectionObserver(([e]) => { footOn = e.isIntersecting; sync(); }, { threshold: 0.01 });
    hero && ho.observe(hero);
    footer && fo.observe(footer);
    return () => { ho.disconnect(); fo.disconnect(); };
  }, []);

  return (
    <a className={`wa-float${wa ? ' is-on' : ''}`} href={contacts.wa} target="_blank" rel="noopener noreferrer" aria-label="Message us on WhatsApp" tabIndex={wa ? 0 : -1}>
      <Icon name="whatsapp" size={28} />
    </a>
  );
}
