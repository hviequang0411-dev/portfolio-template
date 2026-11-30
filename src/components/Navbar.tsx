import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Code2, FileText, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ResumeModal } from './ResumeModal';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const navLinks = [
    { name: 'Home', path: '/', index: '01' },
    { name: 'Projects', path: '/projects', index: '02' },
    { name: 'Experience', path: '/experience', index: '03' },
    { name: 'Skills', path: '/skills', index: '04' },
    { name: 'About', path: '/about', index: '05' },
    { name: 'Certifications', path: '/certifications', index: '06' },
    { name: 'Contact', path: '/contact', index: '07' },
  ];

  return (
    <>
      <nav className="sticky top-0 z-40 glass-nav">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Editorial Brand Signature */}
            <div className="flex-shrink-0 flex items-center gap-3">
              <NavLink
                to="/"
                className="flex items-center gap-2.5 text-[#171614] dark:text-[#F5F2EB] font-bold text-lg font-heading tracking-tight group"
              >
                <div className="w-8 h-8 rounded-lg bg-[#FF5A36] text-[#F5F2EB] flex items-center justify-center shadow-sm shadow-[#FF5A36]/25 group-hover:bg-[#E84825] transition-colors">
                  <Code2 className="h-4 w-4" />
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-bold tracking-tight">HVQ</span>
                  <span className="text-[#FF5A36] font-mono text-xs font-semibold">/26</span>
                </div>
              </NavLink>
              <span className="hidden lg:inline-block h-3.5 w-px bg-[#171614]/15 dark:bg-[#F5F2EB]/15" />
              <span className="hidden lg:inline-block font-mono text-[11px] text-[#767167] dark:text-[#857F74] tracking-wider uppercase">
                Java Backend & Distributed Systems
              </span>
            </div>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-5 lg:gap-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `group relative py-1 text-xs sm:text-[13px] font-medium transition-colors duration-200 ${
                      isActive
                        ? 'text-[#FF5A36] font-semibold'
                        : 'text-[#4A4740] dark:text-[#B8B2A6] hover:text-[#171614] dark:hover:text-[#F5F2EB]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.name}</span>
                      {isActive && (
                        <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FF5A36] rounded-full" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}

              {/* Quick Resume Button on Navbar */}
              <button
                type="button"
                onClick={() => setIsResumeOpen(true)}
                className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-[#FF5A36]/12 hover:bg-[#FF5A36] text-[#FF5A36] hover:text-[#F5F2EB] border border-[#FF5A36]/30 transition-all duration-200 cursor-pointer"
                title="View Resume / CV"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Resume</span>
                <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>

            {/* Mobile Right Menu: CV button + Hamburger */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                type="button"
                onClick={() => setIsResumeOpen(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-mono font-semibold bg-[#FF5A36]/12 text-[#FF5A36] border border-[#FF5A36]/30"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>CV</span>
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="text-[#4A4740] dark:text-[#B8B2A6] hover:text-[#FF5A36] p-2 rounded-lg bg-[#EFECE4] dark:bg-[#1D1C19] border border-[#171614]/10 dark:border-[#F5F2EB]/10"
                aria-label="Toggle navigation menu"
                aria-expanded={isOpen}
              >
                {isOpen ? <X className="h-5 w-5 text-[#FF5A36]" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
              className="md:hidden border-t border-[#171614]/10 dark:border-[#F5F2EB]/10 bg-[#F6F3EC]/98 dark:bg-[#121210]/98 backdrop-blur-xl px-4 pt-3 pb-5 space-y-1"
            >
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#FF5A36]/12 text-[#FF5A36] font-semibold'
                        : 'text-[#4A4740] dark:text-[#B8B2A6] hover:bg-[#171614]/5 dark:hover:bg-[#F5F2EB]/5'
                    }`
                  }
                >
                  <span>{link.name}</span>
                  <span className="font-mono text-[11px] opacity-60">{link.index}</span>
                </NavLink>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </>
  );
};

export default Navbar;
