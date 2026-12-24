import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { BackLink } from '../components/ui/BackLink';
import { BlurText } from '../components/BlurText';
import { LetterScanner } from '../components/poet/LetterScanner';
import { RuledLetterSheet } from '../components/poet/RuledLetterSheet';
import { aotEpigraph, poemsCollection, type PoemEntry } from '../data/poems';

type AuthorFilter = 'all' | 'Yaretzi Luzcelli' | 'Arturo';

const mainLetterLines = [
  'Para mi Castorsita, mi poeta favorita…',
  'Contigo los días tienen otra música y las noches dejaron de sentirse frías.',
  'Me encanta cómo podemos pasar horas hablando sin parar acerca de cosas completamente random hasta de nuestros sueños más profundos.',
  'Amo tus dos mundos: esa mirada oscura, poética y melancólica que se pierde en las canciones… y esa ternura tuya que huele a fresas y postres.',
  'Gracias por ser mi calma, por escribir con el alma abierta y por dejarme amarte en cada una de tus versiones.',
  'Quiero seguir juntando momentos contigo, más allá de todas las murallas, hasta que nuestra vida se parezca a todo lo que soñamos.',
  'Siempre tuyo, Arturo',
];

export default function PoetPage() {
  const [scanned, setScanned] = useState(false);
  const [selectedPoem, setSelectedPoem] = useState<PoemEntry | null>(null);
  const [filter, setFilter] = useState<AuthorFilter>('all');

  const linesToRender = selectedPoem
    ? [
        `${selectedPoem.title} (${selectedPoem.date})`,
        ...selectedPoem.stanzas.flatMap((s) => s.split('\n')),
        `— ${selectedPoem.author}`,
      ]
    : mainLetterLines;

  const visiblePoems = poemsCollection.filter(
    (p) => filter === 'all' || p.author === filter
  );

  return (
    <section className="mx-auto max-w-4xl px-4 py-10" aria-labelledby="poet-title">
      <BackLink />

      <h2
        id="poet-title"
        className="display-heading mt-6 font-display text-4xl font-semibold text-[var(--text-primary)] sm:text-5xl"
      >
        <BlurText text="Una cartita para" />{' '}
        <span className="italic text-[var(--accent-strawberry)]">
          <BlurText text="mi poeta" delayStep={0.07} />
        </span>
      </h2>

      <div className="mt-10">
        {!scanned ? (
          <LetterScanner onUnlock={() => setScanned(true)} />
        ) : (
          <RuledLetterSheet
            badge={selectedPoem ? selectedPoem.tag : 'Cartita · Lugar Seguro'}
            lines={linesToRender}
            sheetKey={selectedPoem?.id ?? 'main'}
            showResetToMain={Boolean(selectedPoem)}
            onResetToMain={() => setSelectedPoem(null)}
          />
        )}
      </div>

      <div className="surface-card mt-12 bg-[var(--bg-elevated-strong)] p-6 backdrop-blur-xl sm:p-8">
        <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[var(--accent-strawberry)]">
          <Sparkles className="h-3.5 w-3.5" />
          Te dedico esto mi niña · tus dos mitades
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5">
            <span className="text-xs font-semibold text-[var(--accent-crimson)]">
              Más allá de las murallas (AoT)
            </span>
            <p className="mt-2 font-display text-xl italic leading-relaxed text-[var(--text-primary)]">
              {aotEpigraph.quote}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              {aotEpigraph.sub}
            </p>
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5">
            <span className="text-xs font-semibold text-[var(--accent-strawberry)]">
              Tu lado que huele a fresas
            </span>
            <p className="mt-2 font-display text-xl italic leading-relaxed text-[var(--text-primary)]">
              “A My Melody le gustan las fresas y tú eres mi fresa, mi amor: llenas de color y
              tranquilidad mi vida.”
            </p>
            <p className="mt-2 text-xs text-[var(--text-secondary)]">
              — Yaretzi Luzcelli, 11 de septiembre de 2026
            </p>
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-3">
        <h3 className="display-heading font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
          Antología rescatada de nuestro chat
        </h3>
        <div className="flex flex-wrap gap-2">
          {(['all', 'Yaretzi Luzcelli', 'Arturo'] as AuthorFilter[]).map((mode) => (
            <button
              key={mode}
              onClick={() => setFilter(mode)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                filter === mode
                  ? 'surface-pill bg-[var(--accent-strawberry)] text-[var(--btn-text)]'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-elevated-strong)] text-[var(--text-secondary)]'
              }`}
            >
              {mode === 'all' ? 'Todos' : mode === 'Yaretzi Luzcelli' ? 'De mi poeta (Luz)' : 'De Arturo'}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 space-y-6">
        {visiblePoems.map((poem) => (
          <article
            key={poem.id}
            className="surface-card bg-[var(--bg-elevated-strong)] p-7 backdrop-blur-md sm:p-9"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--accent-strawberry-soft)] px-3 py-0.5 text-[11px] font-semibold text-[var(--accent-strawberry)]">
                {poem.tag}
              </span>
              <span className="tabular-nums text-xs text-[var(--text-muted)]">{poem.date}</span>
            </div>

            <h4 className="display-heading mt-3 font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
              <BlurText text={poem.title} delayStep={0.04} />
            </h4>
            <p className="text-xs italic text-[var(--text-secondary)]">{poem.subtitle}</p>

            <div className="mt-5 max-w-[65ch] space-y-4 font-display text-lg leading-relaxed whitespace-pre-line text-[var(--text-primary)] sm:text-xl">
              {poem.stanzas.map((stanza, idx) => (
                <p key={idx}>{stanza}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
              <button
                onClick={() => {
                  setScanned(true);
                  setSelectedPoem(poem);
                  window.scrollTo({ top: 100, behavior: 'smooth' });
                }}
                className="cursor-pointer rounded-full border border-[var(--border-strong)] bg-[var(--accent-strawberry-soft)] px-4 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--accent-strawberry)] hover:text-[var(--btn-text)]"
              >
                Abrir en la hoja rayada
              </button>
              <span className="text-xs font-semibold text-[var(--accent-strawberry)]">
                — {poem.author}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
