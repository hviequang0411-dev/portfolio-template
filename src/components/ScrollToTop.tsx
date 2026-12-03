import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export const ScrollToTop: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;

      if (totalScroll > 0) {
        setScrollProgress((currentScroll / totalScroll) * 100);
      }

      setIsVisible(currentScroll > 280);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.7, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.7, y: 16 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: 'easeOut' }}
          className="fixed bottom-20 sm:bottom-22 right-5 sm:right-6 xl:right-16 z-50"
        >
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top of page"
            title={`Scroll to top (${Math.round(scrollProgress)}%)`}
            className="relative flex items-center justify-center w-11 h-11 rounded-xl backdrop-blur-xl bg-white/90 dark:bg-[#112240]/90 text-slate-700 dark:text-[#CCD6F6] hover:text-[#0D9488] dark:hover:text-[#64FFDA] border border-slate-200 dark:border-[#233554] hover:border-[#0D9488]/60 dark:hover:border-[#64FFDA]/60 shadow-lg shadow-[#020C1B]/10 dark:shadow-[#020C1B]/60 transition-all duration-200 group cursor-pointer active:scale-95"
          >
            <svg
              className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none p-1"
              viewBox="0 0 44 44"
            >
              <circle
                cx="22"
                cy="22"
                r={radius}
                className="stroke-slate-200 dark:stroke-[#233554]"
                strokeWidth="2.5"
                fill="none"
              />
              <circle
                cx="22"
                cy="22"
                r={radius}
                className="stroke-[#0D9488] dark:stroke-[#64FFDA] transition-all duration-150"
                strokeWidth="2.5"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            <ArrowUp className="h-4 w-4 group-hover:-translate-y-0.5 transition-transform duration-200 relative z-10" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;
