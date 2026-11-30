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
        className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          className="fixed inset-0"
          onClick={onClose}
        />

        <motion.div
          initial={prefersReducedMotion ? false : { scale: 0.97, opacity: 0, y: 12 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.97, opacity: 0, y: 12 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
          className="relative z-10 w-full max-w-4xl bg-[#F6F3EC] dark:bg-[#181715] border border-[#171614]/15 dark:border-[#F5F2EB]/15 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Editorial Top Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#171614]/10 dark:border-[#F5F2EB]/10 bg-[#EFECE4] dark:bg-[#141311]">
            <div className="flex items-center gap-2.5">
              <span className="p-1.5 rounded-lg bg-[#FF5A36]/15 text-[#FF5A36] border border-[#FF5A36]/30">
                <Workflow className="h-4 w-4" />
              </span>
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF5A36] font-semibold block">
                  CASE STUDY // VẤN ĐỀ → TÔI ĐÃ LÀM GÌ → KẾT QUẢ
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#767167] dark:text-[#B8B2A6] hover:text-[#171614] dark:hover:text-[#F5F2EB] hover:bg-[#171614]/10 dark:hover:bg-[#F5F2EB]/10 transition-colors cursor-pointer"
              aria-label="Close case study dialog"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Scrollable Case Study Content */}
          <div className="overflow-y-auto p-6 sm:p-8 space-y-8 text-[#171614] dark:text-[#F5F2EB]">
            {/* Title & Overview */}
            <div className="space-y-3">
              <h2
                id="case-study-title"
                className="text-2xl sm:text-3xl font-bold font-heading tracking-tight"
              >
                {project.title}
              </h2>
              <p className="text-sm sm:text-base text-[#4A4740] dark:text-[#B8B2A6] leading-relaxed">
                {project.longDescription || project.description}
              </p>
            </div>

            {/* Real Visual Preview Banner */}
            {previewImage && (
              <div className="rounded-xl overflow-hidden border border-[#171614]/12 dark:border-[#F5F2EB]/12 bg-[#121210] aspect-[16/9]">
                <img
                  src={previewImage}
                  alt={project.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            )}

            {/* ==============================================================
                STAGE 1 // VẤN ĐỀ (THE ENGINEERING PROBLEM)
                ============================================================== */}
            {arch && (
              <div className="p-5 sm:p-6 rounded-xl bg-[#FFFFFF] dark:bg-[#141311] border border-[#171614]/10 dark:border-[#F5F2EB]/10 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#FF5A36]">
                  <ShieldAlert className="h-4 w-4" />
                  <span>01 // Vấn đề cần giải quyết (The Engineering Problem)</span>
                </div>
                <ul className="space-y-2.5">
                  {arch.challenges.map((c, i) => (
                    <li
                      key={i}
                      className="text-xs sm:text-sm text-[#171614] dark:text-[#EAE5DA] flex items-start gap-2.5 leading-relaxed"
                    >
                      <span className="text-[#FF5A36] font-mono font-bold shrink-0">
                        0{i + 1}.
                      </span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* ==============================================================
                STAGE 2 // TÔI ĐÃ LÀM GÌ (WHAT I DIRECTLY BUILT & ARCHITECTURE)
                ============================================================== */}
            {arch && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 rounded-xl bg-[#FFFFFF] dark:bg-[#141311] border border-[#171614]/10 dark:border-[#F5F2EB]/10 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#FF5A36]">
                      <Cpu className="h-4 w-4" />
                      <span>02A // Kiến trúc hệ thống tôi xây dựng</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#4A4740] dark:text-[#B8B2A6] leading-relaxed">
                      {arch.architectureType}
                    </p>
                  </div>

                  <div className="p-5 rounded-xl bg-[#FFFFFF] dark:bg-[#141311] border border-[#171614]/10 dark:border-[#F5F2EB]/10 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#FF5A36]">
                      <Database className="h-4 w-4" />
                      <span>02B // Thiết kế &amp; Tối ưu Cơ sở dữ liệu</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#4A4740] dark:text-[#B8B2A6] leading-relaxed">
                      {arch.databaseDesign}
                    </p>
                  </div>
                </div>

                {/* Step-by-Step Execution Flow */}
                {arch.workflow && arch.workflow.length > 0 && (
                  <div className="p-5 sm:p-6 rounded-xl bg-[#FFFFFF] dark:bg-[#141311] border border-[#171614]/10 dark:border-[#F5F2EB]/10 space-y-4">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#171614] dark:text-[#F5F2EB]">
                      <Layers className="h-4 w-4 text-[#FF5A36]" />
                      <span>Luồng xử lý Request &amp; Transactional Outbox</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {arch.workflow.map((item) => (
                        <div
                          key={item.step}
                          className="p-3.5 rounded-lg bg-[#F6F3EC] dark:bg-[#181715] border border-[#171614]/10 dark:border-[#F5F2EB]/10 space-y-1"
                        >
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-[#FF5A36]/15 text-[#FF5A36] font-mono text-[11px] font-bold">
                              STEP 0{item.step}
                            </span>
                            <h4 className="text-xs sm:text-sm font-bold">
                              {item.title}
                            </h4>
                          </div>
                          <p className="text-xs text-[#4A4740] dark:text-[#B8B2A6] leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ==============================================================
                STAGE 3 // KẾT QUẢ (OUTCOME & MEASURABLE IMPACT)
                ============================================================== */}
            <div className="p-5 sm:p-6 rounded-xl bg-[#FFFFFF] dark:bg-[#141311] border border-emerald-500/25 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                <Lightbulb className="h-4 w-4" />
                <span>03 // Kết quả đạt được (Outcome &amp; Solutions Delivered)</span>
              </div>

              {arch && (
                <ul className="space-y-2.5">
                  {arch.solutions.map((s, i) => (
                    <li
                      key={i}
                      className="text-xs sm:text-sm text-[#171614] dark:text-[#EAE5DA] flex items-start gap-2.5 leading-relaxed"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="pt-3 border-t border-[#171614]/10 dark:border-[#F5F2EB]/10">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#767167] dark:text-[#857F74] block mb-2">
                  Core Capabilities Shipped
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="text-xs text-[#4A4740] dark:text-[#B8B2A6] flex items-start gap-2"
                    >
                      <span className="text-[#FF5A36] font-bold">•</span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Tech Stack & Action Links */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#171614]/10 dark:border-[#F5F2EB]/10">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#EFECE4] dark:bg-[#141311] text-[#171614] dark:text-[#EAE5DA] border border-[#171614]/12 dark:border-[#F5F2EB]/12"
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
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#EFECE4] dark:bg-[#141311] hover:border-[#FF5A36] text-[#171614] dark:text-[#F5F2EB] text-xs font-mono font-semibold rounded-xl transition-colors border border-[#171614]/15 dark:border-[#F5F2EB]/15"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>Source Code</span>
                </a>

                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#FF5A36] hover:bg-[#E84825] text-[#F5F2EB] text-xs font-mono font-semibold rounded-xl transition-colors shadow-sm"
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
