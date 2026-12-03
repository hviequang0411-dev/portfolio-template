import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  ExternalLink,
  FolderGit2,
  Monitor,
  RefreshCw,
  Terminal,
  Workflow,
  CheckCircle2,
} from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Button } from '../components/Button';
import { ResumeModal } from '../components/ResumeModal';
import { ProjectDetailsModal } from '../components/ProjectDetailsModal';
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
      const incrementTime = Math.max(Math.floor(1000 / end), 25);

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
      className="text-2xl sm:text-3xl font-bold font-heading tracking-tight text-[#0A192F] dark:text-[#E6F1FF]"
    >
      {count}
      <span className="text-[#0D9488] dark:text-[#64FFDA]">{suffix}</span>
    </span>
  );
};

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [heroView, setHeroView] = useState<'product' | 'topology' | 'telemetry'>('product');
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

  const flagshipProject =
    projectsList.find((p) => p.id === 'opcbs-hospital-booking') || FALLBACK_PROJECTS[0];
  const secondaryProjects = projectsList.filter((p) => p.id !== flagshipProject.id);

  const scrollToFeatured = () => {
    const el = document.getElementById('featured-projects');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    } else {
      navigate('/projects');
    }
  };

  const coreTechnologies = [
    'Java 21 (OOP & Concurrency)',
    'Spring Boot 3 & Cloud Gateway',
    'Microservices & Outbox Pattern',
    'MySQL 8.0 & PostgreSQL',
    'Spring Security & Stateless JWT',
    'Hibernate / Spring Data JPA',
    'React 19 & TypeScript',
    'Docker & Docker Compose',
  ];

  const engineeringPillars = [
    {
      num: '01',
      title: 'Schema & API Contract First',
      desc: 'Design normalized 3NF relational schemas, composite unique constraints, and clean REST contracts before implementing business logic.',
    },
    {
      num: '02',
      title: 'SOLID Layered Architecture',
      desc: 'Enforce strict boundaries across Controllers, Domain Services, and Repositories for high testability and clean separation of concerns.',
    },
    {
      num: '03',
      title: 'Transactional Safety & Outbox',
      desc: 'Protect state transitions with @Transactional scopes, optimistic locking, and Transactional Outbox queues to prevent dual-write failures.',
    },
    {
      num: '04',
      title: 'Containerized Cloud Delivery',
      desc: 'Standardize runtime environments with multi-stage Docker builds, HikariCP pool tuning, and zero-downtime cloud deployments.',
    },
  ];

  return (
    <div className="w-full">
      {/* =====================================================================
          HERO SECTION — BRITTANY CHIANG CLASSIC + LIVE PRODUCT PREVIEW
          ===================================================================== */}
      <section className="relative pt-12 pb-20 sm:pt-16 sm:pb-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* LEFT COLUMN (6 Cols): Developer Intro & Primary CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
              className="lg:col-span-6 min-w-0 space-y-6"
            >
              <div className="space-y-3">
                <p className="font-mono text-sm sm:text-base text-[#0D9488] dark:text-[#64FFDA] font-medium">
                  Hi, my name is
                </p>

                <h1 className="text-4xl sm:text-5xl xl:text-[3.75rem] font-extrabold text-[#0A192F] dark:text-[#E6F1FF] leading-[1.08] tracking-tight font-heading">
                  Hoang Viet Quang.
                </h1>

                <h2 className="text-2xl sm:text-3xl xl:text-[2.25rem] font-bold text-[#475569] dark:text-[#8892B0] leading-[1.15] tracking-tight font-heading">
                  I engineer resilient backend systems.
                </h2>
              </div>

              <p className="text-sm sm:text-base text-[#475569] dark:text-[#8892B0] leading-relaxed max-w-xl">
                I&apos;m a final-year Software Engineering student specializing in building scalable{' '}
                <span className="text-[#0D9488] dark:text-[#64FFDA] font-medium">
                  Java 21 &amp; Spring Boot 3 microservices
                </span>
                , normalized{' '}
                <span className="text-[#0D9488] dark:text-[#64FFDA] font-medium">
                  MySQL 8.0 &amp; PostgreSQL
                </span>{' '}
                schemas, transactional outbox architectures, and responsive{' '}
                <span className="text-[#0D9488] dark:text-[#64FFDA] font-medium">
                  React 19
                </span>{' '}
                interfaces.
              </p>

              {/* CTA Group */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Button
                  variant="outline"
                  size="lg"
                  icon={<ArrowRight className="h-4 w-4" />}
                  iconPosition="right"
                  onClick={scrollToFeatured}
                >
                  Check out my work
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  icon={<Download className="h-4 w-4" />}
                  onClick={() => setIsResumeOpen(true)}
                >
                  View Resume
                </Button>
              </div>

              {/* Clean Metrics Bar */}
              <div className="pt-5 border-t border-slate-200 dark:border-[#233554] grid grid-cols-3 gap-4 max-w-lg">
                <div>
                  <AnimatedNumber value={8} suffix="+" />
                  <p className="text-[11px] font-mono text-[#64748B] dark:text-[#8892B0] mt-0.5">
                    Systems Built
                  </p>
                </div>
                <div className="border-l border-slate-200 dark:border-[#233554] pl-4">
                  <AnimatedNumber value={16} suffix="+" />
                  <p className="text-[11px] font-mono text-[#64748B] dark:text-[#8892B0] mt-0.5">
                    Technologies
                  </p>
                </div>
                <div className="border-l border-slate-200 dark:border-[#233554] pl-4">
                  <AnimatedNumber value={40} suffix="%" />
                  <p className="text-[11px] font-mono text-[#64748B] dark:text-[#8892B0] mt-0.5">
                    Latency Cut
                  </p>
                </div>
              </div>
            </motion.div>

            {/* RIGHT COLUMN (6 Cols): Live Flagship Product & Cloud MySQL Inspector */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: prefersReducedMotion ? 0 : 0.12 }}
              className="lg:col-span-6 min-w-0 w-full"
            >
              <div className="rounded-xl bg-[#112240] border border-[#233554] shadow-2xl shadow-[#020C1B]/50 overflow-hidden">
                {/* Browser Frame Header */}
                <div className="px-4 py-3 bg-[#0D1B33] border-b border-[#233554] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#64FFDA]" />
                    <span className="ml-2 text-[11px] font-mono text-[#8892B0] hidden sm:inline">
                      opcbs-microservices.app
                    </span>
                  </div>

                  {/* Interactive Preview Mode Switcher */}
                  <div className="flex flex-wrap p-0.5 rounded-lg bg-[#0A192F] border border-[#233554] gap-0.5">
                    <button
                      type="button"
                      onClick={() => setHeroView('product')}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-mono font-medium transition-colors cursor-pointer ${
                        heroView === 'product'
                          ? 'bg-[#64FFDA]/15 text-[#64FFDA]'
                          : 'text-[#8892B0] hover:text-[#CCD6F6]'
                      }`}
                    >
                      <Monitor className="h-3 w-3" />
                      <span>Product UI</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroView('topology')}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-mono font-medium transition-colors cursor-pointer ${
                        heroView === 'topology'
                          ? 'bg-[#64FFDA]/15 text-[#64FFDA]'
                          : 'text-[#8892B0] hover:text-[#CCD6F6]'
                      }`}
                    >
                      <Workflow className="h-3 w-3" />
                      <span>Outbox Flow</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroView('telemetry')}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-mono font-medium transition-colors cursor-pointer ${
                        heroView === 'telemetry'
                          ? 'bg-[#64FFDA]/15 text-[#64FFDA]'
                          : 'text-[#8892B0] hover:text-[#CCD6F6]'
                      }`}
                    >
                      <Terminal className="h-3 w-3" />
                      <span>MySQL Live</span>
                    </button>
                  </div>
                </div>

                {/* Preview Viewport */}
                {heroView === 'product' && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A192F] group">
                    <img
                      src="/images/opcbs-preview.jpg"
                      alt="OPCBS Hospital Appointment Booking & Microservices Telemetry Dashboard"
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      loading="eager"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/85 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#0A192F]/90 border border-[#64FFDA]/30 text-[11px] font-mono text-[#E6F1FF]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#64FFDA] animate-pulse" />
                        <span>Real-time Doctor Slots &amp; Microservice Telemetry</span>
                      </span>
                    </div>
                  </div>
                )}

                {heroView === 'topology' && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A192F] group">
                    <img
                      src="/images/microservices-diagram.jpg"
                      alt="OPCBS Microservices & Transactional Outbox Architecture Topology"
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/85 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-3 left-3.5 right-3.5">
                      <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#0A192F]/90 border border-[#64FFDA]/30 text-[11px] font-mono text-[#E6F1FF]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#64FFDA]" />
                        <span>API Gateway ➔ Auth &amp; Booking Services ➔ Outbox Table</span>
                      </span>
                    </div>
                  </div>
                )}

                {heroView === 'telemetry' && (
                  <div className="relative aspect-[16/10] w-full bg-[#0A192F] p-5 flex flex-col justify-between overflow-y-auto font-mono text-xs text-[#CCD6F6]">
                    <div className="space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#233554]">
                        <div className="flex items-center gap-2">
                          <span
                            className={`h-2 w-2 rounded-full ${
                              dbHealth.connected ? 'bg-[#64FFDA] animate-pulse' : 'bg-amber-400'
                            }`}
                          />
                          <span className="font-semibold text-[#E6F1FF]">
                            {dbHealth.connected
                              ? 'Spring Boot 3 + Cloud MySQL 8.0 Connected'
                              : 'MySQL 8.0 Schema Ready (Snapshot Mode)'}
                          </span>
                        </div>
                        {dbHealth.latencyMs !== undefined && (
                          <span className="text-[11px] px-2 py-0.5 rounded bg-[#64FFDA]/10 text-[#64FFDA] border border-[#64FFDA]/25">
                            {dbHealth.latencyMs}ms
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div className="p-3 rounded-lg bg-[#112240] border border-[#233554]">
                          <span className="text-[10px] uppercase tracking-wider text-[#8892B0] block mb-1">
                            Active REST Endpoint
                          </span>
                          <code className="text-[11px] text-[#64FFDA] break-all">
                            {API_ENDPOINT}
                          </code>
                        </div>
                        <div className="p-3 rounded-lg bg-[#112240] border border-[#233554]">
                          <span className="text-[10px] uppercase tracking-wider text-[#8892B0] block mb-1">
                            7 Normalized Tables
                          </span>
                          <span className="text-[11px] text-[#CCD6F6]">
                            projects • skills • experiences • educations • certifications • timeline_items • contact_messages
                          </span>
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-[#112240] border border-[#233554] text-[11px] leading-relaxed text-[#A8B2D1] space-y-0.5">
                        <div>
                          <span className="text-[#64FFDA]">@Transactional</span>
                        </div>
                        <div>
                          <span className="text-sky-300">public</span> AppointmentDto{' '}
                          <span className="text-[#E6F1FF]">bookSlotWithOutbox</span>(BookingCmd cmd) {'{'}
                        </div>
                        <div className="pl-3">
                          appointmentRepo.save(cmd.toEntity()); <span className="text-[#8892B0]">// 3NF unique slot</span>
                        </div>
                        <div className="pl-3">
                          outboxRepo.save(OutboxEvent.of(<span className="text-[#64FFDA]">&quot;BOOKING_CREATED&quot;</span>));
                        </div>
                        <div>{'}'}</div>
                      </div>
                    </div>

                    <div className="pt-2.5 flex items-center justify-between gap-2 border-t border-[#233554]">
                      <span className="text-[11px] text-[#8892B0]">{dbHealth.database}</span>
                      <button
                        type="button"
                        onClick={handleTestMySQL}
                        disabled={isPinging}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#64FFDA] hover:bg-[#52E8C4] text-[#0A192F] text-[11px] font-semibold transition-colors cursor-pointer disabled:opacity-60"
                      >
                        <RefreshCw className={`h-3 w-3 ${isPinging ? 'animate-spin' : ''}`} />
                        <span>{isPinging ? 'Testing...' : 'Test MySQL Connection'}</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Caption Footer */}
                <div className="px-4 py-3 bg-[#112240] border-t border-[#233554] flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-mono text-[#A8B2D1]">
                    <span className="text-[#64FFDA] font-semibold">Featured:</span>{' '}
                    OPCBS Microservices • Java 21 • Spring Boot 3
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveModalProject(flagshipProject)}
                    className="group/link inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#64FFDA] hover:underline cursor-pointer"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          01. SOME THINGS I'VE BUILT — SIGNATURE OVERLAPPING FLAGSHIP + 3-COL GRID
          ===================================================================== */}
      <section id="featured-projects" className="py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Numbered Heading */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="numbered-heading">
              <span className="font-mono text-lg sm:text-xl font-normal text-[#0D9488] dark:text-[#64FFDA]">
                01.
              </span>
              <span>Some Things I&apos;ve Built</span>
            </h2>
            <button
              type="button"
              onClick={() => navigate('/projects')}
              className="group/link inline-flex items-center gap-1.5 font-mono text-xs text-[#0D9488] dark:text-[#64FFDA] hover:underline self-start sm:self-auto cursor-pointer"
            >
              <span>View All Case Studies</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
            </button>
          </div>

          {/* Signature Overlapping Flagship Feature (Brittany Chiang Classic) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-0"
          >
            {/* Left 7 Cols: Screenshot with subtle navy-mint veil clearing on hover */}
            <div className="lg:col-span-7 relative rounded-xl overflow-hidden border border-slate-200 dark:border-[#233554] bg-[#112240] shadow-xl group">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src="/images/opcbs-preview.jpg"
                  alt={flagshipProject.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[#0A192F]/35 group-hover:bg-transparent transition-colors duration-300 pointer-events-none" />
              </div>
            </div>

            {/* Right 6 Cols (Overlapping 1 column on desktop): Elevated Narrative Card */}
            <div className="lg:col-span-6 lg:-ml-16 relative z-10 lg:text-right space-y-4">
              <div className="space-y-1">
                <span className="font-mono text-xs text-[#0D9488] dark:text-[#64FFDA] font-medium block">
                  Featured Project // Flagship System
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#0A192F] dark:text-[#E6F1FF] font-heading">
                  {flagshipProject.title}
                </h3>
              </div>

              <div className="p-5 sm:p-6 rounded-xl bg-white dark:bg-[#112240] border border-slate-200 dark:border-[#233554] shadow-xl shadow-[#020C1B]/10 dark:shadow-[#020C1B]/70 text-left space-y-3">
                <p className="text-sm text-[#475569] dark:text-[#A8B2D1] leading-relaxed">
                  {flagshipProject.longDescription || flagshipProject.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200 dark:border-[#233554] text-xs">
                  <div>
                    <span className="font-mono font-semibold text-[#0D9488] dark:text-[#64FFDA] block mb-0.5">
                      Problem Solved
                    </span>
                    <span className="text-[#475569] dark:text-[#8892B0]">
                      Eliminated dual-write race conditions &amp; double-booked clinic slots.
                    </span>
                  </div>
                  <div>
                    <span className="font-mono font-semibold text-[#0D9488] dark:text-[#64FFDA] block mb-0.5">
                      Measured Result
                    </span>
                    <span className="text-[#475569] dark:text-[#8892B0]">
                      At-least-once Outbox delivery &amp; 40% faster schedule queries.
                    </span>
                  </div>
                </div>
              </div>

              {/* Tech List */}
              <ul className="flex flex-wrap lg:justify-end gap-x-4 gap-y-1.5 font-mono text-xs text-[#475569] dark:text-[#A8B2D1]">
                {flagshipProject.techStack.slice(0, 6).map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>

              {/* Links */}
              <div className="flex items-center lg:justify-end gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => setActiveModalProject(flagshipProject)}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0D9488] dark:text-[#64FFDA] hover:underline cursor-pointer"
                >
                  <Workflow className="h-4 w-4" />
                  <span>Architecture Case Study</span>
                </button>
                <a
                  href={flagshipProject.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Repository"
                  className="p-1.5 text-[#475569] dark:text-[#CCD6F6] hover:text-[#0D9488] dark:hover:text-[#64FFDA] transition-colors"
                >
                  <GithubIcon className="h-5 w-5" />
                </a>
                {flagshipProject.liveLink && (
                  <a
                    href={flagshipProject.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Live Demo"
                    className="p-1.5 text-[#475569] dark:text-[#CCD6F6] hover:text-[#0D9488] dark:hover:text-[#64FFDA] transition-colors"
                  >
                    <ExternalLink className="h-5 w-5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>

          {/* Secondary Projects: "Other Noteworthy Projects" Folder Grid */}
          <div className="space-y-8 pt-6">
            <div className="text-center space-y-2">
              <h3 className="text-xl sm:text-2xl font-bold text-[#0A192F] dark:text-[#E6F1FF] font-heading">
                Other Noteworthy Systems
              </h3>
              <button
                type="button"
                onClick={() => navigate('/projects')}
                className="font-mono text-xs text-[#0D9488] dark:text-[#64FFDA] hover:underline cursor-pointer"
              >
                view the full project archive
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {secondaryProjects.map((proj, idx) => (
                <motion.article
                  key={proj.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.35, delay: prefersReducedMotion ? 0 : idx * 0.08 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                  className="glass-card p-6 sm:p-7 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <FolderGit2 className="h-9 w-9 text-[#0D9488] dark:text-[#64FFDA] stroke-[1.5]" />
                      <div className="flex items-center gap-3 text-[#64748B] dark:text-[#A8B2D1]">
                        <a
                          href={proj.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${proj.title} GitHub`}
                          className="hover:text-[#0D9488] dark:hover:text-[#64FFDA] transition-colors"
                        >
                          <GithubIcon className="h-4.5 w-4.5" />
                        </a>
                        {proj.liveLink && (
                          <a
                            href={proj.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${proj.title} Live Demo`}
                            className="hover:text-[#0D9488] dark:hover:text-[#64FFDA] transition-colors"
                          >
                            <ExternalLink className="h-4.5 w-4.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveModalProject(proj)}
                      className="text-left block w-full cursor-pointer"
                    >
                      <h4 className="text-lg font-bold text-[#0A192F] dark:text-[#E6F1FF] group-hover:text-[#0D9488] dark:group-hover:text-[#64FFDA] transition-colors font-heading">
                        {proj.title}
                      </h4>
                    </button>

                    <p className="text-xs sm:text-sm text-[#475569] dark:text-[#A8B2D1] leading-relaxed">
                      {proj.description}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-slate-200 dark:border-[#233554] space-y-3">
                    <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-[#64748B] dark:text-[#8892B0]">
                      {proj.techStack.slice(0, 4).map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => setActiveModalProject(proj)}
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#0D9488] dark:text-[#64FFDA] hover:underline cursor-pointer"
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          02. CORE TECHNOLOGIES & ENGINEERING PRINCIPLES
          ===================================================================== */}
      <section className="py-20 border-t border-slate-200 dark:border-[#233554]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <h2 className="numbered-heading">
            <span className="font-mono text-lg sm:text-xl font-normal text-[#0D9488] dark:text-[#64FFDA]">
              02.
            </span>
            <span>Engineering Rigor &amp; Stack</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left 5 cols: Bullet Tech Stack */}
            <div className="lg:col-span-5 space-y-5">
              <p className="text-sm sm:text-base text-[#475569] dark:text-[#8892B0] leading-relaxed">
                Here are the core technologies and architectural patterns I apply to deliver reliable, production-grade software:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 font-mono text-xs sm:text-[13px] text-[#334155] dark:text-[#CCD6F6]">
                {coreTechnologies.map((tech) => (
                  <li key={tech} className="flex items-center gap-2.5">
                    <span className="text-[#0D9488] dark:text-[#64FFDA] text-sm">▹</span>
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Button variant="outline" size="sm" onClick={() => navigate('/skills')}>
                  Explore Full Skill Matrix
                </Button>
              </div>
            </div>

            {/* Right 7 cols: 4 Methodology Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {engineeringPillars.map((pillar) => (
                <div
                  key={pillar.num}
                  className="glass-card p-5 space-y-2.5 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="font-mono text-xs font-semibold text-[#0D9488] dark:text-[#64FFDA] block">
                      {pillar.num}.
                    </span>
                    <h3 className="font-bold text-base text-[#0A192F] dark:text-[#E6F1FF] font-heading">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] dark:text-[#8892B0] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                  <div className="pt-2 flex items-center gap-1.5 font-mono text-[11px] text-[#0D9488] dark:text-[#64FFDA]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Production Standard</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          03. WHAT'S NEXT? — CENTERED GET IN TOUCH CTA
          ===================================================================== */}
      <section className="py-24 max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-5">
        <span className="font-mono text-sm font-medium text-[#0D9488] dark:text-[#64FFDA] block">
          03. What&apos;s Next?
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0A192F] dark:text-[#E6F1FF] font-heading tracking-tight">
          Get In Touch
        </h2>
        <p className="text-sm sm:text-base text-[#475569] dark:text-[#8892B0] max-w-lg mx-auto leading-relaxed">
          I&apos;m currently open to Java Backend &amp; Full-Stack Intern / Fresher opportunities. Whether you have a role, a technical question, or just want to say hello, my inbox is always open!
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-3">
          <Button variant="outline" size="lg" onClick={() => navigate('/contact')}>
            Say Hello
          </Button>
          <Button
            variant="primary"
            size="lg"
            icon={<Download className="h-4 w-4" />}
            onClick={() => setIsResumeOpen(true)}
          >
            Download CV
          </Button>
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
