"use client";

import React, { useEffect } from "react";
import { X, ExternalLink } from "lucide-react";

interface LaunchVideoModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  videoUrl: string;
  liveUrl?: string;
}

export default function LaunchVideoModal({
  open,
  onClose,
  title,
  videoUrl,
  liveUrl,
}: LaunchVideoModalProps) {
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} launch video`}
    >
      <div
        className="w-full max-w-4xl rounded-2xl border p-4 sm:p-5 shadow-2xl"
        style={{
          background: "var(--bg)",
          borderColor: "var(--rule)",
          color: "var(--ink)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-3 border-b" style={{ borderColor: "var(--rule)" }}>
          <div className="flex items-center gap-2.5">
            <span
              className="w-2 h-2 rounded-full"
              style={{ background: "var(--accent)" }}
            />
            <h3
              className="text-base sm:text-lg font-bold"
              style={{ fontFamily: "var(--pixel)" }}
            >
              {title} — Launch Video
            </h3>
          </div>
          <div className="flex items-center gap-2">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium no-underline"
                style={{
                  background: "var(--card)",
                  borderColor: "var(--rule)",
                  color: "var(--ink)",
                  textDecoration: "none",
                }}
              >
                <span>Live</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video player"
              className="p-1.5 rounded-lg border cursor-pointer"
              style={{
                background: "var(--card)",
                borderColor: "var(--rule)",
                color: "var(--ink)",
              }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-4 w-full aspect-video rounded-xl overflow-hidden bg-black border" style={{ borderColor: "var(--rule)" }}>
          <iframe
            src={videoUrl}
            title={`${title} Launch Video`}
            className="w-full h-full border-0"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
