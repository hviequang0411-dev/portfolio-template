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

  const showFlagship =
    selectedCategory === 'all' || selectedCategory === 'microservices';
  const flagshipProject =
    projectsList.find((p) => p.id === 'opcbs-hospital-booking') || FALLBACK_PROJECTS[0];
  const remainingProjects = showFlagship
    ? filteredProjects.filter((p) => p.id !== flagshipProject.id)
    : filteredProjects;

  return (
    <div className="max-w-7xl mx-auto px-4 py-14 sm:px-6 lg:px-8 space-y-14">
      {/* Editorial Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#171614]/10 dark:border-[#F5F2EB]/10">
        <div className="space-y-3 max-w-2xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="editorial-kicker">INDEX 02 // ENGINEERING CASE STUDIES</span>
            <DatabaseStatusBadge source={dataSource} />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#171614] dark:text-[#F5F2EB] tracking-tight font-heading">
            Featured Projects
          </h1>
          <p className="text-sm sm:text-base text-[#4A4740] dark:text-[#B8B2A6] leading-relaxed">
            Enterprise backend microservices and full-stack systems presented through the engineering lens of{' '}
            <strong className="text-[#171614] dark:text-[#F5F2EB]">
              Problem → What I Directly Built → Measurable Outcome
            </strong>
            .
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap gap-1 p-1 rounded-xl bg-[#EFECE4] dark:bg-[#181715] border border-[#171614]/10 dark:border-[#F5F2EB]/10 self-start lg:self-end max-w-full">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all duration-200 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#FF5A36] text-[#F5F2EB] shadow-sm'
                  : 'text-[#4A4740] dark:text-[#B8B2A6] hover:text-[#171614] dark:hover:text-[#F5F2EB]'
              }`}
            >
              {cat.label} ({cat.count})
            </button>
          ))}
        </div>
      </div>

      {/* FLAGSHIP FULL-WIDTH CASE STUDY (WITH SIGNATURE BOTTOM-UP CURTAIN REVEAL) */}
      {showFlagship && (
        <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#181715] border border-[#171614]/12 dark:border-[#F5F2EB]/12 overflow-hidden shadow-xl">
          <div className="px-4 sm:px-6 py-4 border-b border-[#171614]/10 dark:border-[#F5F2EB]/10 flex flex-wrap items-center justify-between gap-3 bg-[#EFECE4]/60 dark:bg-[#141311]">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
              <span className="px-2.5 py-1 rounded-md bg-[#FF5A36] text-[#F5F2EB] font-mono text-[11px] font-bold uppercase tracking-wider">
                01 / FLAGSHIP CASE STUDY
              </span>
              <span className="font-mono text-xs text-[#4A4740] dark:text-[#B8B2A6] break-words">
                Spring Boot 3 Microservices • Transactional Outbox • PostgreSQL
              </span>
            </div>

            <div className="flex flex-wrap p-0.5 rounded-lg bg-[#F6F3EC] dark:bg-[#1D1C19] border border-[#171614]/10 dark:border-[#F5F2EB]/10 gap-0.5">
              <button
                type="button"
                onClick={() => setFlagshipVisual('dashboard')}
                className={`px-3 py-1 rounded-md text-xs font-mono font-medium transition-colors cursor-pointer ${
                  flagshipVisual === 'dashboard'
                    ? 'bg-[#FF5A36] text-[#F5F2EB]'
                    : 'text-[#4A4740] dark:text-[#B8B2A6]'
                }`}
              >
                01. Product Dashboard
              </button>
              <button
                type="button"
                onClick={() => setFlagshipVisual('topology')}
                className={`px-3 py-1 rounded-md text-xs font-mono font-medium transition-colors cursor-pointer ${
                  flagshipVisual === 'topology'
                    ? 'bg-[#FF5A36] text-[#F5F2EB]'
                    : 'text-[#4A4740] dark:text-[#B8B2A6]'
                }`}
              >
                02. Outbox Topology
              </button>
            </div>
          </div>

          {/* Signature Reveal Image Container */}
          <div className="relative overflow-hidden bg-[#121210] border-b border-[#171614]/10 dark:border-[#F5F2EB]/10">
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { y: 48, opacity: 0, clipPath: 'inset(12% 0% 0% 0%)' }
              }
              whileInView={{ y: 0, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.7,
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
              <div className="absolute inset-0 bg-gradient-to-t from-[#121210]/70 via-transparent to-transparent pointer-events-none" />
            </motion.div>
          </div>

          {/* Staggered Narrative Details */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.48,
              delay: prefersReducedMotion ? 0 : 0.14,
            }}
            className="p-6 sm:p-8 lg:p-10 space-y-8"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#171614]/10 dark:border-[#F5F2EB]/10">
              <div className="space-y-2 max-w-3xl">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#171614] dark:text-[#F5F2EB] font-heading tracking-tight">
                  {flagshipProject.title}
                </h2>
                <p className="text-sm sm:text-base text-[#4A4740] dark:text-[#B8B2A6] leading-relaxed">
                  {flagshipProject.longDescription || flagshipProject.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveModalProject(flagshipProject)}
                  className="group/btn inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A36] hover:bg-[#E84825] text-[#F5F2EB] text-xs font-mono font-semibold transition-all cursor-pointer"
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
                    className="group/link inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#EFECE4] dark:bg-[#1D1C19] hover:border-[#FF5A36] text-[#171614] dark:text-[#F5F2EB] border border-[#171614]/15 dark:border-[#F5F2EB]/15 text-xs font-mono font-semibold transition-all"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </a>
                )}

                <a
                  href={flagshipProject.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#EFECE4] dark:bg-[#1D1C19] hover:border-[#FF5A36] text-[#171614] dark:text-[#F5F2EB] border border-[#171614]/15 dark:border-[#F5F2EB]/15 text-xs font-mono font-semibold transition-all"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>Source Code</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-xl bg-[#F6F3EC] dark:bg-[#141311] border border-[#171614]/10 dark:border-[#F5F2EB]/10 space-y-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#FF5A36] block">
                  01 // Vấn đề (The Problem)
                </span>
                <p className="text-xs sm:text-sm text-[#171614] dark:text-[#F5F2EB] font-medium leading-relaxed">
                  Dual-write race conditions between appointment persistence and notification dispatch, plus high-concurrency doctor slot double-booking collisions.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#F6F3EC] dark:bg-[#141311] border border-[#171614]/10 dark:border-[#F5F2EB]/10 space-y-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#FF5A36] block">
                  02 // Phần trực tiếp thực hiện (What I Built)
                </span>
                <p className="text-xs sm:text-sm text-[#4A4740] dark:text-[#B8B2A6] leading-relaxed">
                  Decoupled Auth &amp; Booking microservices behind Spring Cloud Gateway, atomic PostgreSQL + Transactional Outbox persistence, and Docker Compose orchestration.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#F6F3EC] dark:bg-[#141311] border border-[#171614]/10 dark:border-[#F5F2EB]/10 space-y-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block">
                  03 // Kết quả (Engineering Outcome)
                </span>
                <p className="text-xs sm:text-sm text-[#4A4740] dark:text-[#B8B2A6] leading-relaxed">
                  Guaranteed at-least-once event delivery without distributed 2PC locks, prevented booking collisions, and reduced schedule query latency by 40%.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* ASYMMETRIC PAIRED PROJECTS GRID */}
      {remainingProjects.length > 0 && (
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-12 gap-8">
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
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
                  className={colSpan}
                >
                  <ProjectCard
                    project={project}
                    index={showFlagship ? idx + 2 : idx + 1}
                    layoutVariant={
                      colSpan === 'lg:col-span-12' ? 'horizontal' : 'vertical'
                    }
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
