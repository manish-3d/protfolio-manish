"use client";

import React, { useState } from "react";
import { Play, FileText, ExternalLink } from "lucide-react";
import { ProjectDocSection } from "@/data/portfolioData";
import ProjectPreviewGraphic from "@/components/projects/ProjectPreviewGraphic";
import ProjectDocModal from "@/components/projects/ProjectDocModal";
import LaunchVideoModal from "@/components/projects/LaunchVideoModal";

export interface TimelineCardItem {
  id: string;
  title: string;
  badge: string;
  period: string;
  subtitle: string;
  theme: "locus" | "meowbot" | "cohortx" | "oss" | "systems" | "dsa";
  stackChips: string[];
  points: string[];
  liveUrl?: string;
  launchVideoUrl?: string;
  launchVideoDuration?: string;
  doc?: {
    subtitle: string;
    overview: string;
    sections: ProjectDocSection[];
  };
}

function PixelTreeBadge() {
  return (
    <div
      className="w-10 h-10 rounded-lg border flex items-center justify-center shrink-0"
      style={{
        background: "var(--card)",
        borderColor: "var(--rule)",
      }}
      aria-hidden="true"
    >
      <svg width="24" height="24" viewBox="0 0 16 16" className="pixel-crisp">
        <rect x="6" y="2" width="4" height="2" fill="#4ade80" />
        <rect x="4" y="4" width="8" height="3" fill="#22c55e" />
        <rect x="3" y="7" width="10" height="3" fill="#16a34a" />
        <rect x="7" y="10" width="2" height="4" fill="#78350f" />
      </svg>
    </div>
  );
}

function MiniVoxelStack() {
  return (
    <div className="flex items-center justify-center gap-2 mb-1.5" aria-hidden="true">
      {/* Mini Grass Cube */}
      <svg width="26" height="26" viewBox="0 0 24 24" className="pixel-crisp">
        <polygon points="12,3 21,8 12,13 3,8" fill="#a3e635" />
        <polygon points="3,8 12,13 12,21 3,16" fill="#78350f" />
        <polygon points="21,8 12,13 12,21 21,16" fill="#5c2d0c" />
        <polygon points="3,8 12,13 12,15 3,10" fill="#65a30d" />
        <polygon points="21,8 12,13 12,15 21,10" fill="#4d7c0f" />
      </svg>
      <span className="text-[10px] font-mono" style={{ color: "var(--mute)" }}>
        +
      </span>
      {/* Mini Terminal/Stack Cube */}
      <svg width="24" height="24" viewBox="0 0 24 24" className="pixel-crisp">
        <polygon points="12,4 20,8 12,12 4,8" fill="#52525b" />
        <polygon points="4,8 12,12 12,20 4,16" fill="#27272a" />
        <polygon points="20,8 12,12 12,20 20,16" fill="#18181b" />
        <rect x="7" y="12" width="3" height="2" fill="#4ade80" />
      </svg>
    </div>
  );
}

