import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { sanrioStickers } from '../data/characters';
import { ROUTES } from '../app/routes';

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[70svh] max-w-md flex-col items-center justify-center px-4 text-center">
      <img
        src={sanrioStickers.myMelodyCrying}
        alt="My Melody perdida"
        className="h-28 w-28 rounded-2xl border border-[var(--border-strong)] bg-pink-50 object-contain p-2"
      />
      <h1 className="display-heading mt-5 font-display text-4xl font-semibold text-[var(--text-primary)]">
        Este rincón no existe
      </h1>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">
        Pero My Melody te lleva de regreso a nuestro universo sin perderte.
      </p>
      <Link
        to={ROUTES.menu.path}
        className="surface-pill mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--accent-strawberry)] px-6 py-2.5 text-xs font-semibold text-[var(--btn-text)]"
      >
        <Home className="h-3.5 w-3.5" />
        Ir a Nuestro Universo
      </Link>
    </section>
  );
}
