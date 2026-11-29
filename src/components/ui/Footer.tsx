import React from "react";

export default function Footer() {
  return (
    <footer className="site-foot">
      <span className="ticker">
        {/* Cute 2D pixel grass block */}
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          className="pixel-crisp"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="12" height="4" fill="#4ade80" />
          <rect x="2" y="4" width="3" height="2" fill="#22c55e" />
          <rect x="8" y="4" width="3" height="2" fill="#22c55e" />
          <rect x="2" y="6" width="12" height="8" fill="#854d0e" />
          <rect x="4" y="8" width="2" height="2" fill="#a16207" />
          <rect x="10" y="10" width="2" height="2" fill="#713f12" />
        </svg>
        <span>Greater Noida</span>
      </span>
      <span className="pixel-label">2026</span>
    </footer>
  );
}
