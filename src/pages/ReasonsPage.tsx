import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Search, Shuffle } from 'lucide-react';
import { BackLink } from '../components/ui/BackLink';
import { featuredQuotes } from '../data/quotes';
import { chatReasons, type ReasonAuthor, type ReasonCategory } from '../data/reasons';
import { sweetEssence } from '../data/universe';
import { sanrioStickers } from '../data/characters';

type AuthorFilter = 'all' | ReasonAuthor;
type CategoryFilter = 'all' | ReasonCategory;

const categoryLabels: Record<CategoryFilter, string> = {
  all: 'Todas las temáticas',
  amor: 'Amor diario',
  poesia: 'Poesía & Luna',
  futuro: 'Futuro & Familia',
  calma: 'Calma & Refugio',
};

export default function ReasonsPage() {
  const [authorFilter, setAuthorFilter] = useState<AuthorFilter>('all');
  const [catFilter, setCatFilter] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(60);
  const [randomIndex, setRandomIndex] = useState<number | null>(null);

  const indexedReasons = useMemo(
    () =>
      chatReasons.map(([author, date, text, category], idx) => ({
        number: idx + 1,
        author,
        date,
        text,
        category,
      })),
    []
  );

  const filteredReasons = useMemo(() => {
    const q = query.trim().toLowerCase();
    return indexedReasons.filter((item) => {
      const matchesAuthor = authorFilter === 'all' || item.author === authorFilter;
      const matchesCat = catFilter === 'all' || item.category === catFilter;
      const matchesQuery =
        !q ||
        item.text.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.date.toLowerCase().includes(q) ||
        String(item.number) === q;
      return matchesAuthor && matchesCat && matchesQuery;
    });
  }, [indexedReasons, authorFilter, catFilter, query]);

  const displayedReasons = filteredReasons.slice(0, visibleCount);

  return (
    <section className="mx-auto max-w-5xl px-4 py-10" aria-labelledby="reasons-title">
      <BackLink />

      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2
            id="reasons-title"
            className="display-heading font-display text-4xl font-semibold text-[var(--text-primary)] sm:text-5xl"
          >
            1,000 razones{' '}
            <span className="italic text-[var(--accent-strawberry)]">que viven en nosotros</span>
          </h2>
          <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Mil mensajes reales curados uno por uno de nuestros 346,836 textos, junto a tus postres
            favoritos y tu olor particular a fresas.
          </p>
        </div>

        <img
          src={sanrioStickers.purinStrawberryBasket}
          alt="Pompompurin con canasta de fresas"
          className="h-20 w-20 shrink-0 rounded-2xl border border-[var(--border-strong)] object-cover"
        />
      </div>

      <div className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {sweetEssence.map((item) => (
          <article
            key={item.title}
            className="surface-card bg-[var(--bg-elevated-strong)] p-5 backdrop-blur-md"
          >
            <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--accent-strawberry-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-strawberry)]">
              {item.badge}
            </span>
            <h3 className="display-heading mt-2.5 font-display text-2xl font-semibold text-[var(--text-primary)]">
              {item.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
              {item.detail}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {featuredQuotes.map((item, idx) => (
          <article
            key={idx}
            className="surface-card flex flex-col justify-between bg-[var(--bg-elevated-strong)] p-5 backdrop-blur-md"
          >
            <p className="font-display text-lg italic leading-relaxed text-[var(--text-primary)]">
              {item.text}
            </p>
            <small className="mt-3 text-xs font-semibold text-[var(--accent-strawberry)]">
              {item.author}
            </small>
          </article>
        ))}
      </div>

      <div className="surface-card mt-10 space-y-3 bg-[var(--bg-elevated-strong)] p-5 backdrop-blur-md">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {(['all', 'Arturo', 'Luz'] as AuthorFilter[]).map((mode) => (
              <button
                key={mode}
                onClick={() => {
                  setAuthorFilter(mode);
                  setVisibleCount(60);
                }}
                className={`tabular-nums cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  authorFilter === mode
                    ? 'surface-pill bg-[var(--accent-strawberry)] text-[var(--btn-text)]'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                }`}
              >
                {mode === 'all' ? `Todas (${indexedReasons.length})` : mode}
              </button>
            ))}

            <button
              onClick={() => setRandomIndex(Math.floor(Math.random() * indexedReasons.length))}
              className="surface-pill inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--accent-strawberry-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
            >
              <Shuffle className="h-3.5 w-3.5 text-[var(--accent-strawberry)]" />
              Razón al azar
            </button>
          </div>

          <label className="relative flex items-center">
            <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[var(--text-muted)]" />
            <input
              type="search"
              enterKeyHint="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(60);
              }}
              placeholder="Buscar palabra o número (ej. 777)…"
              className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-2 pl-9 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none sm:w-68"
            />
          </label>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-3">
          {(['all', 'amor', 'poesia', 'futuro', 'calma'] as CategoryFilter[]).map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setCatFilter(cat);
                setVisibleCount(60);
              }}
              className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium ${
                catFilter === cat
                  ? 'border border-[var(--border-strong)] bg-[var(--accent-strawberry-soft)] text-[var(--text-primary)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {categoryLabels[cat]}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {randomIndex !== null && indexedReasons[randomIndex] && (
          <motion.div
            key={randomIndex}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="surface-card mt-5 bg-[var(--accent-strawberry-soft)] p-6 backdrop-blur-md"
          >
            <p className="tabular-nums text-xs font-semibold text-[var(--accent-strawberry)]">
              Razón #{indexedReasons[randomIndex].number} · {indexedReasons[randomIndex].author} (
              {indexedReasons[randomIndex].date})
            </p>
            <p className="mt-2 font-display text-2xl text-[var(--text-primary)]">
              “{indexedReasons[randomIndex].text}”
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="tabular-nums mt-6 text-xs text-[var(--text-muted)]">
        Mostrando {displayedReasons.length} de {filteredReasons.length} razones
      </p>

      {filteredReasons.length === 0 ? (
        <div className="surface-card mt-4 bg-[var(--bg-elevated-strong)] p-8 text-center">
          <p className="font-display text-2xl text-[var(--text-primary)]">
            No encontramos razones con esa búsqueda
          </p>
          <button
            onClick={() => {
              setQuery('');
              setAuthorFilter('all');
              setCatFilter('all');
            }}
            className="mt-3 cursor-pointer text-xs font-semibold text-[var(--accent-strawberry)] underline underline-offset-4"
          >
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className="mt-3 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {displayedReasons.map((item) => {
            const isArturo = item.author === 'Arturo';
            return (
              <article
                key={item.number}
                className="surface-card flex flex-col justify-between bg-[var(--bg-elevated-strong)] p-4"
              >
                <div>
                  <div className="tabular-nums mb-2 flex items-center justify-between text-[11px] font-semibold text-[var(--accent-strawberry)]">
                    <span>#{String(item.number).padStart(4, '0')}</span>
                    <span className="capitalize opacity-80">{item.category}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--text-primary)]">{item.text}</p>
                </div>

                <div className="tabular-nums mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2.5 text-[11px] text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-secondary)]">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isArturo ? 'bg-[var(--accent-crimson)]' : 'bg-[var(--accent-strawberry)]'
                      }`}
                    />
                    {item.author}
                  </span>
                  <span>{item.date}</span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {visibleCount < filteredReasons.length && (
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => setVisibleCount((c) => c + 80)}
            className="surface-pill tabular-nums inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--accent-strawberry)] px-7 py-3 text-xs font-semibold text-[var(--btn-text)]"
          >
            <ChevronDown className="h-4 w-4" />
            Cargar más razones ({filteredReasons.length - visibleCount} restantes)
          </button>
        </div>
      )}
    </section>
  );
}
