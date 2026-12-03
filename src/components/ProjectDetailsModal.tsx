import React, { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  X,
  ArrowUpRight,
  Cpu,
  Database,
  ShieldAlert,
  Lightbulb,
  Layers,
  Workflow,
  CheckCircle2,
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import type { Project } from '../types';

interface ProjectDetailsModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailsModal: React.FC<ProjectDetailsModalProps> = ({ project, onClose }) => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const arch = project.architectureDetails;
  const previewImage =
    project.id === 'opcbs-hospital-booking'
      ? '/images/opcbs-preview.jpg'
      : project.id === 'interview-management'
      ? '/images/hero-developer-workspace.jpg'
      : project.id === 'vehicle-warehouse'
      ? '/images/microservices-diagram.jpg'
      : null;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        className="fixed inset-0 z-50 overflow-y-auto bg-[#020C1B]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0"
          onClick={onClose}
        />

        <motion.div
          initial={prefersReducedMotion ? false : { scale: 0.97, opacity: 0, y: 12 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.97, opacity: 0, y: 12 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
          className="relative z-10 w-full max-w-4xl bg-white dark:bg-[#112240] border border-slate-200 dark:border-[#233554] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-[#233554] bg-slate-50 dark:bg-[#0A192F]">
            <div className="flex items-center gap-2.5">
              <span className="p-1.5 rounded bg-[#0D9488]/10 dark:bg-[#64FFDA]/10 text-[#0D9488] dark:text-[#64FFDA] border border-[#0D9488]/25 dark:border-[#64FFDA]/25">
                <Workflow className="h-4 w-4" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#0D9488] dark:text-[#64FFDA] font-semibold">
                Case Study // Problem → Architecture → Outcome
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-500 dark:text-[#8892B0] hover:text-[#0A192F] dark:hover:text-[#E6F1FF] hover:bg-slate-200/70 dark:hover:bg-[#1D3461] transition-colors cursor-pointer"
              aria-label="Close case study dialog"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="overflow-y-auto p-6 sm:p-8 space-y-7 text-[#1E293B] dark:text-[#CCD6F6]">
            <div className="space-y-2.5">
              <h2
                id="case-study-title"
                className="text-2xl sm:text-3xl font-bold font-heading tracking-tight text-[#0A192F] dark:text-[#E6F1FF]"
              >
                {project.title}
              </h2>
              <p className="text-sm sm:text-base text-[#475569] dark:text-[#A8B2D1] leading-relaxed">
                {project.longDescription || project.description}
              </p>
            </div>

            {previewImage && (
              <div className="rounded-lg overflow-hidden border border-slate-200 dark:border-[#233554] bg-[#0A192F] aspect-[16/9]">
                <img
                  src={previewImage}
                  alt={project.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            )}

            {/* Stage 1: Problem */}
            {arch && (
              <div className="p-5 sm:p-6 rounded-lg bg-slate-50 dark:bg-[#0A192F] border border-slate-200 dark:border-[#233554] space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#64FFDA]">
                  <ShieldAlert className="h-4 w-4" />
                  <span>01. The Engineering Problem</span>
                </div>
                <ul className="space-y-2.5">
                  {arch.challenges.map((c, i) => (
                    <li
                      key={i}
                      className="text-xs sm:text-sm text-[#334155] dark:text-[#CCD6F6] flex items-start gap-2.5 leading-relaxed"
                    >
                      <span className="text-[#0D9488] dark:text-[#64FFDA] font-mono font-bold shrink-0">
                        0{i + 1}.
                      </span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Stage 2: Architecture & Database */}
            {arch && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 rounded-lg bg-slate-50 dark:bg-[#0A192F] border border-slate-200 dark:border-[#233554] space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#64FFDA]">
                      <Cpu className="h-4 w-4" />
                      <span>02A. System Architecture</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#475569] dark:text-[#A8B2D1] leading-relaxed">
                      {arch.architectureType}
                    </p>
                  </div>

                  <div className="p-5 rounded-lg bg-slate-50 dark:bg-[#0A192F] border border-slate-200 dark:border-[#233554] space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#64FFDA]">
                      <Database className="h-4 w-4" />
                      <span>02B. Database Design &amp; Indexing</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#475569] dark:text-[#A8B2D1] leading-relaxed">
                      {arch.databaseDesign}
                    </p>
                  </div>
                </div>

                {arch.workflow && arch.workflow.length > 0 && (
                  <div className="p-5 sm:p-6 rounded-lg bg-slate-50 dark:bg-[#0A192F] border border-slate-200 dark:border-[#233554] space-y-4">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#0A192F] dark:text-[#E6F1FF]">
                      <Layers className="h-4 w-4 text-[#0D9488] dark:text-[#64FFDA]" />
                      <span>Request &amp; Transactional Outbox Execution Flow</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {arch.workflow.map((item) => (
                        <div
                          key={item.step}
                          className="p-3.5 rounded-lg bg-white dark:bg-[#112240] border border-slate-200 dark:border-[#233554] space-y-1"
                        >
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-[#0D9488]/10 dark:bg-[#64FFDA]/10 text-[#0D9488] dark:text-[#64FFDA] font-mono text-[11px] font-bold">
                              STEP 0{item.step}
                            </span>
                            <h4 className="text-xs sm:text-sm font-bold text-[#0A192F] dark:text-[#E6F1FF]">
                              {item.title}
                            </h4>
                          </div>
                          <p className="text-xs text-[#475569] dark:text-[#8892B0] leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Stage 3: Measurable Outcome */}
            <div className="p-5 sm:p-6 rounded-lg bg-slate-50 dark:bg-[#0A192F] border border-[#0D9488]/30 dark:border-[#64FFDA]/30 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#64FFDA]">
                <Lightbulb className="h-4 w-4" />
                <span>03. Measurable Outcomes &amp; Capabilities</span>
              </div>

              {arch && (
                <ul className="space-y-2.5">
                  {arch.solutions.map((s, i) => (
                    <li
                      key={i}
                      className="text-xs sm:text-sm text-[#334155] dark:text-[#CCD6F6] flex items-start gap-2.5 leading-relaxed"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#0D9488] dark:text-[#64FFDA] shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="pt-3 border-t border-slate-200 dark:border-[#233554]">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] dark:text-[#8892B0] block mb-2">
                  Core Features Shipped
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="text-xs text-[#475569] dark:text-[#A8B2D1] flex items-start gap-2"
                    >
                      <span className="text-[#0D9488] dark:text-[#64FFDA]">▹</span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-200 dark:border-[#233554]">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2.5 py-1 rounded bg-[#0D9488]/10 dark:bg-[#64FFDA]/10 text-[#0D9488] dark:text-[#64FFDA] border border-[#0D9488]/20 dark:border-[#64FFDA]/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-100 dark:bg-[#0A192F] hover:border-[#0D9488] dark:hover:border-[#64FFDA] text-[#0A192F] dark:text-[#CCD6F6] text-xs font-mono font-semibold rounded transition-colors border border-slate-200 dark:border-[#233554]"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>Source Code</span>
                </a>

                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#0D9488] hover:bg-[#0F766E] dark:bg-[#64FFDA] dark:hover:bg-[#52E8C4] text-white dark:text-[#0A192F] text-xs font-mono font-semibold rounded transition-colors"
                  >
                    <span>Open Live Demo</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProjectDetailsModal;
