'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { usePathname } from 'next/navigation';

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  return (
    <motion.main
      key={pathname}
      className="min-h-screen"
      initial={{ opacity: 0, x: reduceMotion ? 0 : '8vw' }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: reduceMotion ? 0.15 : 0.45, ease: 'easeInOut' }}
    >
      {children}
    </motion.main>
  );
}
