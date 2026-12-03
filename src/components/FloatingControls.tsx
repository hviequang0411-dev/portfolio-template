import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SoundToggle } from './SoundToggle';
import { ThemeToggle } from './ThemeToggle';

export const FloatingControls: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.35, delay: prefersReducedMotion ? 0 : 0.15 }}
      className="fixed bottom-5 sm:bottom-6 right-5 sm:right-6 xl:right-16 z-50 flex items-center"
    >
      <div className="relative flex items-center gap-1.5 p-1.5 rounded-xl backdrop-blur-xl bg-white/90 dark:bg-[#112240]/90 border border-slate-200 dark:border-[#233554] shadow-lg shadow-[#020C1B]/10 dark:shadow-[#020C1B]/60 hover:border-[#0D9488]/50 dark:hover:border-[#64FFDA]/45 transition-all duration-300">
        <SoundToggle />
        <div className="h-5 w-px bg-slate-200 dark:bg-[#233554] mx-0.5" />
        <ThemeToggle />
      </div>
    </motion.div>
  );
};

export default FloatingControls;
