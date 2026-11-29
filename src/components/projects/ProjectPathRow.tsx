"use client";

import React, { useState } from "react";
import { Play, FileText, ExternalLink } from "lucide-react";
import { ProjectItem } from "@/data/portfolioData";
import ProjectPreviewGraphic from "@/components/projects/ProjectPreviewGraphic";
import ProjectDocModal from "@/components/projects/ProjectDocModal";
import LaunchVideoModal from "@/components/projects/LaunchVideoModal";
import { RealTechLogo } from "@/components/ui/RealTechLogos";

export default function ProjectPathRow({
  project,
  isLast,
}: {
  project: ProjectItem;
  isLast: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const [docOpen, setDocOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-[1fr_24rem_1fr] items-center gap-4 md:gap-0 pb-8">
        {/* LEFTMOST OF CENTER SECTION: Hover Tech Logos + Pixel Tree Spine */}
        <div className="order-2 md:order-1 flex items-center justify-center md:justify-end self-stretch">
          {/* Real Tech Stack Logos ONLY (appear on project hover) */}
          <div
            className={`flex flex-wrap items-center justify-center md:justify-end gap-3 md:pr-4 transition-all duration-200 ${
              hovered
                ? "opacity-100 translate-x-0"
                : "opacity-85 md:opacity-0 md:translate-x-4 md:pointer-events-none"
            }`}
          >
            {project.techLogoIds.map((logoId) => (
              <div key={logoId} className="transition-transform hover:scale-110">
                <RealTechLogo id={logoId} size={26} />
              </div>
            ))}
          </div>

          {/* Pixel Tree Path Spine (directly left of center project card) */}
          <div className="hidden md:flex flex-col items-center self-stretch justify-center shrink-0">
            <div
              className="w-px flex-1 border-l border-dashed"
              style={{ borderColor: "var(--link-line)" }}
            />
            <div className="flex items-center">
              <div
                className={`w-4 border-t border-dashed transition-opacity duration-200 ${
                  hovered ? "opacity-100" : "opacity-0"
                }`}
                style={{ borderColor: "var(--accent)" }}
              />
              <div
                className="w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 transition-colors"
                style={{
                  background: "var(--card)",
                  borderColor: hovered ? "var(--accent)" : "var(--rule)",
                }}
                aria-hidden="true"
              >
                <svg width="22" height="22" viewBox="0 0 16 16" className="pixel-crisp">
                  <rect x="6" y="2" width="4" height="2" fill="#4ade80" />
                  <rect x="4" y="4" width="8" height="3" fill="#22c55e" />
                  <rect x="3" y="7" width="10" height="3" fill="#16a34a" />
                  <rect x="7" y="10" width="2" height="4" fill="#78350f" />
                </svg>
              </div>
              <div
                className="w-5 border-t border-dashed"
                style={{ borderColor: hovered ? "var(--accent)" : "var(--link-line)" }}
              />
            </div>
            <div
              className={`w-px flex-1 ${isLast ? "" : "border-l border-dashed"}`}
              style={{ borderColor: "var(--link-line)" }}
            />
          </div>
        </div>

        {/* CENTER SECTION: Project Card (aligned directly under Nav & Prose) */}
        <div
          className="order-1 md:order-2"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) {
              setHovered(false);
            }
          }}
        >
          <article
            className="relative rounded-2xl border p-3.5 transition-colors"
            style={{
              background: "var(--card)",
              borderColor: hovered ? "var(--accent)" : "var(--rule)",
            }}
          >
            {/* Short Thumbnail with Centered YouTube-Style Play Button */}
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              aria-label={`Play ${project.name} launch video`}
              className="group/thumb relative w-full h-36 rounded-xl border overflow-hidden flex items-center justify-center cursor-pointer"
              style={{
                borderColor: "var(--rule)",
                backgroundColor: "var(--bg)",
                backgroundImage:
                  "radial-gradient(var(--link-line) 1px, transparent 1px)",
                backgroundSize: "12px 12px",
              }}
            >
              <div className="w-44 h-32 transition-transform duration-200 group-hover/thumb:scale-105">
                <ProjectPreviewGraphic theme={project.theme} />
              </div>

              {/* Centered YouTube-style Play Button */}
              <span className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover/thumb:bg-black/25 transition-colors">
                <span className="w-12 h-9 rounded-xl bg-black/80 group-hover/thumb:bg-[#22a547] text-white flex items-center justify-center shadow-lg transition-all group-hover/thumb:scale-110">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </span>
              </span>

              {/* Tiny duration chip */}
              <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/75 text-white text-[10px] font-mono">
                {project.launchVideoDuration}
              </span>
            </button>

            {/* Name + Actions Row */}
            <div className="mt-3 flex items-center justify-between gap-3">
              <div>
                <h2
                  className="text-lg font-bold leading-tight m-0"
                  style={{ color: "var(--ink)", fontFamily: "var(--pixel)" }}
                >
                  {project.name}
                </h2>
                <p className="text-xs mt-0.5" style={{ color: "var(--mute)" }}>
                  {project.desc}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setDocOpen(true)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors"
                  style={{
                    background: "var(--bg)",
                    borderColor: "var(--rule)",
                    color: "var(--ink)",
                  }}
                >
                  <FileText className="w-3.5 h-3.5" style={{ color: "var(--accent)" }} />
                  <span>More Info</span>
                </button>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${project.name} live site`}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg border no-underline transition-colors"
                  style={{
                    background: "var(--bg)",
                    borderColor: "var(--rule)",
                    color: "var(--ink)",
                    textDecoration: "none",
                  }}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* RIGHT BALANCING SPACER (keeps project cards centered under Nav & Prose) */}
        <div className="hidden md:block md:order-3" aria-hidden="true" />
      </div>

      <ProjectDocModal
        open={docOpen}
        onClose={() => setDocOpen(false)}
        title={project.name}
        subtitle={project.doc.subtitle}
        overview={project.doc.overview}
        sections={project.doc.sections}
        liveUrl={project.href}
        onOpenVideo={() => setVideoOpen(true)}
      />

      <LaunchVideoModal
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        title={project.name}
        videoUrl={project.launchVideoUrl}
        liveUrl={project.href}
      />
    </>
  );
}
