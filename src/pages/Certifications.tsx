import React, { useEffect, useState } from 'react';
import { Award, CheckCircle, Clock, ExternalLink } from 'lucide-react';
import { DatabaseStatusBadge } from '../components/DatabaseStatusBadge';
import { FALLBACK_CERTIFICATIONS } from '../data/portfolioFallbackData';
import { getCertifications, type DataSource } from '../services/portfolioApi';
import type { Certification } from '../types';
import { motion, useReducedMotion } from 'framer-motion';

export const Certifications: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [certifications, setCertifications] = useState<Certification[]>(FALLBACK_CERTIFICATIONS);
  const [dataSource, setDataSource] = useState<DataSource>('fallback');

  useEffect(() => {
    let mounted = true;
    getCertifications().then(({ data, source }) => {
      if (mounted) {
        setCertifications(data);
        setDataSource(source);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-14 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-slate-200 dark:border-[#233554]">
        <div className="space-y-3 max-w-2xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0D9488] dark:text-[#64FFDA]">
              06. Credentials &amp; Training
            </span>
            <DatabaseStatusBadge source={dataSource} />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0A192F] dark:text-[#E6F1FF] tracking-tight font-heading">
            Certifications
          </h1>
          <p className="text-sm sm:text-base text-[#475569] dark:text-[#8892B0] leading-relaxed">
            Verified technical course completions, SQL engineering assessments, and continuous professional milestones.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl">
        {certifications.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, delay: prefersReducedMotion ? 0 : idx * 0.08 }}
            whileHover={prefersReducedMotion ? undefined : { y: -4 }}
            className="glass-card p-6 flex flex-col justify-between min-h-[190px]"
          >
            <div className="flex gap-4">
              <div className="p-3 rounded-lg bg-[#0D9488]/10 dark:bg-[#64FFDA]/10 border border-[#0D9488]/25 dark:border-[#64FFDA]/25 text-[#0D9488] dark:text-[#64FFDA] h-fit shrink-0">
                <Award className="h-5 w-5" />
              </div>

              <div className="space-y-1.5">
                <h2 className="font-bold text-[#0A192F] dark:text-[#E6F1FF] text-base sm:text-lg leading-snug font-heading">
                  {cert.title}
                </h2>
                <p className="text-xs sm:text-sm font-mono font-medium text-[#0D9488] dark:text-[#64FFDA]">
                  {cert.issuer}
                </p>
                <p className="text-xs text-[#64748B] dark:text-[#8892B0] font-mono">
                  Issued: {cert.date}
                </p>
              </div>
            </div>

            <div className="flex justify-between items-center mt-5 pt-4 border-t border-slate-200 dark:border-[#233554]">
              {cert.status === 'active' ? (
                <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-[#0D9488] dark:text-[#64FFDA]">
                  <CheckCircle className="h-4 w-4" />
                  <span>Verified Credential</span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-amber-600 dark:text-amber-400">
                  <Clock className="h-4 w-4" />
                  <span>Targeted Milestone</span>
                </div>
              )}

              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#0D9488] dark:text-[#64FFDA] hover:underline"
                >
                  <span>Verify</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Certifications;
