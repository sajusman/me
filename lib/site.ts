import type {
  Education,
  Experience,
  ImpactMetric,
  Project,
  SkillGroup,
} from "@/types/site";

const name = "Usman Sajjad";
const role = "Senior Software Engineer";
const url = "https://usmansajjad.com";

export const site = {
  name,
  role,
  url,
  // Bare domain (no protocol) for display, e.g. in OG cards.
  domain: url.replace(/^https?:\/\//, ""),
  // Composed "Name · Role" used across metadata titles and OG alt text.
  title: `${name} · ${role}`,
  // Uppercase initials from the name, e.g. for the OG avatar badge.
  initials: name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase(),
  location: "Berlin, Germany",
  email: "usmansajjad21@gmail.com",
  tagline:
    "I build cross-platform products, design systems, and production AI workflows across web, mobile, and browser extensions.",
  description:
    "Senior software engineer in Berlin building cross-platform apps (React, React Native/Expo, Next.js), design systems, polyglot cloud backends (Python, Kotlin, AWS), and production AI workflows.",
  links: {
    github: "https://github.com/sajusman",
    linkedin: "https://linkedin.com/in/usman-sajjad21",
    email: "mailto:usmansajjad21@gmail.com",
  },
} as const;

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/blog", label: "Writing" },
  { href: "/design-system", label: "System" },
] as const;

export const impactMetrics: ImpactMetric[] = [
  {
    value: "500K+",
    label: "Registered users",
    detail: "Scaled Faircado from 5K extension users with ~80% shared code",
  },
  {
    value: "$1M+",
    label: "Enterprise ARR",
    detail: "Driven by the Spekit Flows revamp (ease of use 8% to 100%)",
  },
  {
    value: "33%",
    label: "Visual search saves",
    detail:
      "Sessions converting to favorites via CV detection & Pinterest pins",
  },
  {
    value: "~40%",
    label: "Faster UI delivery",
    detail: "Squad velocity gain from the Chakra UI & Storybook design system",
  },
];

export const skills: SkillGroup[] = [
  {
    label: "Frontend & UI",
    description: "Cross-platform interfaces, extensions, and design systems",
    items: [
      "TypeScript",
      "React",
      "React Native",
      "Expo",
      "Next.js",
      "Tailwind CSS",
      "NativeWind",
      "Chrome Extensions (MV2/MV3)",
      "Shadow DOM",
      "Redux Toolkit",
      "React Query",
      "React Hook Form",
      "Chakra UI",
      "Storybook",
      "Vue.js",
      "Vite",
      "Webpack",
      "Playwright",
      "Jest",
      "Testing Library",
    ],
  },
  {
    label: "AI & Agentic Systems",
    description: "Production agent workflows, memory, and model evaluation",
    items: [
      "Agentic Workflows",
      "Model-Agnostic LLM Evals",
      "RAG Pipelines",
      "Context Summarization",
      "Short & Long-Term Memory",
      "Embeddings",
      "Vector Search",
      "OpenAI APIs",
      "Hugging Face",
      "Visual Search",
    ],
  },
  {
    label: "Backend & Cloud",
    description: "Polyglot APIs, data ingestion, and event-driven cloud infra",
    items: [
      "Python",
      "FastAPI",
      "Django",
      "Kotlin",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "RabbitMQ",
      "AWS Lambda",
      "API Gateway",
      "SQS",
      "S3",
      "CloudFront / CDN",
      "Webhooks",
      "Docker",
      "Nginx",
      "Grafana",
      "Sentry",
      "Java & .NET Core (prior)",
    ],
  },
  {
    label: "Architecture & Product",
    description: "Boundaries, delivery velocity, and product experimentation",
    items: [
      "Cross-Platform Monorepos",
      "Micro Frontends",
      "Design Systems",
      "White-Label Theming",
      "JSON-LD",
      "Strapi CMS",
      "Mixpanel",
      "CI/CD",
      "App Store Automation",
      "Figma",
    ],
  },
];

