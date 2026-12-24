import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Heart, ShieldCheck } from 'lucide-react';
import { BackLink } from '../components/ui/BackLink';
import { BreathingPacer } from '../components/refugio/BreathingPacer';
import { SanrioComfortWidget } from '../components/refugio/SanrioComfortWidget';
import { refugioCards, refugioCoreTruths, refugioQualities } from '../data/refugio';
import { sanrioStickers } from '../data/characters';

const leftAffirmations = [
  'Eres una excelente persona',
  'Estoy muy orgulloso de ti',
  'Tu esfuerzo vale muchísimo',
  'Nunca estás sola, mi amor',
  'Mereces todo lo bonito',
];

const rightAffirmations = [
  'Todo va a estar bien',
  'Eres fuerte y brillante',
  'Eres buena hija y gran hermana',
  'Tu voz siempre trae calma',
  'Te amo en todas tus versiones',
];

export default function RefugioPage() {
  const [activeId, setActiveId] = useState<string>(refugioCards[0].id);
  const activeCard = refugioCards.find((c) => c.id === activeId) ?? refugioCards[0];

  return (
    <section className="mx-auto max-w-5xl px-4 py-10" aria-labelledby="refugio-title">
      <BackLink />

      <div className="surface-card mt-6 bg-[var(--bg-elevated-strong)] p-7 backdrop-blur-xl sm:p-10">
        <span className="surface-pill inline-flex items-center gap-2 rounded-full bg-[var(--accent-strawberry-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--accent-strawberry)]">
          <ShieldCheck className="h-3.5 w-3.5" />
          Tu Refugio · Lo que te he enseñado siempre
        </span>

        <h2
          id="refugio-title"
          className="display-heading mt-5 font-display text-4xl font-semibold leading-tight text-[var(--text-primary)] sm:text-5xl"
        >
          Sin importar lo que pase,{' '}
          <span className="italic text-[var(--accent-strawberry)]">todo va a estar bien.</span>
          <br />
          Tú eres buena, mi amor.
        </h2>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {refugioCoreTruths.map((truth) => (
            <div
              key={truth}
              className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-strawberry)]" />
              <span>{truth}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="surface-card mt-8 bg-[var(--bg-elevated-strong)] p-6 text-center backdrop-blur-xl sm:p-8">
        <h3 className="display-heading font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
          Todo esto es verdad sobre ti
        </h3>
        <div className="mt-6 grid items-center gap-4 md:grid-cols-3">
          <div className="flex flex-col gap-2.5">
            {leftAffirmations.map((text) => (
              <div
                key={text}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--accent-strawberry-soft)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)]"
              >
                {text}
              </div>
            ))}
          </div>

          <div className="mx-auto flex flex-col items-center py-2">
            <img
              src={sanrioStickers.myMelodyHappy}
              alt="My Melody abrazando tu corazón"
              className="h-36 w-36 rounded-2xl border border-[var(--border-strong)] object-cover"
            />
            <span className="mt-2 font-display text-lg italic text-[var(--accent-strawberry)]">
              Mi niña valiente
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            {rightAffirmations.map((text) => (
              <div
                key={text}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--accent-strawberry-soft)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)]"
              >
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-sm font-semibold text-[var(--text-secondary)]">
          Elige lo que necesitas escuchar de mí ahorita:
        </h3>

        <div className="mt-3 flex flex-wrap gap-2">
          {refugioCards.map((card) => {
            const selected = card.id === activeCard.id;
            return (
              <button
                key={card.id}
                onClick={() => setActiveId(card.id)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold ${
                  selected
                    ? 'surface-pill bg-[var(--accent-strawberry)] text-[var(--btn-text)]'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-elevated-strong)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {card.moodLabel}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={activeCard.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="surface-card mt-5 bg-[var(--bg-elevated-strong)] p-7 backdrop-blur-xl sm:p-10"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
              <h4 className="display-heading font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                {activeCard.headline}
              </h4>
              <span className="tabular-nums rounded-full border border-[var(--border-subtle)] px-3 py-1 text-[11px] text-[var(--text-muted)]">
                {activeCard.date}
              </span>
            </div>

            <blockquote className="mt-5 rounded-xl border border-[var(--border-strong)] bg-[var(--accent-strawberry-soft)] px-5 py-3.5 font-display text-lg italic text-[var(--text-primary)] sm:text-xl">
              “{activeCard.highlight}”
            </blockquote>

            <div className="mt-6 max-w-[65ch] space-y-4 font-display text-xl leading-relaxed text-[var(--text-primary)] sm:text-2xl">
              {activeCard.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <p className="mt-7 text-right font-display text-lg italic text-[var(--accent-strawberry)]">
              Siempre de tu lado, <strong className="not-italic">Arturo</strong>
            </p>
          </motion.article>
        </AnimatePresence>
      </div>

      <div className="mt-8">
        <SanrioComfortWidget />
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <BreathingPacer />
        </div>

        <div className="surface-card bg-[var(--bg-elevated-strong)] p-6 backdrop-blur-md lg:col-span-7">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-strawberry)]">
            <Heart className="h-4 w-4" />
            Tus cualidades que me enamoraron (23/08, 2:59 AM)
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {refugioQualities.map((q) => (
              <span
                key={q}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1.5 font-display text-base italic text-[var(--text-primary)]"
              >
                {q}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
