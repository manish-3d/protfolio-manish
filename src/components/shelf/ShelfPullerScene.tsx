"use client";

import React from "react";

interface ShelfPullerSceneProps {
  pullProgress: number;
  isScrolling: boolean;
  onHelpPull: () => void;
}

export default function ShelfPullerScene({
  pullProgress,
  isScrolling,
  onHelpPull,
}: ShelfPullerSceneProps) {
  let bubbleText = "Help me!";
  if (pullProgress > 0.72) {
    bubbleText = "Got it!";
  } else if (pullProgress > 0.08 || isScrolling) {
    bubbleText = "Keep pulling!";
  }

  return (
    <button
      type="button"
      onClick={onHelpPull}
      aria-label="Help Manish pull the Experience section left"
      title="Click to help pull!"
      className="group relative block w-[248px] h-[15.25rem] bg-transparent border-0 p-0 cursor-pointer text-left focus-visible:outline-none"
    >
      {/* Minecraft Pixel Speech Bubble */}
      <div
        className={`absolute left-[118px] -top-1 z-20 transition-transform duration-200 ${
          isScrolling ? "-translate-y-1 scale-105" : "animate-pull-bubble"
        }`}
      >
        <div
          className="relative px-2.5 py-1 text-[13px] font-bold leading-none whitespace-nowrap select-none"
          style={{
            fontFamily: "var(--pixel)",
            background: "#f4f4f2",
            color: "#111113",
            border: "2px solid #27272a",
            boxShadow:
              "2px 2px 0 #111113, inset -2px -2px 0 #d4d4d8, inset 2px 2px 0 #ffffff",
          }}
        >
          {bubbleText}
          {/* Stepped Pixel Tail */}
          <span
            className="absolute -bottom-[7px] left-4 w-2.5 h-[7px]"
            aria-hidden="true"
            style={{
              background: "#f4f4f2",
              borderLeft: "2px solid #27272a",
              borderRight: "2px solid #27272a",
              borderBottom: "2px solid #27272a",
              clipPath: "polygon(0 0, 100% 0, 35% 100%, 0 100%)",
            }}
          />
        </div>
      </div>

      {/* Main Straining Character + Braided Pixel Rope SVG */}
      <svg
        width="248"
        height="244"
        viewBox="0 0 248 244"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pixel-crisp w-full h-full overflow-visible"
        aria-hidden="true"
      >
        {/* Trailing Rope Slack behind Character */}
        <path
          d="M 110 132 Q 78 168 62 198 T 20 228"
          stroke="#4a3b28"
          strokeWidth="6"
          strokeLinecap="square"
        />
        <path
          d="M 110 132 Q 78 168 62 198 T 20 228"
          stroke="#9e8461"
          strokeWidth="3.5"
          strokeDasharray="4 3"
          strokeLinecap="square"
        />

        {/* Taut Braided Rope from Hands to Experience Card Left Edge */}
        <g>
          {/* Rope shadow */}
          <line x1="126" y1="124" x2="248" y2="112" stroke="#423422" strokeWidth="6" />
          {/* Rope core */}
          <line x1="126" y1="123" x2="248" y2="111" stroke="#b99c74" strokeWidth="3.5" />
          {/* Braided pixel texture */}
          <line
            x1="128"
            y1="123"
            x2="248"
            y2="111"
            stroke="#735b3d"
            strokeWidth="3.5"
            strokeDasharray="4 4"
          />
          {/* Knot clamping onto the Experience Card */}
          <rect x="242" y="106" width="6" height="10" fill="#8e7350" stroke="#3d2f1e" strokeWidth="1" />
        </g>

        {/* Character Ground Shadow */}
        <ellipse cx="96" cy="233" rx="44" ry="5" fill="rgba(0,0,0,0.28)" />

        {/* Pixel Dust Puffs behind braced heels */}
        <g className={isScrolling ? "opacity-95" : "animate-dust-puff"}>
          <rect x="44" y="226" width="5" height="5" fill="#71717a" opacity="0.65" />
          <rect x="35" y="222" width="4" height="4" fill="#a1a1aa" opacity="0.55" />
          <rect x="52" y="230" width="4" height="3" fill="#52525b" opacity="0.5" />
        </g>

        {/* Straining Suited Minecraft Manish Figure (leaning back with full force) */}
        <g
          className={isScrolling ? "" : "animate-tug-strain"}
          style={{
            transformOrigin: "92px 220px",
            transform: isScrolling ? "rotate(-5deg) translateX(-4px)" : undefined,
            transition: "transform 0.16s ease-out",
          }}
        >
          {/* Back Leg (planted firmly in dark charcoal trousers) */}
          <g transform="translate(56, 170) rotate(22)">
            <rect x="0" y="0" width="18" height="48" fill="#18181b" stroke="#09090b" strokeWidth="1.5" />
            <rect x="2" y="2" width="5" height="44" fill="#27272a" />
            {/* Shoe */}
            <rect x="-2" y="46" width="22" height="10" fill="#09090b" />
            <rect x="-2" y="54" width="22" height="2" fill="#3f3f46" />
          </g>

          {/* Front Braced Leg (pushing forward against ground) */}
          <g transform="translate(88, 168) rotate(-18)">
            <rect x="0" y="0" width="19" height="50" fill="#202229" stroke="#09090b" strokeWidth="1.5" />
            <rect x="11" y="2" width="5" height="44" fill="#2c303a" />
            {/* Braced Shoe */}
            <rect x="0" y="48" width="24" height="10" fill="#09090b" />
            <rect x="0" y="56" width="24" height="2" fill="#52525b" />
          </g>

          {/* Back Arm (reaching forward into grip) */}
          <g transform="translate(96, 108) rotate(12)">
            <rect x="0" y="0" width="38" height="15" fill="#111318" stroke="#09090b" strokeWidth="1.5" />
            <rect x="33" y="2" width="4" height="11" fill="#f4f4f5" />
            <rect x="37" y="1" width="11" height="13" fill="#e5af8a" stroke="#8a5a3c" strokeWidth="1.2" />
          </g>

          {/* Tilted Suit Coat Torso */}
          <g transform="translate(56, 104) rotate(-20)">
            {/* Dark Suit Jacket */}
            <rect x="0" y="0" width="44" height="66" fill="#1b1f28" stroke="#09090b" strokeWidth="1.5" />
            {/* Left/Right Suit Shading & Lapels */}
            <rect x="2" y="2" width="10" height="62" fill="#232834" />
            {/* White Shirt V */}
            <polygon points="15,0 31,0 24,28" fill="#f4f4f5" />
            {/* Silk Tie */}
            <polygon points="21,2 25,2 26,26 23,32 20,26" fill="#2563eb" />
            <rect x="21" y="2" width="4" height="4" fill="#1d4ed8" />
            {/* Jacket Buttons */}
            <rect x="22" y="38" width="3" height="3" fill="#09090b" />
            <rect x="22" y="49" width="3" height="3" fill="#09090b" />
            {/* Suit Tails / Hem */}
            <rect x="0" y="60" width="44" height="6" fill="#12141a" />
          </g>

          {/* Front Arm (gripping rope tightly in foreground) */}
          <g transform="translate(76, 114) rotate(8)">
            <rect x="0" y="0" width="44" height="16" fill="#1b1f28" stroke="#09090b" strokeWidth="1.5" />
            <rect x="2" y="2" width="36" height="5" fill="#272c38" />
            {/* Crisp White Cuff */}
            <rect x="38" y="1" width="4" height="14" fill="#f4f4f5" />
            {/* Gripping Pixel Hand */}
            <rect x="42" y="0" width="12" height="15" fill="#eba982" stroke="#8a5a3c" strokeWidth="1.2" />
            <rect x="45" y="4" width="6" height="7" fill="#c9855e" />
          </g>

          {/* Neck */}
          <g transform="translate(62, 90) rotate(-18)">
            <rect x="0" y="0" width="18" height="16" fill="#d99a73" />
          </g>

          {/* Blocky Minecraft Head (Tilted back straining!) */}
          <g transform="translate(32, 34) rotate(-16)">
            {/* Back/Side Hair Volume */}
            <rect x="-2" y="0" width="54" height="22" fill="#181a20" />
            {/* Spiky Pixel Hair Crown */}
            <rect x="4" y="-8" width="16" height="10" fill="#20232b" />
            <rect x="18" y="-12" width="18" height="14" fill="#252832" />
            <rect x="34" y="-6" width="14" height="8" fill="#1b1e25" />

            {/* Skin Face Box */}
            <rect x="4" y="12" width="50" height="44" fill="#eab38c" stroke="#18181b" strokeWidth="1.5" />
            {/* Ear & Hair Sideburn */}
            <rect x="2" y="14" width="8" height="20" fill="#181a20" />
            <rect x="4" y="28" width="5" height="8" fill="#d3966e" />

            {/* Determined Furrowed Eyebrows */}
            <rect x="15" y="20" width="11" height="3" fill="#111318" transform="rotate(8 20 21)" />
            <rect x="36" y="20" width="11" height="3" fill="#111318" transform="rotate(-8 41 21)" />

            {/* Pixel Glasses Frames + White Lenses + Looking-Right Pupils */}
            <rect x="13" y="25" width="14" height="10" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
            <rect x="27" y="28" width="6" height="2.5" fill="#18181b" />
            <rect x="33" y="25" width="14" height="10" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
            {/* Pupils */}
            <rect x="20" y="28" width="4" height="5" fill="#111318" />
            <rect x="40" y="28" width="4" height="5" fill="#111318" />

            {/* Nose & Rosy Effort Cheek */}
            <rect x="29" y="34" width="4" height="4" fill="#d08f67" />
            <rect x="14" y="37" width="6" height="3" fill="#e07a67" opacity="0.5" />

            {/* Straining Grimace Mouth */}
            <rect x="23" y="42" width="14" height="3" fill="#6b3428" />
            <rect x="21" y="44" width="3" height="3" fill="#6b3428" />
            <rect x="36" y="44" width="3" height="3" fill="#6b3428" />

            {/* Effort Sweat Drop */}
            <rect x="7" y="17" width="4" height="6" fill="#38bdf8" />
            <rect x="8" y="15" width="2" height="2" fill="#bae6fd" />
          </g>
        </g>
      </svg>
    </button>
  );
}
