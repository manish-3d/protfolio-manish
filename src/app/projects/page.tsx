import React from "react";
import { PROFILE, PROJECTS } from "@/data/portfolioData";
import ProjectPathRow from "@/components/projects/ProjectPathRow";

export const metadata = {
  title: "Projects — Manish",
  description:
    "Full-stack builds: Locus, Meow Bot, and CohortX with launch videos and architecture docs.",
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

      <section
        style={{
          width: "min(72rem, calc(100vw - 2 * var(--gutter)))",
          marginInline: "calc((100% - min(72rem, calc(100vw - 2 * var(--gutter)))) / 2)",
        }}
      >
        {PROJECTS.map((project, idx) => (
          <ProjectPathRow
            key={project.slug}
            project={project}
            isLast={idx === PROJECTS.length - 1}
          />
        ))}
      </section>
    </>
  );
}
