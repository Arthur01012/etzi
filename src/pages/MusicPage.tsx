import { FileDown, Guitar, Heart, Music2, Printer } from 'lucide-react';
import { BackLink } from '../components/ui/BackLink';
import { playlists } from '../data/quotes';
import { fragmentFiles } from '../data/photos';
import { sonicArtists } from '../data/universe';
import { sanrioStickers } from '../data/characters';

export default function MusicPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10" aria-labelledby="music-title">
      <BackLink />

      <h2
        id="music-title"
        className="display-heading mt-6 font-display text-4xl font-semibold text-[var(--text-primary)] sm:text-5xl"
      >
        Cuerdas &amp; <span className="italic text-[var(--accent-strawberry)]">Melancolía</span>
      </h2>

      <div className="mt-10 grid items-end gap-6 lg:grid-cols-12">
        <div className="relative pt-12 lg:col-span-7">
          <div className="pointer-events-none absolute -top-1 left-6 z-10 flex items-end gap-2">
            <img
              src={sanrioStickers.myMelodyHappy}
              alt="My Melody escuchando nuestra playlist"
              className="h-16 w-16 rounded-2xl border border-[var(--border-strong)] object-cover"
            />
            <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-[var(--accent-strawberry)] px-3 py-0.5 text-[11px] font-semibold text-[var(--btn-text)]">
              <Music2 className="h-3 w-3" />
              Dale play mi amor
            </span>
          </div>

          <div className="surface-card overflow-hidden bg-[#121212] p-2.5">
            <iframe
              title={playlists[0].title}
              src={playlists[0].src}
              width="100%"
              height="352"
              frameBorder="0"
              allowFullScreen
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="rounded-xl"
            />
          </div>
        </div>

        <div className="surface-card flex h-full flex-col justify-between bg-[var(--bg-elevated-strong)] p-7 backdrop-blur-xl lg:col-span-5">
          <div>
            <span className="text-xs font-semibold text-[var(--accent-strawberry)]">
              Nota musical para ti
            </span>
            <h3 className="display-heading mt-2 font-display text-3xl font-semibold text-[var(--text-primary)]">
              Canciones que suenan a nosotros
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              Desde aquel 4 de junio cuando me dijiste que eras feliz de que yo también escuchara{' '}
              <em>Måneskin</em>, hasta tus tardes escuchando <em>Nirvana</em>, los riffs densos de{' '}
              <em>Deftones</em> y las letras a flor de piel de <em>Mon Laferte</em>.
            </p>
            <p className="mt-3 font-display text-lg italic text-[var(--text-primary)]">
              “Pon tu canción favorita y quédate aquí conmigo un ratito.”
            </p>
          </div>

          <div className="mt-5 flex items-center gap-3 border-t border-[var(--border-subtle)] pt-4">
            <img
              src={sanrioStickers.purinStrawberrySticker}
              alt="Pompompurin"
              className="h-11 w-11 rounded-xl bg-white p-1 object-contain"
            />
            <span className="tabular-nums text-xs text-[var(--text-muted)]">
              2 playlists + {fragmentFiles.length} tarjetitas de letras 5×5 cm
            </span>
          </div>
        </div>
      </div>

      {playlists[1] && (
        <div className="surface-card mt-6 overflow-hidden bg-[#121212] p-2.5">
          <iframe
            title={playlists[1].title}
            src={playlists[1].src}
            width="100%"
            height="352"
            frameBorder="0"
            allowFullScreen
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="rounded-xl"
          />
        </div>
      )}

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {sonicArtists.map((artist) => {
          const isDark = artist.side === 'dark';
          return (
            <article
              key={artist.name}
              className="surface-card bg-[var(--bg-elevated-strong)] p-6 backdrop-blur-md"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--accent-strawberry-soft)] px-3 py-0.5 text-[11px] font-semibold text-[var(--accent-strawberry)]">
                {isDark ? <Guitar className="h-3 w-3" /> : <Heart className="h-3 w-3" />}
                {isDark ? 'Guitarras & Noche' : 'Melancolía Poética'}
              </span>
              <h3 className="display-heading mt-3 font-display text-3xl font-semibold text-[var(--text-primary)]">
                {artist.name}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[var(--accent-strawberry)]">
                {artist.vibe}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {artist.note}
              </p>
            </article>
          );
        })}
      </div>

      <div className="surface-card mt-12 bg-[var(--bg-elevated-strong)] p-7 backdrop-blur-xl">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-strawberry)]">
              <Printer className="h-3.5 w-3.5" />
              Pliegos 5×5 cm (300 DPI)
            </span>
            <h3 className="display-heading mt-1 font-display text-3xl font-semibold text-[var(--text-primary)]">
              Nuestras {fragmentFiles.length} tarjetitas de canciones
            </h3>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Colección completa lista para ver aquí o descargar en su PDF imprimible de 3×4
              tarjetas por hoja carta.
            </p>
          </div>

          <a
            href="./assets/songs/impresion_canciones_5x5.pdf"
            target="_blank"
            rel="noreferrer"
            className="surface-pill inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--accent-strawberry)] px-5 py-2.5 text-xs font-semibold text-[var(--btn-text)]"
          >
            <FileDown className="h-4 w-4" />
            Abrir PDF Imprimible 5×5
          </a>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {fragmentFiles.map((file) => (
            <figure
              key={file}
              className="overflow-hidden rounded-xl border border-dashed border-[var(--border-strong)] bg-white p-1"
            >
              <img
                src={`./assets/music/fragments/${encodeURIComponent(file)}`}
                alt="Tarjetita 5x5 de canción"
                loading="lazy"
                className="aspect-square h-full w-full rounded-lg object-cover transition-transform duration-300 ease-out hover:scale-[1.03]"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
