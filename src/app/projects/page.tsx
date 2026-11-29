import React from "react";
import HorizontalShelf from "@/components/shelf/HorizontalShelf";
import ProjectPreviewGraphic from "@/components/projects/ProjectPreviewGraphic";
import { PROFILE, PROJECTS } from "@/data/portfolioData";

export const metadata = {
  title: "Projects — Manish",
  description: "Full-stack builds around Next.js, Node.js, Prisma, and PostgreSQL.",
};

export default function ProjectsPage() {
  return (
    <>
      <div className="prose">
        <p>
          Recent builds around full-stack web apps, relational databases, and
          developer collaboration. More on{" "}
          <a href={PROFILE.socials.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          .
        </p>
      </div>

      <HorizontalShelf>
        {PROJECTS.map((project) => (
          <article key={project.slug} className="card">
            <a
              className="card-hit"
              href={project.href}
              target="_blank"
              rel="noreferrer"
            >
              <div className="card-face">
                <ProjectPreviewGraphic theme={project.theme} />
                <p className="card-note">{project.note}</p>
              </div>
              <p className="card-cap">
                <span className="card-name">{project.name}</span>
                <span className="card-desc">{project.desc}</span>
              </p>
            </a>

            <ul className="points">
              {project.points.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </HorizontalShelf>
    </>
  );
}
