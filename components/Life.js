'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { life } from '@/data/content';
import Dialog from './Dialog';

const src = (k) => `/img/${k}.webp`;

/*
  Mosaic re-tile. Purpose: choosing a theme visibly "re-lays" the five photos, so the switch reads as one action.
  Each tile's incoming photo opens with clip-path inset from left to right (0.75s power3.inOut, 70ms stagger),
  after every incoming file has decoded. Reduced motion: an instant swap.
*/
export default function Life() {
  const [theme, setTheme] = useState(0);
  const [shown, setShown] = useState(0);
  const [incoming, setIncoming] = useState(null);
  const [lb, setLb] = useState(-1);
  const grid = useRef(null);
  const busy = useRef(false);

  useEffect(() => {
    if (theme === shown || busy.current) return;
    busy.current = true;
    const target = theme;
    const imgs = life.themes[target].imgs.map(([k]) => {
      const im = new Image();
      im.src = src(k);
      return im.decode().catch(() => {});
    });
    Promise.all(imgs).then(() => setIncoming(target));
  }, [theme, shown]);

  useEffect(() => {
    if (incoming === null) return;
    const layers = grid.current.querySelectorAll('.tile__in');
    const finish = () => {
      setShown(incoming);
      setIncoming(null);
      busy.current = false;
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return finish();
    const tw = gsap.fromTo(
      layers,
      { clipPath: 'inset(0% 100% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, ease: 'power3.inOut', stagger: 0.07, onComplete: finish }
    );
    return () => tw.kill();
  }, [incoming]);

  const cur = life.themes[lb >= 0 ? shown : 0].imgs;
  const step = (d) => setLb((i) => (i + d + cur.length) % cur.length);

  return (
    <section id="life" className="sec life fit" aria-labelledby="life-h">
      <div className="wrap life__grid">
        <div className="life__text">
          <h2 id="life-h" data-split>Student <span className="accent">life</span></h2>
          <p className="lead" data-split="p">{life.lead}</p>
          <div className="themes" data-reveal>
            {life.themes.map((t, i) => (
              <div key={t.id} className={`theme${theme === i ? ' is-open' : ''}`}>
                <h3>
                  <button type="button" aria-expanded={theme === i} aria-controls={`theme-${t.id}`} onClick={() => setTheme(i)}>
                    {t.label}
                  </button>
                </h3>
                <div id={`theme-${t.id}`} className="theme__body" role="region" aria-label={t.label}>
                  <div><p>{t.text}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mosaic" ref={grid}>
          {life.themes[shown].imgs.map(([k, alt], i) => (
            <button key={i} type="button" className={`tile tile--${i}`} data-clip={['up', 'down', 'left', 'up', 'right'][i]} onClick={() => setLb(i)} aria-label={`Enlarge photo: ${alt}`}>
              <img src={src(k)} alt={alt} loading="lazy" />
              {incoming !== null && (
                <img className="tile__in" src={src(life.themes[incoming].imgs[i][0])} alt="" aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
      </div>

      <Dialog open={lb >= 0} onClose={() => setLb(-1)} label="Gallery" className="dlg--photo">
        {lb >= 0 && (
          <div
            className="lb"
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') step(1);
              if (e.key === 'ArrowLeft') step(-1);
            }}
          >
            <img src={src(cur[lb][0])} alt={cur[lb][1]} />
            <div className="lb__bar">
              <button type="button" className="btn btn--line-light btn--sm" onClick={() => step(-1)}>Previous</button>
              <p className="lb__cap">{cur[lb][1]}</p>
              <button type="button" className="btn btn--line-light btn--sm" onClick={() => step(1)}>Next</button>
            </div>
          </div>
        )}
      </Dialog>
    </section>
  );
}
