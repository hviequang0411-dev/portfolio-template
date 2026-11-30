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
        metric: '40% Lower Schedule Query Latency',
        subtitle: 'Spring Cloud Gateway • Booking Service • PostgreSQL 3NF',
      };
    case 'interview-management':
      return {
        image: '/images/hero-developer-workspace.jpg',
        tag: 'FULL-STACK // RBAC & JWT',
        metric: '25+ Secured REST Endpoints',
        subtitle: 'Spring Security (@PreAuthorize) • React SPA • SQL Server',
      };
    case 'vehicle-warehouse':
      return {
        image: '/images/microservices-diagram.jpg',
        tag: 'BACKEND // CONCURRENCY LOCKS',
        metric: 'Pessimistic Row-Level Locking',
        subtitle: 'Multi-Warehouse Stock Audit • Hibernate 2nd-Level Cache • MySQL',
      };
    case 'library-management':
    default:
      return {
        image: null,
        tag: 'JAVA CORE & DB // 3NF SCHEMA',
        metric: 'Deterministic Fine Engine',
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
    'Complex transactional consistency and performance constraints under multi-user workloads.';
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
      className={`glass-card group overflow-hidden flex ${
        layoutVariant === 'horizontal'
          ? 'flex-col lg:flex-row'
          : 'flex-col'
      } h-full`}
    >
      {/* Visual Preview Frame */}
      <div
        className={`relative overflow-hidden bg-[#141311] border-b ${
          layoutVariant === 'horizontal'
            ? 'lg:border-b-0 lg:border-r lg:w-[44%] shrink-0 min-h-[240px]'
            : 'aspect-[16/10] w-full'
        } border-[#171614]/10 dark:border-[#F5F2EB]/10`}
      >
        {visual.image ? (
          <>
            <img
              src={visual.image}
              alt={project.title}
              className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121210]/90 via-[#121210]/30 to-transparent pointer-events-none" />
          </>
        ) : (
          /* Bespoke Editorial Architectural Blueprint for Database/Java Core Project */
          <div className="w-full h-full p-6 flex flex-col justify-between bg-[#141311] text-[#F5F2EB] font-mono text-xs relative overflow-hidden">
            <div className="flex items-center justify-between text-[11px] text-[#857F74] pb-3 border-b border-[#F5F2EB]/10">
              <span>SCHEMA // 3NF_LIBRARY_REGISTRY.SQL</span>
              <span className="text-[#FF5A36]">@Transactional</span>
            </div>
            <div className="my-4 p-4 rounded-xl bg-[#181715] border border-[#F5F2EB]/10 space-y-2 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-[#FF7455] font-semibold">FineCalculationStrategy</span>
                <span className="text-emerald-400">ACID Verified</span>
              </div>
              <div className="text-[11px] text-[#B8B2A6] space-y-1">
                <div>• Indexed ISBN &amp; Borrower Lookup Tables</div>
                <div>• Chunked Pagination for End-of-Day Audits</div>
                <div>• Cascade Delete Protections &amp; Triggers</div>
              </div>
            </div>
            <div className="text-[11px] text-[#857F74]">
              {visual.subtitle}
            </div>
          </div>
        )}

        {/* Top Editorial Index & Category Pill */}
        <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
          <span className="px-2.5 py-1 rounded-md bg-[#121210]/85 backdrop-blur-md border border-[#F5F2EB]/15 text-[#F5F2EB] font-mono text-[11px] font-bold">
            {formattedIndex} // {visual.tag}
          </span>
          <span className="px-2.5 py-1 rounded-md bg-[#FF5A36]/90 text-[#F5F2EB] font-mono text-[10px] font-semibold uppercase tracking-wider">
            {visual.metric}
          </span>
        </div>

        {/* Bottom Subtitle Overlay on Image */}
        {visual.image && (
          <div className="absolute bottom-3 left-4 right-4 pointer-events-none">
            <span className="text-[11px] font-mono text-[#EAE5DA] block truncate">
              {visual.subtitle}
            </span>
          </div>
        )}
      </div>

      {/* Card Body: Title -> Problem / What I Built / Outcome -> Tech & Links */}
      <div className="p-6 sm:p-7 flex-grow flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold text-[#171614] dark:text-[#F5F2EB] font-heading tracking-tight group-hover:text-[#FF5A36] transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-[#4A4740] dark:text-[#B8B2A6] leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Narrative Block: Vấn đề -> Tôi đã làm gì */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-[#F6F3EC] dark:bg-[#141311] border border-[#171614]/8 dark:border-[#F5F2EB]/8 space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#FF5A36] flex items-center gap-1">
                <ShieldCheck className="h-3 w-3" /> Vấn đề (Problem)
              </span>
              <p className="text-xs text-[#4A4740] dark:text-[#B8B2A6] leading-relaxed">
                {problemSummary}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F6F3EC] dark:bg-[#141311] border border-[#171614]/8 dark:border-[#F5F2EB]/8 space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <Server className="h-3 w-3" /> Giải pháp &amp; Kết quả
              </span>
              <p className="text-xs text-[#4A4740] dark:text-[#B8B2A6] leading-relaxed">
                {solutionSummary}
              </p>
            </div>
          </div>
        </div>

        {/* Footer: Tech Tags + Crisp Editorial Links */}
        <div className="space-y-4 pt-4 border-t border-[#171614]/10 dark:border-[#F5F2EB]/10">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-[#EFECE4] dark:bg-[#141311] text-[#171614] dark:text-[#EAE5DA] border border-[#171614]/10 dark:border-[#F5F2EB]/10"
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
                className="group/link inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#FF5A36] hover:text-[#E84825] cursor-pointer"
              >
                <Workflow className="h-3.5 w-3.5" />
                <span>Case Study (Vấn đề → Kết quả)</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
              </button>
            )}

            <div className="flex items-center gap-3 ml-auto">
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EFECE4] dark:bg-[#141311] hover:border-[#FF5A36] text-[#171614] dark:text-[#F5F2EB] border border-[#171614]/12 dark:border-[#F5F2EB]/12 text-xs font-mono font-medium transition-colors"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>Source</span>
              </a>

              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FF5A36] hover:bg-[#E84825] text-[#F5F2EB] text-xs font-mono font-semibold transition-colors"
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
