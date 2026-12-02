import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, Printer, Check, Copy } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { DatabaseStatusBadge } from './DatabaseStatusBadge';
import {
  FALLBACK_PROJECTS,
  FALLBACK_SKILLS,
  FALLBACK_EXPERIENCES,
  FALLBACK_EDUCATIONS,
  FALLBACK_CERTIFICATIONS,
} from '../data/portfolioFallbackData';
import { getResumeData, type DataSource, type ResumeData } from '../services/portfolioApi';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const INITIAL_RESUME_DATA: ResumeData = {
  projects: FALLBACK_PROJECTS,
  skills: FALLBACK_SKILLS,
  experiences: FALLBACK_EXPERIENCES,
  educations: FALLBACK_EDUCATIONS,
  certifications: FALLBACK_CERTIFICATIONS,
};

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [resumeData, setResumeData] = useState<ResumeData>(INITIAL_RESUME_DATA);
  const [dataSource, setDataSource] = useState<DataSource>('fallback');

  useEffect(() => {
    if (!isOpen) return;
    let mounted = true;
    getResumeData().then(({ data, source }) => {
      if (mounted) {
        setResumeData(data);
        setDataSource(source);
      }
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      mounted = false;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const backendSkills = resumeData.skills.filter((s) => s.category === 'backend').map((s) => s.name);
  const databaseSkills = resumeData.skills.filter((s) => s.category === 'database').map((s) => s.name);
  const frontendSkills = resumeData.skills.filter((s) => s.category === 'frontend').map((s) => s.name);
  const toolSkills = resumeData.skills.filter((s) => s.category === 'tool').map((s) => s.name);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const projectsText = resumeData.projects
      .map(
        (p, idx) =>
          `${idx + 1}. ${p.title} (${p.techStack.join(', ')})\n${p.features.map((f) => `- ${f}`).join('\n')}`
      )
      .join('\n\n');

    const experiencesText = resumeData.experiences
      .map(
        (exp) =>
          `${exp.role} — ${exp.company} (${exp.duration})\n${(exp.highlights && exp.highlights.length > 0 ? exp.highlights : exp.description.slice(0, 2))
            .map((line) => `- ${line}`)
            .join('\n')}`
      )
      .join('\n\n');

    const educationText = resumeData.educations
      .map(
        (edu) =>
          `${edu.degree} (${edu.duration})\n${edu.institution}${edu.location ? ` - ${edu.location}` : ''}\n${
            edu.gpa ? `- GPA: ${edu.gpa}` : ''
          }${edu.honors ? ` | ${edu.honors}` : ''}\n- Coursework: ${edu.keyCourses.join(', ')}`
      )
      .join('\n\n');

    const certsText = resumeData.certifications
      .map((c) => `- ${c.title} — ${c.issuer} (${c.date})`)
      .join('\n');

    const textContent = `
HOANG VIET QUANG - JAVA BACKEND & FULL-STACK DEVELOPER
Email: quang.hv.work@gmail.com | Phone: +84 987 654 321 | Hanoi, Vietnam
GitHub: github.com/hoangvietquang | LinkedIn: linkedin.com/in/hoangvietquang

PROFESSIONAL SUMMARY
Final-year Software Engineering student specializing in Java Backend and Full-Stack Development. Proven experience architecting microservices with Spring Boot 3, implementing Transactional Outbox patterns, optimizing MySQL 8.0 / PostgreSQL schemas, and deploying containerized applications with Docker.

TECHNICAL SKILLS
- Backend: ${backendSkills.join(', ')}
- Databases: ${databaseSkills.join(', ')}
- Frontend: ${frontendSkills.join(', ')}
- Tools & DevOps: ${toolSkills.join(', ')}

FEATURED PROJECTS
${projectsText}

PRACTICAL EXPERIENCE
${experiencesText}

EDUCATION
${educationText}

CERTIFICATIONS
${certsText}
    `.trim();

    navigator.clipboard.writeText(textContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Curriculum Vitae"
        className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 print:p-0 print:bg-white print:fixed-none"
      >
        {/* Modal Overlay / Backdrop */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0"
          onClick={onClose}
        />

        {/* Modal Dialog */}
        <motion.div
          initial={prefersReducedMotion ? false : { scale: 0.96, opacity: 0, y: 12 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.96, opacity: 0, y: 12 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          className="relative z-10 w-full max-w-4xl bg-white dark:bg-[#181715] border border-zinc-200 dark:border-[#F5F2EB]/15 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] print:max-h-none print:shadow-none print:border-none print:rounded-none"
        >
          {/* Action Toolbar (Hidden in Print) */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-6 py-4 border-b border-zinc-200 dark:border-[#F5F2EB]/10 bg-zinc-50 dark:bg-[#141311] print:hidden">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-heading font-bold text-zinc-900 dark:text-[#F5F2EB] text-base">
                Curriculum Vitae (CV / Resume)
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold">
                ATS Optimized
              </span>
              <DatabaseStatusBadge source={dataSource} />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyText}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-zinc-200/80 dark:bg-[#1D1C19] text-zinc-700 dark:text-[#EAE5DA] hover:bg-zinc-300 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                title="Copy plain text CV"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Text'}</span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-[#FF5A36] hover:bg-[#E84825] text-[#F5F2EB] shadow-sm transition-colors cursor-pointer"
                title="Print or Save as PDF"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print / Save PDF</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-[#F5F2EB] hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Scrollable Printable Document Container */}
          <div className="overflow-y-auto p-6 sm:p-10 space-y-8 text-zinc-900 dark:text-[#F5F2EB] print:p-0 print:overflow-visible">
            {/* CV Header */}
            <header className="border-b border-zinc-200 dark:border-[#F5F2EB]/10 pb-6 space-y-3">
              <div className="flex flex-col sm:flex-row justify-between sm:items-baseline gap-2">
                <div>
                  <h1 className="text-3xl font-extrabold font-heading text-zinc-950 dark:text-[#F5F2EB] tracking-tight">
                    HOANG VIET QUANG
                  </h1>
                  <p className="text-base font-semibold text-[#FF5A36] font-mono mt-0.5">
                    Java Backend &amp; Full-Stack Developer
                  </p>
                </div>
                <div className="text-xs sm:text-right text-zinc-500 dark:text-[#B8B2A6] space-y-0.5 font-mono">
                  <p>Hanoi, Vietnam (Open to Relocation / Remote)</p>
                  <p>quang.hv.work@gmail.com | +84 987 654 321</p>
                </div>
              </div>

              {/* Links Bar */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono pt-1 text-zinc-600 dark:text-[#B8B2A6]">
                <a href="https://github.com/hoangvietquang" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-[#FF5A36]">
                  <GithubIcon className="h-3.5 w-3.5" /> github.com/hoangvietquang
                </a>
                <a href="https://linkedin.com/in/hoangvietquang" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-[#FF5A36]">
                  <LinkedinIcon className="h-3.5 w-3.5" /> linkedin.com/in/hoangvietquang
                </a>
              </div>
            </header>

            {/* Section 1: Summary */}
            <section className="space-y-2">
              <h2 className="text-sm font-bold font-mono uppercase tracking-widest text-zinc-950 dark:text-[#F5F2EB] border-b-2 border-[#FF5A36] pb-1 inline-block">
                Professional Summary
              </h2>
              <p className="text-xs sm:text-sm text-zinc-700 dark:text-[#B8B2A6] leading-relaxed text-justify">
                Motivated final-year Software Engineering student with rigorous academic training and hands-on experience designing
                resilient backend microservices in Java 21 and Spring Boot 3. Proven ability to implement asynchronous transactional
                patterns (Transactional Outbox), optimize relational schemas (MySQL 8.0, PostgreSQL, SQL Server), and build intuitive
                user interfaces with React 19 and TypeScript. Looking for a Fresher / Junior Java Backend or Full-Stack developer position.
              </p>
            </section>

            {/* Section 2: Technical Skills (Dynamic from MySQL `skills`) */}
            <section className="space-y-3">
              <h2 className="text-sm font-bold font-mono uppercase tracking-widest text-zinc-950 dark:text-[#F5F2EB] border-b-2 border-[#FF5A36] pb-1 inline-block">
                Technical Proficiencies
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                <div>
                  <span className="font-bold text-zinc-900 dark:text-[#F5F2EB]">Backend &amp; Architecture: </span>
                  <span className="text-zinc-600 dark:text-[#B8B2A6]">{backendSkills.join(', ')}</span>
                </div>
                <div>
                  <span className="font-bold text-zinc-900 dark:text-[#F5F2EB]">Databases &amp; ORM: </span>
                  <span className="text-zinc-600 dark:text-[#B8B2A6]">{databaseSkills.join(', ')}</span>
                </div>
                <div>
                  <span className="font-bold text-zinc-900 dark:text-[#F5F2EB]">Frontend UI: </span>
                  <span className="text-zinc-600 dark:text-[#B8B2A6]">{frontendSkills.join(', ')}</span>
                </div>
                <div>
                  <span className="font-bold text-zinc-900 dark:text-[#F5F2EB]">Tools &amp; DevOps: </span>
                  <span className="text-zinc-600 dark:text-[#B8B2A6]">{toolSkills.join(', ')}</span>
                </div>
              </div>
            </section>

            {/* Section 3: Engineering Projects (Dynamic from MySQL `projects`) */}
            <section className="space-y-4">
              <h2 className="text-sm font-bold font-mono uppercase tracking-widest text-zinc-950 dark:text-[#F5F2EB] border-b-2 border-[#FF5A36] pb-1 inline-block">
                Featured Projects
              </h2>

              <div className="space-y-4">
                {resumeData.projects.map((proj) => (
                  <div key={proj.id} className="space-y-1.5">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-baseline gap-1">
                      <h3 className="font-bold text-sm sm:text-base text-zinc-900 dark:text-[#F5F2EB]">
                        {proj.title}
                      </h3>
                      <a
                        href={proj.githubLink}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-mono text-zinc-500 hover:text-[#FF5A36] print:hidden"
                      >
                        GitHub ↗
                      </a>
                    </div>
                    <p className="text-xs font-mono text-[#FF5A36]">
                      {proj.techStack.join(', ')}
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-xs sm:text-[13px] text-zinc-700 dark:text-[#B8B2A6] pl-1">
                      {proj.features.slice(0, 4).map((feat, i) => (
                        <li key={i}>{feat}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 4: Practical Experience (Dynamic from MySQL `experiences`) */}
            <section className="space-y-4">
              <h2 className="text-sm font-bold font-mono uppercase tracking-widest text-zinc-950 dark:text-[#F5F2EB] border-b-2 border-[#FF5A36] pb-1 inline-block">
                Practical Experience
              </h2>

              <div className="space-y-3.5">
                {resumeData.experiences.map((exp) => (
                  <div key={exp.id} className="space-y-1">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-baseline">
                      <h3 className="font-bold text-sm text-zinc-900 dark:text-[#F5F2EB]">
                        {exp.role} <span className="font-normal text-zinc-500 dark:text-[#857F74]">— {exp.company}</span>
                      </h3>
                      <span className="text-xs font-mono text-zinc-500 dark:text-[#857F74]">{exp.duration}</span>
                    </div>
                    <ul className="list-disc list-inside space-y-0.5 text-xs sm:text-[13px] text-zinc-700 dark:text-[#B8B2A6] pl-1">
                      {(exp.highlights && exp.highlights.length > 0 ? exp.highlights : exp.description.slice(0, 2)).map(
                        (item, idx) => (
                          <li key={idx}>{item}</li>
                        )
                      )}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 5: Education (Dynamic from MySQL `educations`) */}
            <section className="space-y-3">
              <h2 className="text-sm font-bold font-mono uppercase tracking-widest text-zinc-950 dark:text-[#F5F2EB] border-b-2 border-[#FF5A36] pb-1 inline-block">
                Education
              </h2>
              {resumeData.educations.map((edu) => (
                <div key={edu.id} className="space-y-1.5">
                  <div className="flex flex-col sm:flex-row justify-between sm:items-baseline">
                    <div>
                      <h3 className="font-bold text-sm sm:text-base text-zinc-900 dark:text-[#F5F2EB]">
                        {edu.degree}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-600 dark:text-[#B8B2A6]">
                        {edu.institution}
                        {edu.location ? ` - ${edu.location}` : ''}
                      </p>
                    </div>
                    <span className="text-xs font-mono text-zinc-500 dark:text-[#857F74]">{edu.duration}</span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-[#B8B2A6]">
                    {edu.gpa && (
                      <>
                        <strong>GPA:</strong> {edu.gpa}
                        {edu.honors ? ` (${edu.honors})` : ''} •{' '}
                      </>
                    )}
                    <strong>Core Courses:</strong> {edu.keyCourses.join(', ')}
                  </p>
                </div>
              ))}
            </section>

            {/* Section 6: Certifications (Dynamic from MySQL `certifications`) */}
            <section className="space-y-2">
              <h2 className="text-sm font-bold font-mono uppercase tracking-widest text-zinc-950 dark:text-[#F5F2EB] border-b-2 border-[#FF5A36] pb-1 inline-block">
                Certifications
              </h2>
              <ul className="list-disc list-inside space-y-1 text-xs sm:text-[13px] text-zinc-700 dark:text-[#B8B2A6] pl-1">
                {resumeData.certifications.map((cert) => (
                  <li key={cert.id}>
                    <strong>{cert.title}</strong> — {cert.issuer} ({cert.date})
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ResumeModal;