export const experience: Experience[] = [
  {
    company: "Faircado",
    role: "Senior Software Engineer",
    period: "Oct 2024 to Present",
    location: "Berlin, Germany · Onsite",
    stack: [
      "React Native / Expo",
      "TypeScript",
      "Next.js",
      "Python / FastAPI",
      "Kotlin",
      "AWS",
      "LLM Evals",
    ],
    highlights: [
      {
        lead: "0 to 1 Mobile Pivot & Scale",
        text: "Initiated Faircado's move to mobile by prototyping an Expo React Native app over a weekend to pitch the CTO, then architected a shared iOS, Android, and web codebase (~80% reuse) that scaled from 5K extension users to 500K+ registered users in two years.",
      },
      {
        lead: "Agentic AI Infrastructure",
        text: "Co-architected model-agnostic greenfield agentic commerce infrastructure and seller integration contracts, building context summarization and embedding-based recall across short and long term memory.",
      },
      {
        lead: "Model-Agnostic LLM Evals",
        text: "Shaped an automated evaluation framework benchmarking pluggable LLMs against curated product catalog sets (such as 40-item filtered datasets) across multi-turn conversations to validate progressive filter refinement and result accuracy.",
      },
      {
        lead: "Decoupled Extension Architecture",
        text: "Built a CMS-configurable Chrome extension extraction engine (DOM selectors and ld+json structured data) paired with an iframe message bridge to the web app, enabling zero-code merchant onboarding and instant updates without Chrome Web Store release cycles, backed by unit and E2E tests.",
      },
      {
        lead: "AI Visual Search & Pinterest",
        text: "Owned visual search end to end (custom cropping, object selection, and Hugging Face object detection) and integrated Pinterest so users can browse their pins and search products directly in Faircado, converting 33% of sessions into saved favorites.",
      },
      {
        lead: "Backend, Cloud & Ingestion",
        text: "Engineered services across Python (FastAPI), Kotlin, and AWS (Lambda, SQS, API Gateway, CDN), including a Lambda-backed CDN image cache and webhook merchant data ingestion extending legacy CSV and XML feeds.",
      },
      {
        lead: "Foundations, CMS & Analytics",
        text: "Established the React Native and Expo foundations (UI kit, data layer, CI/CD, app store automation), a Strapi CMS homepage, and Mixpanel funnel dashboards while aligning multi-platform UX constraints with design in one repository.",
      },
    ],
  },
  {
    company: "Spekit",
    role: "Software Engineer",
    period: "Feb 2022 to Sep 2024",
    location: "Denver, Colorado · Remote",
    stack: [
      "React",
      "TypeScript",
      "Python",
      "Django",
      "Chrome Extensions",
      "Chakra UI",
      "Storybook",
      "OpenAI RAG",
    ],
    highlights: [
      {
        lead: "Cross-Platform Flows Revamp",
        text: "Overhauled the browser-based Flows builder across platforms by fixing Shadow DOM isolation, element selection reliability, and error visibility, driving $1M+ in ARR, lifting feature willingness from 16% to 86%, and improving ease of use from 8% to 100%.",
      },
      {
        lead: "Enterprise Sales RAG Pipeline",
        text: "Built an early OpenAI RAG integration inside Spekit's Chrome extension ingesting Gong call summaries and meeting transcripts to recommend deal-closing sales collateral directly in users' workflows for teams including Uber and GitLab.",
      },
      {
        lead: "Platform APIs & Knowledge Retention",
        text: "Led the custom branding and theming API for enterprise white-labeling, extended Django search APIs, and built configurable admin-authored quizzes and learning journeys across React and Django.",
      },
      {
        lead: "Shared Packages & Build Optimization",
        text: "Extended shared monorepo packages (data-layer, ui, types, utils) across the React web app and Chrome extension and implemented custom CRA and Webpack build optimizations.",
      },
      {
        lead: "Design System",
        text: "Built a reusable Chakra UI and Storybook design system adopted across product squads, accelerating frontend feature delivery by ~40% while keeping UI behavior consistent.",
      },
    ],
  },
  {
    company: "MK Consulting",
    role: "Frontend Engineer (Part-Time)",
    period: "Jul 2021 to Mar 2022",
    location: "Sydney, Australia · Remote",
    stack: ["React", "Next.js", "Micro Frontends", "TypeScript"],
    highlights: [
      {
        lead: "Micro-Frontend Architecture & Package Boundaries",
        text: "Led implementation of a micro-frontend architecture for a B2B automotive e-commerce and data platform, refactoring shared packages to introduce dedicated UI and DataLayer boundaries so teams could develop and deploy independently.",
      },
    ],
  },
  {
    company: "TimeXperts",
    role: "Software Engineer",
    period: "May 2021 to Feb 2022",
    location: "Karachi, Pakistan · Hybrid",
    stack: ["Java", "JavaScript", "REST APIs"],
    highlights: [
      {
        lead: "Enterprise API Migrations",
        text: "Contributed to migrating Fortune 500 enterprise customer integrations (Java and JavaScript) from deprecated API versions to newer interfaces, maintaining backwards compatibility and troubleshooting production issues to minimize workflow disruption.",
      },
    ],
  },
  {
    company: "Auriga Solutions",
    role: "Software Engineer",
    period: "Oct 2020 to May 2021",
    location: "Karachi, Pakistan · Onsite",
    stack: [".NET Core", "Vue.js", "ERP"],
    highlights: [
      {
        lead: "ERP & Factory-Floor Workflows",
        text: "Engineered .NET Core and Vue.js workflow modules for a multi-industry ERP processing tens of thousands of packaging orders, including a bulk-processing application for factory-floor frontline staff.",
      },
    ],
  },
];

export const education: Education = {
  institution:
    "National University of Computer and Emerging Sciences (FAST-NUCES)",
  shortName: "FAST-NUCES",
  degree: "Bachelor of Science in Computer Science",
  location: "Karachi, Pakistan",
};

export const projects: Project[] = [
  {
    name: "Portfolio Design System",
    context: "Interactive Component & Token Lab",
    description:
      "The live, cacheable token system and Base UI component workbench powering this site. Inspect semantic OKLCH tokens, test derived states across brand accents, and copy button and primitive usage directly.",
    internalHref: "/design-system",
    tags: ["Base UI", "OKLCH Tokens", "CVA", "Next.js Cache"],
    kind: "system",
  },
  {
    name: "Karawan",
    context: "Tour Operations Platform",
    description:
      "A platform for planning, coordinating, and managing guided tours across Pakistan with live itinerary and booking workflows.",
    url: "https://karawaan.pk/",
    tags: ["Next.js", "TypeScript", "Product"],
    kind: "product",
  },
  {
    name: "Onebeat",
    context: "Remotebase Hackfest",
    award: "3rd Place Winner",
    description:
      "A healthcare coordination platform enabling hospital-to-hospital patient transfers and secure medical record handling.",
    tags: ["React", "Healthcare", "Hackathon"],
    kind: "hackathon",
  },
];
