import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { Skill } from '../types';

interface SkillBarProps {
  skill: Skill;
}

export const SkillBar: React.FC<SkillBarProps> = ({ skill }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="mb-5 last:mb-0">
      <div className="flex justify-between items-center mb-2 gap-2">
        <span className="font-medium text-[#1E293B] dark:text-[#CCD6F6] text-sm">
          {skill.name}
        </span>
        <span className="text-xs font-bold font-mono text-[#0D9488] dark:text-[#64FFDA]">
          {skill.level}%
        </span>
      </div>
      <div className="h-2 w-full bg-slate-200 dark:bg-[#0A192F] rounded-full overflow-hidden border border-slate-200/80 dark:border-[#233554]">
        <motion.div
          initial={prefersReducedMotion ? false : { width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.85, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-[#0D9488] to-[#0EA5E9] dark:from-[#64FFDA] dark:to-[#38BDF8] rounded-full"
        />
      </div>
    </div>
  );
};

export default SkillBar;
