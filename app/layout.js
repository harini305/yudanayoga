import localFont from 'next/font/local';
import './globals.css';

// Font 1: Federo, the closest open match to the logo's high-contrast deco wordmark (display face)
const federo = localFont({
  src: [{ path: './fonts/federo-latin-400.woff2', weight: '400', style: 'normal' }],
  variable: '--font-display',
  display: 'swap',
});

// Font 2: Josefin Sans (variable), matching the logo's "EN ESPAÑOL" line (body and UI)
const josefin = localFont({
  src: [{ path: './fonts/josefin-sans-latin-wght-normal.woff2', weight: '100 700', style: 'normal' }],
  variable: '--font-body',
  display: 'swap',
});

export const metadata = {
  title: 'Udana Yoga en Español · Yoga teacher training in Spanish in Bali',
  description:
    'At Udanayogainspanish we offer unique trainings in Bali, in collaboration with Udana Yoga Academy, an internationally recognised and respected school. 100, 200 and 300 hour Hatha & Vinyasa, Sky Flow Yoga and Sound Therapy.',
};

export const viewport = { themeColor: '#FAF5EA' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${federo.variable} ${josefin.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{history.scrollRestoration='manual';if(location.hash)history.replaceState(null,'',location.pathname+location.search);window.scrollTo(0,0);if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-motion');setTimeout(function(){if(!window.__motion)document.documentElement.classList.remove('js-motion')},4000)}}catch(e){}",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
