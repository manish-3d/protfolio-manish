"use client";

import React from "react";
import {
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Printer,
  Trophy,
  GraduationCap,
} from "lucide-react";
import { PROFILE, RESUME_DATA } from "@/data/portfolioData";

export default function ResumeSection() {
  return (
    <div className="w-full space-y-8 pb-8">
      {/* Full-Width Editorial Header Band */}
      <header
        className="w-full flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b"
        style={{ borderColor: "var(--rule)" }}
      >
        <div className="space-y-3 min-w-0">
          <p className="label m-0">Resume · Curriculum Vitae</p>
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight m-0"
            style={{ color: "var(--ink)", fontFamily: "var(--pixel)" }}
          >
            {PROFILE.fullName.toUpperCase()}
          </h1>
          <div
            className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm"
            style={{ color: "var(--mute)" }}
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              {PROFILE.locationFull}
            </span>
            <a
              href={`tel:${PROFILE.phone}`}
              className="inline-flex items-center gap-1.5 no-underline hover:underline"
              style={{ color: "var(--mute)", textDecoration: "none" }}
            >
              <Phone className="w-3.5 h-3.5 shrink-0" />
              {PROFILE.phone}
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5"
              style={{ color: "var(--ink)" }}
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1"
              style={{ color: "var(--ink)" }}
            >
              <span>LinkedIn</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1"
              style={{ color: "var(--ink)" }}
            >
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0 print:hidden">
          <a
            href={RESUME_DATA.pdfUrl}
            download="Manish_Kumar_Resume.pdf"
            className="glass-card inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium no-underline transition-colors hover:border-[var(--ink)]"
            style={{ color: "var(--ink)", textDecoration: "none" }}
          >
            <Download className="w-4 h-4" />
            <span>Download PDF</span>
          </a>

          <a
            href={RESUME_DATA.pdfUrl}
            target="_blank"
            rel="noreferrer"
            className="glass-card inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium no-underline transition-colors hover:border-[var(--ink)]"
            style={{ color: "var(--ink)", textDecoration: "none" }}
          >
            <ExternalLink className="w-4 h-4" />
            <span>View PDF</span>
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            className="glass-card inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium cursor-pointer transition-colors hover:border-[var(--ink)]"
            style={{ color: "var(--ink)" }}
          >
            <Printer className="w-4 h-4" />
            <span>Print</span>
          </button>
        </div>
      </header>

      {/* Full-Screen Asymmetric Multi-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(300px,360px)_1fr] xl:grid-cols-[minmax(320px,390px)_1fr] gap-6 lg:gap-8 items-start">
        {/* LEFT COLUMN: Education, Achievements & Skills */}
        <aside className="space-y-5 lg:sticky lg:top-8">
          {/* Education Block */}
          <section className="glass-card relative rounded-2xl p-5 sm:p-6">
            <span
              className="pointer-events-none absolute -top-px -left-px w-2 h-2 border-t-2 border-l-2 rounded-tl-xs"
              style={{ borderColor: "var(--ink)" }}
              aria-hidden="true"
            />
            <div className="flex items-center justify-between gap-2 mb-3">
              <h2
                className="text-sm font-bold uppercase tracking-wider m-0 inline-flex items-center gap-2"
                style={{ color: "var(--ink)", fontFamily: "var(--pixel)" }}
              >
                <GraduationCap className="w-4 h-4" />
                Education
              </h2>
              <span
                className="px-2 py-0.5 rounded-md border text-[11px] font-mono font-semibold"
                style={{
                  borderColor: "var(--rule)",
                  background: "var(--accent-soft)",
                  color: "var(--ink)",
                }}
              >
                CGPA : {RESUME_DATA.education.cgpa}
              </span>
            </div>

            <p
              className="text-sm font-semibold m-0 leading-snug"
              style={{ color: "var(--ink)" }}
            >
              {RESUME_DATA.education.degree}
            </p>
            <p
              className="text-xs m-0 mt-1.5 leading-relaxed"
              style={{ color: "var(--text)" }}
            >
              {RESUME_DATA.education.institution}
            </p>
            <p
              className="text-xs font-mono m-0 mt-2.5"
              style={{ color: "var(--mute)" }}
            >
              {RESUME_DATA.education.period}
            </p>
          </section>

          {/* Achievements Block */}
          <section className="glass-card relative rounded-2xl p-5 sm:p-6">
            <h2
              className="text-sm font-bold uppercase tracking-wider m-0 mb-3 inline-flex items-center gap-2"
              style={{ color: "var(--ink)", fontFamily: "var(--pixel)" }}
            >
              <Trophy className="w-4 h-4" />
              Achievements
            </h2>
            <ul className="points m-0">
              {RESUME_DATA.achievements.map((item, idx) => (
                <li key={idx} className="text-[13.5px] leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* Technical Skills Block */}
          <section className="glass-card relative rounded-2xl p-5 sm:p-6 space-y-4">
            <h2
              className="text-sm font-bold uppercase tracking-wider m-0"
              style={{ color: "var(--ink)", fontFamily: "var(--pixel)" }}
            >
              Technical Skills
            </h2>

            <div className="space-y-4">
              {RESUME_DATA.skills.map((skill) => (
                <div key={skill.category}>
                  <h3
                    className="text-xs font-mono uppercase tracking-wide m-0 mb-2"
                    style={{ color: "var(--mute)" }}
                  >
                    {skill.category}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {skill.items.split(",").map((raw) => {
                      const label = raw.trim();
                      return (
                        <span
                          key={label}
                          className="px-2.5 py-1 rounded-md border text-xs leading-none"
                          style={{
                            borderColor: "var(--rule)",
                            background: "var(--card-solid)",
                            color: "var(--ink)",
                          }}
                        >
                          {label}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </aside>

        {/* RIGHT COLUMN: Full-Width Featured Projects */}
        <section className="space-y-5 min-w-0">
          <div className="flex items-center justify-between gap-3">
            <h2
              className="text-sm font-bold uppercase tracking-wider m-0"
              style={{ color: "var(--ink)", fontFamily: "var(--pixel)" }}
            >
              Projects
            </h2>
            <span
              className="text-xs font-mono"
              style={{ color: "var(--mute)" }}
            >
              {RESUME_DATA.projects.length} Shipped Builds
            </span>
          </div>

          <div className="space-y-5">
            {RESUME_DATA.projects.map((proj, index) => (
              <article
                key={proj.title}
                className="glass-card relative rounded-2xl p-6 sm:p-7 transition-colors hover:border-[var(--ink)]"
              >
                {/* Pixel Corner Brackets */}
                <span
                  className="pointer-events-none absolute -top-px -left-px w-2 h-2 border-t-2 border-l-2 rounded-tl-xs"
                  style={{ borderColor: "var(--ink)" }}
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute -bottom-px -right-px w-2 h-2 border-b-2 border-r-2 rounded-br-xs"
                  style={{ borderColor: "var(--ink)" }}
                  aria-hidden="true"
                />

                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b" style={{ borderColor: "var(--rule)" }}>
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span
                      className="text-xs font-mono shrink-0"
                      style={{ color: "var(--mute)" }}
                    >
                      0{index + 1}
                    </span>
                    <h3
                      className="text-base sm:text-lg font-bold m-0 leading-snug"
                      style={{ color: "var(--ink)", fontFamily: "var(--pixel)" }}
                    >
                      {proj.title}
                    </h3>
                  </div>

                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium no-underline shrink-0 transition-colors hover:border-[var(--ink)]"
                    style={{
                      borderColor: "var(--rule)",
                      background: "var(--accent-soft)",
                      color: "var(--ink)",
                      textDecoration: "none",
                    }}
                  >
                    <span>Live</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <ul className="points mt-4">
                  {proj.bullets.map((bullet, i) => (
                    <li key={i} className="text-[14px] leading-relaxed">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
