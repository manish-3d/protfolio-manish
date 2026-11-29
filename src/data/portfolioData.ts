export interface ExperienceItem {
  id: string;
  company: string;
  href?: string;
  period: string;
  role: string;
  markType: "locus" | "cohortx" | "oss";
  points: string[];
}

export interface ProjectItem {
  slug: string;
  name: string;
  desc: string;
  note: string;
  href: string;
  theme: "locus" | "cohortx";
  points: string[];
}

export const PROFILE = {
  name: "Manish",
  fullName: "Manish Kumar",
  githubUser: "manish-3d",
  college: "NIET",
  location: "Greater Noida",
  graduationYear: "'26",
  email: "manish@example.com",
  socials: {
    github: "https://github.com/manish-3d",
    x: "https://x.com/realDijkstra",
    linkedin: "https://www.linkedin.com/in/manish-kumar-85904b3a2/",
    leetcode: "https://leetcode.com/u/manixshsg/",
  },
};

export const EXPERIENCE_SPOTLIGHT = [
  {
    company: "Locus",
    when: "2025 – 2026",
    role: "Full Stack Builder",
  },
  {
    company: "CohortX",
    when: "2025",
    role: "Creator & Backend Lead",
  },
  {
    company: "Open Source & DSA",
    when: "2023 – Now",
    role: "Full Stack & Systems",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "locus",
    company: "Locus",
    href: "https://locuss.vercel.app/",
    period: "2025 – 2026",
    role: "Full Stack Builder | Independent Product",
    markType: "locus",
    points: [
      "Full-stack real estate platform built end to end with Next.js App Router, Prisma ORM, and serverless Neon PostgreSQL.",
      "Multi-attribute catalog search with URL-synced filters, composite database indexes keeping queries under 40ms, and selective field projections.",
      "Interactive property tours, appointment scheduling with property managers, and a dynamic mortgage estimate calculator.",
    ],
  },
  {
    id: "cohortx",
    company: "CohortX",
    href: "https://cohort-x-five.vercel.app/feed",
    period: "2025",
    role: "Full Stack Developer | Collaborative Hub",
    markType: "cohortx",
    points: [
      "Developer collaboration hub where builders post project milestones, pair across frontend and backend roles, and exchange peer reviews.",
      "Express REST API with stateless JWT authentication, route-level authorization middleware, and normalized PostgreSQL tables with foreign key cascades.",
      "Responsive React workspace feed designed around fast scanning and zero UI clutter.",
    ],
  },
  {
    id: "oss",
    company: "NIET & Open Source",
    href: "https://github.com/manish-3d",
    period: "2022 – 2026",
    role: "B.Tech CSE Student | Builder",
    markType: "oss",
    points: [
      "Coursework across Data Structures & Algorithms, DBMS, Operating Systems, and Computer Networks while shipping full-stack web projects in public.",
      "Solved algorithmic problems consistently on LeetCode and built reusable TypeScript, Next.js, and PostgreSQL templates.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "locus",
    name: "Locus",
    desc: "full-stack real estate platform",
    note: "search, tours, and sub-40ms queries",
    href: "https://locuss.vercel.app/",
    theme: "locus",
    points: [
      "A full-stack real estate platform built with Next.js App Router, Prisma ORM, and serverless Neon PostgreSQL.",
      "Multi-attribute catalog search with URL-synced filters, composite PostgreSQL indexes, and selective projections to keep latency under 40ms.",
      "Interactive property details, real-time mortgage estimates, and direct manager appointment scheduling.",
    ],
  },
  {
    slug: "cohortx",
    name: "CohortX",
    desc: "developer collaboration hub",
    note: "ship milestones with co-builders",
    href: "https://cohort-x-five.vercel.app/feed",
    theme: "cohortx",
    points: [
      "A developer collaboration platform where engineers launch milestones, pair with co-builders, and gather structured peer reviews.",
      "Node.js and Express REST API with stateless JWT authentication, route guards, and a normalized PostgreSQL schema.",
      "Built with React 18, TypeScript, and Tailwind CSS for fast daily shipping updates.",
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
