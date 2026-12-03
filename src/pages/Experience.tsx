import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  Calendar,
  GraduationCap,
  Award,
  Sparkles,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { DatabaseStatusBadge } from '../components/DatabaseStatusBadge';
import { FALLBACK_EXPERIENCES, FALLBACK_EDUCATIONS } from '../data/portfolioFallbackData';
import { getExperiences, type DataSource } from '../services/portfolioApi';
import type { Experience as ExperienceType, EducationItem } from '../types';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export const Experience: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [experiences, setExperiences] = useState<ExperienceType[]>(FALLBACK_EXPERIENCES);
  const [educationHistory, setEducationHistory] = useState<EducationItem[]>(FALLBACK_EDUCATIONS);
  const [dataSource, setDataSource] = useState<DataSource>('fallback');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'tabbed' | 'all'>('tabbed');

  useEffect(() => {
    let mounted = true;
    getExperiences().then(({ experiences: expData, educations: eduData, source }) => {
      if (mounted) {
        setExperiences(expData);
        setEducationHistory(eduData);
        setDataSource(source);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const activeExp = experiences[selectedIdx] || experiences[0];

  const getShortLabel = (exp: ExperienceType) => {
    switch (exp.id) {
      case 'backend-team-lead':
        return 'OPCBS Capstone';
      case 'academic-internship':
        return 'Interview Portal';
      case 'academic-labs':
        return 'CS Academic Labs';
      case 'freelance-exp':
        return 'Freelance & Web';
      default:
        return exp.role;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-14 sm:px-6 lg:px-8 space-y-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-slate-200 dark:border-[#233554]">
        <div className="space-y-3 max-w-2xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0D9488] dark:text-[#64FFDA]">
              03. Experience &amp; Education
            </span>
            <DatabaseStatusBadge source={dataSource} />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0A192F] dark:text-[#E6F1FF] tracking-tight font-heading">
            Where I&apos;ve Built &amp; Worked
          </h1>
          <p className="text-sm sm:text-base text-[#475569] dark:text-[#8892B0] leading-relaxed">
            Hands-on software engineering across agile capstone teams, backend API coursework internships, core Java labs, and freelance web delivery.
          </p>
        </div>

        {/* View Switcher */}
        <div className="inline-flex p-1 rounded-lg bg-slate-100 dark:bg-[#112240] border border-slate-200 dark:border-[#233554] self-start sm:self-end">
          <button
            type="button"
            onClick={() => setViewMode('tabbed')}
            className={`px-3 py-1.5 rounded text-xs font-mono font-semibold transition-colors cursor-pointer ${
              viewMode === 'tabbed'
                ? 'bg-[#0D9488] dark:bg-[#64FFDA] text-white dark:text-[#0A192F]'
                : 'text-[#475569] dark:text-[#A8B2D1]'
            }`}
          >
            Interactive Tabs
          </button>
          <button
            type="button"
            onClick={() => setViewMode('all')}
            className={`px-3 py-1.5 rounded text-xs font-mono font-semibold transition-colors cursor-pointer ${
              viewMode === 'all'
                ? 'bg-[#0D9488] dark:bg-[#64FFDA] text-white dark:text-[#0A192F]'
                : 'text-[#475569] dark:text-[#A8B2D1]'
            }`}
          >
            Full Timeline ({experiences.length})
          </button>
        </div>
      </div>

      {/* SECTION 1: WORK & ENGINEERING EXPERIENCE */}
      {viewMode === 'tabbed' && activeExp ? (
        /* Brittany Chiang Signature Vertical Tabbed Experience Selector */
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          {/* Vertical Tab Rail (Desktop) / Horizontal Scroll Tabs (Mobile) */}
          <div
            role="tablist"
            aria-label="Experience roles"
            className="md:col-span-4 flex md:flex-col overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-l border-slate-200 dark:border-[#233554]"
          >
            {experiences.map((exp, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={exp.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedIdx(idx)}
                  className={`relative px-4 py-3 text-left font-mono text-xs sm:text-[13px] whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-[#0D9488] dark:text-[#64FFDA] bg-[#0D9488]/8 dark:bg-[#112240] font-semibold'
                      : 'text-[#64748B] dark:text-[#8892B0] hover:text-[#0D9488] dark:hover:text-[#64FFDA] hover:bg-slate-100/70 dark:hover:bg-[#112240]/60'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : 'activeExpTab'}
                      className="absolute bottom-0 left-0 right-0 h-0.5 md:right-auto md:top-0 md:bottom-0 md:w-0.5 md:h-auto bg-[#0D9488] dark:bg-[#64FFDA]"
                    />
                  )}
                  <span>{getShortLabel(exp)}</span>
                </button>
              );
            })}
          </div>

          {/* Active Experience Detail Panel */}
          <div className="md:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeExp.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
                className="glass-card p-6 sm:p-8 space-y-6"
              >
                <div className="space-y-1.5">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#0A192F] dark:text-[#E6F1FF] font-heading">
                    {activeExp.role}{' '}
                    <span className="text-[#0D9488] dark:text-[#64FFDA]">
                      @ {activeExp.company}
                    </span>
                  </h2>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#64748B] dark:text-[#8892B0]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#0D9488] dark:text-[#64FFDA]" />
                      {activeExp.duration}
                    </span>
                    {activeExp.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#0D9488] dark:text-[#64FFDA]" />
                        {activeExp.location}
                      </span>
                    )}
                  </div>
                </div>

                {/* Highlights Box */}
                {activeExp.highlights && activeExp.highlights.length > 0 && (
                  <div className="p-4 rounded-lg bg-[#0D9488]/6 dark:bg-[#64FFDA]/6 border border-[#0D9488]/25 dark:border-[#64FFDA]/25 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#64FFDA]">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Key Highlights &amp; Impact</span>
                    </div>
                    <ul className="space-y-1.5">
                      {activeExp.highlights.map((h, i) => (
                        <li
                          key={i}
                          className="text-xs sm:text-sm text-[#334155] dark:text-[#CCD6F6] flex items-start gap-2"
                        >
                          <span className="text-[#0D9488] dark:text-[#64FFDA]">▹</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Responsibilities */}
                <ul className="space-y-3">
                  {activeExp.description.map((bullet, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-[#475569] dark:text-[#A8B2D1] leading-relaxed"
                    >
                      <span className="text-[#0D9488] dark:text-[#64FFDA] mt-0.5 shrink-0">▹</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack */}
                {activeExp.technologies && activeExp.technologies.length > 0 && (
                  <div className="pt-4 border-t border-slate-200 dark:border-[#233554] flex flex-wrap gap-1.5">
                    {activeExp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2.5 py-1 rounded bg-[#0D9488]/10 dark:bg-[#64FFDA]/10 text-[#0D9488] dark:text-[#64FFDA] border border-[#0D9488]/20 dark:border-[#64FFDA]/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      ) : (
        /* Full Timeline View */
        <section className="max-w-4xl mx-auto space-y-6">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.4, delay: prefersReducedMotion ? 0 : idx * 0.06 }}
              className="glass-card p-6 sm:p-8 space-y-5"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-lg bg-[#0D9488]/10 dark:bg-[#64FFDA]/10 border border-[#0D9488]/25 dark:border-[#64FFDA]/25 text-[#0D9488] dark:text-[#64FFDA] shrink-0">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0A192F] dark:text-[#E6F1FF] font-heading">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-mono font-medium text-[#0D9488] dark:text-[#64FFDA]">
                      {exp.company} {exp.location && `• ${exp.location}`}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded bg-slate-100 dark:bg-[#0A192F] text-[#475569] dark:text-[#A8B2D1] border border-slate-200 dark:border-[#233554] shrink-0">
                  <Calendar className="h-3.5 w-3.5 text-[#0D9488] dark:text-[#64FFDA]" />
                  {exp.duration}
                </span>
              </div>

              {exp.highlights && exp.highlights.length > 0 && (
                <div className="p-4 rounded-lg bg-[#0D9488]/6 dark:bg-[#64FFDA]/6 border border-[#0D9488]/25 dark:border-[#64FFDA]/25 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#64FFDA]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Key Highlights</span>
                  </div>
                  {exp.highlights.map((h, i) => (
                    <div key={i} className="text-xs sm:text-sm text-[#334155] dark:text-[#CCD6F6] flex items-start gap-2">
                      <span className="text-[#0D9488] dark:text-[#64FFDA]">▹</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              )}

              <ul className="space-y-2">
                {exp.description.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[#475569] dark:text-[#A8B2D1]">
                    <span className="text-[#0D9488] dark:text-[#64FFDA] mt-0.5">▹</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {exp.technologies && (
                <div className="pt-3 border-t border-slate-200 dark:border-[#233554] flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-[#0D9488]/10 dark:bg-[#64FFDA]/10 text-[#0D9488] dark:text-[#64FFDA] border border-[#0D9488]/20 dark:border-[#64FFDA]/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </section>
      )}

      {/* SECTION 2: EDUCATION & ACADEMIC STANDING */}
      <section className="space-y-8 pt-4">
        <h2 className="numbered-heading">
          <span className="font-mono text-lg sm:text-xl font-normal text-[#0D9488] dark:text-[#64FFDA]">
            02.
          </span>
          <span>Education &amp; Academic Standing</span>
        </h2>

        <div className="space-y-6">
          {educationHistory.map((edu) => (
            <div key={edu.id} className="glass-card p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-[#0D9488]/10 dark:bg-[#64FFDA]/10 border border-[#0D9488]/25 dark:border-[#64FFDA]/25 text-[#0D9488] dark:text-[#64FFDA] shrink-0">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#0A192F] dark:text-[#E6F1FF] font-heading">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-mono text-[#0D9488] dark:text-[#64FFDA] mt-0.5">
                      {edu.institution} {edu.location && `• ${edu.location}`}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded bg-slate-100 dark:bg-[#0A192F] text-[#475569] dark:text-[#A8B2D1] border border-slate-200 dark:border-[#233554] shrink-0">
                  <Calendar className="h-3.5 w-3.5 text-[#0D9488] dark:text-[#64FFDA]" />
                  {edu.duration}
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {edu.gpa && (
                  <span className="mint-pill">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>GPA: {edu.gpa}</span>
                  </span>
                )}
                {edu.honors && (
                  <span className="mint-pill">
                    <Award className="h-3.5 w-3.5" />
                    <span>{edu.honors}</span>
                  </span>
                )}
              </div>

              <div className="space-y-2.5">
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#8892B0] block">
                  Core Academic Coursework
                </span>
                <div className="flex flex-wrap gap-2">
                  {edu.keyCourses.map((course) => (
                    <span
                      key={course}
                      className="text-xs font-mono px-3 py-1 rounded bg-slate-100 dark:bg-[#0A192F] text-[#334155] dark:text-[#CCD6F6] border border-slate-200 dark:border-[#233554]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              {edu.achievements && (
                <div className="pt-4 border-t border-slate-200 dark:border-[#233554] space-y-2">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#8892B0] block">
                    Academic Highlights
                  </span>
                  <ul className="space-y-2">
                    {edu.achievements.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-[#475569] dark:text-[#A8B2D1]">
                        <span className="text-[#0D9488] dark:text-[#64FFDA]">▹</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Experience;
