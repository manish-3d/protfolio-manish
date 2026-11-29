import React from "react";
import Link from "next/link";
import LiquidChromeStage from "@/components/chrome/LiquidChromeStage";
import HorizontalShelf from "@/components/shelf/HorizontalShelf";
import GitHubContribGraph from "@/components/github/GitHubContribGraph";
import { ToolIcon } from "@/components/ui/ToolIcon";
import {
  EXPERIENCE_SPOTLIGHT,
  PROFILE,
  PROJECTS,
  TOOLS_LIST,
} from "@/data/portfolioData";

function PixelSpotBadge({
  kind,
}: {
  kind: "pickaxe" | "craft" | "octo" | "chest" | "book";
}) {
  switch (kind) {
    case "pickaxe":
      return (
        <svg width="14" height="14" viewBox="0 0 16 16" className="pixel-crisp" aria-hidden="true">
          <rect x="4" y="2" width="8" height="2" fill="#38bdf8" />
          <rect x="2" y="4" width="2" height="2" fill="#0ea5e9" />
          <rect x="12" y="4" width="2" height="2" fill="#0ea5e9" />
          <rect x="7" y="4" width="2" height="10" fill="#92400e" />
        </svg>
      );
    case "craft":
      return (
        <svg width="14" height="14" viewBox="0 0 16 16" className="pixel-crisp" aria-hidden="true">
          <rect x="2" y="2" width="12" height="12" fill="#92400e" />
          <rect x="4" y="4" width="3" height="3" fill="#fde047" />
          <rect x="9" y="4" width="3" height="3" fill="#fde047" />
          <rect x="4" y="9" width="3" height="3" fill="#b45309" />
          <rect x="9" y="9" width="3" height="3" fill="#b45309" />
        </svg>
      );
    case "octo":
      return (
        <svg width="14" height="14" viewBox="0 0 16 16" className="pixel-crisp" aria-hidden="true">
          <rect x="2" y="2" width="12" height="12" fill="#22c55e" />
          <rect x="4" y="5" width="3" height="3" fill="#141413" />
          <rect x="9" y="5" width="3" height="3" fill="#141413" />
          <rect x="6" y="8" width="4" height="2" fill="#141413" />
          <rect x="5" y="10" width="2" height="2" fill="#141413" />
          <rect x="9" y="10" width="2" height="2" fill="#141413" />
        </svg>
      );
    case "chest":
      return (
        <svg width="14" height="14" viewBox="0 0 16 16" className="pixel-crisp" aria-hidden="true">
          <rect x="2" y="3" width="12" height="10" fill="#b45309" />
          <rect x="2" y="7" width="12" height="2" fill="#78350f" />
          <rect x="7" y="6" width="2" height="4" fill="#fde047" />
        </svg>
      );
    case "book":
      return (
        <svg width="14" height="14" viewBox="0 0 16 16" className="pixel-crisp" aria-hidden="true">
          <rect x="3" y="2" width="10" height="12" fill="#7e22ce" />
          <rect x="3" y="2" width="2" height="12" fill="#581c87" />
          <rect x="6" y="5" width="5" height="2" fill="#fde047" />
        </svg>
      );
  }
}

export default function HomePage() {
  return (
    <>
      <LiquidChromeStage />

      <div className="prose">
        <p>
          I&apos;m <span className="ink">{PROFILE.name}</span>, a{" "}
          <span className="ink">full-stack developer</span>. Over the past two
          years, I&apos;ve been building and shipping web applications end to
          end, working across relational PostgreSQL schemas, REST APIs,
          authentication, search filters, and fast server-rendered interfaces.
        </p>
        <p>
          Most of my recent work has been around Next.js, Node.js, and
          databases, though clean interface craft is where everything starts.
        </p>
        <p>
          Studying computer science at{" "}
          <span className="ink">{PROFILE.college}</span> (
          {PROFILE.graduationYear}).
        </p>
        <p>
          Find me on{" "}
          <a
            className="ink"
            href={PROFILE.socials.github}
            target="_blank"
            rel="noreferrer"
          >
            github
          </a>
          ,{" "}
          <a
            className="ink"
            href={PROFILE.socials.x}
            target="_blank"
            rel="noreferrer"
          >
            x
          </a>
          ,{" "}
          <a
            className="ink"
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            linkedin
          </a>
          , and{" "}
          <a
            className="ink"
            href={PROFILE.socials.leetcode}
            target="_blank"
            rel="noreferrer"
          >
            leetcode
          </a>
          .
        </p>
      </div>

      <HorizontalShelf className="home-shelf">
        {/* 1. Experience Spotlight */}
        <article className="spot spot-experience">
          <div className="spot-face">
            <p className="spot-title">
              <PixelSpotBadge kind="pickaxe" />
              <span>Experience</span>
            </p>
            <ul className="spot-lines">
              {EXPERIENCE_SPOTLIGHT.map((item) => (
                <li key={item.company}>
                  <span className="spot-job-head">
                    <span className="ink">{item.company}</span>
                    <span className="spot-job-when">{item.when}</span>
                  </span>
                  <span className="spot-job-role">{item.role}</span>
                </li>
              ))}
            </ul>
            <p className="more">
              <Link href="/experience">View details</Link>
            </p>
          </div>
        </article>

        {/* 2. Tools Spotlight */}
        <article className="spot spot-tools">
          <div className="spot-face">
            <p className="spot-title">
              <PixelSpotBadge kind="craft" />
              <span>Tools</span>
            </p>
            <ul className="tools">
              {TOOLS_LIST.map((tool) => (
                <li key={tool.id}>
                  <ToolIcon id={tool.id} />
                  <span>{tool.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        {/* 3. GitHub Contributions Spotlight */}
        <article className="spot spot-github">
          <div className="spot-face">
            <p className="spot-title">
              <PixelSpotBadge kind="octo" />
              <span>GitHub</span>
            </p>
            <GitHubContribGraph username={PROFILE.githubUser} />
            <p className="more">
              <a href={PROFILE.socials.github} target="_blank" rel="noreferrer">
                On GitHub
              </a>
            </p>
          </div>
        </article>

        {/* 4. Projects Spotlight */}
        <article className="spot spot-projects">
          <div className="spot-face">
            <p className="spot-title">
              <PixelSpotBadge kind="chest" />
              <span>Projects</span>
            </p>
            <ul className="spot-lines">
              {PROJECTS.map((project) => (
                <li key={project.slug}>
                  <span className="ink">{project.name}.</span> {project.desc}.{" "}
                  {project.note}.
                </li>
              ))}
            </ul>
            <p className="more">
              <Link href="/projects">View details</Link>
            </p>
          </div>
        </article>

        {/* 5. School Spotlight */}
        <article className="spot spot-school">
          <div className="spot-face">
            <p className="spot-title">
              <PixelSpotBadge kind="book" />
              <span>School</span>
            </p>
            <ul className="spot-lines">
              <li>
                <span className="ink">{PROFILE.college}</span>,{" "}
                {PROFILE.location}.
              </li>
              <li>B.Tech in computer science, 2022–26.</li>
              <li>Class of 2026.</li>
            </ul>
          </div>
        </article>
      </HorizontalShelf>
    </>
  );
}
