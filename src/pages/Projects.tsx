import React, { useEffect, useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectDetailsModal } from '../components/ProjectDetailsModal';
import { DatabaseStatusBadge } from '../components/DatabaseStatusBadge';
import { FALLBACK_PROJECTS } from '../data/portfolioFallbackData';
import { getProjects, type DataSource } from '../services/portfolioApi';
import type { Project } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

export const Projects: React.FC = () => {
  const [projectsList, setProjectsList] = useState<Project[]>(FALLBACK_PROJECTS);
  const [dataSource, setDataSource] = useState<DataSource>('fallback');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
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
    { id: 'all', label: 'All Projects', count: projectsList.length },
    { id: 'microservices', label: 'Microservices & Distributed', count: projectsList.filter(p => p.category === 'microservices').length },
    { id: 'fullstack', label: 'Full-Stack Applications', count: projectsList.filter(p => p.category === 'fullstack').length },
    { id: 'backend', label: 'Enterprise Backend & DB', count: projectsList.filter(p => p.category === 'backend' || p.category === 'javacore').length },
  ];

  const filteredProjects = selectedCategory === 'all'
    ? projectsList
    : selectedCategory === 'backend'
    ? projectsList.filter(p => p.category === 'backend' || p.category === 'javacore')
    : projectsList.filter(p => p.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8 space-y-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="flex flex-col items-center gap-2">
          <DatabaseStatusBadge source={dataSource} />
          <span className="text-xs font-mono font-semibold text-orange-600 dark:text-orange-400 uppercase tracking-widest block">
            Featured Engineering Works
          </span>
        </div>
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-zinc-900 dark:text-white tracking-tight font-heading"
        >
          Featured Projects
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed"
        >
          Enterprise backend microservices and full-stack solutions built with Spring Boot, Docker, and SQL databases.
        </motion.p>

        {/* Filter Navigation Tabs */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
          <div className="inline-flex flex-wrap p-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-zinc-800">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  selectedCategory === cat.id
                    ? 'bg-white dark:bg-zinc-800 text-orange-600 dark:text-orange-400 shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                }`}
              >
                {cat.label} ({cat.count})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard
                project={project}
                onOpenDetails={(p) => setActiveModalProject(p)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Deep Dive Architecture Modal */}
      <ProjectDetailsModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </div>
  );
};

export default Projects;
