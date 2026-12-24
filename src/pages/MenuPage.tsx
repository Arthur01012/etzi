import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Camera,
  Feather,
  HeartHandshake,
  Music2,
  Sparkles,
} from 'lucide-react';
import { BackLink } from '../components/ui/BackLink';
import { sanrioStickers } from '../data/characters';
import { siteConfig } from '../config/site';
import { ROUTES } from '../app/routes';

const secondaryCards = [
  {
    to: ROUTES.poet.path,
    title: 'La Cartita & Mi Poeta',
    subtitle: 'Hoja de libreta rayada con washi tape, tu huella y nuestros poemas de madrugada.',
    meta: 'Carta interactiva · Poesía',
    stamp: sanrioStickers.myMelodyPoet,
    icon: Feather,
  },
  {
    to: ROUTES.music.path,
    title: 'Cuerdas & Melancolía',
    subtitle: 'My Melody sobre nuestras playlists, Deftones, Nirvana, Måneskin, Mon Laferte y tarjetitas 5×5.',
    meta: 'Spotify · Pliegos PDF 5×5',
    stamp: sanrioStickers.myMelodyHappy,
    icon: Music2,
  },
  {
    to: ROUTES.gallery.path,
    title: 'Galería VSCO & Álbum',
    subtitle: 'Las 517 fotos de Google Photos, 59 de VSCO, 33 del Museo Original y 65 imágenes Sanrio.',
    meta: '609 fotos · My Melody',
    stamp: sanrioStickers.myMelodySleepy,
    icon: Camera,
  },
  {
    to: ROUTES.reasons.path,
    title: '1,000 Razones & Fresas',
    subtitle: 'Mil mensajes reales rescatados de nuestro chat, tu olor a fresas y postres favoritos.',
    meta: '1,000 razones · Dulcería',
    stamp: sanrioStickers.purinStrawberryBasket,
    icon: Sparkles,
  },
];

export default function MenuPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10" aria-labelledby="menu-title">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4 text-xs font-medium text-[var(--text-muted)]">
        <BackLink to={ROUTES.welcome.path} label="Portada" />
        <span className="font-semibold text-[var(--text-primary)]">
          {siteConfig.authors.coupleLabel}
        </span>
        <span className="tabular-nums">{siteConfig.authors.messageCountLabel}</span>
      </div>

      <div className="mt-10 text-center">
        <h2
          id="menu-title"
          className="display-heading font-display text-4xl font-semibold text-[var(--text-primary)] sm:text-5xl"
        >
          Nuestro pequeño universo
        </h2>
        <p className="mx-auto mt-3 max-w-[60ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          Guiado por My Melody, entre tus retratos en blanco y negro y tu dulzura con olor a fresas.
        </p>
      </div>

      <Link
        to={ROUTES.refugio.path}
        className="surface-card surface-card-interactive group mt-10 flex w-full cursor-pointer flex-col justify-between bg-[var(--bg-elevated-strong)] p-7 text-left backdrop-blur-xl sm:p-9"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="surface-pill inline-flex items-center gap-2 rounded-full bg-[var(--accent-strawberry-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--accent-strawberry)]">
            <HeartHandshake className="h-3.5 w-3.5" />
            Tu Refugio Seguro · Rincón Sanrio
          </span>
          <img
            src={sanrioStickers.myMelodyHappy}
            alt="My Melody"
            className="h-10 w-10 rounded-full border border-[var(--border-strong)] object-cover"
          />
        </div>

        <div className="mt-5 max-w-[65ch]">
          <h3 className="display-heading font-display text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
            Sin importar lo que pase, vas a estar bien.{' '}
            <em className="text-[var(--accent-strawberry)]">Tú eres buena.</em>
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Tus afirmaciones con My Melody, todo lo que te he dicho cuando dudas de ti, respiración
            guiada y nuestro rincón interactivo de My Melody, Cinnamoroll y Pompompurin.
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between text-xs font-semibold text-[var(--accent-strawberry)]">
          <span>Entrar a tu lugar seguro</span>
          <span className="surface-pill inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent-strawberry)] text-[var(--btn-text)] transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </Link>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        {secondaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.to}
              to={card.to}
              className="surface-card surface-card-interactive group flex cursor-pointer flex-col justify-between bg-[var(--bg-elevated-strong)] p-6 text-left backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
                  <Icon className="h-3.5 w-3.5 text-[var(--accent-strawberry)]" />
                  {card.meta}
                </span>
                <img
                  src={card.stamp}
                  alt=""
                  className="h-9 w-9 rounded-xl border border-[var(--border-strong)] object-cover"
                />
              </div>

              <div className="mt-6">
                <h3 className="display-heading font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {card.subtitle}
                </p>
              </div>

              <div className="mt-6 flex justify-end">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--accent-strawberry-soft)] text-[var(--text-primary)] transition-colors duration-150 group-hover:bg-[var(--accent-strawberry)] group-hover:text-[var(--btn-text)]">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
