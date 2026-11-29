"use client";

import React, { useEffect } from "react";
import { X, Play, ExternalLink } from "lucide-react";
import { ProjectDocSection } from "@/data/portfolioData";

interface ProjectDocModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle: string;
  overview: string;
  sections: ProjectDocSection[];
  liveUrl?: string;
  onOpenVideo?: () => void;
}

export default function ProjectDocModal({
  open,
  onClose,
  title,
  subtitle,
  overview,
  sections,
  liveUrl,
  onOpenVideo,
}: ProjectDocModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} documentation`}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border p-6 shadow-2xl"
        style={{
          background: "var(--bg)",
          borderColor: "var(--rule)",
          color: "var(--text)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b" style={{ borderColor: "var(--rule)" }}>
          <div>
            <div className="flex items-center gap-2">
              <h3
                className="text-xl font-bold"
                style={{ color: "var(--ink)", fontFamily: "var(--pixel)" }}
              >
                {title}
              </h3>
              <span
                className="px-2 py-0.5 rounded text-[11px] font-mono"
                style={{
                  background: "var(--accent-soft)",
                  color: "var(--accent)",
                }}
              >
                Docs
              </span>
            </div>
            <p className="text-xs mt-1" style={{ color: "var(--mute)" }}>
              {subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close documentation"
            className="p-1.5 rounded-lg border cursor-pointer transition-colors"
            style={{
              background: "var(--card)",
              borderColor: "var(--rule)",
              color: "var(--ink)",
            }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Overview */}
        <div className="mt-4">
          <p className="text-sm leading-relaxed">{overview}</p>
        </div>

        {/* Quick Actions inside Docs */}
        <div className="mt-4 flex flex-wrap gap-2.5">
          {onOpenVideo && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenVideo();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border"
              style={{
                background: "var(--accent-soft)",
                borderColor: "var(--accent)",
                color: "var(--ink)",
              }}
            >
              <Play className="w-3.5 h-3.5" />
              <span>Watch Launch Video</span>
            </button>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold border no-underline"
              style={{
                background: "var(--card)",
                borderColor: "var(--rule)",
                color: "var(--ink)",
                textDecoration: "none",
              }}
            >
              <span>Open Live Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        {/* Documentation Sections */}
        <div className="mt-6 space-y-5">
          {sections.map((sec) => (
            <div
              key={sec.title}
              className="rounded-xl border p-4"
              style={{
                background: "var(--card)",
                borderColor: "var(--rule)",
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <h4
                  className="text-sm font-bold"
                  style={{ color: "var(--ink)", fontFamily: "var(--pixel)" }}
                >
                  {sec.title}
                </h4>
                <span
                  className="text-[10px] font-mono px-2 py-0.5 rounded border"
                  style={{
                    borderColor: "var(--rule)",
                    color: "var(--mute)",
                  }}
                >
                  {sec.badge}
                </span>
              </div>

              <ul className="space-y-1.5 text-xs sm:text-[13px] leading-relaxed">
                {sec.content.map((line, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 w-1.5 h-1.5 shrink-0"
                      style={{ background: "var(--accent)" }}
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              {sec.table && (
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b" style={{ borderColor: "var(--rule)" }}>
                        {sec.table.headers.map((h) => (
                          <th
                            key={h}
                            className="py-1.5 pr-3 font-semibold"
                            style={{ color: "var(--ink)" }}
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sec.table.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className="border-b last:border-0"
                          style={{ borderColor: "var(--rule)" }}
                        >
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="py-1.5 pr-3 align-top">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {sec.codeBlock && (
                <div className="mt-3 rounded-lg overflow-hidden border" style={{ borderColor: "var(--rule)" }}>
                  <div
                    className="px-3 py-1 text-[11px] font-mono border-b"
                    style={{
                      background: "var(--bg)",
                      borderColor: "var(--rule)",
                      color: "var(--mute)",
                    }}
                  >
                    {sec.codeBlock.filename}
                  </div>
                  <pre
                    className="p-3 text-[11px] font-mono overflow-x-auto leading-relaxed"
                    style={{ background: "#0b0d0f", color: "#e2e8f0" }}
                  >
                    <code>{sec.codeBlock.code}</code>
                  </pre>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
