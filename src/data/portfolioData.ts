import type { TechLogoId } from "@/components/ui/RealTechLogos";

export interface ProjectDocSection {
  title: string;
  badge: string;
  content: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  codeBlock?: {
    filename: string;
    code: string;
  };
}

export interface ProjectItem {
  slug: string;
  name: string;
  badge: string;
  period: string;
  role: string;
  desc: string;
  note: string;
  href: string;
  launchVideoUrl: string;
  launchVideoDuration: string;
  thumbnail?: string;
  theme: "locus" | "meowbot" | "cohortx";
  stackChips: string[];
  techLogoIds: TechLogoId[];
  points: string[];
  doc: {
    subtitle: string;
    overview: string;
    sections: ProjectDocSection[];
  };
}

export interface ExperienceItem {
  id: string;
  company: string;
  badge: string;
  href?: string;
  launchVideoUrl?: string;
  launchVideoDuration?: string;
  thumbnail?: string;
  period: string;
  role: string;
  theme: "locus" | "meowbot" | "cohortx" | "oss" | "systems" | "dsa";
  stackChips: string[];
  points: string[];
  doc?: {
    subtitle: string;
    overview: string;
    sections: ProjectDocSection[];
  };
}

export const PROFILE = {
  name: "Manish",
  fullName: "Manish Kumar",
  githubUser: "manish-3d",
  college: "NIET",
  collegeFull: "Noida Institute of Engineering and Technology, Greater Noida",
  degree: "Bachelor of Technology in Computer Science and Engineering (IoT)",
  cgpa: "8.0",
  location: "Greater Noida",
  locationFull: "Greater Noida, Uttar Pradesh, India",
  graduationYear: "'28",
  phone: "+91-6206765058",
  email: "manishkumar.intc@gmail.com",
  socials: {
    github: "https://github.com/manish-3d",
    x: "https://x.com/realDijkstra",
    linkedin: "https://www.linkedin.com/in/manish-kumar-85904b3a2/",
    leetcode: "https://leetcode.com/u/manixshsg/",
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: "locus",
    name: "Locus",
    badge: "AI Real Estate",
    period: "2025 – 2026",
    role: "Full Stack Builder | Independent Product",
    desc: "AI-powered real estate platform",
    note: "search, AI broker, and sub-40ms queries",
    href: "https://locuss.vercel.app/",
    launchVideoUrl: "/films/locus-launch.html",
    launchVideoDuration: "0:40",
    thumbnail: "/images/projects/locus-hero.png",
    theme: "locus",
    stackChips: ["Next.js App Router", "Prisma ORM", "Neon PostgreSQL"],
    techLogoIds: ["nextjs", "prisma", "postgresql", "typescript", "tailwindcss", "openai"],
    points: [
      "Full-stack real estate platform built end to end with Next.js App Router, Prisma ORM, and serverless Neon PostgreSQL.",
      "Multi-attribute catalog search with URL-synced filters, composite database indexes keeping queries under 40ms, and selective field projections.",
      "Interactive property tours, appointment scheduling, and a real-time mortgage estimate calculator.",
    ],
    doc: {
      subtitle: "System Architecture & Product Brief",
      overview:
        "Locus is a high-performance real estate discovery web platform engineered to eliminate slow load times and opaque pricing models. Built on Next.js App Router, Prisma ORM, and Neon Serverless PostgreSQL, it pairs sub-second SSR catalog queries with a conversational AI Broker and real-time mortgage modeling.",
      sections: [
        {
          title: "01 · Four Product Pillars",
          badge: "Architecture",
          content: [
            "EXPLORE: Next.js React Server Components stream property cards with selective field projections to prevent over-fetching.",
            "ASSIST: Conversational AI Broker parses natural language queries into structured relational parameters grounded strictly in verified DB rows.",
            "FINANCE: Zero-latency client-side mortgage amortization engine calculating principal, interest, taxes, and HOA breakdowns.",
            "CONNECT: Direct appointment scheduling between buyers and listing managers with slot validation.",
          ],
        },
        {
          title: "02 · Module & Architecture Matrix",
          badge: "Verified",
          content: [
            "Core modules running across Next.js App Router, Prisma PgBouncer pooling, and Neon PostgreSQL:",
          ],
          table: {
            headers: ["Module", "Implementation", "Key Outcome"],
            rows: [
              ["Catalog Grid", "Next.js SSR & URL-synced filters", "Sub-second loads & shareable state"],
              ["Database Layer", "Prisma ORM + Neon PgBouncer", "Composite indexes under 40ms"],
              ["AI Broker", "Structured JSON LLM extraction -> Prisma", "Zero hallucinated prices or listings"],
              ["Mortgage Engine", "Client-side sensitivity sliders", "Instant amortization breakdown"],
            ],
          },
        },
        {
          title: "03 · Grounded AI Query Pipeline",
          badge: "AI Engine",
          content: [
            "User intent is extracted into strict JSON parameters before querying PostgreSQL so the assistant only recommends verified listings:",
          ],
          codeBlock: {
            filename: "app/api/ai-broker/route.ts",
            code: `const criteria = JSON.parse(completion.choices[0].message.content || "{}");
const properties = await prisma.property.findMany({
  where: {
    city: criteria.city,
    bedrooms: { gte: criteria.minBeds ?? 1 },
    price: { lte: criteria.maxPrice ?? 2_000_000 },
  },
  select: { id: true, title: true, price: true, city: true, beds: true },
  take: 12,
});`,
          },
        },
      ],
    },
  },
  {
    slug: "meow-bot",
    name: "Meow Bot",
    badge: "AI Agent Cloud",
    period: "2026",
    role: "Creator & Full Stack Architect",
    desc: "autonomous AI agents with cloud VMs",
    note: "specialist bots, memory, and live 3D workspace",
    href: "https://meow-five-theta.vercel.app/",
    launchVideoUrl: "/films/meowbot-launch.html",
    launchVideoDuration: "1:46",
    thumbnail: "/images/projects/meowbot-hero.jpg",
    theme: "meowbot",
    stackChips: ["Next.js", "Three.js Voxel", "Multi-LLM"],
    techLogoIds: ["nextjs", "react", "typescript", "tailwindcss", "threejs", "openai"],
    points: [
      "Autonomous AI agent cloud platform where specialist bots (Coding, Research, Notes, Social) run with their own browser, memory, and tools.",
      "Interactive live 3D voxel simulation workspace and unified Agent Workspace for custom agent creation and scheduled routines.",
      "Multi-model orchestration layer supporting ChatGPT, Claude, Gemini, and Grok from one workspace.",
    ],
    doc: {
      subtitle: "Agent Cloud & Workspace Architecture",
      overview:
        "Meow Bot is an autonomous AI agent platform built around specialist bots that each operate inside their own cloud VM desktop with browser control, persistent memory, and tool integrations. Users configure custom agents, schedule automated routines, and watch live agent execution inside a real-time 3D voxel sandbox.",
      sections: [
        {
          title: "01 · Specialist Agent Lineup",
          badge: "Platform",
          content: [
            "Coding Bot: Plans, writes, debugs, and ships code inside an isolated workspace.",
            "Research Bot: Searches, reads, and synthesizes web sources into structured briefs.",
            "Agent Builder: Lets users compose custom personalities, tool permissions, and VM routines.",
            "Notes & Social Bots: Capture ideas into knowledge bases and schedule recurring content workflows.",
          ],
        },
        {
          title: "02 · System Capabilities",
          badge: "Architecture",
          content: [
            "Key layers connecting the frontend 3D workspace with background agent execution:",
          ],
          table: {
            headers: ["Component", "Technology", "Purpose"],
            rows: [
              ["Simulation View", "Three.js Real-time 3D Voxel Sandbox", "Live visual state of 4 concurrent bots"],
              ["Model Router", "ChatGPT · Claude · Gemini · Grok", "Model-agnostic specialist execution"],
              ["Agent Workspace", "Next.js App Router + Tailwind CSS", "Create agents, inspect queues & routines"],
              ["Scheduled Routines", "Background task orchestration", "Automated Gmail, Slack & Docs summaries"],
            ],
          },
        },
        {
          title: "03 · Agent Task Dispatch Contract",
          badge: "Core API",
          content: [
            "Each specialist bot receives a typed workspace task payload with memory context and routine schedule:",
          ],
          codeBlock: {
            filename: "types/agent.ts",
            code: `export interface AgentConfig {
  id: string;
  role: "coding" | "research" | "notes" | "social" | "custom";
  model: "chatgpt" | "claude" | "gemini" | "grok";
  sandbox: { browser: boolean; memoryEnabled: boolean; vmDesktop: boolean };
  routineCron?: string;
}`,
          },
        },
      ],
    },
  },
  {
    slug: "cohortx",
    name: "CohortX",
    badge: "Collaboration Hub",
    period: "2025",
    role: "Full Stack Developer | Collaborative Hub",
    desc: "developer proof-of-work network",
    note: "ship milestones with co-builders",
    href: "https://cohort-x-five.vercel.app/login",
    launchVideoUrl: "/films/cohortx-launch.html",
    launchVideoDuration: "0:16",
    thumbnail: "/images/projects/cohortx-hero.jpg",
    theme: "cohortx",
    stackChips: ["React", "Node.js & Express", "PostgreSQL"],
    techLogoIds: ["react", "nodejs", "express", "postgresql", "tailwindcss", "jwt"],
    points: [
      "Developer proof-of-work hub where builders post project milestones, pair across frontend and backend roles, and exchange peer reviews.",
      "Express REST API with stateless JWT authentication, route-level ownership checks, and normalized PostgreSQL tables with foreign key cascades.",
      "Responsive React feed designed around fast scanning and verifiable build history.",
    ],
    doc: {
      subtitle: "Developer Proof-of-Work Network Specification",
      overview:
        "CohortX helps developers turn scattered repositories and build logs into an inspectable proof-of-work profile. Built with React, Node.js, Express, and PostgreSQL, it connects milestone tracking, peer review feedback, and co-builder discovery in one focused workspace.",
      sections: [
        {
          title: "01 · Build · Prove · Improve · Connect",
          badge: "Pillars",
          content: [
            "BUILD: Log project milestones, demos, and collaborative build sprints.",
            "PROVE: Link repos, live deployments, and dated build history so skill claims are inspectable.",
            "IMPROVE: Receive structured peer reviews and iterate through deliberate feedback.",
            "CONNECT: Pair frontend, backend, and full-stack builders working on active stacks.",
          ],
        },
        {
          title: "02 · Backend & Security Matrix",
          badge: "Security",
          content: [
            "Core backend guarantees across Express microservices and PostgreSQL:",
          ],
          table: {
            headers: ["Area", "Implementation", "Guarantee"],
            rows: [
              ["Authentication", "Stateless JWT + bcrypt (10 rounds)", "Protected routes & session verification"],
              ["Data Model", "Normalized PostgreSQL + FK cascades", "Consistent user, post & milestone state"],
              ["Ownership", "Route-level author ID middleware", "Strict mutation authorization"],
              ["Feed Client", "React 18 + Tailwind CSS", "Fast project milestone scanning"],
            ],
          },
        },
        {
          title: "03 · Route Authorization Middleware",
          badge: "Express API",
          content: [
            "Every protected milestone and profile mutation validates the bearer JWT before reaching PostgreSQL:",
          ],
          codeBlock: {
            filename: "middleware/auth.ts",
            code: `export function authenticateToken(req: Request, res: Response, next: NextFunction) {
  const token = req.headers["authorization"]?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Access token required" });

  jwt.verify(token, process.env.JWT_SECRET as string, (err, user) => {
    if (err) return res.status(403).json({ error: "Invalid or expired token" });
    (req as any).user = user;
    next();
  });
}`,
          },
        },
      ],
    },
  },
];

