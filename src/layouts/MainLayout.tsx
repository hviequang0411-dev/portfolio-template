import React, { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { FloatingControls } from '../components/FloatingControls';
import { ScrollToTop } from '../components/ScrollToTop';
import { GithubIcon, LinkedinIcon, FacebookIcon } from '../components/SocialIcons';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export const MainLayout: React.FC = () => {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const [mousePos, setMousePos] = useState({ x: 650, y: 260 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [prefersReducedMotion]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB] dark:bg-[#0A192F] text-[#1E293B] dark:text-[#CCD6F6] transition-colors duration-300 relative overflow-x-hidden">
      {/* Cursor-Tracking Ambient Radial Spotlight (Dark Mode Signature) */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300 hidden dark:block"
        style={{
          background: `radial-gradient(650px at ${mousePos.x}px ${mousePos.y}px, rgba(29, 78, 216, 0.14), rgba(100, 255, 218, 0.03) 40%, transparent 80%)`,
        }}
      />

      {/* Subtle Ambient Dot Mesh */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(rgba(10,25,47,0.06)_1px,transparent_1px)] dark:bg-[radial-gradient(rgba(100,255,218,0.04)_1px,transparent_1px)] [background-size:32px_32px] opacity-70" />

      {/* Left Fixed Social Rail (Brittany Chiang Classic — Desktop XL+) */}
      <aside
        aria-label="Social media profiles"
        className="hidden xl:flex fixed bottom-0 left-8 2xl:left-12 z-30 flex-col items-center gap-5"
      >
        <ul className="flex flex-col items-center gap-5">
          <li>
            <a
              href="https://github.com/hoangvietquang"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="block p-1.5 text-[#64748B] dark:text-[#A8B2D1] hover:text-[#0D9488] dark:hover:text-[#64FFDA] hover:-translate-y-1 transition-all duration-200"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
          </li>
          <li>
            <a
              href="https://linkedin.com/in/hoangvietquang"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="block p-1.5 text-[#64748B] dark:text-[#A8B2D1] hover:text-[#0D9488] dark:hover:text-[#64FFDA] hover:-translate-y-1 transition-all duration-200"
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
          </li>
          <li>
            <a
              href="https://facebook.com/hoangvietquang"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="block p-1.5 text-[#64748B] dark:text-[#A8B2D1] hover:text-[#0D9488] dark:hover:text-[#64FFDA] hover:-translate-y-1 transition-all duration-200"
            >
              <FacebookIcon className="h-5 w-5" />
            </a>
          </li>
          <li>
            <a
              href="mailto:quang.hv.work@gmail.com"
              aria-label="Email"
              className="block p-1.5 text-[#64748B] dark:text-[#A8B2D1] hover:text-[#0D9488] dark:hover:text-[#64FFDA] hover:-translate-y-1 transition-all duration-200"
            >
              <Mail className="h-5 w-5" />
            </a>
          </li>
        </ul>
        <div className="w-px h-24 bg-[#CBD5E1] dark:bg-[#8892B0]/50" />
      </aside>

      {/* Right Fixed Vertical Email Rail (Desktop XL+) */}
      <aside
        aria-label="Direct email address"
        className="hidden xl:flex fixed bottom-0 right-8 2xl:right-12 z-30 flex-col items-center gap-6"
      >
        <a
          href="mailto:quang.hv.work@gmail.com"
          style={{ writingMode: 'vertical-rl' }}
          className="font-mono text-xs tracking-[0.14em] text-[#64748B] dark:text-[#A8B2D1] hover:text-[#0D9488] dark:hover:text-[#64FFDA] hover:-translate-y-1 transition-all duration-200 py-1"
        >
          quang.hv.work@gmail.com
        </a>
        <div className="w-px h-24 bg-[#CBD5E1] dark:bg-[#8892B0]/50" />
      </aside>

      <Navbar />

      {/* Main Content Area */}
      <main className="flex-grow relative z-10 xl:px-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: 'easeOut' }}
            className="w-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      {/* Persistent Floating Controls (Audio + Theme Switcher, aligned right beside ScrollToTop) */}
      <FloatingControls />

      {/* Floating Scroll To Top with Circular SVG Progress */}
      <ScrollToTop />
    </div>
  );
};

export default MainLayout;
