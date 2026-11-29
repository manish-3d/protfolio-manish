"use client";

import React, { useEffect, useState } from "react";

interface ContribDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContribResponse {
  total?: { lastYear?: number };
  contributions?: ContribDay[];
}

export default function GitHubContribGraph({ username }: { username: string }) {
  const [days, setDays] = useState<ContribDay[]>([]);
  const [total, setTotal] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json: ContribResponse | null) => {
        if (!active || !json?.contributions) return;
        setDays(json.contributions.slice(-364));
        if (typeof json.total?.lastYear === "number") {
          setTotal(json.total.lastYear);
        }
      })
      .catch(() => {
        // fail quietly with placeholder grid
      });
    return () => {
      active = false;
    };
  }, [username]);

  const weeks: ContribDay[][] = [];
  if (days.length > 0) {
    for (let i = 0; i < days.length; i += 7) {
      weeks.push(days.slice(i, i + 7));
    }
  } else {
    // Crisp 52-week placeholder while fetching
    for (let w = 0; w < 52; w++) {
      const col: ContribDay[] = [];
      for (let d = 0; d < 7; d++) {
        col.push({ date: "", count: 0, level: 0 });
      }
      weeks.push(col);
    }
  }

  const levelColor = (level: number) => {
    switch (level) {
      case 1:
        return "color-mix(in oklab, var(--accent) 28%, var(--rule))";
      case 2:
        return "color-mix(in oklab, var(--accent) 52%, var(--rule))";
      case 3:
        return "color-mix(in oklab, var(--accent) 78%, var(--rule))";
      case 4:
        return "var(--accent)";
      default:
        return "var(--rule)";
    }
  };

  return (
    <div className="spot-graph">
      <div className="contrib contrib-natural">
        <svg
          width={weeks.length * 11}
          height={7 * 11}
          viewBox={`0 0 ${weeks.length * 11} ${7 * 11}`}
          role="img"
          aria-label={`GitHub contributions for ${username}`}
        >
          {weeks.map((week, wi) =>
            week.map((day, di) => (
              <rect
                key={`${wi}-${di}`}
                x={wi * 11}
                y={di * 11}
                width={8}
                height={8}
                rx={0}
                className="pixel-crisp"
                fill={levelColor(day.level)}
              >
                {day.date ? (
                  <title>{`${day.count} contributions on ${day.date}`}</title>
                ) : null}
              </rect>
            ))
          )}
        </svg>
        {total !== null && (
          <p
            style={{
              margin: "8px 0 0",
              fontSize: "12px",
              color: "var(--mute)",
              fontFamily: "var(--mono)",
            }}
          >
            {total.toLocaleString()} contributions in the last year
          </p>
        )}
      </div>
    </div>
  );
}
