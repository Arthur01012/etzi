import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircleHeart, RotateCw, Sparkles, X } from 'lucide-react';
import { sanrioStickers } from '../data/characters';
import { ROUTES, type RouteMeta } from '../app/routes';

interface MyMelodyGuideProps {
  currentRoute: RouteMeta;
}

const guideTips = [
  {
    pose: sanrioStickers.myMelodyHappy,
    text: 'Si hoy el día estuvo pesado, entra a Tu Refugio para recordar lo buena que eres y respirar conmigo.',
    target: ROUTES.refugio.path,
    cta: 'Ir a Tu Refugio',
  },
  {
    pose: sanrioStickers.myMelodyPoet,
    text: 'Hay una cartita escrita en papel de libreta rayada con washi tape rosa esperando tu huellita.',
    target: ROUTES.poet.path,
    cta: 'Abrir la Cartita',
  },
  {
    pose: sanrioStickers.purinStrawberrySticker,
    text: 'Tienes 1,000 razones reales sacadas de sus conversaciones esperándote para leer una al azar.',
    target: ROUTES.reasons.path,
    cta: 'Ver 1,000 razones',
  },
  {
    pose: sanrioStickers.myMelodySleepy,
    text: 'En la galería viven las 517 fotos de Google Photos, tus 59 de VSCO, las 33 del museo original y 65 imágenes Sanrio.',
    target: ROUTES.gallery.path,
    cta: 'Ver Galería VSCO',
  },
];

export function MyMelodyGuide({ currentRoute }: MyMelodyGuideProps) {
  const [open, setOpen] = useState(false);
  const [tipIndex, setTipIndex] = useState(0);
  const navigate = useNavigate();

  const activeTip = guideTips[tipIndex % guideTips.length];

  return (
    <div
      className="fixed right-4 z-40 flex flex-col items-end gap-2.5"
      style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom))' }}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            key="guide-popover"
            initial={{ opacity: 0, scale: 0.92, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            style={{ transformOrigin: 'bottom right' }}
            className="surface-card w-72 bg-[var(--bg-elevated-strong)] p-4 backdrop-blur-xl sm:w-80"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <motion.img
                  key={activeTip.pose}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                  src={activeTip.pose}
                  alt="My Melody Guía"
                  className="h-11 w-11 rounded-xl border border-[var(--border-strong)] object-cover"
                />
                <div>
                  <p className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-strawberry)]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Guía My Melody
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    {currentRoute.label}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Cerrar guía"
                className="cursor-pointer rounded-full p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <motion.p
              key={activeTip.text}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              className="mt-3 text-xs leading-relaxed text-[var(--text-primary)]"
            >
              {activeTip.text}
            </motion.p>

            <div className="mt-3.5 flex items-center justify-between gap-2">
              <button
                onClick={() => setTipIndex((i) => (i + 1) % guideTips.length)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--border-subtle)] px-3 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <RotateCw className="h-3 w-3" />
                Otro mensaje
              </button>
              <button
                onClick={() => {
                  navigate(activeTip.target);
                  setOpen(false);
                }}
                className="surface-pill cursor-pointer rounded-full bg-[var(--accent-strawberry)] px-3.5 py-1.5 text-[11px] font-semibold text-[var(--btn-text)]"
              >
                {activeTip.cta}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="surface-card surface-card-interactive flex cursor-pointer items-center gap-2 rounded-full bg-[var(--bg-elevated-strong)] py-1.5 pl-1.5 pr-4 backdrop-blur-xl"
      >
        <img
          src={sanrioStickers.myMelodyHappy}
          alt="Abrir guía de My Melody"
          className="h-9 w-9 rounded-full border border-[var(--border-strong)] object-cover"
        />
        <span className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
          <MessageCircleHeart className="h-3.5 w-3.5 text-[var(--accent-strawberry)]" />
          My Melody
        </span>
      </button>
    </div>
  );
}
