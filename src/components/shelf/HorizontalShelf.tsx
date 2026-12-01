"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import ShelfPullerScene from "@/components/shelf/ShelfPullerScene";

export default function HorizontalShelf({
  children,
  className = "",
  showPuller = false,
}: {
  children: React.ReactNode;
  className?: string;
  showPuller?: boolean;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const pullerWrapRef = useRef<HTMLDivElement | null>(null);
  const scrollTimerRef = useRef<number | null>(null);

  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [fits, setFits] = useState(false);
  const [pullProgress, setPullProgress] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);

  const syncScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const sl = el.scrollLeft;

    setFits(maxScroll <= 4);
    setCanPrev(sl > 4);
    setCanNext(sl < maxScroll - 4);
    setPullProgress(maxScroll > 0 ? Math.min(1, sl / maxScroll) : 0);

    // Sync the character+rope 1:1 with the horizontal track so the rope stays
    // tethered to the left edge of the Experience card and glides smoothly off-left.
    if (pullerWrapRef.current) {
      const fade = Math.max(0, 1 - Math.max(0, sl - 180) / 140);
      pullerWrapRef.current.style.transform = `translate3d(${-sl}px, 0, 0)`;
      pullerWrapRef.current.style.opacity = String(fade);
      pullerWrapRef.current.style.pointerEvents = fade < 0.15 ? "none" : "auto";
    }
  }, []);

  const handleScroll = useCallback(() => {
    syncScrollState();
    setIsScrolling(true);
    if (scrollTimerRef.current) {
      window.clearTimeout(scrollTimerRef.current);
    }
    scrollTimerRef.current = window.setTimeout(() => {
      setIsScrolling(false);
    }, 260);
  }, [syncScrollState]);

  useEffect(() => {
    syncScrollState();
    const el = trackRef.current;
    if (!el) return;

    el.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", syncScrollState);
    return () => {
      el.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", syncScrollState);
      if (scrollTimerRef.current) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, [handleScroll, syncScrollState]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.45));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div
      className={`shelf relative ${className}`}
      data-fits={fits ? "true" : undefined}
    >
      {showPuller && (
        <div
          ref={pullerWrapRef}
          className="hidden min-[1080px]:block absolute top-0 z-10 will-change-transform transition-opacity duration-150"
          style={{ right: "calc(100% - var(--edge) - 2px)" }}
        >
          <ShelfPullerScene
            pullProgress={pullProgress}
            isScrolling={isScrolling}
            onHelpPull={() => scrollByStep(1)}
          />
        </div>
      )}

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
