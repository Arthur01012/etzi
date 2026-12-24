import { motion } from 'framer-motion';

interface BlurTextProps {
  text: string;
  className?: string;
  delayStep?: number;
}

export function BlurText({ text, className = '', delayStep = 0.04 }: BlurTextProps) {
  const words = text.split(' ');

  return (
    <span className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, filter: 'blur(6px)', y: 6 }}
          whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{
            duration: 0.38,
            delay: Math.min(idx * delayStep, 0.32),
            ease: [0.23, 1, 0.32, 1],
          }}
          className="inline-block will-change-[transform,opacity,filter]"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}
