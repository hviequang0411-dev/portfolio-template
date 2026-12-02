import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Code,
  Database,
  Globe,
  Cpu,
  Server,
  ShieldCheck,
  Layers,
  Zap,
  CheckCircle2,
  ExternalLink,
  Terminal,
  RefreshCw,
  Monitor,
  Workflow,
  FileCode2,
} from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Button } from '../components/Button';
import { ResumeModal } from '../components/ResumeModal';
import { ProjectDetailsModal } from '../components/ProjectDetailsModal';
import { ProjectCard } from '../components/ProjectCard';
import { GithubIcon } from '../components/SocialIcons';
import { FALLBACK_PROJECTS } from '../data/portfolioFallbackData';
import { API_ENDPOINT, checkDatabaseHealth, getProjects } from '../services/portfolioApi';
import type { Project } from '../types';

const AnimatedNumber: React.FC<{ value: number; suffix?: string }> = ({ value, suffix = '' }) => {
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(prefersReducedMotion ? value : 0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (prefersReducedMotion) {
      setCount(value);
      return;
    }
    if (isInView) {
      let start = 0;
      const end = value;
      if (start === end) return;
      const duration = 1.0;
      const totalMs = duration * 1000;
      const incrementTime = Math.max(Math.floor(totalMs / end), 25);

      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value, prefersReducedMotion]);

  return (
    <span
      ref={ref}
      className="text-3xl sm:text-4xl font-bold font-heading tracking-tight text-[#171614] dark:text-[#F5F2EB]"
    >
      {count}
      <span className="text-[#FF5A36]">{suffix}</span>
    </span>
  );
};

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [heroView, setHeroView] = useState<'product' | 'topology' | 'telemetry'>('product');
  const [flagshipVisual, setFlagshipVisual] = useState<'dashboard' | 'topology'>('dashboard');
  const [projectsList, setProjectsList] = useState<Project[]>(FALLBACK_PROJECTS);
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const [isPinging, setIsPinging] = useState(false);
  const [dbHealth, setDbHealth] = useState<{
    checked: boolean;
    connected: boolean;
    database: string;
    latencyMs?: number;
  }>({
    checked: false,
    connected: false,
    database: 'MySQL 8.0 (Ready)',
  });

  useEffect(() => {
    let mounted = true;
    checkDatabaseHealth().then((res) => {
      if (mounted) {
        setDbHealth({
          checked: true,
          connected: res.connected,
          database: res.database,
          latencyMs: res.latencyMs,
        });
      }
    });
    getProjects().then(({ data }) => {
      if (mounted && data.length > 0) {
        setProjectsList(data);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const handleTestMySQL = async () => {
    setIsPinging(true);
    const res = await checkDatabaseHealth();
    setDbHealth({
      checked: true,
      connected: res.connected,
      database: res.database,
      latencyMs: res.latencyMs,
    });
    setIsPinging(false);
  };

  const flagshipProject = projectsList.find((p) => p.id === 'opcbs-hospital-booking') || FALLBACK_PROJECTS[0];
  const secondaryProjects = projectsList.filter((p) => p.id !== flagshipProject.id);

  const scrollToFeatured = () => {
    const el = document.getElementById('featured-projects');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    } else {
      navigate('/projects');
    }
  };

  const techStack = [
    { name: 'Java 21', category: 'Backend Core', icon: <Server className="h-4 w-4" /> },
    { name: 'Spring Boot 3', category: 'Microservices', icon: <Cpu className="h-4 w-4" /> },
    { name: 'PostgreSQL', category: 'Relational DB', icon: <Database className="h-4 w-4" /> },
    { name: 'MySQL 8.0 / SQL Server', category: 'Enterprise DB', icon: <Database className="h-4 w-4" /> },
    { name: 'React 19', category: 'Frontend UI', icon: <Globe className="h-4 w-4" /> },
    { name: 'TypeScript', category: 'Type Safety', icon: <Code className="h-4 w-4" /> },
    { name: 'Docker & Compose', category: 'Containers', icon: <Layers className="h-4 w-4" /> },
    { name: 'Transactional Outbox', category: 'Async Messaging', icon: <Zap className="h-4 w-4" /> },
    { name: 'Spring Security / JWT', category: 'Stateless Auth', icon: <ShieldCheck className="h-4 w-4" /> },
    { name: 'Git & CI/CD', category: 'Engineering Flow', icon: <FileCode2 className="h-4 w-4" /> },
  ];

  return (
    <div className="w-full">
      {/* =====================================================================
          HERO SECTION — ASYMMETRIC EDITORIAL SPLIT (5 COLS INTRO / 7 COLS LIVE PRODUCT)
          ===================================================================== */}
      <section className="relative pt-8 pb-16 sm:pt-14 sm:pb-24 border-b border-[#171614]/10 dark:border-[#F5F2EB]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Editorial Metadata Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 sm:mb-10 border-b border-[#171614]/10 dark:border-[#F5F2EB]/10 text-xs font-mono text-[#767167] dark:text-[#857F74]">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-2 w-2 rounded-full bg-[#FF5A36]" />
              <span className="uppercase tracking-[0.16em] text-[#171614] dark:text-[#F5F2EB] font-semibold">
                00 // PORTFOLIO EDITION 2026
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span>HANOI, VIETNAM (OPEN TO REMOTE)</span>
              <span className="hidden sm:inline text-[#171614]/25 dark:text-[#F5F2EB]/25">/</span>
              <span className="hidden sm:inline text-[#FF5A36] font-semibold">
                AVAILABLE FOR INTERN &amp; FRESHER ROLES
              </span>
            </div>
          </div>

          {/* Asymmetric 12-Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-start">
            {/* LEFT COLUMN (5 Cols): Expressive Typography, Bio & Primary CTA */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
              className="lg:col-span-5 min-w-0 space-y-6 lg:pt-2"
            >
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#FF5A36]/10 border border-[#FF5A36]/25 text-[#FF5A36] text-xs font-mono font-semibold">
                  <span>JAVA BACKEND &amp; FULL-STACK DEVELOPER</span>
                </div>

                <h1 className="text-4xl sm:text-5xl xl:text-[3.5rem] font-bold text-[#171614] dark:text-[#F5F2EB] leading-[1.04] tracking-tight font-heading">
                  Hoang Viet Quang
                  <span className="block mt-1.5 text-2xl sm:text-3xl xl:text-[2.15rem] font-normal italic font-['Instrument_Serif',Georgia,serif] text-[#4A4740] dark:text-[#B8B2A6] tracking-normal">
                    Architecting resilient microservices &amp; clean relational data systems.
                  </span>
                </h1>
              </div>

              {/* Existing Introduction clarifying what I do */}
              <p className="text-base sm:text-[17px] text-[#4A4740] dark:text-[#B8B2A6] leading-relaxed">
                Final-year Software Engineering student dedicated to building scalable{' '}
                <strong className="text-[#171614] dark:text-[#F5F2EB] font-semibold">
                  Spring Boot microservices
                </strong>
                , normalized{' '}
                <strong className="text-[#171614] dark:text-[#F5F2EB] font-semibold">
                  MySQL 8.0 &amp; PostgreSQL
                </strong>{' '}
                databases, transactional outbox architectures, and responsive{' '}
                <strong className="text-[#171614] dark:text-[#F5F2EB] font-semibold">
                  React 19
                </strong>{' '}
                applications.
              </p>

              {/* CTA Group */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Button
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight className="h-4 w-4" />}
                  iconPosition="right"
                  onClick={scrollToFeatured}
                >
                  Xem dự án (Explore Projects)
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  icon={<Download className="h-4 w-4" />}
                  onClick={() => setIsResumeOpen(true)}
                >
                  View &amp; Print CV
                </Button>
              </div>

              {/* Compact Editorial Specs Grid */}
              <div className="pt-4 border-t border-[#171614]/10 dark:border-[#F5F2EB]/10 grid grid-cols-3 gap-4">
                <div>
                  <AnimatedNumber value={8} suffix="+" />
                  <p className="text-xs font-mono text-[#767167] dark:text-[#857F74] mt-0.5">
                    Systems Built
                  </p>
                </div>
                <div className="border-l border-[#171614]/10 dark:border-[#F5F2EB]/10 pl-4">
                  <AnimatedNumber value={16} suffix="+" />
                  <p className="text-xs font-mono text-[#767167] dark:text-[#857F74] mt-0.5">
                    Core Technologies
                  </p>
                </div>
                <div className="border-l border-[#171614]/10 dark:border-[#F5F2EB]/10 pl-4">
                  <AnimatedNumber value={40} suffix="%" />
                  <p className="text-xs font-mono text-[#767167] dark:text-[#857F74] mt-0.5">
                    Query Latency Cut
                  </p>
                </div>
              </div>
            </motion.div>

            {/* RIGHT COLUMN (7 Cols): Large Real Flagship Project Showcase */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.55, delay: prefersReducedMotion ? 0 : 0.1 }}
              className="lg:col-span-7 min-w-0 w-full"
            >
              <div className="rounded-2xl bg-[#181715] border border-[#171614]/15 dark:border-[#F5F2EB]/15 shadow-2xl overflow-hidden">
                {/* Editorial Frame Top Bar */}
                <div className="px-3.5 sm:px-4 py-3 bg-[#141311] border-b border-[#F5F2EB]/10 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF5A36] shrink-0" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F5F2EB]/25 shrink-0" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F5F2EB]/25 shrink-0" />
                    <span className="ml-1 text-[10px] sm:text-[11px] font-mono text-[#B8B2A6] tracking-wide truncate">
                      FLAGSHIP // OPCBS MICROSERVICES
                    </span>
                  </div>

                  {/* Interactive Preview Mode Switcher */}
                  <div className="flex flex-wrap p-0.5 rounded-lg bg-[#1D1C19] border border-[#F5F2EB]/10 gap-0.5">
                    <button
                      type="button"
                      onClick={() => setHeroView('product')}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-medium transition-colors cursor-pointer ${
                        heroView === 'product'
                          ? 'bg-[#FF5A36] text-[#F5F2EB]'
                          : 'text-[#B8B2A6] hover:text-[#F5F2EB]'
                      }`}
                    >
                      <Monitor className="h-3 w-3" />
                      <span>01. Product UI</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroView('topology')}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-medium transition-colors cursor-pointer ${
                        heroView === 'topology'
                          ? 'bg-[#FF5A36] text-[#F5F2EB]'
                          : 'text-[#B8B2A6] hover:text-[#F5F2EB]'
                      }`}
                    >
                      <Workflow className="h-3 w-3" />
                      <span>02. Outbox Flow</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroView('telemetry')}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-medium transition-colors cursor-pointer ${
                        heroView === 'telemetry'
                          ? 'bg-[#FF5A36] text-[#F5F2EB]'
                          : 'text-[#B8B2A6] hover:text-[#F5F2EB]'
                      }`}
                    >
                      <Terminal className="h-3 w-3" />
                      <span>03. MySQL Live</span>
                    </button>
                  </div>
                </div>

                {/* Large Viewport Display (16:10 aspect ratio so every product detail is readable) */}
                {heroView === 'product' && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121210] group">
                    <img
                      src="/images/opcbs-preview.jpg"
                      alt="OPCBS Hospital Appointment Booking & Microservices Telemetry Dashboard"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                      loading="eager"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121210]/80 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#121210]/90 backdrop-blur-md border border-[#F5F2EB]/15 text-xs font-mono text-[#F5F2EB]">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        <span>Real-time Doctor Slots • Patient Scheduling Timeline • DB Telemetry (99.99%)</span>
                      </div>
                    </div>
                  </div>
                )}

                {heroView === 'topology' && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121210] group">
                    <img
                      src="/images/microservices-diagram.jpg"
                      alt="OPCBS Microservices & Transactional Outbox Architecture Topology"
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121210]/85 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#121210]/90 backdrop-blur-md border border-[#F5F2EB]/15 text-xs font-mono text-[#F5F2EB]">
                        <span className="h-2 w-2 rounded-full bg-[#FF5A36]" />
                        <span>API Gateway ➔ Auth &amp; Booking Services ➔ Atomic Outbox Table ➔ Event Broker</span>
                      </div>
                    </div>
                  </div>
                )}

                {heroView === 'telemetry' && (
                  <div className="relative aspect-[16/10] w-full bg-[#121210] p-5 sm:p-6 flex flex-col justify-between overflow-y-auto font-mono text-xs text-[#F5F2EB]">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F5F2EB]/10">
                        <div className="flex items-center gap-2">
                          <span
                            className={`h-2.5 w-2.5 rounded-full ${
                              dbHealth.connected ? 'bg-emerald-400 animate-pulse' : 'bg-[#FF5A36]'
                            }`}
                          />
                          <span className="font-semibold">
                            {dbHealth.connected
                              ? 'Spring Boot 3 + MySQL 8.0 Pool Active'
                              : 'MySQL 8.0 Schema Ready (Local Snapshot Fallback)'}
                          </span>
                        </div>
                        {dbHealth.latencyMs !== undefined && (
                          <span className="text-[11px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                            {dbHealth.latencyMs}ms
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="p-3 rounded-lg bg-[#181715] border border-[#F5F2EB]/10">
                          <span className="text-[10px] uppercase tracking-wider text-[#857F74] block mb-1">
                            Active REST API &amp; MySQL Pool
                          </span>
                          <code className="text-[11px] text-[#FF7455] break-all">
                            {API_ENDPOINT}
                          </code>
                        </div>
                        <div className="p-3 rounded-lg bg-[#181715] border border-[#F5F2EB]/10">
                          <span className="text-[10px] uppercase tracking-wider text-[#857F74] block mb-1">
                            Normalized Schema Tables
                          </span>
                          <span className="text-[11px] text-[#EAE5DA]">
                            projects • skills • experiences • educations • certifications • timeline_items • contact_messages
                          </span>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-lg bg-[#181715] border border-[#F5F2EB]/10 text-[11px] leading-relaxed text-[#B8B2A6] space-y-1">
                        <div>
                          <span className="text-[#FF5A36]">@Transactional</span>
                        </div>
                        <div>
                          <span className="text-[#FF7455]">public</span> AppointmentDto{' '}
                          <span className="text-[#F5F2EB]">bookSlotWithOutbox</span>(BookingCommand cmd) {'{'}
                        </div>
                        <div className="pl-4 text-[#B8B2A6]">
                          appointmentRepo.save(cmd.toEntity()); <span className="text-[#857F74]">// 3NF unique slot constraint</span>
                        </div>
                        <div className="pl-4 text-[#B8B2A6]">
                          outboxRepo.save(OutboxEvent.of(<span className="text-emerald-400">"BOOKING_CREATED"</span>, cmd));
                        </div>
                        <div>{'}'}</div>
                      </div>
                    </div>

                    <div className="pt-3 flex items-center justify-between gap-2 border-t border-[#F5F2EB]/10">
                      <span className="text-[11px] text-[#857F74]">{dbHealth.database}</span>
                      <button
                        type="button"
                        onClick={handleTestMySQL}
                        disabled={isPinging}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FF5A36] hover:bg-[#E84825] text-[#F5F2EB] text-[11px] font-semibold transition-colors cursor-pointer disabled:opacity-60"
                      >
                        <RefreshCw className={`h-3 w-3 ${isPinging ? 'animate-spin' : ''}`} />
                        <span>{isPinging ? 'Pinging...' : 'Test MySQL Connection'}</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Caption & Quick Case Study Footer under Hero Image */}
                <div className="px-4 sm:px-5 py-3.5 bg-[#181715] border-t border-[#F5F2EB]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#F5F2EB] font-heading">
                        OPCBS — Enterprise Healthcare Scheduling Platform
                      </span>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#FF5A36]/15 text-[#FF5A36]">
                        Java 21 • Spring Boot 3 • Outbox
                      </span>
                    </div>
                    <p className="text-xs text-[#B8B2A6]">
                      Solves distributed dual-write failures &amp; concurrent slot collisions across microservices.
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => setActiveModalProject(flagshipProject)}
                      className="group/link inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#FF5A36] hover:text-[#FF7455] cursor-pointer"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
                    </button>
                    {flagshipProject.liveLink && (
                      <a
                        href={flagshipProject.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#EAE5DA] hover:text-[#FF5A36]"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 01 // FEATURED PROJECTS — FULL-WIDTH FLAGSHIP + ASYMMETRIC PAIRS
          ===================================================================== */}
      <section
        id="featured-projects"
        className="py-20 sm:py-24 border-b border-[#171614]/10 dark:border-[#F5F2EB]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Editorial Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#171614]/10 dark:border-[#F5F2EB]/10">
            <div className="space-y-2 max-w-2xl">
              <span className="editorial-kicker block">01 // FEATURED ENGINEERING WORKS</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#171614] dark:text-[#F5F2EB] font-heading tracking-tight">
                Selected Systems &amp; Case Studies
              </h2>
            </div>
            <p className="text-sm text-[#4A4740] dark:text-[#B8B2A6] max-w-md leading-relaxed">
              Every project is structured around a real engineering problem, the backend &amp; database architecture I directly implemented, and measurable results.
            </p>
          </div>

          {/* -----------------------------------------------------------------
              FLAGSHIP PROJECT — FULL-WIDTH (12 COLS) WITH SIGNATURE CURTAIN REVEAL
              ----------------------------------------------------------------- */}
          <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#181715] border border-[#171614]/12 dark:border-[#F5F2EB]/12 overflow-hidden shadow-xl">
            {/* Top Bar */}
            <div className="px-4 sm:px-6 py-4 border-b border-[#171614]/10 dark:border-[#F5F2EB]/10 flex flex-wrap items-center justify-between gap-3 bg-[#EFECE4]/60 dark:bg-[#141311]">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
                <span className="px-2.5 py-1 rounded-md bg-[#FF5A36] text-[#F5F2EB] font-mono text-[11px] font-bold uppercase tracking-wider">
                  01 / FLAGSHIP SYSTEM
                </span>
                <span className="font-mono text-xs text-[#4A4740] dark:text-[#B8B2A6] break-words">
                  Healthcare Microservices • Transactional Outbox Pattern
                </span>
              </div>

              {/* Switch between Real Product Screenshot & Architecture Diagram */}
              <div className="flex flex-wrap p-0.5 rounded-lg bg-[#F6F3EC] dark:bg-[#1D1C19] border border-[#171614]/10 dark:border-[#F5F2EB]/10 gap-0.5">
                <button
                  type="button"
                  onClick={() => setFlagshipVisual('dashboard')}
                  className={`px-3 py-1 rounded-md text-xs font-mono font-medium transition-colors cursor-pointer ${
                    flagshipVisual === 'dashboard'
                      ? 'bg-[#FF5A36] text-[#F5F2EB]'
                      : 'text-[#4A4740] dark:text-[#B8B2A6] hover:text-[#171614] dark:hover:text-[#F5F2EB]'
                  }`}
                >
                  Booking &amp; Telemetry UI
                </button>
                <button
                  type="button"
                  onClick={() => setFlagshipVisual('topology')}
                  className={`px-3 py-1 rounded-md text-xs font-mono font-medium transition-colors cursor-pointer ${
                    flagshipVisual === 'topology'
                      ? 'bg-[#FF5A36] text-[#F5F2EB]'
                      : 'text-[#4A4740] dark:text-[#B8B2A6] hover:text-[#171614] dark:hover:text-[#F5F2EB]'
                  }`}
                >
                  Outbox Event Topology
                </button>
              </div>
            </div>

            {/* Signature Scroll Reveal Media Frame (Image rises from bottom within frame) */}
            <div className="relative overflow-hidden bg-[#121210] border-b border-[#171614]/10 dark:border-[#F5F2EB]/10">
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { y: 48, opacity: 0, clipPath: 'inset(12% 0% 0% 0%)' }
                }
                whileInView={{ y: 0, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                viewport={{ once: true, margin: '-60px' }}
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
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121210]/75 via-transparent to-transparent pointer-events-none" />
              </motion.div>
            </div>

            {/* Staggered Text Narrative: Title + Problem -> What I Built -> Outcome + Links */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.5,
                delay: prefersReducedMotion ? 0 : 0.16,
              }}
              className="p-6 sm:p-8 lg:p-10 space-y-8"
            >
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#171614]/10 dark:border-[#F5F2EB]/10">
                <div className="space-y-2 max-w-3xl">
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#171614] dark:text-[#F5F2EB] font-heading tracking-tight">
                    {flagshipProject.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4A4740] dark:text-[#B8B2A6] leading-relaxed">
                    {flagshipProject.longDescription || flagshipProject.description}
                  </p>
                </div>

                {/* Action Links */}
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveModalProject(flagshipProject)}
                    className="group/btn inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A36] hover:bg-[#E84825] text-[#F5F2EB] text-xs font-mono font-semibold transition-all cursor-pointer"
                  >
                    <Workflow className="h-4 w-4" />
                    <span>Read Full Case Study</span>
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

              {/* 3-Column Editorial Narrative: Vấn đề -> Tôi đã làm gì -> Kết quả */}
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
                    Architected decoupled Auth &amp; Booking microservices behind Spring Cloud Gateway, implemented atomic PostgreSQL + Transactional Outbox persistence, and containerized with Docker Compose.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#F6F3EC] dark:bg-[#141311] border border-[#171614]/10 dark:border-[#F5F2EB]/10 space-y-2">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block">
                    03 // Kết quả (Engineering Outcome)
                  </span>
                  <p className="text-xs sm:text-sm text-[#4A4740] dark:text-[#B8B2A6] leading-relaxed">
                    Guaranteed at-least-once event delivery without distributed 2PC locks, prevented slot collisions via optimistic locking, and reduced schedule query latency by 40%.
                  </p>
                </div>
              </div>

              {/* Tech Stack Tags */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="text-xs font-mono text-[#767167] dark:text-[#857F74] mr-1">
                  STACK //
                </span>
                {flagshipProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#EFECE4] dark:bg-[#1D1C19] text-[#171614] dark:text-[#EAE5DA] border border-[#171614]/12 dark:border-[#F5F2EB]/12"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* -----------------------------------------------------------------
              SECONDARY PROJECTS — ASYMMETRIC PAIRING (7 COLS + 5 COLS, THEN 12 COLS)
              ----------------------------------------------------------------- */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {secondaryProjects.map((project, idx) => {
              const colSpanClass =
                idx === 0
                  ? 'lg:col-span-7'
                  : idx === 1
                  ? 'lg:col-span-5'
                  : 'lg:col-span-12';

              return (
                <div key={project.id} className={colSpanClass}>
                  <ProjectCard
                    project={project}
                    index={idx + 2}
                    layoutVariant={idx === 2 ? 'horizontal' : 'vertical'}
                    onOpenDetails={(p) => setActiveModalProject(p)}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 // ARCHITECTURAL RIGOR & TECH STACK MATRIX
          ===================================================================== */}
      <section className="py-20 border-b border-[#171614]/10 dark:border-[#F5F2EB]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#171614]/10 dark:border-[#F5F2EB]/10">
            <div className="space-y-2">
              <span className="editorial-kicker block">02 // TECHNICAL PROFICIENCY</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#171614] dark:text-[#F5F2EB] font-heading tracking-tight">
                Production Stack &amp; Core Disciplines
              </h2>
            </div>
            <p className="text-sm text-[#4A4740] dark:text-[#B8B2A6] max-w-md">
              Backend frameworks, relational databases, reliable messaging patterns, and frontend tooling used across my systems.
            </p>
          </div>

          {/* Hairline Grid Matrix (Inspired by chanhdai.com) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 border-t border-l border-[#171614]/12 dark:border-[#F5F2EB]/12 rounded-xl overflow-hidden">
            {techStack.map((tech) => (
              <div
                key={tech.name}
                className="p-5 bg-[#FFFFFF]/70 dark:bg-[#181715]/80 border-r border-b border-[#171614]/12 dark:border-[#F5F2EB]/12 hover:bg-[#FF5A36]/5 dark:hover:bg-[#FF5A36]/8 transition-colors group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="p-2 rounded-lg bg-[#EFECE4] dark:bg-[#1D1C19] text-[#FF5A36] border border-[#171614]/10 dark:border-[#F5F2EB]/10">
                    {tech.icon}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#767167] dark:text-[#857F74]">
                    {tech.category}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-[#171614] dark:text-[#F5F2EB] font-heading group-hover:text-[#FF5A36] transition-colors">
                  {tech.name}
                </h3>
              </div>
            ))}
          </div>

          {/* 4 Engineering Methodology Steps */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
            {[
              {
                num: '01',
                title: 'Contract & Schema First',
                desc: 'Define normalized 3NF relational tables, composite indexes, and REST contracts before writing business logic.',
                tag: 'Predictable APIs',
              },
              {
                num: '02',
                title: 'SOLID Layered Isolation',
                desc: 'Enforce strict separation between Controllers, Domain Services, and Repositories for maintainable code.',
                tag: 'Clean Architecture',
              },
              {
                num: '03',
                title: 'Transactional Integrity',
                desc: 'Guard state changes with explicit @Transactional boundaries, optimistic/pessimistic locks, and Outbox queues.',
                tag: 'Zero Data Loss',
              },
              {
                num: '04',
                title: 'Containerized Parity',
                desc: 'Package multi-service topologies with Docker Compose so local, staging, and production run identically.',
                tag: 'Docker Ready',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="glass-card p-6 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <span className="text-xs font-mono font-bold text-[#FF5A36] block">
                    STEP // {step.num}
                  </span>
                  <h4 className="font-bold text-base text-[#171614] dark:text-[#F5F2EB] font-heading">
                    {step.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#4A4740] dark:text-[#B8B2A6] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#171614]/10 dark:border-[#F5F2EB]/10 flex items-center gap-1.5 text-xs font-mono text-[#171614] dark:text-[#EAE5DA]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#FF5A36]" />
                  <span>{step.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03 // EDITORIAL CALL TO ACTION
          ===================================================================== */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#181715] text-[#F5F2EB] p-8 sm:p-14 border border-[#F5F2EB]/12 relative overflow-hidden">
          <div className="max-w-3xl space-y-5 relative z-10">
            <span className="editorial-kicker block">03 // NEXT CHAPTER</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading tracking-tight leading-tight">
              Ready to contribute clean backend engineering to your team.
            </h2>
            <p className="text-sm sm:text-base text-[#B8B2A6] max-w-xl leading-relaxed">
              Currently open for Java Backend &amp; Full-Stack Intern / Fresher roles in Hanoi or Remote. Let&apos;s discuss how my work on Spring Boot microservices and relational databases fits your engineering roadmap.
            </p>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <Button
                variant="primary"
                size="lg"
                icon={<ArrowRight className="h-4 w-4" />}
                iconPosition="right"
                onClick={() => navigate('/contact')}
              >
                Get in Touch
              </Button>
              <Button
                variant="outline"
                size="lg"
                icon={<Download className="h-4 w-4" />}
                onClick={() => setIsResumeOpen(true)}
                className="!border-[#F5F2EB]/25 !text-[#F5F2EB] hover:!border-[#FF5A36] hover:!text-[#FF5A36]"
              >
                View &amp; Download CV
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Modals */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      <ProjectDetailsModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </div>
  );
};

export default Home;
