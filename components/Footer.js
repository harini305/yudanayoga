import { contacts, footerLine } from '@/data/content';
import Icon from './Icons';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__row">
        <a className="footer__logo" href="#inicio" aria-label="Udana Yoga en Español, volver al inicio">
          <img src="/img/logo-light.webp" alt="" width="480" height="222" loading="lazy" />
        </a>
        <p className="footer__line">
          <span className="footer__mantra">{footerLine[0]}</span>
          <span>{footerLine[1]}</span>
        </p>
        <div className="footer__social">
          {contacts.socials.map((s) => (
            <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
              <Icon name={s.id} />
            </a>
          ))}
        </div>
        <p className="footer__copy">© 2027 Udana Yoga en Español</p>
      </div>
    </footer>
  );
}
