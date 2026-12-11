'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { contacts, fees, feeNames, rooms } from '@/data/content';
import { useBooking } from './Booking';
import Icon from './Icons';
import { THREAD_PATH } from '@/lib/thread';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const roomLabel = (id) => (id === 'sin_alojamiento' ? 'No accommodation' : rooms.find((r) => r.id === id)?.label || '');
const progLabel = (id) => (feeNames[id] ? `${feeNames[id][0]} (${feeNames[id][1]})` : '');

export default function Contact() {
  const { sel } = useBooking();
  const root = useRef(null);
  const [f, setF] = useState({ name: '', email: '', feeId: '', date: '', room: '', msg: '' });
  const [err, setErr] = useState({});

  // pre-fill from §3 / §4
  useEffect(() => {
    if (!sel.feeId) return;
    setF((s) => ({ ...s, feeId: sel.feeId, date: sel.date || '', room: sel.room || '' }));
  }, [sel]);

  // the golden thread draws once along the top of the section (purpose: closes the page with the brand line)
  useGSAP(
    () => {
      const path = root.current.querySelector('.contact__thread path');
      const rules = root.current.querySelectorAll('.contact__rule');
      if (!path || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.set(rules, { scaleX: 0 });
      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: 'top 70%', once: true } })
        .to(path, { strokeDashoffset: 0, duration: 1.4, ease: 'power1.inOut' })
        .to(rules, { scaleX: 1, duration: 1, ease: 'power3.out' }, 0.5);
    },
    { scope: root }
  );

  const prog = fees.programmes.find((p) => p.id === f.feeId);
  const dateOpts = prog ? prog.dates : [];
  const roomOpts = prog
    ? prog.prices.sin_alojamiento
      ? [{ id: 'sin_alojamiento', label: 'No accommodation' }]
      : rooms.filter((r) => prog.prices[r.id])
    : rooms;

  const set = (k) => (e) => {
    const v = e.target.value;
    setF((s) => {
      const n = { ...s, [k]: v };
      if (k === 'feeId') { n.date = ''; n.room = ''; }
      return n;
    });
    setErr((x) => ({ ...x, [k]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!f.name.trim()) e.name = 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Please enter a valid email address.';
    setErr(e);
    if (Object.keys(e).length) root.current.querySelector(`#c-${Object.keys(e)[0]}`)?.focus();
    return !Object.keys(e).length;
  };

  const body = () =>
    [
      `Hello, I am ${f.name}.`,
      f.feeId && `I am interested in: ${progLabel(f.feeId)}`,
      f.date && `Dates: ${f.date}`,
      f.room && `Room: ${roomLabel(f.room)}`,
      f.msg && `\n${f.msg}`,
      `\nMy email: ${f.email}`,
    ].filter(Boolean).join('\n');

  const sendWa = () => validate() && window.open(`${contacts.wa}?text=${encodeURIComponent(body())}`, '_blank', 'noopener');
  const sendMail = () => {
    if (!validate()) return;
    const subject = `Booking / information${f.feeId ? `: ${feeNames[f.feeId][0]}` : ''}`;
    window.location.href = `mailto:${contacts.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body())}`;
  };

  return (
    <section id="contact" className="sec contact" ref={root} aria-labelledby="contact-h">
      <div className="contact__thread" aria-hidden="true">
        <span className="contact__rule" />
        <svg viewBox="0 0 434 270" width="58" height="36">
          <path d={THREAD_PATH} />
        </svg>
        <span className="contact__rule" />
      </div>
      <div className="wrap contact__grid">
        <aside className="contact__panel">
          <h2 id="contact-h" data-split>Book your <span className="accent">place</span></h2>
          <p className="lead" data-split="p">If you have any questions, don’t hesitate to write to us! Book your place now or get in touch.</p>
          <ul className="clist" data-reveal>
            <li>
              <a href={contacts.wa} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" size={22} />
                <span><strong>{contacts.phone}</strong> WhatsApp · {contacts.phoneName}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${contacts.email}`}>
                <Icon name="mail" size={22} />
                <span><strong>{contacts.email}</strong> Email</span>
              </a>
            </li>
            <li className="clist__social">
              {contacts.socials.map((s) => (
                <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  <Icon name={s.id} size={22} />
                </a>
              ))}
            </li>
          </ul>
          <div className="contact__photo" data-clip="right">
            <img src="/img/contact.webp" alt="Shala with white curtains and a thatched roof in the jungle" loading="lazy" />
          </div>
        </aside>

        <form className="cform" noValidate onSubmit={(e) => { e.preventDefault(); sendWa(); }} data-reveal>
          <div className="cform__row">
            <label className="field">
              <span>Name</span>
              <input id="c-name" name="name" autoComplete="name" value={f.name} onChange={set('name')} aria-invalid={!!err.name} aria-describedby={err.name ? 'e-name' : undefined} />
              {err.name && <small id="e-name" className="field__err">{err.name}</small>}
            </label>
            <label className="field">
              <span>Email</span>
              <input id="c-email" name="email" type="email" autoComplete="email" inputMode="email" value={f.email} onChange={set('email')} aria-invalid={!!err.email} aria-describedby={err.email ? 'e-email' : undefined} />
              {err.email && <small id="e-email" className="field__err">{err.email}</small>}
            </label>
          </div>
          <label className="field">
            <span>Training</span>
            <select name="training" value={f.feeId} onChange={set('feeId')}>
              <option value="">Choose a training</option>
              {fees.programmes.map((p) => <option key={p.id} value={p.id}>{progLabel(p.id)}</option>)}
            </select>
          </label>
          <div className="cform__row">
            <label className="field">
              <span>Dates</span>
              <select name="dates" value={f.date} onChange={set('date')} disabled={!prog}>
                <option value="">{prog ? 'Choose your dates' : 'Choose a training first'}</option>
                {dateOpts.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </label>
            <label className="field">
              <span>Room</span>
              <select name="room" value={f.room} onChange={set('room')}>
                <option value="">Choose an option</option>
                {roomOpts.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
              </select>
            </label>
          </div>
          <label className="field field--grow">
            <span>Message</span>
            <textarea name="message" value={f.msg} onChange={set('msg')} />
          </label>
          <div className="cform__ctas">
            <button type="submit" className="btn btn--wa">
              <Icon name="whatsapp" size={20} /> Send via WhatsApp
            </button>
            <button type="button" className="btn btn--ink" onClick={sendMail}>
              <Icon name="mail" size={20} /> Send via email
            </button>
          </div>
          <p className="cform__note">WhatsApp or your email app will open with the message ready to send.</p>
        </form>
      </div>
    </section>
  );
}
