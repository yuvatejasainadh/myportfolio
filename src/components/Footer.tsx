/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Github, 
  Linkedin, 
  ExternalLink,
  Sparkles,
  ArrowUpRight,
  Code2,
  Share2
} from 'lucide-react';
import {
  SiLeetcode,
  SiCodechef,
  SiCodeforces,
  SiGeeksforgeeks,
  SiHackerrank,
  SiX,
  SiInstagram
} from "react-icons/si";
import { 
  PERSONAL_INFO, 
  SOCIAL_LINKS, 
  COMPETITIVE_PROGRAMMING,
  SocialLink
} from '../constants';
import { useTheme } from './ThemeContext';

const IconMap: Record<string, React.ReactNode> = {
  Github: <Github className="w-4 h-4 shrink-0" />,
  Linkedin: <Linkedin className="w-4 h-4 shrink-0" />,
  SiX: <SiX className="w-3.5 h-3.5 shrink-0" />,
  SiInstagram: <SiInstagram className="w-4 h-4 shrink-0" />,
  SiLeetcode: <SiLeetcode className="w-4 h-4 shrink-0" />,
  SiCodechef: <SiCodechef className="w-4 h-4 shrink-0" />,
  SiHackerRank: <SiHackerrank className="w-4 h-4 shrink-0" />,
  SiCodeforces: <SiCodeforces className="w-4 h-4 shrink-0" />,
  SiGeeksforgeeks: <SiGeeksforgeeks className="w-4 h-4 shrink-0" />,
};

interface ConnectPillProps {
  item: SocialLink;
  category: 'social' | 'cp';
}

const ConnectPill: React.FC<ConnectPillProps> = ({ item }) => {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      title={item.handle ? `${item.name} (${item.handle})` : item.name}
      aria-label={`Visit ${item.name}${item.handle ? ` (${item.handle})` : ''} (opens in new tab)`}
      className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-white/60 dark:bg-white/[0.04] border border-border/80 dark:border-white/10 hover:border-primary/50 dark:hover:border-primary/50 text-foreground/90 hover:text-primary transition-all duration-300 hover:scale-[1.03] shadow-sm hover:shadow-primary/10 active:scale-95"
    >
      <span className="text-muted-foreground group-hover:text-primary transition-colors">
        {IconMap[item.icon] || <ExternalLink className="w-3.5 h-3.5" />}
      </span>
      <span className="text-[12px] font-semibold tracking-tight">{item.name}</span>
      <ArrowUpRight className="w-3 h-3 text-muted-foreground/60 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-primary transition-all duration-200 shrink-0" />
    </a>
  );
};

export const Footer: React.FC = () => {
  const { theme } = useTheme();

  return (
    <footer role="contentinfo" className="border-t border-border pt-16 pb-12 px-4 sm:px-6 lg:px-20 bg-grad-soft transition-colors duration-500 overflow-hidden">
      <div className="max-w-[1400px] mx-auto flex flex-col gap-12 sm:gap-14">
        
        {/* TOP SECTION: 3 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* COLUMN 1: Brand & Identity (5 cols on md+) */}
          <div className="md:col-span-5 lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={theme === 'dark' ? PERSONAL_INFO.logos.dark : PERSONAL_INFO.logos.light}
                alt={PERSONAL_INFO.logoAlt}
                width={36}
                height={36}
                className="h-8 md:h-9 w-auto object-contain"
              />
              <div>
                <h2 className="text-lg font-bold tracking-tight text-foreground">
                  {PERSONAL_INFO.name}
                </h2>
                <p className="text-[10px] uppercase font-bold tracking-widest text-primary">
                  {PERSONAL_INFO.role}
                </p>
              </div>
            </div>
            
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-sm">
              Engineering intelligent systems, distributed backend infrastructure, and production-grade architectures.
            </p>

            <div className="pt-2 flex items-center gap-2 text-[11px] font-mono text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available for high-impact AI & Systems Engineering</span>
            </div>
          </div>

          {/* COLUMN 2: Quick Navigation (2 cols on md+) */}
          <div className="md:col-span-2 space-y-4">
            <span className="text-xs font-bold text-foreground uppercase tracking-widest block">
              Navigation
            </span>
            <ul className="space-y-2.5 text-xs font-medium text-muted-foreground">
              <li>
                <a href="/#about" className="hover:text-primary transition-colors py-0.5 inline-block">
                  About
                </a>
              </li>
              <li>
                <a href="/#skills" className="hover:text-primary transition-colors py-0.5 inline-block">
                  Skills
                </a>
              </li>
              <li>
                <a href="/#projects" className="hover:text-primary transition-colors py-0.5 inline-block">
                  Projects
                </a>
              </li>
              <li>
                <a href="/#education" className="hover:text-primary transition-colors py-0.5 inline-block">
                  Education
                </a>
              </li>
              <li>
                <a href="/#contact" className="hover:text-primary transition-colors py-0.5 inline-block">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: Dedicated Consolidated "Connect" Area (5 cols on md, 6 on lg) */}
          <div className="md:col-span-5 lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-foreground uppercase tracking-widest">
                Connect
              </span>
              <span className="h-[1px] flex-1 bg-border/60" />
            </div>

            {/* Social Subgroup */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider text-primary">
                <Share2 className="w-3.5 h-3.5 shrink-0" />
                <span>Social Profiles</span>
              </div>
              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {SOCIAL_LINKS.map((link) => (
                  <ConnectPill key={link.name} item={link} category="social" />
                ))}
              </div>
            </div>

            {/* Competitive Programming Subgroup */}
            <div className="space-y-2.5 pt-1">
              <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider text-primary">
                <Code2 className="w-3.5 h-3.5 shrink-0" />
                <span>Competitive Programming</span>
              </div>
              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {COMPETITIVE_PROGRAMMING.map((link) => (
                  <ConnectPill key={link.name} item={link} category="cp" />
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* DIVIDER */}
        <div className="border-t border-border" />

        {/* BOTTOM SECTION */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted-foreground text-center sm:text-left">
          {/* LEFT: Copyright & Tech */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
            <span className="font-medium">
              © {new Date().getFullYear()} {PERSONAL_INFO.name}
            </span>
            <span className="hidden sm:inline opacity-40">•</span>
            <span className="opacity-80">
              Built with React + TypeScript
            </span>
          </div>

          {/* RIGHT: Philosophy / Status */}
          <div className="text-xs text-muted-foreground tracking-wide flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-primary shrink-0" />
            <span>Turning ideas into scalable systems</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
