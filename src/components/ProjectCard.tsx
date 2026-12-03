import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Server, ShieldCheck, Workflow } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import type { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  index?: number;
  layoutVariant?: 'vertical' | 'horizontal';
  onOpenDetails?: (project: Project) => void;
}

const getProjectVisualConfig = (id: string) => {
  switch (id) {
    case 'opcbs-hospital-booking':
      return {
        image: '/images/opcbs-preview.jpg',
        tag: 'MICROSERVICES // OUTBOX',
        metric: '40% Lower Latency',
        subtitle: 'Spring Cloud Gateway • Booking Service • PostgreSQL 3NF',
      };
    case 'interview-management':
      return {
        image: '/images/hero-developer-workspace.jpg',
        tag: 'FULL-STACK // RBAC & JWT',
        metric: '25+ Secured REST APIs',
        subtitle: 'Spring Security (@PreAuthorize) • React SPA • SQL Server',
      };
    case 'vehicle-warehouse':
      return {
        image: '/images/microservices-diagram.jpg',
        tag: 'BACKEND // CONCURRENCY LOCKS',
        metric: 'Row-Level Locking',
        subtitle: 'Multi-Warehouse Stock Audit • Hibernate Cache • MySQL',
      };
    case 'library-management':
    default:
      return {
        image: null,
        tag: 'JAVA CORE & DB // 3NF SCHEMA',
        metric: 'Fine Strategy Engine',
        subtitle: 'Spring Data JPA • Strategy Pattern • Indexed ISBN Lookups',
      };
  }
};

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index = 2,
  layoutVariant = 'vertical',
  onOpenDetails,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const visual = getProjectVisualConfig(project.id);
  const arch = project.architectureDetails;

  const formattedIndex = String(index).padStart(2, '0');
  const problemSummary =
    arch?.challenges?.[0] ||
    'Complex transactional consistency and performance constraints under concurrent multi-user workloads.';
  const solutionSummary =
    arch?.solutions?.[0] ||
    project.features?.[0] ||
    'Engineered a layered Spring Boot architecture with normalized relational schemas.';

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      className={`glass-card group overflow-hidden flex ${
        layoutVariant === 'horizontal' ? 'flex-col lg:flex-row' : 'flex-col'
      } h-full`}
    >
      {/* Visual Preview Frame */}
      <div
        className={`relative overflow-hidden bg-[#0A192F] border-b ${
          layoutVariant === 'horizontal'
            ? 'lg:border-b-0 lg:border-r lg:w-[44%] shrink-0 min-h-[240px]'
            : 'aspect-[16/10] w-full'
        } border-slate-200 dark:border-[#233554]`}
      >
        {visual.image ? (
          <>
            <img
              src={visual.image}
              alt={project.title}
              className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-[#0A192F]/35 group-hover:bg-transparent transition-colors duration-300 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/90 via-transparent to-transparent pointer-events-none" />
          </>
        ) : (
          <div className="w-full h-full p-6 flex flex-col justify-between bg-[#0A192F] text-[#CCD6F6] font-mono text-xs relative overflow-hidden">
            <div className="flex items-center justify-between text-[11px] text-[#8892B0] pb-3 border-b border-[#233554]">
              <span>SCHEMA // 3NF_LIBRARY_REGISTRY.SQL</span>
              <span className="text-[#64FFDA]">@Transactional</span>
            </div>
            <div className="my-4 p-4 rounded-lg bg-[#112240] border border-[#233554] space-y-2 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-[#E6F1FF] font-semibold">FineCalculationStrategy</span>
                <span className="text-[#64FFDA]">ACID Verified</span>
              </div>
              <div className="text-[11px] text-[#A8B2D1] space-y-1">
                <div>▹ Indexed ISBN &amp; Borrower Lookup Tables</div>
                <div>▹ Chunked Pagination for End-of-Day Audits</div>
                <div>▹ Cascade Delete Protections &amp; Triggers</div>
              </div>
            </div>
            <div className="text-[11px] text-[#8892B0]">{visual.subtitle}</div>
          </div>
        )}

        {/* Top Index & Metric Pill */}
        <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
          <span className="px-2.5 py-1 rounded bg-[#0A192F]/90 backdrop-blur-md border border-[#233554] text-[#E6F1FF] font-mono text-[11px] font-semibold">
            {formattedIndex}. {visual.tag}
          </span>
          <span className="px-2.5 py-1 rounded bg-[#64FFDA] text-[#0A192F] font-mono text-[10px] font-bold uppercase tracking-wider">
            {visual.metric}
          </span>
        </div>

        {/* Bottom Subtitle Overlay */}
        {visual.image && (
          <div className="absolute bottom-3 left-4 right-4 pointer-events-none">
            <span className="text-[11px] font-mono text-[#E6F1FF] block truncate">
              {visual.subtitle}
            </span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-6 sm:p-7 flex-grow flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold text-[#0A192F] dark:text-[#E6F1FF] font-heading tracking-tight group-hover:text-[#0D9488] dark:group-hover:text-[#64FFDA] transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-[#475569] dark:text-[#A8B2D1] leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Problem -> Architecture & Outcome Block */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#0A192F]/70 border border-slate-200 dark:border-[#233554] space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#64FFDA] flex items-center gap-1">
                <ShieldCheck className="h-3 w-3" /> Problem
              </span>
              <p className="text-xs text-[#475569] dark:text-[#8892B0] leading-relaxed">
                {problemSummary}
              </p>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#0A192F]/70 border border-slate-200 dark:border-[#233554] space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#64FFDA] flex items-center gap-1">
                <Server className="h-3 w-3" /> Architecture &amp; Outcome
              </span>
              <p className="text-xs text-[#475569] dark:text-[#8892B0] leading-relaxed">
                {solutionSummary}
              </p>
            </div>
          </div>
        </div>

        {/* Footer: Tech Tags + Links */}
        <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-[#233554]">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-[#0D9488]/10 dark:bg-[#64FFDA]/10 text-[#0D9488] dark:text-[#64FFDA] border border-[#0D9488]/20 dark:border-[#64FFDA]/20"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            {onOpenDetails && project.architectureDetails && (
              <button
                type="button"
                onClick={() => onOpenDetails(project)}
                className="group/link inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#0D9488] dark:text-[#64FFDA] hover:underline cursor-pointer"
              >
                <Workflow className="h-3.5 w-3.5" />
                <span>Read Case Study</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
              </button>
            )}

            <div className="flex items-center gap-2.5 ml-auto">
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-100 dark:bg-[#0A192F] hover:border-[#0D9488] dark:hover:border-[#64FFDA] text-[#0A192F] dark:text-[#CCD6F6] border border-slate-200 dark:border-[#233554] text-xs font-mono font-medium transition-colors"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>Source</span>
              </a>

              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#0D9488] hover:bg-[#0F766E] dark:bg-[#64FFDA] dark:hover:bg-[#52E8C4] text-white dark:text-[#0A192F] text-xs font-mono font-semibold transition-colors"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