export default function ProjectTimelineCard({
  item,
  isLast,
}: {
  item: TimelineCardItem;
  isLast: boolean;
}) {
  const [docOpen, setDocOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <>
      <div className="flex items-stretch gap-3 sm:gap-4">
        {/* Left Floating Stack Chips + Timeline Tree Spine (desktop/tablet) */}
        <div className="hidden md:flex items-center shrink-0">
          {/* Floating Voxel Stack + Tech Chips */}
          <div className="w-36 flex flex-col items-center text-center pr-2">
            <MiniVoxelStack />
            <div className="flex flex-wrap justify-center gap-1">
              {item.stackChips.map((chip) => (
                <span
                  key={chip}
                  className="px-2 py-0.5 rounded-md border text-[10px] font-mono leading-tight"
                  style={{
                    background: "var(--card)",
                    borderColor: "var(--rule)",
                    color: "var(--text)",
                  }}
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* Horizontal dashed connector */}
          <div
            className="w-4 border-t border-dashed"
            style={{ borderColor: "var(--link-line)" }}
          />

          {/* Vertical Timeline Spine + Pixel Tree */}
          <div className="flex flex-col items-center self-stretch">
            <div
              className="w-px flex-1 border-l border-dashed"
              style={{ borderColor: "var(--link-line)" }}
            />
            <PixelTreeBadge />
            <div
              className={`w-px flex-1 ${isLast ? "" : "border-l border-dashed"}`}
              style={{ borderColor: "var(--link-line)" }}
            />
          </div>

          {/* Connector to Card */}
          <div
            className="w-4 border-t border-dashed"
            style={{ borderColor: "var(--link-line)" }}
          />
        </div>

        {/* Main Card */}
        <article
          className="relative flex-1 rounded-2xl border p-4 sm:p-5 transition-colors mb-5"
          style={{
            background: "var(--card)",
            borderColor: "var(--rule)",
          }}
        >
          {/* Subtle Pixel Corner Brackets */}
          <span
            className="pointer-events-none absolute -top-px -left-px w-2 h-2 border-t-2 border-l-2 rounded-tl-xs"
            style={{ borderColor: "var(--accent)" }}
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute -top-px -right-px w-2 h-2 border-t-2 border-r-2 rounded-tr-xs"
            style={{ borderColor: "var(--accent)" }}
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute -bottom-px -left-px w-2 h-2 border-b-2 border-l-2 rounded-bl-xs"
            style={{ borderColor: "var(--accent)" }}
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute -bottom-px -right-px w-2 h-2 border-b-2 border-r-2 rounded-br-xs"
            style={{ borderColor: "var(--accent)" }}
            aria-hidden="true"
          />

          <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
            {/* Left Info + Actions */}
            <div className="flex-1 min-w-0">
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="w-5 h-5 rounded flex items-center justify-center border"
                    style={{
                      background: "var(--bg)",
                      borderColor: "var(--rule)",
                    }}
                    aria-hidden="true"
                  >
                    <svg width="12" height="12" viewBox="0 0 16 16" className="pixel-crisp">
                      <rect x="6" y="2" width="4" height="2" fill="#4ade80" />
                      <rect x="4" y="4" width="8" height="4" fill="#22c55e" />
                      <rect x="7" y="8" width="2" height="6" fill="#78350f" />
                    </svg>
                  </span>
                  <h2
                    className="text-base sm:text-lg font-bold m-0"
                    style={{ color: "var(--ink)", fontFamily: "var(--pixel)" }}
                  >
                    {item.title}
                  </h2>
                  <span
                    className="px-2 py-0.5 rounded-md border text-[10px] font-mono"
                    style={{
                      background: "var(--bg)",
                      borderColor: "var(--rule)",
                      color: "var(--mute)",
                    }}
                  >
                    {item.badge}
                  </span>
                </div>
                <span
                  className="text-xs font-mono shrink-0"
                  style={{ color: "var(--mute)" }}
                >
                  {item.period}
                </span>
              </div>

              <p className="text-xs mt-1" style={{ color: "var(--mute)" }}>
                {item.subtitle}
              </p>

              {/* Short Summary Points */}
              <ul className="points mt-3">
                {item.points.slice(0, 2).map((pt, i) => (
                  <li key={i} className="text-[13px] leading-snug">
                    {pt}
                  </li>
                ))}
              </ul>

              {/* Action Controls: More Info (Docs), Watch Video, Live */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {item.doc && (
                  <button
                    type="button"
                    onClick={() => setDocOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors"
                    style={{
                      background: "var(--bg)",
                      borderColor: "var(--rule)",
                      color: "var(--ink)",
                    }}
                  >
                    <FileText className="w-3.5 h-3.5" style={{ color: "var(--accent)" }} />
                    <span>More Info</span>
                  </button>
                )}

                {item.launchVideoUrl && (
                  <button
                    type="button"
                    onClick={() => setVideoOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors"
                    style={{
                      background: "var(--accent-soft)",
                      borderColor: "var(--accent)",
                      color: "var(--ink)",
                    }}
                  >
                    <Play className="w-3.5 h-3.5" style={{ color: "var(--accent)" }} />
                    <span>
                      Launch Video
                      {item.launchVideoDuration ? ` (${item.launchVideoDuration})` : ""}
                    </span>
                  </button>
                )}

                {item.liveUrl && (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium no-underline"
                    style={{
                      color: "var(--ink)",
                      textDecoration: "none",
                    }}
                  >
                    <span>Live</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>

            {/* Right Short Compact Thumbnail */}
            <div className="w-full sm:w-32 shrink-0 flex flex-col items-center">
              <div
                onClick={() => {
                  if (item.launchVideoUrl) setVideoOpen(true);
                  else if (item.doc) setDocOpen(true);
                }}
                role={item.launchVideoUrl || item.doc ? "button" : undefined}
                tabIndex={item.launchVideoUrl || item.doc ? 0 : undefined}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (item.launchVideoUrl) setVideoOpen(true);
                    else if (item.doc) setDocOpen(true);
                  }
                }}
                className="group relative w-full sm:w-32 h-24 rounded-xl border overflow-hidden flex items-center justify-center cursor-pointer"
                style={{
                  borderColor: "var(--rule)",
                  backgroundColor: "var(--bg)",
                  backgroundImage:
                    "radial-gradient(var(--link-line) 1px, transparent 1px)",
                  backgroundSize: "10px 10px",
                }}
                title={
                  item.launchVideoUrl
                    ? `Play ${item.title} launch video`
                    : item.title
                }
              >
                <ProjectPreviewGraphic theme={item.theme} />
                {item.launchVideoUrl && (
                  <span className="absolute bottom-1.5 right-1.5 w-6 h-6 rounded-full bg-black/75 text-white flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity">
                    <Play className="w-3 h-3 fill-current ml-0.5" />
                  </span>
                )}
              </div>
            </div>
          </div>
        </article>
      </div>

      {item.doc && (
        <ProjectDocModal
          open={docOpen}
          onClose={() => setDocOpen(false)}
          title={item.title}
          subtitle={item.doc.subtitle}
          overview={item.doc.overview}
          sections={item.doc.sections}
          liveUrl={item.liveUrl}
          onOpenVideo={item.launchVideoUrl ? () => setVideoOpen(true) : undefined}
        />
      )}

      {item.launchVideoUrl && (
        <LaunchVideoModal
          open={videoOpen}
          onClose={() => setVideoOpen(false)}
          title={item.title}
          videoUrl={item.launchVideoUrl}
          liveUrl={item.liveUrl}
        />
      )}
    </>
  );
}
