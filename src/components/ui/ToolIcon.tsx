import React from "react";

export function ToolIcon({ id }: { id: string }) {
  switch (id) {
    case "typescript":
      return (
        <svg viewBox="0 0 16 16" fill="currentColor" className="pixel-crisp" aria-hidden="true">
          {/* Pixel block TS */}
          <path d="M1 1h14v14H1V1zm2 2v10h10V3H3zm1 4h4v1H6.5v4h-1V8H4V7zm5.5 0H12v1h-2v1h1.5v1H12v2H9v-1h2v-1H9.5V8H9V7h.5z" />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 16 16" fill="currentColor" className="pixel-crisp" aria-hidden="true">
          {/* Pixel atom */}
          <rect x="7" y="7" width="2" height="2" />
          <rect x="4" y="2" width="8" height="1" />
          <rect x="4" y="13" width="8" height="1" />
          <rect x="2" y="4" width="1" height="8" />
          <rect x="13" y="4" width="1" height="8" />
          <rect x="3" y="3" width="1" height="1" />
          <rect x="12" y="3" width="1" height="1" />
          <rect x="3" y="12" width="1" height="1" />
          <rect x="12" y="12" width="1" height="1" />
          <rect x="5" y="5" width="2" height="1" />
          <rect x="9" y="10" width="2" height="1" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 16 16" fill="currentColor" className="pixel-crisp" aria-hidden="true">
          {/* Pixel N circle */}
          <rect x="5" y="1" width="6" height="1" />
          <rect x="5" y="14" width="6" height="1" />
          <rect x="1" y="5" width="1" height="6" />
          <rect x="14" y="5" width="1" height="6" />
          <rect x="3" y="2" width="2" height="1" />
          <rect x="11" y="2" width="2" height="1" />
          <rect x="2" y="3" width="1" height="2" />
          <rect x="13" y="3" width="1" height="2" />
          <rect x="2" y="11" width="1" height="2" />
          <rect x="13" y="11" width="1" height="2" />
          <rect x="3" y="13" width="2" height="1" />
          <rect x="11" y="13" width="2" height="1" />
          <rect x="5" y="5" width="1.5" height="6" />
          <rect x="6.5" y="6.5" width="1.5" height="1.5" />
          <rect x="8" y="8" width="1.5" height="1.5" />
          <rect x="9.5" y="9.5" width="1.5" height="2" />
          <rect x="10" y="5" width="1.5" height="4" />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 16 16" fill="currentColor" className="pixel-crisp" aria-hidden="true">
          {/* Pixel hexagon */}
          <rect x="6" y="1" width="4" height="1" />
          <rect x="4" y="2" width="2" height="1" />
          <rect x="10" y="2" width="2" height="1" />
          <rect x="2" y="3" width="2" height="10" />
          <rect x="12" y="3" width="2" height="10" />
          <rect x="4" y="13" width="2" height="1" />
          <rect x="10" y="13" width="2" height="1" />
          <rect x="6" y="14" width="4" height="1" />
          <rect x="6" y="6" width="4" height="4" />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 16 16" fill="currentColor" className="pixel-crisp" aria-hidden="true">
          {/* Pixel database barrel */}
          <rect x="4" y="2" width="8" height="2" />
          <rect x="3" y="3" width="1" height="10" />
          <rect x="12" y="3" width="1" height="10" />
          <rect x="4" y="6" width="8" height="1" />
          <rect x="4" y="9" width="8" height="1" />
          <rect x="4" y="12" width="8" height="2" />
        </svg>
      );
    case "prisma":
      return (
        <svg viewBox="0 0 16 16" fill="currentColor" className="pixel-crisp" aria-hidden="true">
          {/* Pixel prism/crystal */}
          <rect x="7" y="2" width="2" height="2" />
          <rect x="6" y="4" width="1" height="2" />
          <rect x="9" y="4" width="1" height="2" />
          <rect x="5" y="6" width="1" height="3" />
          <rect x="10" y="6" width="1" height="3" />
          <rect x="4" y="9" width="1" height="3" />
          <rect x="11" y="9" width="1" height="3" />
          <rect x="4" y="12" width="8" height="2" />
          <rect x="7.5" y="4" width="1" height="8" />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 16 16" fill="currentColor" className="pixel-crisp" aria-hidden="true">
          {/* Pixel container ship */}
          <rect x="7" y="3" width="2" height="2" />
          <rect x="4" y="6" width="2" height="2" />
          <rect x="7" y="6" width="2" height="2" />
          <rect x="10" y="6" width="2" height="2" />
          <rect x="2" y="9" width="12" height="2" />
          <rect x="3" y="11" width="10" height="2" />
          <rect x="5" y="13" width="6" height="1" />
        </svg>
      );
    case "git":
    default:
      return (
        <svg viewBox="0 0 16 16" fill="currentColor" className="pixel-crisp" aria-hidden="true">
          {/* Pixel git branch */}
          <rect x="3" y="2" width="3" height="3" />
          <rect x="3" y="11" width="3" height="3" />
          <rect x="10" y="5" width="3" height="3" />
          <rect x="4" y="5" width="1" height="6" />
          <rect x="11" y="8" width="1" height="2" />
          <rect x="6" y="10" width="5" height="1" />
        </svg>
      );
  }
}
