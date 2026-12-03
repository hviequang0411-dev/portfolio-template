import React, { useEffect, useState } from 'react';
import { Timeline } from '../components/Timeline';
import { DatabaseStatusBadge } from '../components/DatabaseStatusBadge';
import { FALLBACK_TIMELINE } from '../data/portfolioFallbackData';
import { getTimeline, type DataSource } from '../services/portfolioApi';
import type { TimelineItem } from '../types';
import { BookOpen, Target, Sparkles, Award } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

export const About: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [timelineItems, setTimelineItems] = useState<TimelineItem[]>(FALLBACK_TIMELINE);
  const [dataSource, setDataSource] = useState<DataSource>('fallback');

  useEffect(() => {
    let mounted = true;
    getTimeline().then(({ data, source }) => {
      if (mounted) {
        setTimelineItems(data);
        setDataSource(source);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const recentTech = [
    'Java 21 (Concurrency & Streams)',
    'Spring Boot 3 & Cloud Gateway',
    'Transactional Outbox Pattern',
    'MySQL 8.0 & PostgreSQL',
    'Spring Security & JWT',
    'React 19 & TypeScript',
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-14 sm:px-6 lg:px-8 space-y-20">
      {/* Header + Brittany Chiang 2-Column Bio & Offset Frame Portrait */}
      <section className="space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-[#233554]">
          <h1 className="numbered-heading">
            <span className="font-mono text-xl sm:text-2xl font-normal text-[#0D9488] dark:text-[#64FFDA]">
              02.
            </span>
            <span>About Me</span>
          </h1>
          <DatabaseStatusBadge source={dataSource} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left 7 Cols: Narrative & Tech List */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
            className="lg:col-span-7 space-y-5 text-sm sm:text-base text-[#475569] dark:text-[#A8B2D1] leading-relaxed"
          >
            <p>
              Hello! My name is{' '}
              <strong className="text-[#0A192F] dark:text-[#E6F1FF] font-semibold">
                Hoang Viet Quang
              </strong>
              , and I enjoy building reliable backend architectures and full-stack systems that solve real operational problems. My interest in software engineering began with algorithmic problem-solving, relational data modeling, and understanding how distributed services communicate under load.
            </p>
            <p>
              Over the past few years, I have architected enterprise web services using{' '}
              <span className="text-[#0D9488] dark:text-[#64FFDA] font-medium">
                Java 21 &amp; Spring Boot 3
              </span>
              , focusing on 3NF normalized schemas, stateless JWT authentication, optimistic/pessimistic locking, and the{' '}
              <span className="text-[#0D9488] dark:text-[#64FFDA] font-medium">
                Transactional Outbox pattern
              </span>{' '}
              to prevent dual-write failures across microservices.
            </p>
            <p>
              Currently, I&apos;m seeking a{' '}
              <strong className="text-[#0A192F] dark:text-[#E6F1FF] font-semibold">
                Java Backend or Full-Stack Intern / Fresher
              </strong>{' '}
              role where I can contribute clean, well-tested code and grow alongside experienced engineering teams.
            </p>

            <div className="pt-2 space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-[#0A192F] dark:text-[#E6F1FF] font-semibold">
                Technologies I&apos;ve been working with recently:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs text-[#334155] dark:text-[#CCD6F6]">
                {recentTech.map((tech) => (
                  <li key={tech} className="flex items-center gap-2">
                    <span className="text-[#0D9488] dark:text-[#64FFDA]">▹</span>
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right 5 Cols: Portrait Inside Signature Offset Mint Border Frame */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45, delay: prefersReducedMotion ? 0 : 0.1 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[320px] group">
              {/* Offset Mint Border Frame */}
              <div className="absolute inset-0 translate-x-3.5 translate-y-3.5 rounded-xl border-2 border-[#0D9488] dark:border-[#64FFDA] transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2 pointer-events-none" />

              {/* Portrait Container */}
              <div className="relative rounded-xl overflow-hidden bg-[#112240] border border-slate-200 dark:border-[#233554] aspect-square shadow-xl transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1">
                <img
                  src="/images/developer-avatar.jpg"
                  alt="Hoang Viet Quang — Software Engineer"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#0D9488]/15 dark:bg-[#64FFDA]/15 mix-blend-multiply group-hover:opacity-0 transition-opacity duration-300 pointer-events-none" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Mindset Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-6 sm:p-7 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-[#0D9488]/10 dark:bg-[#64FFDA]/10 border border-[#0D9488]/25 dark:border-[#64FFDA]/25 text-[#0D9488] dark:text-[#64FFDA]">
              <BookOpen className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-[#0A192F] dark:text-[#E6F1FF] font-heading">
              Engineering Mindset
            </h2>
          </div>
          <p className="text-sm text-[#475569] dark:text-[#A8B2D1] leading-relaxed">
            I prioritize schema integrity, explicit transactional boundaries, and clean layered separation over quick hacks—ensuring every API endpoint behaves predictably under concurrent load.
          </p>
          <div className="pt-3 border-t border-slate-200 dark:border-[#233554] flex items-center gap-2 text-xs font-mono text-[#0D9488] dark:text-[#64FFDA]">
            <Award className="h-4 w-4 shrink-0" />
            <span>Top 10% Academic Semester Honors • GPA 3.4 / 4.0</span>
          </div>
        </div>

        <div className="glass-card p-6 sm:p-7 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-[#0D9488]/10 dark:bg-[#64FFDA]/10 border border-[#0D9488]/25 dark:border-[#64FFDA]/25 text-[#0D9488] dark:text-[#64FFDA]">
              <Target className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-[#0A192F] dark:text-[#E6F1FF] font-heading">
              What I Bring to a Team
            </h2>
          </div>
          <div className="space-y-3">
            <div className="flex items-start gap-2.5">
              <Sparkles className="h-4 w-4 text-[#0D9488] dark:text-[#64FFDA] mt-0.5 shrink-0" />
              <p className="text-sm text-[#475569] dark:text-[#A8B2D1]">
                <strong className="text-[#0A192F] dark:text-[#E6F1FF]">Fast-Paced Adaptability:</strong>{' '}
                Quickly master new frameworks, distributed messaging patterns, and cloud container pipelines.
              </p>
            </div>
            <div className="flex items-start gap-2.5">
              <Sparkles className="h-4 w-4 text-[#0D9488] dark:text-[#64FFDA] mt-0.5 shrink-0" />
              <p className="text-sm text-[#475569] dark:text-[#A8B2D1]">
                <strong className="text-[#0A192F] dark:text-[#E6F1FF]">Production Backend Discipline:</strong>{' '}
                Emphasis on SOLID patterns, query index tuning, and clean Git pull-request collaboration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Learning & Career Roadmap (MySQL `timeline_items`) */}
      <section className="space-y-8">
        <div className="space-y-2">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0D9488] dark:text-[#64FFDA] block">
            Milestones
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0A192F] dark:text-[#E6F1FF] font-heading">
            Learning &amp; Engineering Roadmap
          </h2>
        </div>

        <div className="max-w-3xl">
          <Timeline items={timelineItems} />
        </div>
      </section>
    </div>
  );
};

export default About;
