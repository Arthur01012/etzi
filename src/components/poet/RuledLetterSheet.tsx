import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Flower2, MailOpen, RotateCcw } from 'lucide-react';

interface RuledLetterSheetProps {
  badge: string;
  lines: string[];
  sheetKey: string;
  showResetToMain: boolean;
  onResetToMain: () => void;
}

export function RuledLetterSheet({
  badge,
  lines,
  sheetKey,
  showResetToMain,
  onResetToMain,
}: RuledLetterSheetProps) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [replayCount, setReplayCount] = useState(0);

  useEffect(() => {
    setVisibleLines(0);
    let idx = 0;
    const timer = window.setInterval(() => {
      idx += 1;
      setVisibleLines(idx);
      if (idx >= lines.length) window.clearInterval(timer);
    }, 220);
    return () => window.clearInterval(timer);
  }, [sheetKey, replayCount, lines.length]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
      className="ruled-letter-paper relative mx-auto max-w-2xl px-7 pb-9 pt-10 sm:px-11"
    >
      <div className="washi-tape mx-auto -mt-13 mb-6 h-6 w-40 rounded-sm" aria-hidden="true" />

      <Flower2
        className="absolute right-5 top-8 h-5 w-5 text-[#d94873]/45"
        aria-hidden="true"
      />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#e5c7cf] pb-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#c93b68]">
          <MailOpen className="h-3.5 w-3.5" />
          {badge}
        </span>
        <div className="flex items-center gap-2">
          {showResetToMain && (
            <button
              onClick={onResetToMain}
              className="cursor-pointer rounded-full border border-[#c93b68]/30 bg-pink-100 px-3 py-0.5 text-xs font-semibold text-[#2b1820]"
            >
              Volver a la carta principal
            </button>
          )}
          <button
            onClick={() => setReplayCount((c) => c + 1)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#c93b68]/35 bg-[#ffdbe6] px-3 py-0.5 text-xs font-semibold text-[#2b1820]"
          >
            <RotateCcw className="h-3 w-3" />
            Leer otra vez
          </button>
        </div>
      </div>

      <div className="max-w-[65ch] space-y-1">
        {lines.map((line, index) => {
          const isFirst = index === 0;
          const isLast = index === lines.length - 1;
          const shown = index < visibleLines;
          return (
            <motion.p
              key={`${sheetKey}-${index}`}
              initial={{ opacity: 0, y: 4 }}
              animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 4 }}
              transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
              className={`ruled-letter-line font-display ${
                isFirst
                  ? 'text-2xl font-semibold text-[#c93b68] sm:text-3xl'
                  : isLast
                    ? 'pt-2 text-right text-xl font-semibold italic text-[#96223b]'
                    : 'text-xl text-[#2b1820] sm:text-2xl'
              }`}
            >
              {line}
            </motion.p>
          );
        })}
      </div>
    </motion.article>
  );
}
