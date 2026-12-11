export const metadata = { title: 'Página no encontrada · Udana Yoga en Español' };

export default function NotFound() {
  return (
    <main className="nf">
      <img src="/img/logo.webp" alt="Udana Yoga en Español" width="480" height="222" className="nf__logo" />
      <h1>Esta página no existe</h1>
      <p>Toda la información de nuestras formaciones en Bali está en una sola página.</p>
      <a className="btn btn--gold" href="/">Volver al inicio</a>
    </main>
  );
}
