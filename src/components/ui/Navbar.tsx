"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  {
    href: "/",
    label: "Home",
    width: 40,
    path: "M0 4 h8 v-2 h8 v2 h8 v-2 h8 v2 h8",
  },
  {
    href: "/experience",
    label: "Experience",
    width: 78,
    path: "M0 4 h8 v-2 h10 v2 h10 v-2 h10 v2 h10 v-2 h10 v2 h10 v-2 h10",
  },
  {
    href: "/projects",
    label: "Projects",
    width: 60,
    path: "M0 4 h10 v-2 h10 v2 h10 v-2 h10 v2 h10 v-2 h10",
  },
  {
    href: "/resume",
    label: "Resume",
    width: 54,
    path: "M0 4 h9 v-2 h9 v2 h9 v-2 h9 v2 h9 v-2 h9",
  },
  {
    href: "/contact",
    label: "Contact",
    width: 56,
    path: "M0 4 h8 v-2 h10 v2 h10 v-2 h10 v2 h10 v-2 h8",
  },
  {
    href: "/lately",
    label: "Lately",
    italic: true,
    width: 46,
    path: "M0 4 h9 v-2 h9 v2 h9 v-2 h9 v2 h10",
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      navRef.current?.classList.add("is-ready");
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  };

  return (
    <nav ref={navRef} className="site-nav" aria-label="Pages">
      {NAV_ITEMS.map((item) => {
        const active =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
          >
            {item.italic ? <em>{item.label}</em> : item.label}
            <svg
              className="squiggle pixel-crisp"
              aria-hidden="true"
              width={item.width}
              height="6"
              viewBox={`0 0 ${item.width} 6`}
            >
              <path pathLength={1} d={item.path} />
            </svg>
          </Link>
        );
      })}

      <button
        type="button"
        className="theme-btn"
        onClick={toggleTheme}
        aria-label="Toggle color theme"
      >
        <span className="theme-btn-face">
          {/* 2D Pixel Moon */}
          <svg
            className="theme-icon-moon pixel-crisp"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M6 2h4v2H8v2H6v4h2v2h4v2H6v-2H4V4h2V2zm4 8h2v2h-2v-2z" />
          </svg>
          {/* 2D Pixel Sun */}
          <svg
            className="theme-icon-sun pixel-crisp"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M7 1h2v2H7V1zm0 12h2v2H7v-2zM1 7h2v2H1V7zm12 0h2v2h-2V7zM3 3h2v2H3V3zm8 0h2v2h-2V3zM3 11h2v2H3v-2zm8 0h2v2h-2v-2zM6 5h4v1h1v4h-1v1H6v-1H5V6h1V5z" />
          </svg>
        </span>
      </button>
    </nav>
  );
}
