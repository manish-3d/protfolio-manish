import React from "react";
import { PROFILE, PROJECTS } from "@/data/portfolioData";
import ProjectTimelineCard from "@/components/projects/ProjectTimelineCard";

export const metadata = {
  title: "Projects — Manish",
  description:
    "Full-stack builds: Locus, Meow Bot, and CohortX with architecture docs and launch videos.",
};

export default function ProjectsPage() {
  return (
    <>
      <div className="prose">
        <p>
          Full-stack builds across AI agents, real estate search, and developer
          collaboration. More on{" "}
          <a href={PROFILE.socials.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          .
        </p>
      </div>

      <section className="page-wide">
        {PROJECTS.map((project, idx) => (
          <ProjectTimelineCard
            key={project.slug}
            isLast={idx === PROJECTS.length - 1}
            item={{
              id: project.slug,
              title: project.name,
              badge: project.badge,
              period: project.period,
              subtitle: project.role,
              theme: project.theme,
              stackChips: project.stackChips,
              points: project.points,
              liveUrl: project.href,
              launchVideoUrl: project.launchVideoUrl,
              launchVideoDuration: project.launchVideoDuration,
              doc: project.doc,
            }}
          />
        ))}
      </section>
    </>
  );
}
