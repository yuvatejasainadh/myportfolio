/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const PERSONAL_INFO = {
  name: "Yuvateja Sainadh",
  role: "Applied AI Engineer & Systems Architect",
  tagline: "Engineering intelligent systems, distributed backend infrastructure, and production-grade architectures.",
  email: "yuvatejasainadh.me@gmail.com",
  phone: "+91-9390942546",
  location: "Andhra Pradesh, India",
  logos: {
    light: "/logos/ys-logo-light.png",
    dark: "/logos/ys-logo-dark.png",
  },
  logoAlt: "Yuvateja Sainadh logo",
  summary: "Applied AI Engineer and Systems Architect focused on engineering intelligent systems, real-time AI security frameworks, and resilient backend architectures. Experienced in taking production-oriented technology from concept and design to deployment.",
};

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  handle?: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  { 
    name: "GitHub", 
    url: "https://github.com/yuvatejasainadh", 
    icon: "Github",
    handle: "yuvatejasainadh"
  },
  { 
    name: "LinkedIn", 
    url: "https://www.linkedin.com/in/yuvateja-sainadh-b8b428321", 
    icon: "Linkedin",
    handle: "yuvateja-sainadh"
  },
  { 
    name: "X", 
    url: "https://x.com/Yuvateja_003", 
    icon: "SiX",
    handle: "@Yuvateja_003"
  },
  { 
    name: "Instagram", 
    url: "https://www.instagram.com/yuvatejasainadh.me?stkn=NmpwZGFsMDFnajc5", 
    icon: "SiInstagram",
    handle: "@yuvatejasainadh.me"
  },
];

export const COMPETITIVE_PROGRAMMING: SocialLink[] = [
  { 
    name: "LeetCode", 
    url: "https://leetcode.com/u/yuvateja_sainadh_/", 
    icon: "SiLeetcode",
    handle: "yuvateja_sainadh_"
  },
  { 
    name: "CodeChef", 
    url: "https://www.codechef.com/users/yuvateja_003", 
    icon: "SiCodechef",
    handle: "yuvateja_003"
  },
  { 
    name: "HackerRank", 
    url: "https://www.hackerrank.com/profile/yuvatejasainadh1", 
    icon: "SiHackerRank",
    handle: "yuvatejasainadh1"
  },
  { 
    name: "Codeforces", 
    url: "https://codeforces.com/profile/yuvateja_sainadh_", 
    icon: "SiCodeforces",
    handle: "yuvateja_sainadh_"
  },
  { 
    name: "GeeksforGeeks", 
    url: "https://www.geeksforgeeks.org/user/yuvatejasainadh/", 
    icon: "SiGeeksforgeeks",
    handle: "yuvatejasainadh"
  },
];

export const SKILLS = [
  {
    category: "Languages",
    skills: ["Python", "C", "C++", "Java", "JavaScript", "TypeScript", "SQL", "HTML", "CSS"],
  },
  {
    category: "Frontend",
    skills: ["React.js", "Responsive UI", "Component Architecture", "Vite", "Tailwind CSS"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "FastAPI", "REST APIs", "Authentication", "WebSockets"],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "SQLite"],
  },
  {
    category: "Cloud",
    skills: ["Google Cloud", "Firebase", "Render", "Railway"],
  },
  {
    category: "Tools",
    skills: ["Git", "GitHub", "Postman", "MongoDB Atlas", "VS Code"],
  },
];

