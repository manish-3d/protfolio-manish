"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

export default function HorizontalShelf({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [fits, setFits] = useState(false);

  const syncScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setFits(maxScroll <= 4);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    syncScrollState();
    const el = trackRef.current;
    if (!el) return;

    el.addEventListener("scroll", syncScrollState, { passive: true });
    window.addEventListener("resize", syncScrollState);
    return () => {
      el.removeEventListener("scroll", syncScrollState);
      window.removeEventListener("resize", syncScrollState);
    };
  }, [syncScrollState]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.45));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div className={`shelf ${className}`} data-fits={fits ? "true" : undefined}>
      <div ref={trackRef} className="shelf-track">
        {children}
      </div>
      <div className="shelf-nav">
        <button
          type="button"
          className="shelf-btn"
          aria-label="Previous"
          disabled={!canPrev}
          onClick={() => scrollByStep(-1)}
        >
          {/* 2D Pixel Left Arrow */}
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="currentColor"
            className="pixel-crisp"
            aria-hidden="true"
          >
            <rect x="8" y="2" width="2" height="2" />
            <rect x="6" y="4" width="2" height="2" />
            <rect x="4" y="6" width="2" height="2" />
            <rect x="6" y="8" width="2" height="2" />
            <rect x="8" y="10" width="2" height="2" />
          </svg>
        </button>
        <button
          type="button"
          className="shelf-btn"
          aria-label="Next"
          disabled={!canNext}
          onClick={() => scrollByStep(1)}
        >
          {/* 2D Pixel Right Arrow */}
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="currentColor"
            className="pixel-crisp"
            aria-hidden="true"
          >
            <rect x="4" y="2" width="2" height="2" />
            <rect x="6" y="4" width="2" height="2" />
            <rect x="8" y="6" width="2" height="2" />
            <rect x="6" y="8" width="2" height="2" />
            <rect x="4" y="10" width="2" height="2" />
          </svg>
        </button>
      </div>
    </div>
  );
}
