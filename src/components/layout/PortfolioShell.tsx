"use client";

import React from "react";
import { usePathname } from "next/navigation";
import HeroSummaryBlock from "@/components/home/HeroSummaryBlock";

export default function PortfolioShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isExperience = pathname.startsWith("/experience");
  const isResume = pathname.startsWith("/resume");

  if (isResume) {
    return <main className="page-full">{children}</main>;
  }

  if (isExperience) {
    return (
      <main className="page-split">
        <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-12">
          {/* Left Slid Main Page Section */}
          <aside className="w-full lg:w-[21.5rem] shrink-0 lg:sticky lg:top-8 pt-7 animate-slide-left">
            <HeroSummaryBlock compact />
          </aside>

          {/* Mid & Center Experience Section */}
          <section className="flex-1 min-w-0 w-full flex flex-col items-center animate-slide-experience">
            {children}
          </section>
        </div>
      </main>
    );
  }

  if (isHome) {
    return (
      <main className="page">
        <HeroSummaryBlock />
        {children}
      </main>
    );
  }

  return <main className="page">{children}</main>;
}
