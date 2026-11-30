import React from "react";

export type TechLogoId =
  | "nextjs"
  | "react"
  | "typescript"
  | "tailwindcss"
  | "prisma"
  | "postgresql"
  | "nodejs"
  | "express"
  | "threejs"
  | "openai"
  | "jwt"
  | "docker"
  | "git";

const LABELS: Record<TechLogoId, string> = {
  nextjs: "Next.js",
  react: "React",
  typescript: "TypeScript",
  tailwindcss: "Tailwind CSS",
  prisma: "Prisma",
  postgresql: "PostgreSQL",
  nodejs: "Node.js",
  express: "Express.js",
  threejs: "Three.js",
  openai: "OpenAI",
  jwt: "JWT",
  docker: "Docker",
  git: "Git",
};

export function RealTechLogo({
  id,
  size = 28,
}: {
  id: TechLogoId;
  size?: number;
}) {
  const label = LABELS[id];

  switch (id) {
    case "nextjs":
      return (
        <span title={label} className="inline-flex items-center justify-center">
          <svg width={size} height={size} viewBox="0 0 180 180" fill="none" aria-label={label}>
            <circle cx="90" cy="90" r="88" fill="#000000" stroke="#3f3f46" strokeWidth="4" />
            <path
              d="M149.508 157.08L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 159.979 149.508 157.08Z"
              fill="url(#nextGradLogo)"
            />
            <rect x="115" y="54" width="12" height="72" fill="#FFFFFF" />
            <defs>
              <linearGradient id="nextGradLogo" x1="109" y1="116.5" x2="144.5" y2="160.5" gradientUnits="userSpaceOnUse">
                <stop stopColor="white" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </span>
      );

    case "react":
      return (
        <span title={label} className="inline-flex items-center justify-center">
          <svg width={size} height={size} viewBox="-11.5 -10.23 23 20.46" fill="none" aria-label={label}>
            <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
            <g stroke="#61DAFB" strokeWidth="1.1">
              <ellipse rx="11" ry="4.2" />
              <ellipse rx="11" ry="4.2" transform="rotate(60)" />
              <ellipse rx="11" ry="4.2" transform="rotate(120)" />
            </g>
          </svg>
        </span>
      );

    case "typescript":
      return (
        <span title={label} className="inline-flex items-center justify-center">
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-label={label}>
            <rect width="24" height="24" rx="4" fill="#3178C6" />
            <path
              d="M14.5 10.5v1.8h2.3c.7 0 1.2.2 1.5.5.3.3.4.8.4 1.4 0 .7-.2 1.2-.6 1.6-.4.4-1.1.6-2 .6-.6 0-1.1-.1-1.6-.3s-.9-.5-1.3-.9l1.1-1.4c.3.3.6.5.9.7.3.2.7.2 1.1.2.4 0 .7-.1.9-.2.2-.1.3-.3.3-.6 0-.3-.1-.5-.3-.6-.2-.1-.6-.2-1.1-.3l-.8-.2c-.7-.2-1.2-.5-1.6-.9-.3-.4-.5-.9-.5-1.5 0-.7.2-1.3.7-1.7.5-.4 1.2-.6 2-.6.5 0 1 .1 1.4.3.4.2.8.4 1.1.8l-1.1 1.4c-.3-.2-.5-.4-.8-.5-.3-.1-.6-.2-.9-.2-.4 0-.7.1-.9.2-.2.1-.3.3-.3.5zM6 10.5h2.4V19H10.5v-8.5H13V9H6v1.5z"
              fill="#FFFFFF"
            />
          </svg>
        </span>
      );

    case "tailwindcss":
      return (
        <span title={label} className="inline-flex items-center justify-center">
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-label={label}>
            <path
              d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z"
              fill="#06B6D4"
            />
          </svg>
        </span>
      );

    case "prisma":
      return (
        <span title={label} className="inline-flex items-center justify-center">
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-label={label}>
            <path
              d="M21.8 17.8L13.1 2.2c-.5-.9-1.8-.9-2.3.1L2.2 18.5c-.5 1 .2 2.2 1.3 2.2h17.1c1.1 0 1.8-1.2 1.2-2.2l-.1-.7zM12 5.4l6.8 12.2H12V5.4z"
              fill="#5A67D8"
            />
          </svg>
        </span>
      );

    case "postgresql":
      return (
        <span title={label} className="inline-flex items-center justify-center">
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-label={label}>
            <path
              d="M17.2 4.2c-1.8-1.3-4.3-1.4-5.2-.3-.9-1.1-3.4-1-5.2.3C4.2 6.1 4 9.9 5.5 13.1c1 2.1 2.4 3.4 3.4 3.9.2 1.4.4 3.3 1.3 3.9.7.5 1.7.2 2-.6.2-.5.2-1.4.2-2.1.8.1 1.6 0 2.3-.3 1.4-.6 2.8-2.2 3.8-4.7 1.4-3.3 1.3-7.1-1.3-9z"
              fill="#336791"
            />
            <circle cx="9.6" cy="9.4" r="1.1" fill="#FFFFFF" />
            <circle cx="14.4" cy="9.4" r="1.1" fill="#FFFFFF" />
            <path d="M12 11.2v6.2c0 1 .4 2 1.1 2.4" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </span>
      );

    case "nodejs":
      return (
        <span title={label} className="inline-flex items-center justify-center">
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-label={label}>
            <path d="M12 2l8.7 5v10L12 22l-8.7-5V7L12 2z" fill="#5FA04E" />
            <path
              d="M12 6.5l5 2.9v5.8L12 18l-5-2.8V9.4L12 6.5z"
              fill="#1E293B"
              opacity="0.25"
            />
          </svg>
        </span>
      );

    case "express":
      return (
        <span
          title={label}
          className="inline-flex items-center justify-center rounded-md border px-1.5 font-mono font-bold"
          style={{
            height: size,
            minWidth: size,
            fontSize: Math.round(size * 0.48),
            background: "var(--card)",
            borderColor: "var(--rule)",
            color: "var(--ink)",
          }}
        >
          ex
        </span>
      );

    case "threejs":
      return (
        <span title={label} className="inline-flex items-center justify-center">
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
            style={{ color: "var(--ink)" }}
            aria-label={label}
          >
            <polygon points="4,4 20,9 9,20" />
            <polygon points="9.5,11.5 14.5,6.5 17,14.5" />
            <polygon points="4,4 9.5,11.5 14.5,6.5" />
          </svg>
        </span>
      );

    case "openai":
      return (
        <span title={label} className="inline-flex items-center justify-center">
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="currentColor"
            style={{ color: "var(--ink)" }}
            aria-label={label}
          >
            <path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07zM13.26 22.43a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5zm-9.66-4.13a4.47 4.47 0 0 1-.54-3.01l.14.09 4.78 2.75a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65zM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.87zm16.6 3.86L13.1 8.36 15.12 7.2a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.68a.79.79 0 0 0-.4-.67zm2.01-3.02l-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66zM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.8.8 0 0 0-.39.68zm1.1-2.37l2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5z" />
          </svg>
        </span>
      );

    case "jwt":
      return (
        <span title={label} className="inline-flex items-center justify-center">
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-label={label}>
            <circle cx="12" cy="12" r="10" fill="#111827" />
            <path d="M12 4v6m0 4v6M4 12h6m4 0h6" stroke="#FB015B" strokeWidth="2" strokeLinecap="round" />
            <path d="M6.3 6.3l4.2 4.2m3 3l4.2 4.2M17.7 6.3l-4.2 4.2m-3 3l-4.2 4.2" stroke="#00F2E6" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </span>
      );

    case "docker":
      return (
        <span title={label} className="inline-flex items-center justify-center">
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-label={label}>
            <path
              d="M13.98 10.05h1.96V8.1h-1.96v1.95zm-2.4 0h1.96V8.1h-1.96v1.95zm-2.4 0h1.96V8.1H9.18v1.95zm-2.4 0h1.96V8.1H6.78v1.95zm7.2-2.38h1.96V5.72h-1.96v1.95zm-2.4 0h1.96V5.72h-1.96v1.95zm-2.4 0h1.96V5.72H9.18v1.95zm7.2 4.76h1.96V10.48h-1.96v1.95zm-2.4 0h1.96V10.48h-1.96v1.95zm-2.4 0h1.96V10.48H9.18v1.95zm-2.4 0h1.96V10.48H6.78v1.95zm-2.4 0h1.96V10.48H4.38v1.95zm18.3 1.52c-.37-.27-1.22-.4-2.1-.22-.16-.92-.68-1.74-1.46-2.26l-.54-.37-.36.54c-.38.58-.58 1.25-.58 1.94 0 .16.01.32.03.48-.38.19-.88.35-1.47.45H1.6c-.32 1.3-.06 2.65.65 3.82 1.25 2.05 3.52 3.32 6.02 3.38 5.75.14 10.87-3.4 12.35-7.76h2.15l.38-.38c.44-.45.72-1.03.78-1.65.04-.4-.14-.76-.43-.97z"
              fill="#2496ED"
            />
          </svg>
        </span>
      );

    case "git":
      return (
        <span title={label} className="inline-flex items-center justify-center">
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-label={label}>
            <path
              d="M21.62 10.88L13.12 2.38a1.5 1.5 0 0 0-2.12 0l-1.5 1.5 2.68 2.68a1.78 1.78 0 0 1 1.7 1.7l2.6 2.6a1.77 1.77 0 1 1-1.06 1.06l-2.45-2.45v5.33a1.78 1.78 0 1 1-1.5 0V8.88a1.78 1.78 0 0 1-.95-.95L8 10.42a1.78 1.78 0 1 1-1.06-1.06l2.5-2.5-1.5-1.5-5.56 5.56a1.5 1.5 0 0 0 0 2.12l8.5 8.5a1.5 1.5 0 0 0 2.12 0l9.62-9.62a1.5 1.5 0 0 0 0-2.12z"
              fill="#F05032"
            />
          </svg>
        </span>
      );
  }
}
