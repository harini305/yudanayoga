'use client';
import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { contacts } from '@/data/content';
import Icon from './Icons';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
  Reveal system. Purpose: each section arrives as one calm gesture the first time it is seen.
  - [data-reveal] blocks fade up 24px (0.7s power2.out, 60ms stagger), in document order per section.
  - [data-clip] photo frames open upward with clip-path inset (1s power3.inOut).
  Only opacity, transform and clip-path move. Hidden only while html.js-motion is set (not under reduced motion).
  Failsafe: at 2s, and on every scroll end, any section on screen that has not revealed is completed.
*/
export default function Motion() {
  const [wa, setWa] = useState(false);

  useGSAP(() => {
    const html = document.documentElement;
    if (!html.classList.contains('js-motion')) return;
    const played = new Set();
    const play = (sec) => {
      if (played.has(sec)) return;
      played.add(sec);
      const items = sec.querySelectorAll('[data-reveal]');
      const clips = sec.querySelectorAll('[data-clip]');
      const tl = gsap.timeline();
      if (clips.length) tl.fromTo(clips, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power3.inOut', stagger: 0.08, clearProps: 'clipPath' }, 0);
      if (items.length) tl.to(items, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.06, clearProps: 'opacity,transform' }, 0.1);
      tl.eventCallback('onComplete', () => sec.classList.add('is-revealed'));
    };
    const secs = gsap.utils.toArray('main > section');
    window.__motion = 1;
    secs.forEach((sec) => {
      if (sec.id === 'inicio') return play(sec);
      ScrollTrigger.create({ trigger: sec, start: 'top 80%', once: true, onEnter: () => play(sec) });
    });
    const failsafe = () => secs.forEach((sec) => {
      const r = sec.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) play(sec);
    });
    const t = setTimeout(failsafe, 2000);
    ScrollTrigger.addEventListener('scrollEnd', failsafe);
    return () => { clearTimeout(t); ScrollTrigger.removeEventListener('scrollEnd', failsafe); };
  });

  // floating WhatsApp: hidden over the hero and the footer
  useEffect(() => {
    const hero = document.getElementById('inicio');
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
    <a className={`wa-float${wa ? ' is-on' : ''}`} href={contacts.wa} target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp" tabIndex={wa ? 0 : -1}>
      <Icon name="whatsapp" size={28} />
    </a>
  );
}
