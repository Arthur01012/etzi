import { motion } from 'framer-motion';

export function PageLoader() {
  return (
    <div
      className="flex min-h-[55svh] items-center justify-center px-4"
      role="status"
      aria-label="Cargando sección"
    >
      <motion.div
        animate={{ opacity: [0.45, 1, 0.45], scale: [0.96, 1.04, 0.96] }}
        transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
        className="flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated-strong)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)]"
      >
        <span className="h-2 w-2 rounded-full bg-[var(--accent-strawberry)]" />
        Cargando…
      </motion.div>
    </div>
  );
}
