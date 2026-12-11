'use client';
import { useEffect, useRef, useState } from 'react';
import { fees, rooms, feeNames } from '@/data/content';
import { useBooking } from './Booking';
import FlipCard from './FlipCard';
import Dialog from './Dialog';

// English style: 1,400 USD
const fmt = (n) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')} USD`;

export function priceText(prog, room) {
  if (prog.prices.sin_alojamiento) return `${fmt(prog.prices.sin_alojamiento)}`;
  const v = prog.prices[room];
  if (v) return fmt(v);
  if (v === null) return 'Not available';
  return 'Price on request';
}

// rolls the old value up and out while the new one rises in (transform + opacity only)
function Roll({ value, delay }) {
  const [cur, setCur] = useState(value);
  const [prev, setPrev] = useState(null);
  useEffect(() => {
    if (value === cur) return;
    setPrev(cur);
    setCur(value);
    const t = setTimeout(() => setPrev(null), 520 + delay);
    return () => clearTimeout(t);
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <span className="roll" style={{ '--d': `${delay}ms` }}>
      {prev && <span className="roll__out" aria-hidden="true">{prev}</span>}
      <span className={prev ? 'roll__in' : undefined} key={cur}>{cur}</span>
    </span>
  );
}

export default function Fees() {
  const { book, highlight, setHighlight } = useBooking();
  const [room, setRoom] = useState('individual');
  const [dates, setDates] = useState({});
  const [terms, setTerms] = useState(false);
  const [incId, setIncId] = useState(null);
  const listRef = useRef(null);
  const t = fees.payment_terms;

  useEffect(() => {
    if (!highlight) return;
    const tm = setTimeout(() => setHighlight(''), 2600);
    return () => clearTimeout(tm);
  }, [highlight, setHighlight]);

  return (
    <section id="dates" className="sec fees fit" aria-labelledby="dates-h">
      <div className="wrap fees__wrap">
        <div className="fees__head">
          <h2 id="dates-h" data-split>Dates &amp; fees <span className="accent">2027</span></h2>
          <div className="seg" data-reveal role="radiogroup" aria-label="Room type">
            {rooms.map((r) => (
              <button key={r.id} type="button" role="radio" aria-checked={room === r.id} className={`seg__btn${room === r.id ? ' is-active' : ''}`} onClick={() => setRoom(r.id)}>
                {r.label}
              </button>
            ))}
          </div>
        </div>

        <div className="fees__body">
          <div className="ledger-wrap">
          <ul className="ledger" ref={listRef}>
            {fees.programmes.map((pr, i) => {
              const [name, length] = feeNames[pr.id];
              const chosen = dates[pr.id];
              const price = priceText(pr, room);
              const unavailable = price === 'Not available';
              return (
                <li key={pr.id} className={`row${highlight === pr.id ? ' is-hl' : ''}${incId === pr.id ? ' is-inc' : ''}`} data-reveal onMouseEnter={() => setIncId(pr.id)} onFocus={() => setIncId(pr.id)}>
                  <div className="row__name">
                    <span className="row__title">{name}</span>
                    <span className="row__meta">{pr.style} · {length}</span>
                  </div>
                  <div className="row__dates" role="group" aria-label={`Dates for ${name}`}>
                    {pr.dates.map((d) => (
                      <button
                        key={d}
                        type="button"
                        className={`chip${chosen === d ? ' is-active' : ''}`}
                        aria-pressed={chosen === d}
                        onClick={() => setDates((s) => ({ ...s, [pr.id]: s[pr.id] === d ? '' : d }))}
                      >
                        {d.replace(' 2027', '')}
                      </button>
                    ))}
                  </div>
                  <div className="row__price">
                    <Roll value={price} delay={i * 35} />
                    {pr.prices.sin_alojamiento && <span className="row__note">no accommodation</span>}
                  </div>
                  <button
                    type="button"
                    className="btn btn--ink btn--sm row__cta"
                    disabled={unavailable}
                    aria-label={chosen ? `Book ${name}, ${chosen}` : `Book ${name}`}
                    onClick={() => book({ feeId: pr.id, date: chosen || '', room: pr.prices.sin_alojamiento ? 'sin_alojamiento' : room })}
                  >
                    Book now
                  </button>
                  <p className="row__inc">Includes: {pr.includes}</p>
                </li>
              );
            })}
          </ul>
          {(() => {
            const pr = fees.programmes.find((p) => p.id === incId) || fees.programmes[0];
            return (
              <p className="ledger__inc" aria-hidden="true" data-reveal>
                <span key={pr.id} className="ledger__inc-in"><strong>{feeNames[pr.id][0]}</strong> includes: {pr.includes}</span>
              </p>
            );
          })()}
          </div>

          <FlipCard
            className="terms"
            reveal
            label="Payments and conditions"
            front={
              <>
                <div className="terms__photo" data-clip="down">
                  <img src="/img/mandala.webp" alt="Mandala of marigold flowers and petals" loading="lazy" />
                </div>
                <div className="terms__plate">
                  <p className="terms__big">Book with 400 USD</p>
                  <p className="terms__sub">Deposit to reserve your place, by bank transfer.</p>
                  <p className="terms__hint">Payments &amp; conditions</p>
                </div>
              </>
            }
            back={
              <>
                <h3 className="terms__title">Payments &amp; conditions</h3>
                <ul className="terms__list">
                  <li>{t.deposit}</li>
                  <li>Deposit within 5 working days of confirmation.</li>
                  <li>Full payment no later than 45 days before the start, by bank transfer (+3%).</li>
                  <li>{t.refund[0]}</li>
                  <li>If the course is cancelled for reasons beyond our control, 100% refund.</li>
                </ul>
                <button type="button" className="btn btn--line-light btn--sm" onClick={() => setTerms(true)}>View full conditions</button>
              </>
            }
          />
        </div>
      </div>

      <Dialog open={terms} onClose={() => setTerms(false)} label="Payments, terms and conditions" className="dlg--text">
        <h3 className="dlg__title">Payments &amp; terms and conditions</h3>
        <div className="dlg__block"><h4>Certification</h4><p>{t.certification}</p></div>
        <div className="dlg__block"><h4>Leaving the course</h4><p>{t.abandonment}</p></div>
        <div className="dlg__block"><h4>Medical responsibility</h4><p>{t.medical}</p></div>
        <div className="dlg__block"><h4>Liability for incidents</h4><p>{t.incidents}</p></div>
        <div className="dlg__block"><h4>Booking</h4><p>{t.deposit} The accepted payment method is bank transfer, with a 3% surcharge. {t.deposit_window}</p></div>
        <div className="dlg__block"><h4>Course payment</h4><p>{t.balance}</p></div>
        <div className="dlg__block"><h4>Refund policy</h4>{t.refund.map((r) => <p key={r}>{r}</p>)}</div>
      </Dialog>
    </section>
  );
}
