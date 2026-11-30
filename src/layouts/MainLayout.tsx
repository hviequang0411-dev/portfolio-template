import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { FloatingControls } from '../components/FloatingControls';
import { ScrollToTop } from '../components/ScrollToTop';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export const MainLayout: React.FC = () => {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F3EC] dark:bg-[#121210] text-[#171614] dark:text-[#F5F2EB] transition-colors duration-300 relative selection:bg-[#FF5A36]/25 overflow-x-hidden">
      {/* Subtle Editorial Background Texture & Structural Rail */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Warm Coral-Amber Editorial Spotlight Top Right */}
        <div className="absolute -top-48 right-0 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,90,54,0.08)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(255,90,54,0.11)_0%,transparent_70%)]" />

        {/* Subtle Graphite Grid Mesh */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(23,22,20,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(23,22,20,0.035)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(245,242,235,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(245,242,235,0.03)_1px,transparent_1px)] [background-size:64px_64px]" />

        {/* Vertical Editorial Guide Rails (Desktop) */}
        <div className="hidden xl:block max-w-7xl mx-auto h-full border-x border-[#171614]/8 dark:border-[#F5F2EB]/8" />
      </div>

      <Navbar />

      {/* Main Content Area */}
      <main className="flex-grow relative z-10">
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

      {/* Persistent Floating Controls (Bottom Left: Audio + Theme Dock) */}
      <FloatingControls />

      {/* Floating Scroll To Top with SVG Progress Ring (Bottom Right) */}
      <ScrollToTop />
    </div>
  );
};

export default MainLayout;
