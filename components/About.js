import { about } from '@/data/content';
import FlipCard from './FlipCard';

export default function About() {
  return (
    <section id="nosotros" className="sec about fit" aria-labelledby="nosotros-h">
      <div className="wrap about__grid">
        <div className="about__text">
          <h2 id="nosotros-h" data-reveal>
            {about.title[0]}
            <span className="accent">{about.title[1]}</span>
          </h2>
          <p className="lead" data-reveal>{about.intro}</p>
          <ul className="ticks" data-reveal>
            {about.special.map((s) => <li key={s}>{s}</li>)}
          </ul>
          <p className="about__story" data-reveal>{about.story}</p>
          <div className="about__badges" data-reveal>
            <img src="/img/badge-rys.webp" alt="Yoga Alliance RYS 200" width="240" height="240" loading="lazy" />
            <img src="/img/badge-yacep.webp" alt="Yoga Alliance YACEP" width="200" height="200" loading="lazy" />
            <span>{about.badges}</span>
          </div>
        </div>

        <div className="team">
          {about.teachers.map((t) => (
            <FlipCard
              key={t.id}
              className="tcard"
              label={t.name}
              front={
                <>
                  <div className="tcard__photo almond" data-clip>
                    <img src={t.img} alt={`Retrato de ${t.name}`} loading="lazy" />
                  </div>
                  <div className="tcard__txt">
                    <h3 className="tcard__name">{t.name}</h3>
                    <p className="tcard__role">{t.role}</p>
                    <p className="tcard__creds">{t.creds}</p>
                    <span className="tcard__hint" aria-hidden="true">Conoce su historia</span>
                  </div>
                </>
              }
              back={
                <>
                  <h3 className="tcard__name">{t.name}</h3>
                  {t.bio.map((b) => <p key={b} className="tcard__bio">{b}</p>)}
                  <a className="btn btn--gold btn--sm" href="#contacto">Reservar tu plaza</a>
                </>
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
