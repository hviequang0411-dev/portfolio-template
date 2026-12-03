import React, { useEffect, useState } from 'react';
import { SkillBar } from '../components/SkillBar';
import { DatabaseStatusBadge } from '../components/DatabaseStatusBadge';
import { FALLBACK_SKILLS } from '../data/portfolioFallbackData';
import { getSkills, type DataSource } from '../services/portfolioApi';
import type { Skill } from '../types';
import { Code2, Server, Database, Hammer } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

export const Skills: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [skillsList, setSkillsList] = useState<Skill[]>(FALLBACK_SKILLS);
  const [dataSource, setDataSource] = useState<DataSource>('fallback');

  useEffect(() => {
    let mounted = true;
    getSkills().then(({ data, source }) => {
      if (mounted) {
        setSkillsList(data);
        setDataSource(source);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const categories = [
    {
      id: 'backend',
      title: 'Backend Engineering',
      icon: <Server className="h-5 w-5" />,
      description: 'Building secure, high-throughput Spring Boot microservices, event-driven outbox patterns, and stateless REST APIs.',
    },
    {
      id: 'database',
      title: 'Database & Persistence',
      icon: <Database className="h-5 w-5" />,
      description: 'Designing 3NF normalized relational schemas, index optimization, Hibernate ORM tuning, and ACID transaction safety.',
    },
    {
      id: 'frontend',
      title: 'Frontend Development',
      icon: <Code2 className="h-5 w-5" />,
      description: 'Crafting responsive, type-safe single-page interfaces with React 19, TypeScript, and Tailwind CSS v4.',
    },
    {
      id: 'tool',
      title: 'DevOps & Tooling',
      icon: <Hammer className="h-5 w-5" />,
      description: 'Standardizing deployments with Docker, Docker Compose, Git branching workflows, Maven, and Postman validation.',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-14 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-slate-200 dark:border-[#233554]">
        <div className="space-y-3 max-w-2xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0D9488] dark:text-[#64FFDA]">
              05. Technical Proficiencies
            </span>
            <DatabaseStatusBadge source={dataSource} />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0A192F] dark:text-[#E6F1FF] tracking-tight font-heading">
            Skills &amp; Architecture Stack
          </h1>
          <p className="text-sm sm:text-base text-[#475569] dark:text-[#8892B0] leading-relaxed">
            Comprehensive breakdown of my backend engineering, relational database design, frontend execution, and DevOps capabilities.
          </p>
        </div>
      </div>

      {/* 2x2 Skill Domain Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {categories.map((cat, idx) => {
          const categorySkills = skillsList.filter((s) => s.category === cat.id);

          return (
            <motion.div
              key={cat.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.4, delay: prefersReducedMotion ? 0 : idx * 0.08 }}
              className="glass-card p-6 sm:p-7 flex flex-col justify-between space-y-6"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-[#0D9488]/10 dark:bg-[#64FFDA]/10 border border-[#0D9488]/25 dark:border-[#64FFDA]/25 text-[#0D9488] dark:text-[#64FFDA] shrink-0">
                  {cat.icon}
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-[#0A192F] dark:text-[#E6F1FF] font-heading">
                    {cat.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#475569] dark:text-[#8892B0] mt-1 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 dark:border-[#233554]">
                {categorySkills.map((skill) => (
                  <SkillBar key={skill.name} skill={skill} />
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Skills;
