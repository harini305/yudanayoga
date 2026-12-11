export const metadata = { title: 'Page not found · Udana Yoga en Español' };

export default function NotFound() {
  return (
    <main className="nf">
      <img src="/img/logo.webp" alt="Udana Yoga en Español" width="480" height="222" className="nf__logo" />
      <h1>This page does not exist</h1>
      <p>Everything about our trainings in Bali is on one page.</p>
      <a className="btn btn--gold" href="/">Back to the home page</a>
    </main>
  );
}