export type ProjectStatus = "IN DEVELOPMENT" | "COMPLETED" | "COMPLETED & LIVE";

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  fullTitle: string;
  shortDescription: string;
  category: string;
  role: string;
  status: ProjectStatus;
  badge?: string;
  ecosystem?: string;
  relationship?: string;
  logo: string;
  logoAlt: string;
  description: string;
  highlights: string[];
  tech: string[];
  live?: string;
  playStore?: string;
  backendUrl?: string;
  github?: string;
  repoStatusText?: string;
  seoTitle: string;
  seoDescription: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "voiceshield",
    slug: "voiceshield",
    title: "VOICE SHIELD",
    fullTitle: "Real-Time AI-Powered Voice Impersonation Detection, Prevention & Risk Assessment Framework",
    shortDescription: "Real-Time AI Voice Security",
    category: "AI Security",
    role: "Applied AI Engineer & Systems Architect",
    status: "IN DEVELOPMENT",
    badge: "AI Security",
    logo: "/logos/voiceshield-logo.png",
    logoAlt: "VoiceShield logo",
    description: "VoiceShield is a real-time AI-powered security framework designed to detect synthetic voice generation, deepfakes, and unauthorized voice impersonation attempts. Built with low-latency streaming pipelines, it continuously analyzes incoming audio signals to compute confidence vectors, extract acoustic biometrics, and evaluate dynamic threat scores.",
    highlights: [
      "Real-time voice biometric and synthetic speech deepfake detection",
      "Low-latency audio streaming and spectral/acoustic feature extraction pipeline",
      "Dynamic risk assessment framework for audio impersonation threats",
      "WebSocket-driven architecture for continuous verification and low-overhead telemetry"
    ],
    tech: ["Python", "PyTorch", "FastAPI", "WebSockets", "Signal Processing", "AI Security"],
    repoStatusText: "Codebase Private • Verification Pending",
    seoTitle: "VOICE SHIELD — Real-Time AI-Powered Voice Impersonation Detection",
    seoDescription: "Real-Time AI-Powered Voice Impersonation Detection, Prevention & Risk Assessment Framework by Yuvateja Sainadh."
  },
  {
    id: "dripzoid-v2",
    slug: "dripzoid-v2",
    title: "Dripzoid V2.0",
    fullTitle: "Dripzoid V2.0 — AI-Powered Fashion E-Commerce Platform",
    shortDescription: "Production Fashion E-Commerce Platform + AskDrip V2.0 Integration",
    category: "Fashion-Tech / AI",
    role: "Co-Founder & Lead Systems Architect (SAI Labs)",
    status: "COMPLETED & LIVE",
    badge: "Production Released",
    ecosystem: "Dripzoid Ecosystem (SAI Labs)",
    relationship: "Core consumer commerce platform of the Dripzoid Ecosystem, natively integrated with AskDrip V2.0.",
    logo: "/logos/dripzoid-logo.png",
    logoAlt: "Dripzoid logo",
    description: "Dripzoid V2.0 is a production-ready, AI-powered fashion e-commerce platform engineered under SAI Labs (Sainadh Advanced Intelligence Labs). Built with a responsive mobile-first Flutter architecture, it delivers seamless product discovery, shopping cart and wishlist management, user authentication, order tracking, and native integration with the AskDrip V2.0 agentic AI shopping assistant.",
    highlights: [
      "Production-ready fashion e-commerce platform with responsive mobile-first experience",
      "Product discovery, catalog browsing, shopping cart, and wishlist management",
      "User authentication, account management, and end-to-end order tracking",
      "Native integration with AskDrip V2.0 agentic AI shopping assistant",
      "Live on Web (dripzoid.yuvatejasainadh.me) and Android via Google Play"
    ],
    tech: ["Flutter", "Dart", "Python", "FastAPI", "REST APIs", "AI Integration"],
    live: "https://dripzoid.yuvatejasainadh.me",
    playStore: "https://play.google.com/store/apps/details?id=com.dripzoid.twa",
    repoStatusText: "Production Released • Proprietary Architecture",
    seoTitle: "Dripzoid V2.0 — AI-Powered Fashion E-Commerce Platform",
    seoDescription: "Dripzoid V2.0: Production-ready AI-powered fashion e-commerce platform with AskDrip V2.0 agentic shopping assistant."
  },
  {
    id: "askdrip-v2",
    slug: "askdrip-v2",
    title: "AskDrip V2.0",
    fullTitle: "AskDrip V2.0 — Agentic AI Fashion Shopping Assistant",
    shortDescription: "Agentic AI Shopping Assistant & Tool Orchestration",
    category: "Agentic AI / Fashion-Tech",
    role: "Applied AI Engineer & Systems Architect (SAI Labs)",
    status: "COMPLETED & LIVE",
    badge: "Production Released",
    ecosystem: "Dripzoid Ecosystem (SAI Labs)",
    relationship: "The intelligent agentic layer of the Dripzoid Ecosystem, evolved from conversational fashion assistant to autonomous shopping agent.",
    logo: "/logos/askdrip-logo.png",
    logoAlt: "AskDrip logo",
    description: "AskDrip V2.0 is the intelligent agentic layer of the Dripzoid Ecosystem. Evolved from a conversational fashion assistant into a full agentic shopping assistant, it combines LLM-powered conversational intelligence with backend tool orchestration and Dripzoid commerce APIs to deliver personalized outfit recommendations, color coordination, agentic cart and wishlist management, and order tracking assistance.",
    highlights: [
      "AI-powered fashion recommendations, personalized outfits, and color coordination",
      "Conversational product discovery and context-aware multi-turn interactions",
      "Agentic cart & wishlist management (add/remove items via natural language)",
      "Order tracking assistance and backend tool orchestration via Dripzoid commerce APIs",
      "Deployed production backend service on Render (askdrip-backend.onrender.com)"
    ],
    tech: ["Python", "FastAPI", "LLM Integration", "Agentic AI", "Tool Orchestration", "REST APIs"],
    backendUrl: "https://askdrip-backend.onrender.com",
    repoStatusText: "Production Released • Live Backend Service",
    seoTitle: "AskDrip V2.0 — Agentic AI Fashion Shopping Assistant",
    seoDescription: "AskDrip V2.0: Agentic AI fashion shopping assistant with LLM tool orchestration, conversational discovery, and cart/wishlist automation."
  },
  {
    id: "dripzoid-automation",
    slug: "dripzoid-automation",
    title: "Dripzoid Automation",
    fullTitle: "Dripzoid Automation — Backend Automation Infrastructure",
    shortDescription: "Backend Automation Infrastructure",
    category: "Backend Automation Infrastructure",
    role: "Systems Architect & Backend Engineer",
    status: "COMPLETED",
    badge: "Backend Automation Infrastructure",
    ecosystem: "Dripzoid Venture",
    relationship: "Completed and wired into the Dripzoid Backend.",
    logo: "/logos/dripzoid-logo.png",
    logoAlt: "Dripzoid logo",
    description: "Dripzoid Automation is the dedicated background processing and automation backbone supporting the Dripzoid platform. It orchestrates asynchronous task queues, order dispatch pipelines, automated inventory synchronization, and webhook notification routines.",
    highlights: [
      "Automated order dispatch and real-time inventory synchronization workflows",
      "Event-driven background queues and resilient worker scheduling",
      "Secure webhook handlers with automated retry policies and telemetry",
      "Directly wired into the live Dripzoid production backend"
    ],
    tech: ["Node.js", "PostgreSQL", "Queue Systems", "Event Pipelines", "REST APIs", "Cron Tasks"],
    repoStatusText: "Production Backend Infrastructure",
    seoTitle: "Dripzoid Automation — Backend Automation Infrastructure",
    seoDescription: "Dripzoid Automation: Resilient backend automation infrastructure wired into Dripzoid Backend."
  },
  {
    id: "dripzoid-v1",
    slug: "dripzoid-v1",
    title: "Dripzoid V1.0",
    fullTitle: "Dripzoid V1.0 — React + TWA — Web & Mobile",
    shortDescription: "React + TWA — Web & Mobile",
    category: "React + TWA — Web & Mobile",
    role: "Co-Founder & Full-Stack Developer",
    status: "COMPLETED & LIVE",
    badge: "React + TWA — Web & Mobile",
    ecosystem: "Dripzoid Venture",
    relationship: "The foundational live implementation of the Dripzoid fashion technology venture.",
    logo: "/logos/dripzoid-logo.png",
    logoAlt: "Dripzoid logo",
    description: "Dripzoid V1.0 is the foundational live e-commerce platform and Android Trusted Web Activity (TWA) application. Built with React and a scalable backend architecture, it delivers a smooth shopping experience with streamlined order management.",
    highlights: [
      "High-performance responsive e-commerce web storefront in React",
      "Android Trusted Web Activity (TWA) packaging for Play Store distribution",
      "Full order lifecycle management, secure authentication, and payment integration",
      "Scalable relational data models for customer profiles and catalog indexing"
    ],
    tech: ["React.js", "Node.js", "PostgreSQL", "Trusted Web Activities (TWA)", "Tailwind CSS"],
    live: "https://dripzoid.com",
    repoStatusText: "Proprietary Architecture",
    seoTitle: "Dripzoid V1.0 — React + TWA",
    seoDescription: "Dripzoid V1.0: React + TWA Web & Mobile fashion-tech platform by Yuvateja Sainadh."
  }
];

export interface EducationItem {
  degree: string;
  institution: string;
  cgpa: string;
  year: string;
  focus?: string[];
}

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Tech in Artificial Intelligence & Machine Learning",
    institution: "Aditya College of Engineering and Technology",
    cgpa: "8.31",
    year: "2024 – 2028",
    focus: [
      "Artificial Intelligence & Machine Learning",
      "Data Structures & Algorithms",
      "Distributed Systems & Cloud Computing",
      "Database Engineering & Systems Design",
    ],
  },
];

export const CONTACT_API_URL =
  "https://script.google.com/macros/s/AKfycbyWhOHCQlCIRi93Mj7dOTOk85qagRzghhIrFFP8YL2MbwWA02qIn5ycXiCKDpyBw20j/exec";
