'use client';
import { useEffect, useRef, useState } from 'react';
import { fees, rooms, feeNames } from '@/data/content';
import { useBooking } from './Booking';
import FlipCard from './FlipCard';
import Dialog from './Dialog';

// source style: 1.400 USD
const fmt = (n) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} USD`;

export function priceText(prog, room) {
  if (prog.prices.sin_alojamiento) return `${fmt(prog.prices.sin_alojamiento)}`;
  const v = prog.prices[room];
  if (v) return fmt(v);
  if (v === null) return 'No disponible';
  return 'Consultar precio';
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
    <section id="fechas" className="sec fees fit" aria-labelledby="fechas-h">
      <div className="wrap fees__wrap">
        <div className="fees__head" data-reveal>
          <h2 id="fechas-h">Fechas y tarifas <span className="accent">2027</span></h2>
          <div className="seg" role="radiogroup" aria-label="Tipo de habitación">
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
              const unavailable = price === 'No disponible';
              return (
                <li key={pr.id} className={`row${highlight === pr.id ? ' is-hl' : ''}${incId === pr.id ? ' is-inc' : ''}`} data-reveal onMouseEnter={() => setIncId(pr.id)} onFocus={() => setIncId(pr.id)}>
                  <div className="row__name">
                    <span className="row__title">{name}</span>
                    <span className="row__meta">{pr.style} · {length}</span>
                  </div>
                  <div className="row__dates" role="group" aria-label={`Fechas de ${name}`}>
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
                    {pr.prices.sin_alojamiento && <span className="row__note">sin alojamiento</span>}
                  </div>
                  <button
                    type="button"
                    className="btn btn--ink btn--sm row__cta"
                    disabled={unavailable}
                    aria-label={chosen ? `Reservar ${name}, ${chosen}` : `Reservar ${name}`}
                    onClick={() => book({ feeId: pr.id, date: chosen || '', room: pr.prices.sin_alojamiento ? 'sin_alojamiento' : room })}
                  >
                    Reservar
                  </button>
                  <p className="row__inc">Incluye: {pr.includes}</p>
                </li>
              );
            })}
          </ul>
          {(() => {
            const pr = fees.programmes.find((p) => p.id === incId) || fees.programmes[0];
            return (
              <p className="ledger__inc" aria-hidden="true">
                <span key={pr.id} className="ledger__inc-in"><strong>{feeNames[pr.id][0]}</strong> incluye: {pr.includes}</span>
              </p>
            );
          })()}
          </div>

          <FlipCard
            className="terms"
            label="Pagos y condiciones"
            front={
              <>
                <div className="terms__photo" data-clip>
                  <img src="/img/mandala.webp" alt="Mandala de flores de caléndula y pétalos" loading="lazy" />
                </div>
                <div className="terms__plate">
                  <p className="terms__big">Reserva con 400 USD</p>
                  <p className="terms__sub">Depósito para reservar tu plaza, por transferencia bancaria.</p>
                  <p className="terms__hint">Pagos y condiciones</p>
                </div>
              </>
            }
            back={
              <>
                <h3 className="terms__title">Pagos y condiciones</h3>
                <ul className="terms__list">
                  <li>{t.deposit}</li>
                  <li>Depósito dentro de los 5 días hábiles tras la confirmación.</li>
                  <li>Pago total como máximo 45 días antes del inicio, por transferencia bancaria (+3 %).</li>
                  <li>{t.refund[0]}</li>
                  <li>Si el curso se cancela por razones ajenas a nuestra voluntad, reembolso del 100 %.</li>
                </ul>
                <button type="button" className="btn btn--line-light btn--sm" onClick={() => setTerms(true)}>Ver condiciones completas</button>
              </>
            }
          />
        </div>
      </div>

      <Dialog open={terms} onClose={() => setTerms(false)} label="Pagos y términos y condiciones" className="dlg--text">
        <h3 className="dlg__title">Pagos &amp; Términos y condiciones</h3>
        <div className="dlg__block"><h4>Certificación</h4><p>{t.certification}</p></div>
        <div className="dlg__block"><h4>Abandono del Curso</h4><p>{t.abandonment}</p></div>
        <div className="dlg__block"><h4>Responsabilidad Médica</h4><p>{t.medical}</p></div>
        <div className="dlg__block"><h4>Responsabilidad de Incidentes</h4><p>{t.incidents}</p></div>
        <div className="dlg__block"><h4>Reserva</h4><p>{t.deposit} Los métodos de pago aceptados son transferencia bancaria con un suplemento del 3 %. {t.deposit_window}</p></div>
        <div className="dlg__block"><h4>Pago del Curso</h4><p>{t.balance}</p></div>
        <div className="dlg__block"><h4>Política de Reembolso</h4>{t.refund.map((r) => <p key={r}>{r}</p>)}</div>
      </Dialog>
    </section>
  );
}
