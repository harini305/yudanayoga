'use client';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { testimonials, faq } from '@/data/content';

/*
  Testimonial deck. Purpose: one voice at a time, with a tactile way to move on.
  Drag or swipe the top card past 90px (or press Siguiente / the arrow keys) and it slides off (0.35s power2.in)
  and tucks behind the stack; the cards beneath settle forward via a CSS transform transition (0.45s).
  Reduced motion: instant reorder.
*/
function Deck() {
  const [order, setOrder] = useState(testimonials.map((_, i) => i));
  const [open, setOpen] = useState(false);
  const deck = useRef(null);
  const drag = useRef(null);
  const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const topEl = () => deck.current.querySelector('.card[data-pos="0"]');

  const next = (dir = 1) => {
    const el = topEl();
    setOpen(false);
    const done = () => {
      setOrder((o) => [...o.slice(1), o[0]]);
      requestAnimationFrame(() => gsap.set(el, { clearProps: 'x,rotation,opacity' }));
    };
    if (reduce()) return done();
    gsap.to(el, { x: dir * deck.current.offsetWidth * 0.9, rotation: dir * 6, opacity: 0, duration: 0.35, ease: 'power2.in', onComplete: done });
  };

  const prev = () => {
    setOpen(false);
    setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)]);
    if (reduce()) return;
    requestAnimationFrame(() => {
      const el = topEl();
      el && gsap.fromTo(el, { x: -deck.current.offsetWidth * 0.9, rotation: -6, opacity: 0 }, { x: 0, rotation: 0, opacity: 1, duration: 0.4, ease: 'power2.out', clearProps: 'x,rotation,opacity' });
    });
  };

  const onDown = (e) => {
    if (e.target.closest('button')) return;
    const el = topEl();
    drag.current = { x0: e.clientX, el, dx: 0 };
    el.setPointerCapture(e.pointerId);
  };
  const onMove = (e) => {
    const d = drag.current;
    if (!d) return;
    d.dx = e.clientX - d.x0;
    gsap.set(d.el, { x: d.dx, rotation: d.dx / 40 });
  };
  const onUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    if (Math.abs(d.dx) > 90) next(Math.sign(d.dx));
    else gsap.to(d.el, { x: 0, rotation: 0, duration: 0.3, ease: 'power2.out', clearProps: 'x,rotation' });
  };

  return (
    <div className="voices__deck" data-reveal>
      <div
        className="deck"
        ref={deck}
        tabIndex={0}
        aria-roledescription="carrusel"
        aria-label="Testimonios de alumnos"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') next(1);
          if (e.key === 'ArrowLeft') prev();
        }}
      >
        {testimonials.map((t, i) => {
          const pos = order.indexOf(i);
          return (
            <figure
              key={t.name}
              className={`card${pos === 0 && open ? ' is-open' : ''}`}
              data-pos={pos}
              style={{ '--p': pos, zIndex: testimonials.length - pos }}
              aria-hidden={pos !== 0}
              onPointerDown={pos === 0 ? onDown : undefined}
              onPointerMove={pos === 0 ? onMove : undefined}
              onPointerUp={pos === 0 ? onUp : undefined}
              onPointerCancel={pos === 0 ? onUp : undefined}
            >
              <blockquote>
                <p>“{t.text}”</p>
              </blockquote>
              <figcaption>
                <span className="card__name">{t.name}</span>
                <span className="card__course">{t.course}</span>
              </figcaption>
              {pos === 0 && (
                <button type="button" className="linkbtn card__more" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
                  {open ? 'Leer menos' : 'Leer más'}
                </button>
              )}
            </figure>
          );
        })}
      </div>
      <div className="deck__ctrl">
        <button type="button" className="btn btn--line-light btn--sm" onClick={prev}>Anterior</button>
        <button type="button" className="btn btn--gold btn--sm" onClick={() => next(1)}>Siguiente</button>
      </div>
    </div>
  );
}

function Faq() {
  const [cat, setCat] = useState(0);
  const [open, setOpen] = useState(0);
  const pick = (i) => { setCat(i); setOpen(0); };
  return (
    <div className="faq">
      <h2 id="preguntas-h" data-reveal>Contestamos todas tus <span className="accent">dudas</span></h2>
      <div className="chips" role="tablist" aria-label="Categorías" data-reveal>
        {faq.map((c, i) => (
          <button key={c.category} type="button" role="tab" aria-selected={cat === i} className={`chip chip--dark${cat === i ? ' is-active' : ''}`} onClick={() => pick(i)}>
            {c.category}
          </button>
        ))}
      </div>
      <div className="acc" role="tabpanel" aria-label={faq[cat].category} key={cat} data-reveal>
        {faq[cat].items.map((it, i) => (
          <div key={it.q} className={`acc__item${open === i ? ' is-open' : ''}`}>
            <h3>
              <button type="button" aria-expanded={open === i} aria-controls={`faq-${cat}-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                <span>{it.q}</span>
                <span className="acc__sign" aria-hidden="true" />
              </button>
            </h3>
            <div id={`faq-${cat}-${i}`} className="acc__body" role="region">
              <div><p>{it.a}</p></div>
            </div>
          </div>
        ))}
      </div>
      <p className="faq__more" data-reveal>
        Si necesitas una mayor aclaración o solventar cualquier otra pregunta <a href="#contacto">escríbenos</a>.
      </p>
    </div>
  );
}

export default function Voices() {
  return (
    <section id="preguntas" className="sec dark voices fit" aria-labelledby="preguntas-h">
      <div className="wrap voices__grid">
        <div className="voices__left">
          <div className="voices__photo almond" data-clip>
            <img src="/img/deck.webp" alt="Grupo de alumnos vestidos de blanco en la shala" loading="lazy" />
          </div>
          <h3 className="voices__h" data-reveal>Testimonios de alumnos</h3>
          <Deck />
        </div>
        <Faq />
      </div>
    </section>
  );
}
