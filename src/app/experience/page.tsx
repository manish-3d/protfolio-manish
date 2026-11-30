import React from "react";
import { EXPERIENCES } from "@/data/portfolioData";
import ProjectTimelineCard from "@/components/projects/ProjectTimelineCard";

export const metadata = {
  title: "Experience — Manish",
  description:
    "Full-stack systems engineering, problem solving, and CS foundations.",
};

export default function ExperiencePage() {
  return (
    <div className="w-full max-w-[44rem] mx-auto">
      <div className="prose mb-8 text-left">
        <p className="label">Experience</p>
        <p>
          Building and shipping SaaS products end to end, working on Meow Bot, and B.Tech CSE (&apos;24–&apos;28).
        </p>
      </div>

      <div>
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
              thumbnail: item.thumbnail,
              doc: item.doc,
            }}
          />
        ))}
      </div>
    </div>
  );
}
