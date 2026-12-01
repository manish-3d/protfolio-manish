"use client";

import React from "react";
import LiquidChromeStage from "@/components/chrome/LiquidChromeStage";
import { PROFILE } from "@/data/portfolioData";

export default function HeroSummaryBlock({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <div className={compact ? "space-y-6" : "space-y-9"}>
      <LiquidChromeStage compact={compact} />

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
    </div>
  );
}
