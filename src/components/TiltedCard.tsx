import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

interface TiltedCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

const SPRING_CONFIG = { stiffness: 280, damping: 24, mass: 0.45 };

export function TiltedCard({ children, className = '', maxTilt = 9 }: TiltedCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const springX = useSpring(x, SPRING_CONFIG);
  const springY = useSpring(y, SPRING_CONFIG);

  const rotateX = useTransform(springY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(springX, [0, 1], [-maxTilt, maxTilt]);
  const scaleRaw = useMotionValue(1);
  const scale = useSpring(scaleRaw, SPRING_CONFIG);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
    scaleRaw.set(1.035);
  };

  const handlePointerLeave = () => {
    x.set(0.5);
    y.set(0.5);
    scaleRaw.set(1);
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        rotateX,
        rotateY,
        scale,
        transformPerspective: 750,
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