export const EXPERIENCE_SPOTLIGHT = [
  {
    company: "Meow Bot",
    when: "2026 – Now",
    role: "Open-Source Grok Bot Alternative",
  },
  {
    company: "Independent Builder",
    when: "2024 – Now",
    role: "End-to-End SaaS Products",
  },
  {
    company: "B.Tech CSE @ NIET",
    when: "2024 – 2028",
    role: "Greater Noida",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "meow-bot",
    company: "Meow Bot",
    badge: "Open Source",
    href: "https://meow-five-theta.vercel.app/",
    launchVideoUrl: "/films/meowbot-launch.html",
    launchVideoDuration: "1:46",
    period: "2026 – Present",
    role: "Creator · Open-Source Grok Bot Alternative",
    theme: "meowbot",
    stackChips: ["Next.js", "Three.js", "Multi-LLM"],
    points: [
      "Building Meow Bot as an open-source Grok bot alternative where autonomous AI agents run with browser control, persistent memory, and tool integrations.",
      "Engineered multi-LLM routing (Grok, ChatGPT, Claude, Gemini), scheduled routines, and a live 3D voxel workspace in Next.js and Three.js.",
    ],
    doc: {
      subtitle: "Open-Source Grok Bot Alternative & Agent Platform",
      overview:
        "Meow Bot is an autonomous AI agent platform and open-source Grok bot alternative where specialist bots (Coding, Research, Notes, Social) operate inside isolated workspaces with browser control, persistent memory, and scheduled background routines.",
      sections: [
        {
          title: "01 · Core Capabilities",
          badge: "Meow Bot",
          content: [
            "Open-Source Grok Bot Alternative: Model-agnostic orchestration across Grok, ChatGPT, Claude, and Gemini from a single workspace.",
            "Autonomous Specialist Bots: Coding, Research, Notes, and Social agents with persistent memory, browser tools, and scheduled routines.",
            "Live 3D Voxel Workspace: Interactive Three.js simulation tracking concurrent bot state alongside the Next.js Agent Workspace.",
          ],
        },
      ],
    },
  },
  {
    id: "independent-builder",
    company: "Independent SaaS Developer",
    badge: "SaaS · Full Stack",
    href: "https://github.com/manish-3d",
    period: "2024 – Present",
    role: "Building & Shipping Products End to End",
    theme: "systems",
    stackChips: ["Next.js & React", "PostgreSQL & Prisma", "Node.js"],
    points: [
      "Building and shipping full-stack SaaS products solo from schema design and backend APIs to production Vercel deployments.",
      "Shipped Locus (AI real estate platform with <40ms PostgreSQL queries) and CohortX (developer proof-of-work collaboration hub).",
    ],
    doc: {
      subtitle: "End-to-End SaaS Product Engineering",
      overview:
        "Owning the full product lifecycle—relational PostgreSQL modeling with Prisma, stateless JWT auth and ownership middleware, grounded AI query pipelines, and server-rendered Next.js interfaces.",
      sections: [
        {
          title: "01 · Shipped Products & Stack",
          badge: "Production",
          content: [
            "Locus: Next.js App Router, Prisma ORM, and Neon PostgreSQL with composite indexes (<40ms) and grounded AI Broker search.",
            "CohortX: React, Node.js/Express, and normalized PostgreSQL with JWT auth and route-level authorization checks.",
          ],
        },
      ],
    },
  },
  {
    id: "niet-cse",
    company: "B.Tech CSE — NIET",
    badge: "2024 – 2028 Batch",
    href: "https://leetcode.com/u/manixshsg/",
    period: "2024 – 2028",
    role: "Computer Science & Engineering | Greater Noida",
    theme: "dsa",
    stackChips: ["DSA", "DBMS & OS", "Networks"],
    points: [
      "B.Tech Computer Science & Engineering student (2024–2028 batch), focusing on DSA, DBMS, Operating Systems, and Computer Networks.",
      "Solving algorithmic problems on LeetCode and building SaaS & AI projects in public on GitHub.",
    ],
  },
];

