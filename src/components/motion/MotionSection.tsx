import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface MotionSectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  delay?: number;
  ariaLabelledBy?: string;
}

export function MotionSection({
  id,
  children,
  className = '',
  delay = 0,
  ariaLabelledBy,
}: MotionSectionProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <section id={id} aria-labelledby={ariaLabelledBy} className={className}>
        {children}
      </section>
    );
  }

  return (
    <motion.section
      id={id}
      aria-labelledby={ariaLabelledBy}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.52,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.section>
  );
}
