import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';

export interface UnifiedPhoto {
  id: string;
  gridUrl: string;
  fullUrl: string;
  source: 'VSCO @arthur-etzi' | 'Museo de Nosotros' | 'My Melody & Amigos' | 'Álbum Google Photos';
  canToggleMonochrome?: boolean;
  externalUrl?: string;
}

interface GalleryLightboxProps {
  photos: UnifiedPhoto[];
  activeIndex: number | null;
  monochrome: boolean;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function GalleryLightbox({
  photos,
  activeIndex,
  monochrome,
  onClose,
  onChangeIndex,
}: GalleryLightboxProps) {
  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <AnimatePresence>
      {activePhoto && activeIndex !== null && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
        >
          <button
            onClick={onClose}
            aria-label="Cerrar"
            className="absolute right-5 top-5 cursor-pointer rounded-full border border-white/20 bg-white/10 p-2.5 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
            }}
            aria-label="Anterior"
            className="absolute left-3 cursor-pointer rounded-full border border-white/20 bg-white/10 p-2.5 text-white hover:bg-white/20 sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90dvh] max-w-4xl flex-col items-center"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={activePhoto.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                src={activePhoto.fullUrl}
                alt="Fotografía ampliada"
                className={`max-h-[82dvh] max-w-full rounded-sm object-contain shadow-2xl ${
                  activePhoto.canToggleMonochrome && monochrome
                    ? 'grayscale contrast-125'
                    : ''
                }`}
              />
            </AnimatePresence>
            <div className="tabular-nums mt-3 flex items-center gap-4 text-xs text-slate-300">
              <span>
                {activeIndex + 1} / {photos.length} · {activePhoto.source}
              </span>
              {activePhoto.externalUrl && (
                <a
                  href={activePhoto.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-pink-300 underline-offset-4 hover:underline"
                >
                  Ver original <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((activeIndex + 1) % photos.length);
            }}
            aria-label="Siguiente"
            className="absolute right-3 cursor-pointer rounded-full border border-white/20 bg-white/10 p-2.5 text-white hover:bg-white/20 sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