export const TOOLS_LIST = [
  { id: "typescript", label: "TypeScript" },
  { id: "react", label: "React" },
  { id: "nextjs", label: "Next.js" },
  { id: "nodejs", label: "Node.js" },
  { id: "postgresql", label: "PostgreSQL" },
  { id: "prisma", label: "Prisma" },
  { id: "docker", label: "Docker" },
  { id: "git", label: "Git" },
];

export const RESUME_DATA = {
  pdfUrl: "/resume/Manish_Kumar_Resume.pdf",
  education: {
    degree: "Bachelor of Technology in Computer Science and Engineering (IoT)",
    institution: "Noida Institute of Engineering and Technology, Greater Noida",
    period: "2024–28 (Expected)",
    cgpa: "8.0",
  },
  projects: [
    {
      title: "Meow Bot – Autonomous AI Agent Workspace",
      liveUrl: "https://meow-five-theta.vercel.app/",
      bullets: [
        "Built an autonomous AI workspace that lets users delegate coding, research, and daily online tasks to specialist AI agents with persistent memory and flexible BYOK support across 10 LLMs (Gemini, Claude, GPT-4o, DeepSeek).",
        "Engineered a cloud browser and virtual desktop execution runtime using Browserbase, Playwright, and VM sandboxes, with automatic local failover and Human-in-the-Loop takeover to handle logins, CAPTCHAs, and 2FA securely.",
        "Integrated Composio OAuth 2.0 tool calling with automated payload sanitization so agents safely read and act across Gmail, Slack, GitHub, Notion, and Calendar without exposing user credentials.",
        "Architected 24/7 background task orchestration using Inngest event workers, Drizzle ORM, and Neon PostgreSQL, secured with NextAuth OAuth and JWT session middleware.",
      ],
    },
    {
      title: "LOCUS – AI Real Estate Marketplace & Investment Platform",
      liveUrl: "https://locuss.vercel.app/",
      bullets: [
        "Built an AI-powered real estate platform that helps buyers discover, compare, and evaluate properties through a conversational and voice AI broker with persistent user memory and natural INR pricing support.",
        "Engineered a 15-tool agentic AI workflow using Google Gemini and Vercel AI SDK for automated property search, ranking, side-by-side comparisons, viewing scheduling, and AI-guided property walkthroughs.",
        "Designed a deterministic financial underwriting backend in Next.js, TypeScript, PostgreSQL, and Prisma computing fair-value estimates, rental yield, EMI cash flow, property scores, and 5-year Bear/Base/Bull return scenarios.",
        "Implemented role-based access control (Better Auth) for buyers, sellers, brokers, and admins alongside real-time buyer–seller chat and notifications (Pusher) and cloud media storage.",
      ],
    },
    {
      title: "CohortX – Developer Collaboration & Live Streaming Platform",
      liveUrl: "https://cohort-x-five.vercel.app/",
      bullets: [
        "Built a developer network and live collaboration platform where builders showcase projects, stream live coding sessions, bring audience speakers on stage, and message peers directly.",
        "Designed a Node.js and Express REST/WebSocket backend powered by a 10-model PostgreSQL schema (Prisma) with composite-key constraints across projects, follower graphs, comments, and persistent chats, deployed on Render and Neon.",
        "Engineered multi-viewer WebRTC live streaming with custom Socket.IO signaling, late-joiner connection handling, and a host-controlled live audio stage, secured with Passport.js (GitHub OAuth 2.0) and JWT authentication.",
      ],
    },
  ],
  skills: [
    {
      category: "Programming Languages",
      items: "TypeScript, JavaScript, Python, Java, SQL",
    },
    {
      category: "AI & Agent Systems",
      items:
        "Vercel AI SDK, Google Gemini API, Multi-Agent Tool Calling, Browserbase, Playwright, Composio, Inngest",
    },
    {
      category: "Backend & APIs",
      items:
        "Node.js, Express.js, Next.js, REST APIs, Prisma, Drizzle ORM, NextAuth, Better Auth, Passport.js, JWT, OAuth 2.0",
    },
    {
      category: "Databases & Real-Time",
      items: "PostgreSQL, Neon, WebRTC, Socket.IO, Pusher",
    },
    {
      category: "Frontend & Deployment",
      items: "React, Tailwind CSS, Git, GitHub, Cloudinary, Vercel, Render, Linux",
    },
  ],
  achievements: [
    "Solved 400+ DSA problems across multiple coding platforms, strengthening algorithmic thinking and problem-solving skills.",
  ],
};
