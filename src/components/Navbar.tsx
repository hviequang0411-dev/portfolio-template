import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, FileText } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ResumeModal } from './ResumeModal';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const navLinks = [
    { name: 'Home', path: '/', num: '01.' },
    { name: 'About', path: '/about', num: '02.' },
    { name: 'Experience', path: '/experience', num: '03.' },
    { name: 'Projects', path: '/projects', num: '04.' },
    { name: 'Skills', path: '/skills', num: '05.' },
    { name: 'Certifications', path: '/certifications', num: '06.' },
    { name: 'Contact', path: '/contact', num: '07.' },
  ];

  return (
    <>
      <nav className="sticky top-0 z-40 glass-nav">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between h-16 sm:h-18">
            {/* Hexagon Developer Monogram Logo */}
            <NavLink
              to="/"
              className="group flex items-center gap-3 text-[#0A192F] dark:text-[#E6F1FF] font-heading font-bold tracking-tight"
            >
              <div className="relative flex items-center justify-center w-9 h-9 rounded border border-[#0D9488] dark:border-[#64FFDA] text-[#0D9488] dark:text-[#64FFDA] font-mono text-sm font-bold transition-all duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-[3px_3px_0_0_#0D9488] dark:group-hover:shadow-[3px_3px_0_0_#64FFDA]">
                Q
              </div>
              <div className="hidden sm:flex flex-col leading-none">
                <span className="text-sm font-bold text-[#0A192F] dark:text-[#E6F1FF]">
                  Hoang Viet Quang
                </span>
                <span className="text-[10px] font-mono text-[#64748B] dark:text-[#8892B0] mt-0.5">
                  Java Backend &amp; Full-Stack
                </span>
              </div>
            </NavLink>

            {/* Desktop Numbered Nav Links */}
            <div className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `group inline-flex items-center gap-1.5 font-mono text-xs transition-colors duration-200 ${
                      isActive
                        ? 'text-[#0D9488] dark:text-[#64FFDA] font-semibold'
                        : 'text-[#475569] dark:text-[#CCD6F6] hover:text-[#0D9488] dark:hover:text-[#64FFDA]'
                    }`
                  }
                >
                  <span className="text-[#0D9488] dark:text-[#64FFDA] font-normal">
                    {link.num}
                  </span>
                  <span>{link.name}</span>
                </NavLink>
              ))}

              {/* Signature Offset Mint Resume Button */}
              <button
                type="button"
                onClick={() => setIsResumeOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-mono font-medium border border-[#0D9488] dark:border-[#64FFDA] text-[#0D9488] dark:text-[#64FFDA] hover:bg-[#0D9488]/10 dark:hover:bg-[#64FFDA]/10 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_0_#0D9488] dark:hover:shadow-[3px_3px_0_0_#64FFDA] transition-all duration-200 cursor-pointer"
                title="View Interactive Resume"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Resume</span>
              </button>
            </div>

            {/* Mobile / Tablet Right Controls */}
            <div className="flex items-center gap-2.5 lg:hidden">
              <button
                type="button"
                onClick={() => setIsResumeOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono font-medium border border-[#0D9488] dark:border-[#64FFDA] text-[#0D9488] dark:text-[#64FFDA] hover:bg-[#64FFDA]/10"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Resume</span>
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded text-[#0D9488] dark:text-[#64FFDA] bg-slate-100 dark:bg-[#112240] border border-slate-200 dark:border-[#233554]"
                aria-label="Toggle navigation menu"
                aria-expanded={isOpen}
              >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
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
              className="lg:hidden border-t border-slate-200 dark:border-[#233554] bg-[#F4F7FB]/98 dark:bg-[#0A192F]/98 backdrop-blur-xl px-4 py-4 space-y-1"
            >
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-2.5 rounded-lg font-mono text-sm transition-colors ${
                      isActive
                        ? 'bg-[#0D9488]/10 dark:bg-[#64FFDA]/10 text-[#0D9488] dark:text-[#64FFDA] font-semibold'
                        : 'text-[#475569] dark:text-[#CCD6F6] hover:bg-slate-200/50 dark:hover:bg-[#112240]'
                    }`
                  }
                >
                  <span className="text-xs text-[#0D9488] dark:text-[#64FFDA]">{link.num}</span>
                  <span>{link.name}</span>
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
