import React from "react";
import { PROFILE } from "@/data/portfolioData";

export const metadata = {
  title: "Lately — Manish",
  description: "What Manish is currently working on and exploring.",
};

export default function LatelyPage() {
  return (
    <section>
      <p className="label">
        {/* 2D Pixel Lantern */}
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          className="pixel-crisp"
          aria-hidden="true"
        >
          <rect x="6" y="1" width="4" height="2" fill="#52525b" />
          <rect x="4" y="3" width="8" height="2" fill="#3f3f46" />
          <rect x="4" y="5" width="8" height="7" fill="#fbbf24" />
          <rect x="6" y="7" width="4" height="3" fill="#fef08a" />
          <rect x="4" y="12" width="8" height="2" fill="#3f3f46" />
        </svg>
        <span>Last updated November 2026</span>
      </p>

      <div className="prose">
        <p>
          I&apos;ve been wrapping up my final year in Computer Science at{" "}
          <span className="ink">{PROFILE.college}</span> and focusing heavily on
          shipping clean full-stack systems from database schema to UI.
        </p>
        <p>
          Right now I&apos;m exploring full-time software engineering
          opportunities and internships, working through technical
          interviews, and refining personal builds like{" "}
          <span className="ink">Locus</span> and{" "}
          <span className="ink">CohortX</span>.
        </p>
        <p>
          Outside of product engineering, I spend time sharpening data
          structures &amp; algorithms on LeetCode and experimenting with minimal,
          fast web interfaces.
        </p>
        <p>
          If you&apos;re building something interesting or hiring full-stack
          engineers, write to{" "}
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>.
        </p>
      </div>

      <p className="quick-links">
        <a href={PROFILE.socials.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={PROFILE.socials.x} target="_blank" rel="noreferrer">
          X
        </a>
        <a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href={`mailto:${PROFILE.email}`}>Email</a>
      </p>
    </section>
  );
}
