import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Contrast, ExternalLink, RefreshCw, Sparkles } from 'lucide-react';
import { BackLink } from '../components/ui/BackLink';
import { TiltedCard } from '../components/TiltedCard';
import { GalleryLightbox, type UnifiedPhoto } from '../components/gallery/GalleryLightbox';
import { INSTAGRAM_PROFILE_URL, VSCO_PROFILE_URL, vscoPhotos } from '../data/vscoPhotos';
import { LAST_ALBUM_SYNC, SHARED_ALBUM_URL, sharedAlbumPhotos } from '../data/sharedAlbum';
import { galleryPhotos } from '../data/photos';
import {
  coupleImages,
  myMelodyImages,
  pompompurinImages,
  sanrioStickers,
} from '../data/characters';

gsap.registerPlugin(ScrollTrigger);

type GallerySource = 'all' | 'vsco' | 'memories' | 'characters' | 'shared';

const polaroidRotations = ['-rotate-3', 'rotate-2', '-rotate-2', 'rotate-3', '-rotate-1', 'rotate-2'];

export default function GalleryPage() {
  const [tab, setTab] = useState<GallerySource>('all');
  const [monochrome, setMonochrome] = useState(false);
  const [visibleCount, setVisibleCount] = useState(48);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const masonryRef = useRef<HTMLDivElement>(null);

  const polaroidFavorites = useMemo(
    () =>
      [
        vscoPhotos[0]?.gridUrl,
        `./assets/photos/${encodeURIComponent('she.jpg')}`,
        vscoPhotos[2]?.gridUrl,
        `./assets/photos/${encodeURIComponent(galleryPhotos[0])}`,
        vscoPhotos[8]?.gridUrl,
        `./assets/photos/${encodeURIComponent(galleryPhotos[4])}`,
      ].filter(Boolean),
    []
  );

  const allCharacterPhotos: UnifiedPhoto[] = useMemo(
    () => [
      ...coupleImages.map((url, i) => ({
        id: `couple-${i}`,
        gridUrl: url,
        fullUrl: url,
        source: 'My Melody & Amigos' as const,
      })),
      ...myMelodyImages.map((url, i) => ({
        id: `melody-${i}`,
        gridUrl: url,
        fullUrl: url,
        source: 'My Melody & Amigos' as const,
      })),
      ...pompompurinImages.map((url, i) => ({
        id: `purin-${i}`,
        gridUrl: url,
        fullUrl: url,
        source: 'My Melody & Amigos' as const,
      })),
    ],
    []
  );

  const allPhotos: UnifiedPhoto[] = useMemo(() => {
    const shared: UnifiedPhoto[] = sharedAlbumPhotos.map((p) => ({
      id: `gp-${p.id}`,
      gridUrl: p.gridUrl,
      fullUrl: p.fullUrl,
      source: 'Álbum Google Photos',
      canToggleMonochrome: true,
      externalUrl: SHARED_ALBUM_URL,
    }));

    const vsco: UnifiedPhoto[] = vscoPhotos.map((p) => ({
      id: `vsco-${p.id}`,
      gridUrl: p.gridUrl,
      fullUrl: p.fullUrl,
      source: 'VSCO @arthur-etzi',
      externalUrl: p.vscoUrl,
    }));

    const local: UnifiedPhoto[] = galleryPhotos.map((file, i) => {
      const url = `./assets/photos/${encodeURIComponent(file)}`;
      return {
        id: `local-${i}`,
        gridUrl: url,
        fullUrl: url,
        source: 'Museo de Nosotros',
        canToggleMonochrome: true,
      };
    });

    if (tab === 'vsco') return vsco;
    if (tab === 'memories') return local;
    if (tab === 'characters') return allCharacterPhotos;
    if (tab === 'shared') return shared;

    const merged: UnifiedPhoto[] = [];
    const maxLen = Math.max(vsco.length, shared.length, local.length);
    for (let i = 0; i < maxLen; i++) {
      if (i < vsco.length) merged.push(vsco[i]);
      if (i < shared.length) merged.push(shared[i]);
      if (i < local.length) merged.push(local[i]);
    }
    return merged;
  }, [tab, allCharacterPhotos]);

  const displayedPhotos = useMemo(
    () => allPhotos.slice(0, visibleCount),
    [allPhotos, visibleCount]
  );

  useEffect(() => {
    const container = masonryRef.current;
    if (!container) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tiles = gsap.utils.toArray<HTMLElement>('.vsco-tile');
      const firstBatch = tiles.slice(0, 12);
      const rest = tiles.slice(12);
      gsap.set(rest, { opacity: 1, y: 0 });
      gsap.fromTo(
        firstBatch,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.34,
          stagger: 0.022,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, container);

    return () => ctx.revert();
  }, [tab]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((cur) => (cur === null ? null : (cur + 1) % allPhotos.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((cur) =>
          cur === null ? null : (cur - 1 + allPhotos.length) % allPhotos.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, allPhotos.length]);

  return (
    <section className="mx-auto max-w-5xl px-4 py-10" aria-labelledby="gallery-title">
      <BackLink />

      <header className="mt-6 flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-7 sm:flex-row sm:items-end">
        <div>
          <h2
            id="gallery-title"
            className="display-heading font-display text-4xl font-semibold text-[var(--text-primary)] sm:text-5xl"
          >
            Mis fotos <span className="italic text-[var(--accent-strawberry)]">favoritas</span>
          </h2>
          <p className="mt-2 max-w-[60ch] text-sm italic text-[var(--text-secondary)]">
            “kitties and chocolate cookies” — {sharedAlbumPhotos.length} fotos del álbum compartido
            Etzi, {vscoPhotos.length} de VSCO, {galleryPhotos.length} del Museo Original y toda tu
            colección Sanrio.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={SHARED_ALBUM_URL}
            target="_blank"
            rel="noreferrer"
            className="surface-pill inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-strawberry)] px-4 py-2 text-xs font-semibold text-[var(--btn-text)]"
          >
            Álbum Google Photos
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href={VSCO_PROFILE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated-strong)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
          >
            VSCO
            <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href={INSTAGRAM_PROFILE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated-strong)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
          >
            @arthur.etzi
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </header>

      <div className="surface-card mt-8 bg-[var(--bg-elevated-strong)] p-6 backdrop-blur-xl sm:p-8">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-strawberry)]">
            <Sparkles className="h-3.5 w-3.5" />
            Polaroids favoritas con My Melody
          </span>
          <img
            src={sanrioStickers.myMelodyHappy}
            alt="My Melody"
            className="h-10 w-10 rounded-full border border-[var(--border-strong)] object-cover"
          />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {polaroidFavorites.map((src, i) => (
            <TiltedCard
              key={i}
              maxTilt={9}
              className={`${polaroidRotations[i % polaroidRotations.length]} rounded-xl border border-[#3a202a]/35 bg-[#ffdce6] p-2 pb-5 shadow-md`}
            >
              <img
                src={src}
                alt={`Polaroid favorita ${i + 1}`}
                loading="lazy"
                className="aspect-square w-full rounded-md object-cover grayscale contrast-125"
              />
            </TiltedCard>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              [
                'all',
                `Muro VSCO (${sharedAlbumPhotos.length + vscoPhotos.length + galleryPhotos.length})`,
              ],
              ['shared', `Álbum Google (${sharedAlbumPhotos.length})`],
              ['vsco', `VSCO (${vscoPhotos.length})`],
              ['memories', `Museo Original (${galleryPhotos.length})`],
              ['characters', `My Melody & Amigos (${allCharacterPhotos.length})`],
            ] as [GallerySource, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => {
                setTab(key);
                setVisibleCount(48);
              }}
              className={`tabular-nums cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                tab === key
                  ? 'surface-pill bg-[var(--accent-strawberry)] text-[var(--btn-text)]'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-elevated-strong)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {tab !== 'characters' && (
            <button
              onClick={() => setMonochrome((v) => !v)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated-strong)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
            >
              <Contrast className="h-3.5 w-3.5 text-[var(--accent-strawberry)]" />
              {monochrome ? 'Revelado VSCO B&N: ON' : 'Color Original'}
            </button>
          )}
          <span className="hidden items-center gap-1 text-[11px] text-[var(--text-muted)] sm:inline-flex">
            <RefreshCw className="h-3 w-3 text-[var(--accent-strawberry)]" />
            {LAST_ALBUM_SYNC}
          </span>
        </div>
      </div>

      <div ref={masonryRef} className="mt-7 columns-2 gap-3.5 space-y-3.5 md:columns-3">
        {displayedPhotos.map((photo, index) => {
          const applyBw = photo.canToggleMonochrome && monochrome;
          return (
            <figure
              key={photo.id}
              onClick={() => setLightboxIdx(index)}
              className="vsco-tile group relative break-inside-avoid cursor-pointer overflow-hidden rounded-sm border border-[var(--border-subtle)] bg-black/20 hover:border-[var(--border-strong)]"
            >
              <img
                src={photo.gridUrl}
                alt={`${photo.source} #${index + 1}`}
                loading="lazy"
                className={`block w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02] ${
                  applyBw ? 'grayscale contrast-125 brightness-95' : ''
                }`}
              />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-3 py-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <span className="text-[10px] font-semibold tracking-wider uppercase text-pink-100">
                  {photo.source}
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {visibleCount < allPhotos.length && (
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => setVisibleCount((c) => c + 48)}
            className="surface-pill tabular-nums cursor-pointer rounded-full bg-[var(--accent-strawberry)] px-7 py-3 text-xs font-semibold text-[var(--btn-text)]"
          >
            Cargar más fotos ({allPhotos.length - visibleCount} restantes)
          </button>
        </div>
      )}

      <GalleryLightbox
        photos={allPhotos}
        activeIndex={lightboxIdx}
        monochrome={monochrome}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(next) => setLightboxIdx(next)}
      />
    </section>
  );
}
