import React from "react";
import { EXPERIENCES } from "@/data/portfolioData";
import ProjectTimelineCard from "@/components/projects/ProjectTimelineCard";

export const metadata = {
  title: "Experience — Manish",
  description:
    "Full-stack builds, AI agent platforms, and computer science fundamentals.",
};

export default function ExperiencePage() {
  return (
    <>
      <div className="prose">
        <p>
          Independent systems engineering, problem solving, and CS foundations.
        </p>
      </div>

      <section className="page-wide">
        {EXPERIENCES.map((item, idx) => (
          <ProjectTimelineCard
            key={item.id}
            isLast={idx === EXPERIENCES.length - 1}
            item={{
              id: item.id,
              title: item.company,
              badge: item.badge,
              period: item.period,
              subtitle: item.role,
              theme: item.theme,
              stackChips: item.stackChips,
              points: item.points,
              liveUrl: item.href,
              launchVideoUrl: item.launchVideoUrl,
              launchVideoDuration: item.launchVideoDuration,
              doc: item.doc,
            }}
          />
        ))}
      </section>
    </>
  );
}
