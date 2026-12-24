import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { sanrioStickers } from '../../data/characters';

const friends = [
  {
    id: 'melody',
    name: 'My Melody',
    img: sanrioStickers.myMelodyCrying,
    bg: 'bg-[#ffd6e8] text-[#7a1940] border-[#b8426f]',
    message:
      'Está bien llorar cuando el día pesa demasiado. Eres mucho más fuerte y buena de lo que crees, y aquí estoy abrazándote hasta que pase.',
  },
  {
    id: 'cinnamoroll',
    name: 'Cinnamoroll',
    img: sanrioStickers.cinnamorollHappy,
    bg: 'bg-[#d8f3ff] text-[#0b4f7a] border-[#3d98cc]',
    message:
      'Sigue adelante poquito a poco. Cada desvelada y cada paso te acercan a tus sueños. Yo creo en ti con todo mi corazón.',
  },
  {
    id: 'purin',
    name: 'Pompompurin Fresa',
    img: sanrioStickers.purinStrawberrySticker,
    bg: 'bg-[#fff2cc] text-[#6b410d] border-[#c48d3a]',
    message:
      'Receta de emergencia: respira hondo, toma agüita, pide unas fresas con chocolate o galletitas y recuerda que Arturo te ama infinito.',
  },
];

export function SanrioComfortWidget() {
  const [selectedId, setSelectedId] = useState(friends[0].id);
  const selected = friends.find((f) => f.id === selectedId) ?? friends[0];

  return (
    <div className="surface-card bg-[var(--bg-elevated-strong)] p-7 text-center backdrop-blur-xl">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--accent-strawberry-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-strawberry)]">
        <Sparkles className="h-3.5 w-3.5" />
        ¿Cómo estuvo tu día?
      </span>
      <h3 className="display-heading mt-3 font-display text-3xl font-semibold text-[var(--text-primary)]">
        Toca a My Melody, Cinnamoroll o Pompompurin
      </h3>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-5">
        {friends.map((friend) => {
          const active = selected.id === friend.id;
          return (
            <button
              key={friend.id}
              onClick={() => setSelectedId(friend.id)}
              className={`cursor-pointer rounded-2xl border bg-white p-3 ${
                active
                  ? 'border-[var(--accent-strawberry)] ring-2 ring-[var(--accent-strawberry)]/40'
                  : 'border-white/40 opacity-85 hover:opacity-100'
              }`}
            >
              <img
                src={friend.img}
                alt={friend.name}
                className="h-24 w-24 object-contain sm:h-28 sm:w-28"
              />
              <span className="mt-1.5 block text-xs font-semibold text-slate-800">
                {friend.name}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mx-auto mt-6 min-h-[76px] max-w-xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className={`rounded-2xl border p-4 text-sm font-medium ${selected.bg}`}
          >
            {selected.message}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
