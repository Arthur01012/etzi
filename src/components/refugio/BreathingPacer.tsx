import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Wind } from 'lucide-react';

type BreathPhase =
  | 'Inhala suave (4s)'
  | 'Sostén el aire (4s)'
  | 'Suelta despacio (6s)';

export function BreathingPacer() {
  const [breathing, setBreathing] = useState(false);
  const [breathPhase, setBreathPhase] = useState<BreathPhase>('Inhala suave (4s)');

  useEffect(() => {
    if (!breathing) return;
    let active = true;
    let holdTimer: number | undefined;
    let exhaleTimer: number | undefined;

    const runCycle = () => {
      if (!active) return;
      setBreathPhase('Inhala suave (4s)');
      holdTimer = window.setTimeout(() => {
        if (!active) return;
        setBreathPhase('Sostén el aire (4s)');
        exhaleTimer = window.setTimeout(() => {
          if (!active) return;
          setBreathPhase('Suelta despacio (6s)');
        }, 4000);
      }, 4000);
    };

    runCycle();
    const interval = window.setInterval(runCycle, 14000);

    return () => {
      active = false;
      window.clearInterval(interval);
      if (holdTimer) window.clearTimeout(holdTimer);
      if (exhaleTimer) window.clearTimeout(exhaleTimer);
    };
  }, [breathing]);

  const targetScale = !breathing
    ? 1
    : breathPhase === 'Suelta despacio (6s)'
      ? 0.88
      : 1.24;

  return (
    <div className="surface-card flex flex-col items-center justify-between bg-[var(--bg-elevated-strong)] p-6 text-center backdrop-blur-md">
      <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-strawberry)]">
        <Wind className="h-4 w-4" />
        Respira conmigo (4-4-6)
      </div>

      <div className="my-6 flex h-36 w-36 items-center justify-center">
        <motion.div
          animate={{ scale: targetScale }}
          transition={{
            duration: breathing ? (breathPhase === 'Suelta despacio (6s)' ? 6 : 4) : 0.35,
            ease: 'easeInOut',
          }}
          className="flex h-28 w-28 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--accent-strawberry-soft)] px-3 text-xs font-semibold text-[var(--text-primary)] will-change-transform"
        >
          {breathing ? breathPhase : 'Lista cuando quieras'}
        </motion.div>
      </div>

      <button
        onClick={() => setBreathing((b) => !b)}
        className="surface-pill cursor-pointer rounded-full bg-[var(--accent-strawberry)] px-5 py-2 text-xs font-semibold text-[var(--btn-text)]"
      >
        {breathing ? 'Detener pausa' : 'Iniciar respiración'}
      </button>
    </div>
  );
}
