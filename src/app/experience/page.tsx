import React from "react";
import { EXPERIENCES } from "@/data/portfolioData";

export const metadata = {
  title: "Experience — Manish",
  description: "Full-stack builds, collaborative projects, and computer science coursework.",
};

function ExperienceMark({ type }: { type: "locus" | "cohortx" | "oss" }) {
  if (type === "locus") {
    return (
      <svg
        width="24"
        height="24"
        viewBox="0 0 16 16"
        className="pixel-crisp"
        aria-hidden="true"
      >
        {/* 2D Pixel House */}
        <rect x="6" y="2" width="4" height="2" fill="#22c55e" />
        <rect x="4" y="4" width="8" height="2" fill="#16a34a" />
        <rect x="2" y="6" width="12" height="2" fill="#15803d" />
        <rect x="4" y="8" width="8" height="6" fill="#e2e8f0" />
        <rect x="7" y="10" width="2" height="4" fill="#78350f" />
        <rect x="5" y="9" width="1.5" height="2" fill="#38bdf8" />
        <rect x="9.5" y="9" width="1.5" height="2" fill="#38bdf8" />
      </svg>
    );
  }

  if (type === "cohortx") {
    return (
      <svg
        width="24"
        height="24"
        viewBox="0 0 16 16"
        className="pixel-crisp"
        aria-hidden="true"
      >
        {/* 2D Pixel Crafting / Node Block */}
        <rect x="2" y="2" width="12" height="12" fill="#141413" />
        <rect x="4" y="4" width="3" height="3" fill="#4ade80" />
        <rect x="9" y="4" width="3" height="3" fill="#38bdf8" />
        <rect x="7" y="7" width="2" height="2" fill="#fde047" />
        <rect x="4" y="9" width="3" height="3" fill="#38bdf8" />
        <rect x="9" y="9" width="3" height="3" fill="#4ade80" />
      </svg>
    );
  }

  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 16 16"
      className="pixel-crisp"
      aria-hidden="true"
    >
      {/* 2D Pixel Grass Block */}
      <rect x="2" y="3" width="12" height="3" fill="#4ade80" />
      <rect x="2" y="6" width="12" height="7" fill="#854d0e" />
      <rect x="4" y="8" width="2" height="2" fill="#a16207" />
      <rect x="10" y="9" width="2" height="2" fill="#713f12" />
    </svg>
  );
}

export default function ExperiencePage() {
  return (
    <>
      <div className="prose">
        <p>Full-stack builds, collaborative platforms, and engineering fundamentals.</p>
      </div>

      <div className="experience">
        {EXPERIENCES.map((item) => (
          <article key={item.id} className="job">
            <span className="mark">
              <ExperienceMark type={item.markType} />
            </span>

            <div>
              <p className="job-head">
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noreferrer">
                    {item.company}
                  </a>
                ) : (
                  <span className="ink">{item.company}</span>
                )}
                <span className="job-when">{item.period}</span>
              </p>
              <p className="job-meta">{item.role}</p>
              <ul className="points">
                {item.points.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
