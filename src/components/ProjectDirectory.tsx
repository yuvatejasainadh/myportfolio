/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { Shield, Sparkles, GitMerge, ArrowRight, ExternalLink, Smartphone, Server, ChevronDown, ChevronUp, Layers } from "lucide-react";
import { PROJECTS } from "../constants";
import { ProjectCard } from "./ProjectCard";

export const ProjectDirectory: React.FC = () => {
  const voiceShieldProject = PROJECTS.find((p) => p.slug === "voiceshield");
  const dripzoidProjects = PROJECTS.filter((p) => p.slug !== "voiceshield");
  const [showArch, setShowArch] = useState(false);

  return (
    <section
      id="projects"
      aria-label="Project Directory"
      className="py-24 sm:py-32 md:py-40 bg-grad-soft text-foreground dark:text-white rounded-t-[2.5rem] sm:rounded-t-[3rem] xl:rounded-t-[6rem] transition-colors duration-500 border-t border-border/40 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8 mb-14 sm:mb-20">
          <div className="space-y-3 sm:space-y-4 max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-[10px] sm:text-[11px] uppercase tracking-widest font-bold"
            >
              <Sparkles size={12} />
              <span>Project Directory</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-tight sm:leading-[1.05]"
            >
              Curated Systems & Ventures.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-muted-foreground text-base sm:text-lg md:text-xl font-medium leading-relaxed"
            >
              Explore dedicated technical breakdowns across AI cybersecurity, next-gen fashion technology, and distributed automation backends.
            </motion.p>
          </div>

          <div className="hidden md:flex items-center gap-3 text-xs font-mono font-bold tracking-widest uppercase text-muted-foreground">
            <span className="w-8 h-[1px] bg-border" />
            <span>{PROJECTS.length.toString().padStart(2, "0")} Systems</span>
          </div>
        </div>

        {/* Directory Grid */}
        <div className="space-y-16">
          {/* 1. Independent AI Security System: VoiceShield */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-xs font-mono font-bold uppercase tracking-[0.25em] text-primary">
              <Shield size={14} />
              <span>AI Security Framework</span>
              <span className="h-[1px] flex-1 bg-border/60" />
            </div>

            {voiceShieldProject && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="md:col-span-2 lg:col-span-3">
                  <ProjectCard project={voiceShieldProject} index={0} />
                </div>
              </div>
            )}
          </div>

          {/* 2. Dripzoid Ecosystem (SAI Labs) */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs font-mono font-bold uppercase tracking-[0.25em] text-primary">
                <GitMerge size={14} />
                <span>Dripzoid Ecosystem — SAI Labs</span>
                <span className="h-[1px] flex-1 bg-border/60" />
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-primary/10 text-primary border border-primary/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]" />
                  Production / Live
                </span>
              </div>

              {/* Ecosystem Overview & Dual-Product Showcase */}
              <div className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white/50 dark:bg-white/[0.03] border border-border/80 backdrop-blur-xl space-y-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1.5 max-w-3xl">
                    <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-primary">
                      AI-Powered Fashion Commerce & Agentic Shopping Ecosystem • SAI Labs
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                      Dripzoid Ecosystem
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      A unified fashion commerce ecosystem combining a production-ready e-commerce platform (<strong className="text-foreground">Dripzoid V2.0</strong>) with an intelligent agentic AI shopping assistant (<strong className="text-foreground">AskDrip V2.0</strong>).
                    </p>
                  </div>

                  {/* Ecosystem Evolution Pipeline */}
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono font-medium text-muted-foreground bg-black/5 dark:bg-white/[0.03] px-3.5 py-2.5 rounded-xl border border-border/60 shrink-0">
                    <span className="font-bold text-foreground">Dripzoid V1.0</span>
                    <ArrowRight size={12} className="text-primary shrink-0" />
                    <span className="font-bold text-foreground">Automation</span>
                    <ArrowRight size={12} className="text-primary shrink-0" />
                    <span className="font-bold text-primary">Dripzoid V2.0 + AskDrip V2.0</span>
                  </div>
                </div>

                {/* Product 01 & Product 02 Quick Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Product 01 — Dripzoid V2.0 */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-white/60 dark:bg-[#0B1120]/70 border border-border/70 hover:border-primary/40 transition-colors space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-primary">
                        Product 01 — Fashion E-Commerce Platform
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                        Production Released
                      </span>
                    </div>
                    <div className="text-lg font-bold text-foreground">Dripzoid V2.0</div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Mobile-first Flutter commerce platform with product discovery, cart & wishlist management, authentication, order tracking, and native AskDrip AI integration.
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <a
                        href="https://dripzoid.yuvatejasainadh.me"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 hover:bg-primary/20 text-primary text-[11px] font-mono font-bold transition-colors"
                      >
                        <ExternalLink size={12} />
                        <span>Live Website</span>
                      </a>
                      <a
                        href="https://play.google.com/store/apps/details?id=com.dripzoid.twa"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/60 dark:bg-white/5 hover:bg-primary/10 border border-border text-foreground text-[11px] font-mono font-bold transition-colors"
                      >
                        <Smartphone size={12} />
                        <span>Google Play</span>
                      </a>
                    </div>
                  </div>

                  {/* Product 02 — AskDrip V2.0 */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-white/60 dark:bg-[#0B1120]/70 border border-border/70 hover:border-primary/40 transition-colors space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-primary">
                        Product 02 — Agentic AI Shopping Assistant
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                        Production Released
                      </span>
                    </div>
                    <div className="text-lg font-bold text-foreground">AskDrip V2.0</div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Agentic AI layer with conversational discovery, personalized outfit & color coordination, natural-language cart/wishlist automation, and order tracking via tool orchestration.
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <a
                        href="https://askdrip-backend.onrender.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 hover:bg-primary/20 text-primary text-[11px] font-mono font-bold transition-colors"
                      >
                        <Server size={12} />
                        <span>AskDrip Backend</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setShowArch((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/60 dark:bg-white/5 hover:bg-primary/10 border border-border text-foreground text-[11px] font-mono font-bold transition-colors cursor-pointer"
                      >
                        <Layers size={12} />
                        <span>{showArch ? "Hide Architecture" : "Technical Architecture"}</span>
                        {showArch ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Expandable Technical Architecture & Stack */}
                {showArch && (
                  <div className="pt-4 border-t border-border/60 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-black/5 dark:bg-white/[0.02] border border-border/50 space-y-1">
                      <div className="font-mono font-bold uppercase tracking-wider text-primary text-[10px]">Frontend</div>
                      <div className="text-foreground font-medium">Flutter, Dart, React.js, Tailwind CSS, TWA</div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-black/5 dark:bg-white/[0.02] border border-border/50 space-y-1">
                      <div className="font-mono font-bold uppercase tracking-wider text-primary text-[10px]">Backend & APIs</div>
                      <div className="text-foreground font-medium">Python, FastAPI, Node.js, REST APIs</div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-black/5 dark:bg-white/[0.02] border border-border/50 space-y-1">
                      <div className="font-mono font-bold uppercase tracking-wider text-primary text-[10px]">Agentic AI</div>
                      <div className="text-foreground font-medium">LLM Integration, Tool Orchestration, NLP</div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-black/5 dark:bg-white/[0.02] border border-border/50 space-y-1">
                      <div className="font-mono font-bold uppercase tracking-wider text-primary text-[10px]">Data & Cloud</div>
                      <div className="text-foreground font-medium">PostgreSQL, Render, Google Play</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Dripzoid Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {dripzoidProjects.map((project, idx) => (
                <ProjectCard key={project.slug} project={project} index={idx + 1} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
