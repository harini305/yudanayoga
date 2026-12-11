'use client';
import { useEffect, useState } from 'react';
import { nav } from '@/data/content';

export default function Header() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('');

  useEffect(() => {
    // hide once the footer is on screen, so contact + footer fill the screen
    const footer = document.querySelector('.footer');
    const fo = new IntersectionObserver(([e]) => setHidden(e.isIntersecting), { threshold: 0.01 });
    footer && fo.observe(footer);

    const secs = ['inicio', ...nav.map((n) => n.id), 'contacto'].map((id) => document.getElementById(id)).filter(Boolean);
    const so = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    secs.forEach((s) => so.observe(s));
    return () => { fo.disconnect(); so.disconnect(); };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`header${hidden && !open ? ' is-hidden' : ''}`}>
      <div className="header__inner wrap">
        <a className="logo" href="#inicio" onClick={close} aria-label="Udana Yoga en Español, volver al inicio">
          <img src="/img/logo.webp" alt="" width="480" height="222" />
        </a>

        <nav className="nav" aria-label="Principal">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={current === n.id ? 'is-current' : undefined} aria-current={current === n.id ? 'true' : undefined}>
              {n.label}
            </a>
          ))}
        </nav>

        <a className="btn btn--gold header__cta" href="#contacto">Reservar</a>

        <button
          type="button"
          className={`burger${open ? ' is-open' : ''}`}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="menu-movil"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>

      <div id="menu-movil" className={`mmenu${open ? ' is-open' : ''}`} hidden={!open}>
        <nav aria-label="Móvil">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={close}>{n.label}</a>
          ))}
          <a className="btn btn--gold" href="#contacto" onClick={close}>Reservar</a>
        </nav>
      </div>
    </header>
  );
}
