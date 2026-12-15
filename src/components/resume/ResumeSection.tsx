"use client";

import React from "react";
import { Download, ExternalLink, Mail, MapPin, Phone, Printer } from "lucide-react";
import { PROFILE, RESUME_DATA } from "@/data/portfolioData";

export default function ResumeSection() {
  return (
    <div className="w-full max-w-[46rem] mx-auto space-y-6">
      {/* Header + Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="prose">
          <p className="label m-0">Resume</p>
          <p className="text-sm mt-1" style={{ color: "var(--text)" }}>
            Education, AI &amp; full-stack engineering builds, technical skills,
            and achievements.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 print:hidden">
          <a
            href={RESUME_DATA.pdfUrl}
            download="Manish_Kumar_Resume.pdf"
            className="glass-card inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium no-underline transition-colors hover:border-[var(--ink)]"
            style={{ color: "var(--ink)", textDecoration: "none" }}
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </a>

          <a
            href={RESUME_DATA.pdfUrl}
            target="_blank"
            rel="noreferrer"
            className="glass-card inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium no-underline transition-colors hover:border-[var(--ink)]"
            style={{ color: "var(--ink)", textDecoration: "none" }}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View PDF</span>
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            className="glass-card inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium cursor-pointer transition-colors hover:border-[var(--ink)]"
            style={{ color: "var(--ink)" }}
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>
        </div>
      </div>

      {/* Monochrome Glassmorphism Interactive Resume Sheet */}
      <article className="glass-card relative rounded-2xl p-6 sm:p-8 space-y-6">
        {/* Corner Pixel Brackets */}
        <span
          className="pointer-events-none absolute -top-px -left-px w-2.5 h-2.5 border-t-2 border-l-2 rounded-tl-xs"
          style={{ borderColor: "var(--ink)" }}
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute -top-px -right-px w-2.5 h-2.5 border-t-2 border-r-2 rounded-tr-xs"
          style={{ borderColor: "var(--ink)" }}
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute -bottom-px -left-px w-2.5 h-2.5 border-b-2 border-l-2 rounded-bl-xs"
          style={{ borderColor: "var(--ink)" }}
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute -bottom-px -right-px w-2.5 h-2.5 border-b-2 border-r-2 rounded-br-xs"
          style={{ borderColor: "var(--ink)" }}
          aria-hidden="true"
        />

        {/* Identity Header */}
        <header
          className="text-center pb-5 border-b"
          style={{ borderColor: "var(--rule)" }}
        >
          <h1
            className="text-2xl sm:text-3xl font-bold tracking-wide m-0"
            style={{ color: "var(--ink)", fontFamily: "var(--pixel)" }}
          >
            {PROFILE.fullName.toUpperCase()}
          </h1>
          <div
            className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs"
            style={{ color: "var(--mute)" }}
          >
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {PROFILE.locationFull}
            </span>
            <span>|</span>
            <a
              href={`tel:${PROFILE.phone}`}
              className="inline-flex items-center gap-1 no-underline"
              style={{ color: "var(--mute)", textDecoration: "none" }}
            >
              <Phone className="w-3 h-3" />
              {PROFILE.phone}
            </a>
          </div>
          <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1"
              style={{ color: "var(--ink)" }}
            >
              <Mail className="w-3 h-3" />
              {PROFILE.email}
            </a>
            <span style={{ color: "var(--mute)" }}>|</span>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              style={{ color: "var(--ink)" }}
            >
              LinkedIn
            </a>
            <span style={{ color: "var(--mute)" }}>|</span>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              style={{ color: "var(--ink)" }}
            >
              GitHub
            </a>
          </div>
        </header>

        {/* Education */}
        <section>
          <h2
            className="text-sm font-bold uppercase tracking-wider pb-1.5 mb-3 border-b"
            style={{
              color: "var(--ink)",
              borderColor: "var(--rule)",
              fontFamily: "var(--pixel)",
            }}
          >
            Education
          </h2>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p
              className="text-sm font-semibold m-0"
              style={{ color: "var(--ink)" }}
            >
              {RESUME_DATA.education.degree}
            </p>
            <span
              className="text-xs font-mono font-semibold"
              style={{ color: "var(--ink)" }}
            >
              {RESUME_DATA.education.period}
            </span>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-2 mt-1">
            <p className="text-xs m-0" style={{ color: "var(--mute)" }}>
              {RESUME_DATA.education.institution}
            </p>
            <span
              className="text-xs font-mono"
              style={{ color: "var(--mute)" }}
            >
              CGPA : {RESUME_DATA.education.cgpa}
            </span>
          </div>
        </section>

        {/* Projects */}
        <section>
          <h2
            className="text-sm font-bold uppercase tracking-wider pb-1.5 mb-3 border-b"
            style={{
              color: "var(--ink)",
              borderColor: "var(--rule)",
              fontFamily: "var(--pixel)",
            }}
          >
            Projects
          </h2>

          <div className="space-y-5">
            {RESUME_DATA.projects.map((proj) => (
              <div key={proj.title}>
                <div className="flex items-baseline justify-between gap-3">
                  <h3
                    className="text-sm font-semibold m-0"
                    style={{ color: "var(--ink)" }}
                  >
                    {proj.title}
                  </h3>
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs shrink-0"
                    style={{ color: "var(--ink)" }}
                  >
                    <span>Live</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <ul className="points mt-2">
                  {proj.bullets.map((bullet, i) => (
                    <li key={i} className="text-[13.5px] leading-snug">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section>
          <h2
            className="text-sm font-bold uppercase tracking-wider pb-1.5 mb-3 border-b"
            style={{
              color: "var(--ink)",
              borderColor: "var(--rule)",
              fontFamily: "var(--pixel)",
            }}
          >
            Skills
          </h2>
          <ul className="points">
            {RESUME_DATA.skills.map((skill) => (
              <li key={skill.category} className="text-[13.5px] leading-snug">
                <span className="font-semibold" style={{ color: "var(--ink)" }}>
                  {skill.category}:
                </span>{" "}
                {skill.items}
              </li>
            ))}
          </ul>
        </section>

        {/* Achievements */}
        <section>
          <h2
            className="text-sm font-bold uppercase tracking-wider pb-1.5 mb-3 border-b"
            style={{
              color: "var(--ink)",
              borderColor: "var(--rule)",
              fontFamily: "var(--pixel)",
            }}
          >
            Achievements
          </h2>
          <ul className="points">
            {RESUME_DATA.achievements.map((item, idx) => (
              <li key={idx} className="text-[13.5px] leading-snug">
                {item}
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
