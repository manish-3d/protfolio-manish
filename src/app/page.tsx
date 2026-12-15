import React from "react";
import Link from "next/link";
import HorizontalShelf from "@/components/shelf/HorizontalShelf";
import GitHubContribGraph from "@/components/github/GitHubContribGraph";
import ContactSection from "@/components/contact/ContactSection";
import { RealTechLogo, type TechLogoId } from "@/components/ui/RealTechLogos";
import {
  EXPERIENCE_SPOTLIGHT,
  PROFILE,
  PROJECTS,
  RESUME_DATA,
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
        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" className="pixel-crisp" aria-hidden="true">
          <rect x="4" y="2" width="8" height="2" />
          <rect x="2" y="4" width="2" height="2" />
          <rect x="12" y="4" width="2" height="2" />
          <rect x="7" y="4" width="2" height="10" opacity="0.65" />
        </svg>
      );
    case "craft":
      return (
        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" className="pixel-crisp" aria-hidden="true">
          <rect x="2" y="2" width="12" height="12" opacity="0.2" />
          <rect x="4" y="4" width="3" height="3" />
          <rect x="9" y="4" width="3" height="3" />
          <rect x="4" y="9" width="3" height="3" opacity="0.7" />
          <rect x="9" y="9" width="3" height="3" opacity="0.7" />
        </svg>
      );
    case "octo":
      return (
        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" className="pixel-crisp" aria-hidden="true">
          <rect x="2" y="2" width="12" height="12" opacity="0.18" />
          <rect x="4" y="5" width="3" height="3" />
          <rect x="9" y="5" width="3" height="3" />
          <rect x="6" y="8" width="4" height="2" />
          <rect x="5" y="10" width="2" height="2" />
          <rect x="9" y="10" width="2" height="2" />
        </svg>
      );
    case "chest":
      return (
        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" className="pixel-crisp" aria-hidden="true">
          <rect x="2" y="3" width="12" height="10" opacity="0.25" />
          <rect x="2" y="7" width="12" height="2" opacity="0.65" />
          <rect x="7" y="6" width="2" height="4" />
        </svg>
      );
    case "book":
      return (
        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" className="pixel-crisp" aria-hidden="true">
          <rect x="3" y="2" width="10" height="12" opacity="0.25" />
          <rect x="3" y="2" width="2" height="12" opacity="0.75" />
          <rect x="6" y="5" width="5" height="2" />
        </svg>
      );
  }
}

export default function HomePage() {
  return (
    <>
      <HorizontalShelf className="home-shelf" showPuller>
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
                  <RealTechLogo id={tool.id as TechLogoId} size={22} />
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
                  <span className="ink">{project.name}.</span> {project.desc}.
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
              <li>B.Tech CSE (IoT), 2024–28.</li>
              <li>CGPA : {PROFILE.cgpa}</li>
            </ul>
          </div>
        </article>

        {/* 6. Resume Spotlight */}
        <article className="spot spot-resume">
          <div className="spot-face">
            <p className="spot-title">
              <PixelSpotBadge kind="book" />
              <span>Resume</span>
            </p>
            <ul className="spot-lines">
              <li>
                <span className="ink">400+ DSA problems</span> solved.
              </li>
              <li>AI agents, WebRTC, Prisma &amp; PostgreSQL.</li>
              <li>
                <a href={RESUME_DATA.pdfUrl} download="Manish_Kumar_Resume.pdf">
                  Download PDF
                </a>
              </li>
            </ul>
            <p className="more">
              <Link href="/resume">View resume</Link>
            </p>
          </div>
        </article>
      </HorizontalShelf>

      {/* Contact Section (matching siddz.com layout) */}
      <section className="page-wide" id="contact" aria-label="Contact">
        <ContactSection />
      </section>
    </>
  );
}
