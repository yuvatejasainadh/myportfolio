/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';
import { 
  ArrowUpRight,
  Zap 
} from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectDirectory } from './components/ProjectDirectory';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { StaggeredWord } from './components/StaggeredWord';
import { ScrollToTop } from './components/ScrollToTop';
import { Button } from '@/components/ui/button';
import { TooltipProvider } from '@/components/ui/tooltip';

const Background3D = lazy(() => import('./components/Background3D'));

const HomePage: React.FC = () => {
  const heroRef = useRef(null);

  const handleScrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Global Navigation */}
      <Navbar />

      {/* Main Content Landmark */}
      <main id="main-content">
        {/* Hero Section */}
        <section ref={heroRef} className="relative min-h-screen flex items-center px-4 sm:px-6 lg:px-20 pt-24 sm:pt-20 overflow-hidden">
          <div className="max-w-[1600px] mx-auto w-full">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
              {/* LEFT CONTENT */}
              <div className="flex-1 space-y-8 sm:space-y-10 text-center lg:text-left w-full min-w-0">
                {/* Availability Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 bg-white/40 dark:bg-white/10 backdrop-blur border border-white/40 dark:border-white/10 rounded-full text-[9px] sm:text-[10px] font-bold tracking-widest uppercase text-primary max-w-full truncate"
                >
                  <Zap size={10} className="animate-pulse shrink-0" /> 
                  <span className="truncate">Applied AI & Systems Engineering</span>
                </motion.div>

                {/* HERO TITLE */}
                <h1 className="flex flex-col leading-[0.88] font-bold tracking-tight text-foreground select-none">
                  <span className="text-4xl xs:text-5xl sm:text-7xl lg:text-[9rem]">
                    <StaggeredWord text="VISION" delay={0.3} />
                  </span>
                  <span className="text-4xl xs:text-5xl sm:text-7xl lg:text-[9rem] bg-grad-primary bg-clip-text text-transparent italic">
                    <StaggeredWord text="DRIVEN" delay={0.8} />
                  </span>
                  <span className="text-4xl xs:text-5xl sm:text-7xl lg:text-[9rem]">
                    <StaggeredWord text="ENGINEER" delay={1.3} />
                  </span>
                </h1>

                {/* SUBTEXT + CTA */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 sm:gap-8">
                  <p className="max-w-md text-base sm:text-lg md:text-xl text-muted-foreground font-medium leading-relaxed">
                    <TypeAnimation
                      sequence={[
                        'Applied AI Engineer & Systems Architect building intelligent, production-ready systems.',
                        1000,
                      ]}
                      speed={50}
                    />
                  </p>

                  <Button
                    size="lg"
                    onClick={handleScrollToProjects}
                    className="group relative overflow-hidden rounded-none bg-grad-primary text-white px-7 sm:px-8 h-12 sm:h-14 transition-all duration-300 shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 cursor-pointer w-full sm:w-auto"
                  >
                    {/* Button Content */}
                    <span className="flex items-center justify-center relative z-10 text-xs sm:text-sm font-bold uppercase tracking-wider">
                      View Works
                      <ArrowUpRight
                        className="ml-2 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        size={18}
                      />
                    </span>
                    {/* Hover Shine Effect */}
                    <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition duration-300"></span>
                  </Button>
                </div>
              </div>

              {/* RIGHT SIDE - PROFILE FRAME */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="flex justify-center items-center w-full lg:w-auto px-2 sm:px-0"
              >
                <div className="relative w-full max-w-[280px] xs:max-w-[320px] sm:max-w-[380px] md:max-w-[420px] lg:max-w-[460px]">
                  {/* Frame Container */}
                  <div className="bg-white/5 dark:bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-5 sm:p-8 shadow-2xl">
                    {/* Image */}
                    <div className="w-full aspect-square rounded-2xl overflow-hidden">
                      <img
                        src="/ProfilePic.webp"
                        alt="Yuvateja Sainadh"
                        width={480}
                        height={480}
                        loading="eager"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Name + Role */}
                    <div className="mt-5 sm:mt-6 text-center">
                      <h3 className="text-lg sm:text-2xl font-semibold tracking-wide text-foreground">
                        Yuvateja Sainadh
                      </h3>
                      <p className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-muted-foreground mt-1.5 sm:mt-2">
                        Applied AI Engineer & Systems Architect
                      </p>
                    </div>
                  </div>

                  {/* Subtle Background Frame Accent */}
                  <div className="absolute -inset-2 sm:-inset-3 rounded-3xl border border-primary/20 opacity-40 pointer-events-none"></div>
                </div>
              </motion.div>
            </div>

            {/* FOOTER STRIP */}
            <div className="mt-14 sm:mt-20 flex flex-col sm:flex-row justify-between items-center border-t border-border pt-6 gap-4 text-center sm:text-left text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
              <div>
                Based in Andhra Pradesh, IN
              </div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="hidden sm:block w-[1px] h-12 bg-foreground/20 opacity-20"
              />

              <div>
                Applied AI & Systems Architecture
              </div>
            </div>
          </div>
        </section>

        {/* About: The Narrative */}
        <AboutSection />

        {/* Skills: The Arsenal */}
        <SkillsSection />

        {/* Selected Works - Minimal Project Directory */}
        <ProjectDirectory />

        {/* Experience & Intellectual Growth */}
        <EducationSection />

        {/* Global Connections: Contact Section */}
        <ContactSection />

        {/* Global Footer */}
        <Footer />
      </main>
    </>
  );
};

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-background flex items-center justify-center z-[100] transition-colors duration-500">
        <div className="w-full max-w-xs space-y-4">
          <div className="h-[2px] w-full bg-border overflow-hidden">
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="h-full w-1/3 bg-primary"
            />
          </div>
          <div className="flex justify-between text-[10px] uppercase font-bold tracking-widest text-foreground opacity-40">
            <span>Loading Experience</span>
            <span>Est. 2006</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <TooltipProvider>
      <div className="relative min-h-screen selection:bg-primary/25 selection:text-primary overflow-x-hidden bg-grad-soft transition-colors duration-500">
        <div className="theme-transition-gradient" />
        <Suspense fallback={null}>
          <Background3D />
        </Suspense>
        
        <motion.div 
          className="fixed top-0 left-0 right-0 h-[2px] bg-grad-primary z-[100] origin-left shadow-[0_0_10px_var(--primary)]"
          style={{ scaleX }}
        />

        <ScrollToTop />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<HomePage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </TooltipProvider>
  );
}
