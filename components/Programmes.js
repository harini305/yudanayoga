'use client';
import { useEffect, useRef, useState } from 'react';
import { programmes, objetivo } from '@/data/content';
import { threadReveal } from '@/lib/thread';
import { useBooking } from './Booking';

// short echo of the hero thread for the photo swap (0.85s in total)
const ECHO = [
  { cx: 0.5, cy: 0.55, rot: 0, mirror: false, size: 0.5 },
  { cx: 0.45, cy: 0.5, rot: 90, mirror: true, size: 0.45 },
  { cx: 0.55, cy: 0.6, rot: -30, mirror: false, size: 0.5 },
  { cx: 0.5, cy: 0.45, rot: 180, mirror: true, size: 0.48 },
];

export default function Programmes() {
  const { book, showFees } = useBooking();
  const [active, setActive] = useState('200');
  const [sound, setSound] = useState({ 200: false, 300: false });
  const [stop, setStop] = useState(0);
  const [drawer, setDrawer] = useState(false);
  const frameRef = useRef(null);
  const baseRef = useRef(null);
  const swap = useRef({ busy: false, want: '', shown: '', n: 0 });
  const drawerRef = useRef(null);
  const tabsRef = useRef(null);

  const p = programmes.find((x) => x.id === active);
  const v = p.sound && sound[p.id] ? { ...p, ...p.sound } : p;

  // deep link ?p=200 (used by the old-URL redirect map)
  useEffect(() => {
    const q = new URLSearchParams(location.search).get('p');
    if (q && programmes.some((x) => x.id === q)) setActive(q);
  }, []);

  // photo swap along the thread, never overlapping: the latest request wins
  useEffect(() => {
    const st = swap.current;
    st.want = v.img;
    if (!st.shown) { st.shown = v.img; return; }
    const run = async () => {
      if (st.busy || st.want === st.shown) return;
      st.busy = true;
      const url = st.want;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const cleanup = await threadReveal(frameRef.current, url, ECHO[st.n++ % ECHO.length], { draw: 0.3, widen: 0.55, fade: 0.4, line: 2, reduce });
      baseRef.current.src = url;
      try { await baseRef.current.decode(); } catch (e) { /* noop */ }
      cleanup();
      st.shown = url;
      st.busy = false;
      run();
    };
    run();
  }, [v.img]);

  useEffect(() => setStop(0), [active]);

  useEffect(() => {
    if (!drawer) return;
    const d = drawerRef.current;
    d?.querySelector('button')?.focus();
    const onKey = (e) => e.key === 'Escape' && setDrawer(false);
    const onDown = (e) => d && !d.contains(e.target) && !e.target.closest('.prog__temario-btn') && setDrawer(false);
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => { window.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown); };
  }, [drawer]);

  const onTabKey = (e) => {
    const i = programmes.findIndex((x) => x.id === active);
    let n = null;
    if (e.key === 'ArrowRight') n = (i + 1) % programmes.length;
    if (e.key === 'ArrowLeft') n = (i - 1 + programmes.length) % programmes.length;
    if (n === null) return;
    e.preventDefault();
    setActive(programmes[n].id);
    tabsRef.current?.querySelectorAll('[role="tab"]')[n]?.focus();
  };

  return (
    <section id="trainings" className="sec dark prog fit" aria-labelledby="trainings-h">
      <div className="wrap prog__wrap">
        <div className="prog__head">
          <h2 id="trainings-h" data-split>Trainings in <span className="accent">Bali</span></h2>
          <div className="tabs" data-reveal role="tablist" aria-label="Trainings" ref={tabsRef} onKeyDown={onTabKey}>
            {programmes.map((x) => (
              <button
                key={x.id}
                type="button"
                role="tab"
                id={`tab-${x.id}`}
                aria-selected={active === x.id}
                aria-controls="prog-panel"
                tabIndex={active === x.id ? 0 : -1}
                className={`tab${active === x.id ? ' is-active' : ''}`}
                onClick={() => setActive(x.id)}
              >
                {x.tab}
              </button>
            ))}
          </div>
        </div>

        <div className="prog__body">
          <div className="prog__media" data-clip="left">
            <div className="prog__frame" ref={frameRef}>
              <img ref={baseRef} src={programmes[1].img} alt={v.alt} loading="lazy" />
            </div>

            <div
              ref={drawerRef}
              className={`drawer${drawer ? ' is-open' : ''}`}
              role="dialog"
              aria-modal="false"
              aria-label={`Syllabus: ${v.name}`}
              inert={!drawer}
            >
              <div className="drawer__head">
                <h3>Content and syllabus</h3>
                <button type="button" className="btn btn--line-light btn--sm" onClick={() => setDrawer(false)}>Close</button>
              </div>
              <div className="drawer__body">
                {v.temario.modules.map(([title, items]) => (
                  <details key={title} className="mod">
                    <summary>{title}</summary>
                    <ul>{items.map((it) => <li key={it}>{it}</li>)}</ul>
                  </details>
                ))}
                {(p.id === '100' || p.id === '200' || p.id === '300') && (
                  <p className="drawer__obj"><strong>Goal.</strong> {objetivo}</p>
                )}
                <h4>What does the course include?</h4>
                <ul className="drawer__inc">{v.temario.includes.map((it) => <li key={it}>{it}</li>)}</ul>
              </div>
            </div>
          </div>

          <div className="prog__panel" id="prog-panel" role="tabpanel" aria-labelledby={`tab-${active}`} data-reveal>
            <div className="prog__swap" key={`${active}-${sound[active] ? 's' : ''}`}>
              <div className="prog__title-row">
                <h3 className="prog__name">{v.name}</h3>
                {p.sound && (
                  <button
                    type="button"
                    role="switch"
                    aria-checked={!!sound[p.id]}
                    className="switch"
                    onClick={() => setSound((s) => ({ ...s, [p.id]: !s[p.id] }))}
                  >
                    <span className="switch__track" aria-hidden="true"><span className="switch__dot" /></span>
                    + Sound Bath
                  </button>
                )}
              </div>
              <p className="prog__desc">{v.desc}</p>
              <ul className="facts">
                {v.facts.map((f) => <li key={f}>{f}</li>)}
              </ul>

              <div className="stops">
                <p className="stops__label">{p.stopsLabel}</p>
                <div className="stops__line" style={{ '--n': p.stops.length }}>
                  <svg className="stops__thread" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 5 C12 0 22 10 34 5 S56 0 67 5 S89 10 100 5" />
                  </svg>
                  {p.stops.map((s, i) => (
                    <button
                      key={s.title}
                      type="button"
                      className={`stop${stop === i ? ' is-active' : ''}`}
                      aria-pressed={stop === i}
                      onClick={() => setStop(i)}
                    >
                      <span className="stop__dot" aria-hidden="true" />
                      {s.title}
                    </button>
                  ))}
                </div>
                <p className="stops__text" aria-live="polite">{p.stops[stop]?.text}</p>
              </div>
            </div>

            <div className="prog__ctas">
              <button type="button" className="btn btn--line-light prog__temario-btn" aria-expanded={drawer} onClick={() => setDrawer((d) => !d)}>
                View syllabus
              </button>
              <button type="button" className="btn btn--line-light" onClick={() => showFees(v.feeId)}>Dates & prices</button>
              <button type="button" className="btn btn--gold" onClick={() => book({ feeId: v.feeId, date: '', room: '' })}>Book now</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
