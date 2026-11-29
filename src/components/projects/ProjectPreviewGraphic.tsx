import React from "react";

export default function ProjectPreviewGraphic({
  theme,
}: {
  theme: "locus" | "cohortx";
}) {
  if (theme === "locus") {
    return (
      <svg
        viewBox="0 0 160 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-cover pixel-crisp"
        aria-hidden="true"
      >
        {/* Pixel twilight sky */}
        <rect width="160" height="120" fill="#132338" />
        <rect y="56" width="160" height="28" fill="#1b3452" />
        {/* Pixel moon & stars */}
        <rect x="128" y="14" width="12" height="12" fill="#fef08a" />
        <rect x="132" y="16" width="4" height="4" fill="#fde047" />
        <rect x="20" y="16" width="2" height="2" fill="#e2e8f0" />
        <rect x="48" y="26" width="2" height="2" fill="#bae6fd" />
        <rect x="88" y="14" width="2" height="2" fill="#e2e8f0" />
        <rect x="108" y="30" width="2" height="2" fill="#fde047" />

        {/* Pixel clouds */}
        <rect x="18" y="34" width="24" height="4" fill="#2c4a6e" />
        <rect x="22" y="30" width="14" height="4" fill="#355882" />

        {/* Pixel grass + dirt ground */}
        <rect y="84" width="160" height="8" fill="#4ade80" />
        <rect y="88" width="160" height="4" fill="#22c55e" />
        <rect y="92" width="160" height="28" fill="#713f12" />
        <rect x="16" y="96" width="8" height="4" fill="#854d0e" />
        <rect x="96" y="100" width="12" height="4" fill="#5c2d0c" />

        {/* Pixel Pine Tree (left) */}
        <rect x="24" y="68" width="6" height="16" fill="#78350f" />
        <rect x="16" y="60" width="22" height="8" fill="#15803d" />
        <rect x="19" y="52" width="16" height="8" fill="#16a34a" />
        <rect x="23" y="44" width="8" height="8" fill="#22c55e" />

        {/* Pixel Modern Villa (center) */}
        {/* Roof */}
        <rect x="52" y="42" width="56" height="6" fill="#334155" />
        <rect x="56" y="38" width="48" height="4" fill="#475569" />
        {/* Walls */}
        <rect x="56" y="48" width="48" height="36" fill="#f8fafc" />
        <rect x="86" y="48" width="18" height="36" fill="#e2e8f0" />
        {/* Glowing warm window */}
        <rect x="62" y="56" width="18" height="14" fill="#38bdf8" />
        <rect x="64" y="58" width="6" height="6" fill="#bae6fd" />
        <rect x="90" y="58" width="10" height="12" fill="#fde047" />
        {/* Door */}
        <rect x="68" y="72" width="8" height="12" fill="#78350f" />
        <rect x="74" y="77" width="2" height="2" fill="#fbbf24" />

        {/* Pixel Swimming Pool (right) */}
        <rect x="112" y="84" width="32" height="8" fill="#0ea5e9" />
        <rect x="114" y="84" width="10" height="2" fill="#7dd3fc" />
        <rect x="128" y="86" width="10" height="2" fill="#bae6fd" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 160 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full object-cover pixel-crisp"
      aria-hidden="true"
    >
      {/* Pixel forest dusk sky */}
      <rect width="160" height="120" fill="#122119" />
      <rect y="56" width="160" height="28" fill="#183024" />
      {/* Pixel fireflies & XP orbs */}
      <rect x="26" y="24" width="4" height="4" fill="#86efac" />
      <rect x="78" y="18" width="4" height="4" fill="#4ade80" />
      <rect x="128" y="28" width="4" height="4" fill="#fde047" />
      <rect x="52" y="34" width="2" height="2" fill="#bbf7d0" />

      {/* Pixel grass + stone platform */}
      <rect y="84" width="160" height="8" fill="#4ade80" />
      <rect y="88" width="160" height="4" fill="#16a34a" />
      <rect y="92" width="160" height="28" fill="#3f3f46" />
      <rect x="24" y="96" width="12" height="4" fill="#52525b" />
      <rect x="108" y="98" width="16" height="4" fill="#27272a" />

      {/* Pixel Oak Tree (right) */}
      <rect x="128" y="64" width="6" height="20" fill="#78350f" />
      <rect x="118" y="46" width="26" height="18" fill="#15803d" />
      <rect x="122" y="42" width="18" height="12" fill="#22c55e" />

      {/* Pixel Builder Desk & Dual Monitors */}
      <rect x="34" y="72" width="72" height="12" fill="#78350f" />
      <rect x="38" y="72" width="64" height="3" fill="#92400e" />

      {/* Left Monitor */}
      <rect x="38" y="48" width="28" height="20" fill="#1e293b" />
      <rect x="40" y="50" width="24" height="14" fill="#0f172a" />
      <rect x="43" y="53" width="12" height="2" fill="#4ade80" />
      <rect x="43" y="57" width="16" height="2" fill="#38bdf8" />
      <rect x="43" y="61" width="10" height="2" fill="#fde047" />
      <rect x="50" y="68" width="4" height="4" fill="#475569" />

      {/* Right Monitor */}
      <rect x="74" y="48" width="28" height="20" fill="#1e293b" />
      <rect x="76" y="50" width="24" height="14" fill="#0f172a" />
      <rect x="79" y="53" width="14" height="2" fill="#38bdf8" />
      <rect x="79" y="57" width="10" height="2" fill="#4ade80" />
      <rect x="79" y="61" width="18" height="2" fill="#a78bfa" />
      <rect x="86" y="68" width="4" height="4" fill="#475569" />

      {/* Pixel Network Link Dots */}
      <rect x="68" y="56" width="4" height="2" fill="#4ade80" />
    </svg>
  );
}
