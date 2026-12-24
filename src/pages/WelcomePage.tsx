import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';
import { vscoPhotos } from '../data/vscoPhotos';
import { sanrioStickers } from '../data/characters';
import { ROUTES } from '../app/routes';

const pleadingMessages = [
  '¿Segura? Por favor, te va a encantar.',
  'Di que sí por favor… huele a fresas y tiene cartita.',
  'No hagas llorar a My Melody, Castorsita. Dale que sí.',
];

const tallPortrait =
  vscoPhotos.find((p) => p.aspectPadding.startsWith('177') || p.aspectPadding.startsWith('133')) ??
  vscoPhotos[0];
const squarePortraits = vscoPhotos.filter(
  (p) => p.id !== tallPortrait?.id && p.aspectPadding === '100%'
);
const heroPortraits = [tallPortrait, squarePortraits[0], squarePortraits[1]].filter(Boolean);

export default function WelcomePage() {
  const [noClicks, setNoClicks] = useState(0);
  const isPleading = noClicks > 0;
  const yesScale = Math.min(1 + noClicks * 0.11, 1.35);

  return (
    <section
      className="mx-auto flex min-h-[calc(100svh-56px)] max-w-6xl flex-col justify-center px-4 py-8 sm:py-12"
      aria-labelledby="welcome-title"
    >
      <div className="surface-card relative mx-auto mb-12 w-full max-w-2xl bg-[var(--bg-elevated-strong)] p-7 text-center backdrop-blur-xl sm:p-9">
        <div className="washi-tape mx-auto -mt-10 mb-5 h-5 w-32 rounded-sm" aria-hidden="true" />

        <div className="mx-auto flex flex-col items-center">
          <AnimatePresence mode="wait">
            <motion.img
              key={isPleading ? 'crying' : 'happy'}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              src={isPleading ? sanrioStickers.myMelodyCrying : sanrioStickers.myMelodyHappy}
              alt="My Melody dándote la bienvenida"
              className="h-28 w-28 rounded-2xl border border-[var(--border-strong)] bg-pink-50 object-cover sm:h-32 sm:w-32"
            />
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.h1
              key={noClicks}
              id="welcome-title"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              className="display-heading mt-5 font-display text-4xl font-semibold text-[var(--text-primary)] sm:text-5xl"
            >
              {isPleading
                ? pleadingMessages[(noClicks - 1) % pleadingMessages.length]
                : '¿Quieres entrar a tu rinconcito, preciosa?'}
            </motion.h1>
          </AnimatePresence>

          <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[var(--text-secondary)]">
            Donde tu noche oscura en blanco y negro, tus guitarras y tu poesía se encuentran con tu
            lado dulce que huele a fresas.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <motion.div
              animate={{ scale: yesScale }}
              transition={{ type: 'spring', stiffness: 380, damping: 26 }}
            >
              <Link
                to={ROUTES.menu.path}
                className="surface-pill inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--accent-strawberry)] px-7 py-3 text-sm font-semibold text-[var(--btn-text)]"
              >
                {isPleading ? 'Sí, entrar por favor' : 'Sí, por favor'}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            {noClicks < 4 && (
              <button
                onClick={() => setNoClicks((c) => c + 1)}
                className="cursor-pointer rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-2.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                No gracias
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="text-left lg:col-span-6">
          <h2 className="display-heading font-display text-4xl font-semibold leading-tight text-[var(--text-primary)] sm:text-5xl">
            Dos mundos que viven en{' '}
            <span className="italic text-[var(--accent-strawberry)]">Yaretzi Luzcelli</span>
          </h2>
          <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Las cuerdas de <em>Deftones</em>, <em>Nirvana</em> y <em>Måneskin</em>, la melancolía de{' '}
            <em>Mon Laferte</em> y el horizonte de <em>Attack on Titan</em>… abrazando a mi poeta
            amante de los postres, My Melody, Pompompurin con fresas y los gatitos.
          </p>

          <blockquote className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--accent-strawberry-soft)] px-5 py-3.5 font-display text-lg italic text-[var(--text-primary)]">
            “Este mundo a veces es cruel… pero contigo siempre vuelve a ser hermoso.”
          </blockquote>

          <div className="mt-6">
            <Link
              to={ROUTES.refugio.path}
              className="surface-pill inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--bg-elevated-strong)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--accent-strawberry-soft)]"
            >
              <Heart className="h-4 w-4 fill-[var(--accent-crimson)] text-[var(--accent-crimson)]" />
              Ir directo a Tu Refugio (“Eres buena y todo estará bien”)
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="surface-card mx-auto max-w-md bg-[var(--bg-elevated-strong)] p-3.5 backdrop-blur-xl">
            <div className="mb-2.5 flex items-center justify-between px-1 text-[11px] font-medium text-[var(--text-muted)]">
              <span>@arthur-etzi · vsco</span>
              <span>kitties &amp; chocolate cookies</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {heroPortraits[0] && (
                <div className="row-span-2 overflow-hidden rounded-xl bg-black/40">
                  <img
                    src={heroPortraits[0].gridUrl}
                    alt="Retrato VSCO"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                  />
                </div>
              )}
              {heroPortraits[1] && (
                <div className="aspect-square overflow-hidden rounded-xl bg-black/40">
                  <img
                    src={heroPortraits[1].gridUrl}
                    alt="Detalle VSCO"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                  />
                </div>
              )}
              {heroPortraits[2] && (
                <div className="aspect-square overflow-hidden rounded-xl bg-black/40">
                  <img
                    src={heroPortraits[2].gridUrl}
                    alt="Instante VSCO"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
