import React from "react";

export default function ProjectPreviewGraphic({
  theme,
}: {
  theme: "locus" | "meowbot" | "cohortx" | "oss" | "systems" | "dsa";
}) {
  if (theme === "locus") {
    return (
      <svg
        viewBox="0 0 140 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        {/* Isometric grass platform */}
        <polygon points="70,84 122,60 70,38 18,60" fill="#a3e635" />
        <polygon points="18,60 70,84 70,92 18,68" fill="#78350f" />
        <polygon points="122,60 70,84 70,92 122,68" fill="#5c2d0c" />
        <polygon points="18,60 70,84 70,87 18,63" fill="#65a30d" />
        <polygon points="122,60 70,84 70,87 122,63" fill="#4d7c0f" />

        {/* Modern Isometric Villa */}
        <polygon points="44,44 72,31 98,44 98,64 72,77 44,64" fill="#ffffff" stroke="#d4d4d8" strokeWidth="1" />
        <polygon points="72,31 98,44 98,64 72,77" fill="#e5e7eb" />
        {/* Roof */}
        <polygon points="40,42 72,27 102,42 72,56" fill="#1e293b" />
        {/* Glass windows */}
        <polygon points="50,50 64,57 64,68 50,61" fill="#38bdf8" />
        <polygon points="78,56 91,50 91,60 78,66" fill="#7dd3fc" />
        {/* Pool tile */}
        <polygon points="88,65 104,58 112,62 96,69" fill="#0ea5e9" />
        {/* Pine tree */}
        <rect x="29" y="49" width="4" height="10" fill="#78350f" />
        <polygon points="31,34 39,50 23,50" fill="#16a34a" />
      </svg>
    );
  }

  if (theme === "meowbot") {
    return (
      <svg
        viewBox="0 0 140 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        {/* Isometric grass floating island */}
        <polygon points="70,85 120,62 70,40 20,62" fill="#a3e635" />
        <polygon points="20,62 70,85 70,93 20,70" fill="#78350f" />
        <polygon points="120,62 70,85 70,93 120,70" fill="#5c2d0c" />
        <polygon points="20,62 70,85 70,88 20,65" fill="#65a30d" />
        <polygon points="120,62 70,85 70,88 120,65" fill="#4d7c0f" />

        {/* Tiny red flower */}
        <rect x="33" y="59" width="3" height="4" fill="#15803d" />
        <rect x="32" y="56" width="5" height="3" fill="#ef4444" />

        {/* Voxel Calico Cat with headphones + laptop */}
        <rect x="57" y="44" width="26" height="20" rx="2" fill="#ffffff" stroke="#d4d4d8" strokeWidth="1" />
        <rect x="74" y="44" width="9" height="20" fill="#f97316" />
        {/* Head */}
        <rect x="55" y="20" width="30" height="26" rx="2" fill="#ffffff" stroke="#d4d4d8" strokeWidth="1" />
        <rect x="74" y="20" width="11" height="14" fill="#f97316" />
        {/* Ears */}
        <rect x="56" y="13" width="7" height="7" fill="#ffffff" />
        <rect x="77" y="13" width="7" height="7" fill="#f97316" />
        {/* Headphones */}
        <rect x="51" y="27" width="4" height="11" rx="1" fill="#18181b" />
        <rect x="85" y="27" width="4" height="11" rx="1" fill="#18181b" />
        <rect x="86" y="30" width="2" height="5" fill="#a3e635" />
        {/* Eyes */}
        <rect x="61" y="30" width="4" height="5" fill="#18181b" />
        <rect x="73" y="30" width="4" height="5" fill="#18181b" />
        <rect x="68" y="36" width="3" height="2" fill="#f472b6" />
        {/* Laptop */}
        <polygon points="60,54 80,54 83,66 57,66" fill="#9ca3af" />
        <rect x="68" y="58" width="4" height="3" fill="#18181b" />
      </svg>
    );
  }

  if (theme === "cohortx") {
    return (
      <svg
        viewBox="0 0 140 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        {/* Connected node graph hub */}
        <line x1="70" y1="50" x2="36" y2="26" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="70" y1="50" x2="104" y2="26" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="70" y1="50" x2="34" y2="74" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="70" y1="50" x2="106" y2="74" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />

        {/* Outer nodes */}
        <circle cx="36" cy="26" r="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <rect x="32" y="22" width="8" height="8" rx="2" fill="#38bdf8" />

        <circle cx="104" cy="26" r="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <rect x="100" y="22" width="8" height="8" rx="2" fill="#22c55e" />

        <circle cx="34" cy="74" r="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <rect x="30" y="70" width="8" height="8" rx="2" fill="#6366f1" />

        <circle cx="106" cy="74" r="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <rect x="102" y="70" width="8" height="8" rx="2" fill="#f59e0b" />

        {/* Center CohortX Core */}
        <circle cx="70" cy="50" r="17" fill="#111827" stroke="#38bdf8" strokeWidth="2.5" />
        <path d="M64 44 L76 56 M76 44 L64 56" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (theme === "systems") {
    return (
      <svg
        viewBox="0 0 140 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        {/* Isometric grass base */}
        <polygon points="70,84 118,62 70,40 22,62" fill="#a3e635" />
        <polygon points="22,62 70,84 70,92 22,70" fill="#78350f" />
        <polygon points="118,62 70,84 70,92 118,70" fill="#5c2d0c" />
        {/* Server & DB rack stack */}
        <rect x="46" y="24" width="48" height="16" rx="3" fill="#18181b" stroke="#3f3f46" strokeWidth="1" />
        <circle cx="55" cy="32" r="2.5" fill="#4ade80" />
        <rect x="62" y="30" width="24" height="3" fill="#52525b" />
        <rect x="46" y="43" width="48" height="16" rx="3" fill="#18181b" stroke="#3f3f46" strokeWidth="1" />
        <circle cx="55" cy="51" r="2.5" fill="#38bdf8" />
        <rect x="62" y="49" width="20" height="3" fill="#52525b" />
        {/* Floating emerald */}
        <polygon points="70,8 78,15 70,22 62,15" fill="#22c55e" />
      </svg>
    );
  }

  if (theme === "dsa") {
    return (
      <svg
        viewBox="0 0 140 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        {/* Binary tree graph nodes */}
        <line x1="70" y1="26" x2="45" y2="50" stroke="#94a3b8" strokeWidth="2" />
        <line x1="70" y1="26" x2="95" y2="50" stroke="#94a3b8" strokeWidth="2" />
        <line x1="45" y1="50" x2="32" y2="74" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="45" y1="50" x2="58" y2="74" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="95" y1="50" x2="82" y2="74" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="95" y1="50" x2="108" y2="74" stroke="#94a3b8" strokeWidth="1.5" />

        <rect x="62" y="18" width="16" height="16" rx="3" fill="#22c55e" />
        <rect x="38" y="43" width="14" height="14" rx="3" fill="#18181b" stroke="#4ade80" strokeWidth="1.5" />
        <rect x="88" y="43" width="14" height="14" rx="3" fill="#18181b" stroke="#38bdf8" strokeWidth="1.5" />
        <rect x="26" y="68" width="12" height="12" rx="2" fill="#fbbf24" />
        <rect x="52" y="68" width="12" height="12" rx="2" fill="#4ade80" />
        <rect x="76" y="68" width="12" height="12" rx="2" fill="#38bdf8" />
        <rect x="102" y="68" width="12" height="12" rx="2" fill="#a3e635" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 140 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      {/* Grass block & terminal for NIET / Core CS */}
      <polygon points="70,82 114,61 70,41 26,61" fill="#a3e635" />
      <polygon points="26,61 70,82 70,90 26,69" fill="#78350f" />
      <polygon points="114,61 70,82 70,90 114,69" fill="#5c2d0c" />
      <rect x="46" y="28" width="48" height="32" rx="3" fill="#18181b" />
      <rect x="50" y="32" width="40" height="24" fill="#09090b" />
      <rect x="54" y="37" width="16" height="3" fill="#4ade80" />
      <rect x="54" y="43" width="24" height="3" fill="#38bdf8" />
      <rect x="54" y="49" width="14" height="3" fill="#fbbf24" />
    </svg>
  );
}
