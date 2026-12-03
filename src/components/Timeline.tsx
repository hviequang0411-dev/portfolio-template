import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, Terminal, Rocket } from 'lucide-react';
import type { TimelineItem } from '../types';

interface TimelineProps {
  items: TimelineItem[];
}

export const Timeline: React.FC<TimelineProps> = ({ items }) => {
  const prefersReducedMotion = useReducedMotion();

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'edu':
        return <GraduationCap className="h-4 w-4" />;
      case 'tech':
        return <Terminal className="h-4 w-4" />;
      case 'goal':
      default:
        return <Rocket className="h-4 w-4" />;
    }
  };

  return (
    <div className="relative border-l-2 border-slate-200 dark:border-[#233554] ml-4 md:ml-6 space-y-10 py-2">
      {items.map((item, idx) => (
        <motion.div
          key={item.id}
          initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4, delay: prefersReducedMotion ? 0 : idx * 0.08 }}
          className="relative pl-8 md:pl-10 group"
        >
          {/* Node Icon Indicator */}
          <div className="absolute -left-[17px] top-2 flex items-center justify-center w-8 h-8 rounded-full bg-white dark:bg-[#0A192F] border-2 border-[#0D9488] dark:border-[#64FFDA] text-[#0D9488] dark:text-[#64FFDA] group-hover:bg-[#0D9488] dark:group-hover:bg-[#64FFDA] group-hover:text-white dark:group-hover:text-[#0A192F] transition-all duration-200 shadow-sm">
            {getTypeIcon(item.type)}
          </div>

          {/* Timeline Card */}
          <div className="glass-card p-6 space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-lg sm:text-xl font-bold text-[#0A192F] dark:text-[#E6F1FF] font-heading">
                {item.title}
              </h3>
              <span className="text-xs font-mono font-semibold px-3 py-1 rounded bg-[#0D9488]/10 dark:bg-[#64FFDA]/10 text-[#0D9488] dark:text-[#64FFDA] border border-[#0D9488]/25 dark:border-[#64FFDA]/25 w-fit">
                {item.date}
              </span>
            </div>

            <h4 className="text-xs sm:text-sm font-mono font-medium text-[#0D9488] dark:text-[#64FFDA]">
              {item.subtitle}
            </h4>

            <p className="text-sm text-[#475569] dark:text-[#A8B2D1] leading-relaxed">
              {item.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default Timeline;
