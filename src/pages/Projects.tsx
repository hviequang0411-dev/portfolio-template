import React, { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, Workflow } from 'lucide-react';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectDetailsModal } from '../components/ProjectDetailsModal';
import { DatabaseStatusBadge } from '../components/DatabaseStatusBadge';
import { GithubIcon } from '../components/SocialIcons';
import { FALLBACK_PROJECTS } from '../data/portfolioFallbackData';
import { getProjects, type DataSource } from '../services/portfolioApi';
import type { Project } from '../types';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export const Projects: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [projectsList, setProjectsList] = useState<Project[]>(FALLBACK_PROJECTS);
  const [dataSource, setDataSource] = useState<DataSource>('fallback');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [flagshipVisual, setFlagshipVisual] = useState<'dashboard' | 'topology'>('dashboard');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  useEffect(() => {
    let mounted = true;
    getProjects().then(({ data, source }) => {
      if (mounted) {
        setProjectsList(data);
        setDataSource(source);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const categories = [
    { id: 'all', label: 'All Works', count: projectsList.length },
    {
      id: 'microservices',
      label: 'Microservices & Outbox',
      count: projectsList.filter((p) => p.category === 'microservices').length,
    },
    {
      id: 'fullstack',
      label: 'Full-Stack Systems',
      count: projectsList.filter((p) => p.category === 'fullstack').length,
    },
    {
      id: 'backend',
      label: 'Backend & Relational DB',
      count: projectsList.filter((p) => p.category === 'backend' || p.category === 'javacore').length,
    },
  ];

  const filteredProjects =
    selectedCategory === 'all'
      ? projectsList
      : selectedCategory === 'backend'
      ? projectsList.filter((p) => p.category === 'backend' || p.category === 'javacore')
      : projectsList.filter((p) => p.category === selectedCategory);

  const showFlagship = selectedCategory === 'all' || selectedCategory === 'microservices';
  const flagshipProject =
    projectsList.find((p) => p.id === 'opcbs-hospital-booking') || FALLBACK_PROJECTS[0];
  const remainingProjects = showFlagship
    ? filteredProjects.filter((p) => p.id !== flagshipProject.id)
    : filteredProjects;

  return (
    <div className="max-w-6xl mx-auto px-4 py-14 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200 dark:border-[#233554]">
        <div className="space-y-3 max-w-2xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0D9488] dark:text-[#64FFDA]">
              04. Engineering Case Studies
            </span>
            <DatabaseStatusBadge source={dataSource} />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0A192F] dark:text-[#E6F1FF] tracking-tight font-heading">
            Featured Projects
          </h1>
          <p className="text-sm sm:text-base text-[#475569] dark:text-[#8892B0] leading-relaxed">
            Enterprise backend microservices and full-stack applications presented through{' '}
            <strong className="text-[#0A192F] dark:text-[#CCD6F6]">
              Problem → Architecture &amp; Execution → Measurable Outcome
            </strong>
            .
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#112240] border border-slate-200 dark:border-[#233554] self-start lg:self-end max-w-full">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded text-xs font-mono font-semibold transition-all duration-200 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#0D9488] dark:bg-[#64FFDA] text-white dark:text-[#0A192F] shadow-sm'
                  : 'text-[#475569] dark:text-[#A8B2D1] hover:text-[#0D9488] dark:hover:text-[#64FFDA]'
              }`}
            >
              {cat.label} ({cat.count})
            </button>
          ))}
        </div>
      </div>

      {/* Flagship Full-Width Case Study */}
      {showFlagship && (
        <div className="glass-card overflow-hidden shadow-xl">
          <div className="px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-[#233554] flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-[#0D1B33]">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
              <span className="px-2.5 py-1 rounded bg-[#0D9488] dark:bg-[#64FFDA] text-white dark:text-[#0A192F] font-mono text-[11px] font-bold uppercase tracking-wider">
                01. Flagship Case Study
              </span>
              <span className="font-mono text-xs text-[#475569] dark:text-[#A8B2D1]">
                Spring Boot 3 Microservices • Transactional Outbox • PostgreSQL
              </span>
            </div>

            <div className="flex flex-wrap p-0.5 rounded-lg bg-white dark:bg-[#0A192F] border border-slate-200 dark:border-[#233554] gap-0.5">
              <button
                type="button"
                onClick={() => setFlagshipVisual('dashboard')}
                className={`px-3 py-1 rounded text-xs font-mono font-medium transition-colors cursor-pointer ${
                  flagshipVisual === 'dashboard'
                    ? 'bg-[#0D9488] dark:bg-[#64FFDA] text-white dark:text-[#0A192F]'
                    : 'text-[#475569] dark:text-[#8892B0]'
                }`}
              >
                01. Product Dashboard
              </button>
              <button
                type="button"
                onClick={() => setFlagshipVisual('topology')}
                className={`px-3 py-1 rounded text-xs font-mono font-medium transition-colors cursor-pointer ${
                  flagshipVisual === 'topology'
                    ? 'bg-[#0D9488] dark:bg-[#64FFDA] text-white dark:text-[#0A192F]'
                    : 'text-[#475569] dark:text-[#8892B0]'
                }`}
              >
                02. Outbox Topology
              </button>
            </div>
          </div>

          {/* Signature Reveal Image Container */}
          <div className="relative overflow-hidden bg-[#0A192F] border-b border-slate-200 dark:border-[#233554]">
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { y: 36, opacity: 0, clipPath: 'inset(10% 0% 0% 0%)' }
              }
              whileInView={{ y: 0, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative aspect-[16/9] sm:aspect-[16/8] w-full overflow-hidden group"
            >
              <img
                src={
                  flagshipVisual === 'dashboard'
                    ? '/images/opcbs-preview.jpg'
                    : '/images/microservices-diagram.jpg'
                }
                alt={flagshipProject.title}
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.015]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/60 via-transparent to-transparent pointer-events-none" />
            </motion.div>
          </div>

          {/* Narrative Details */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45, delay: prefersReducedMotion ? 0 : 0.1 }}
            className="p-6 sm:p-8 lg:p-10 space-y-8"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200 dark:border-[#233554]">
              <div className="space-y-2 max-w-3xl">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0A192F] dark:text-[#E6F1FF] font-heading tracking-tight">
                  {flagshipProject.title}
                </h2>
                <p className="text-sm sm:text-base text-[#475569] dark:text-[#A8B2D1] leading-relaxed">
                  {flagshipProject.longDescription || flagshipProject.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveModalProject(flagshipProject)}
                  className="group/btn inline-flex items-center gap-2 px-4 py-2.5 rounded bg-[#0D9488] hover:bg-[#0F766E] dark:bg-[#64FFDA] dark:hover:bg-[#52E8C4] text-white dark:text-[#0A192F] text-xs font-mono font-semibold transition-all cursor-pointer"
                >
                  <Workflow className="h-4 w-4" />
                  <span>Full Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                </button>

                {flagshipProject.liveLink && (
                  <a
                    href={flagshipProject.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded bg-slate-100 dark:bg-[#0A192F] hover:border-[#0D9488] dark:hover:border-[#64FFDA] text-[#0A192F] dark:text-[#CCD6F6] border border-slate-200 dark:border-[#233554] text-xs font-mono font-semibold transition-all"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}

                <a
                  href={flagshipProject.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded bg-slate-100 dark:bg-[#0A192F] hover:border-[#0D9488] dark:hover:border-[#64FFDA] text-[#0A192F] dark:text-[#CCD6F6] border border-slate-200 dark:border-[#233554] text-xs font-mono font-semibold transition-all"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>Source Code</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-lg bg-slate-50 dark:bg-[#0A192F]/80 border border-slate-200 dark:border-[#233554] space-y-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#64FFDA] block">
                  01 // The Problem
                </span>
                <p className="text-xs sm:text-sm text-[#334155] dark:text-[#CCD6F6] leading-relaxed">
                  Dual-write race conditions between appointment persistence and notification dispatch, plus high-concurrency doctor slot double-booking collisions.
                </p>
              </div>

              <div className="p-5 rounded-lg bg-slate-50 dark:bg-[#0A192F]/80 border border-slate-200 dark:border-[#233554] space-y-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#64FFDA] block">
                  02 // What I Built
                </span>
                <p className="text-xs sm:text-sm text-[#475569] dark:text-[#A8B2D1] leading-relaxed">
                  Decoupled Auth &amp; Booking microservices behind Spring Cloud Gateway, atomic PostgreSQL + Transactional Outbox persistence, and Docker Compose orchestration.
                </p>
              </div>

              <div className="p-5 rounded-lg bg-slate-50 dark:bg-[#0A192F]/80 border border-slate-200 dark:border-[#233554] space-y-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#64FFDA] block">
                  03 // Engineering Outcome
                </span>
                <p className="text-xs sm:text-sm text-[#475569] dark:text-[#A8B2D1] leading-relaxed">
                  Guaranteed at-least-once event delivery without distributed 2PC locks, prevented booking collisions, and reduced schedule query latency by 40%.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Asymmetric Paired Secondary Projects */}
      {remainingProjects.length > 0 && (
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          <AnimatePresence>
            {remainingProjects.map((project, idx) => {
              const colSpan =
                remainingProjects.length === 1
                  ? 'lg:col-span-12'
                  : idx === 0
                  ? 'lg:col-span-7'
                  : idx === 1
                  ? 'lg:col-span-5'
                  : 'lg:col-span-12';

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
                  className={colSpan}
                >
                  <ProjectCard
                    project={project}
                    index={showFlagship ? idx + 2 : idx + 1}
                    layoutVariant={colSpan === 'lg:col-span-12' ? 'horizontal' : 'vertical'}
                    onOpenDetails={(p) => setActiveModalProject(p)}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Case Study Modal */}
      <ProjectDetailsModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </div>
  );
};

export default Projects;
