"use client";

import React, { useEffect, useRef, useState } from "react";
import VoxelAvatar3D from "@/components/chrome/VoxelAvatar3D";

const CHANNELS = [
  { id: "CH 03", label: "MTV RAINBOW", mode: "rainbow" },
  { id: "CH 04", label: "SMPTE BARS", mode: "smpte" },
  { id: "CH 07", label: "SLIM VHS", mode: "vhs" },
  { id: "CH 00", label: "NO SIGNAL", mode: "snow" },
] as const;

const STATIC_LEVELS = ["RETRO", "HEAVY", "CLEAN"] as const;

export default function LiquidChromeStage({
  compact = false,
}: {
  compact?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [channelIdx, setChannelIdx] = useState(0);
  const [staticIdx, setStaticIdx] = useState(0);
  const [powerOn, setPowerOn] = useState(true);
  const [switchingBurst, setSwitchingBurst] = useState(false);
  const [showOsd, setShowOsd] = useState(false);

  const channelRef = useRef(channelIdx);
  const staticRef = useRef(staticIdx);
  const burstRef = useRef(false);

  useEffect(() => {
    channelRef.current = channelIdx;
  }, [channelIdx]);

  useEffect(() => {
    staticRef.current = staticIdx;
  }, [staticIdx]);

  useEffect(() => {
    burstRef.current = switchingBurst;
  }, [switchingBurst]);

  const triggerChannelSwitch = () => {
    if (!powerOn) {
      setPowerOn(true);
    }
    setChannelIdx((prev) => (prev + 1) % CHANNELS.length);
    setSwitchingBurst(true);
    setShowOsd(true);
    window.setTimeout(() => setSwitchingBurst(false), 180);
    window.setTimeout(() => setShowOsd(false), 1800);
  };

  const triggerStaticCycle = () => {
    if (!powerOn) {
      setPowerOn(true);
    }
    setStaticIdx((prev) => (prev + 1) % STATIC_LEVELS.length);
    setShowOsd(true);
    window.setTimeout(() => setShowOsd(false), 1500);
  };

  const togglePower = () => {
    setPowerOn((prev) => !prev);
    if (!powerOn) {
      setShowOsd(true);
      window.setTimeout(() => setShowOsd(false), 1500);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 176;
    const H = 128;
    canvas.width = W;
    canvas.height = H;

    const imgData = ctx.createImageData(W, H);
    const data = imgData.data;

    let rafId = 0;
    let frame = 0;
    let seed = 1337;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const fastRand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    const RAINBOW_BANDS: [number, number, number][] = [
      [34, 182, 232], // electric cyan
      [246, 202, 54], // retro yellow
      [238, 108, 42], // signal orange
      [202, 42, 38],  // vintage crimson
      [44, 102, 202], // broadcast cobalt
      [26, 142, 204], // bright teal-blue
    ];

    const SMPTE_BARS: [number, number, number][] = [
      [226, 226, 226],
      [238, 210, 42],
      [42, 208, 214],
      [56, 200, 72],
      [204, 62, 198],
      [216, 46, 42],
      [42, 78, 216],
    ];

    const renderFrame = () => {
      frame++;
      const ch = CHANNELS[channelRef.current];
      const staticMode = STATIC_LEVELS[staticRef.current];
      const isBurst = burstRef.current;

      const grainAmount =
        isBurst || ch.mode === "snow"
          ? 1
          : staticMode === "HEAVY"
            ? 0.24
            : staticMode === "CLEAN"
              ? 0.04
              : 0.11;

      const drift = prefersReduced ? 0 : frame * 0.22;
      const trackingBandY = prefersReduced ? -20 : (frame * 1.4) % (H + 24) - 12;

      // Occasional crisp horizontal VHS tear lines
      const tearRowA = prefersReduced ? -1 : (frame * 7) % (H * 3);
      const tearRowB = prefersReduced ? -1 : (frame * 11 + 43) % (H * 4);

      for (let y = 0; y < H; y++) {
        const isScanline = y % 2 === 1;
        const scanFactor = isScanline ? 0.86 : 1.0;

        // Horizontal VHS wobble near tracking bar or random tear
        let rowShift = 0;
        if (!prefersReduced && staticMode !== "CLEAN") {
          const distTrack = Math.abs(y - trackingBandY);
          if (distTrack < 4) {
            rowShift = (fastRand() - 0.5) * 6;
          } else if (y === tearRowA || y === tearRowB) {
            rowShift = (fastRand() - 0.5) * 10;
          }
        }

        for (let x = 0; x < W; x++) {
          const idx = (y * W + x) * 4;
          let r = 20;
          let g = 20;
          let b = 24;

          if (isBurst || ch.mode === "snow") {
            const snow = Math.floor(fastRand() * 225) + 18;
            r = snow;
            g = snow;
            b = Math.min(255, snow + 8);
          } else if (ch.mode === "rainbow") {
            // Diagonal Eminem / MTV broadcast stripes matching the reference
            const diag = (x + rowShift) * 0.72 + y * 0.68 - drift;
            const bandWidth = 22;
            const bandIdx =
              ((Math.floor(diag / bandWidth) % RAINBOW_BANDS.length) +
                RAINBOW_BANDS.length) %
              RAINBOW_BANDS.length;
            const base = RAINBOW_BANDS[bandIdx];
            // Soft phosphor edge blend
            const posInBand = ((diag % bandWidth) + bandWidth) % bandWidth;
            const edgeShade = posInBand < 1.8 ? 0.88 : 1.0;
            r = base[0] * edgeShade;
            g = base[1] * edgeShade;
            b = base[2] * edgeShade;
          } else if (ch.mode === "smpte") {
            if (y < H * 0.72) {
              const barIdx = Math.min(
                SMPTE_BARS.length - 1,
                Math.max(0, Math.floor(((x + rowShift) / W) * SMPTE_BARS.length))
              );
              const bar = SMPTE_BARS[barIdx];
              r = bar[0];
              g = bar[1];
              b = bar[2];
            } else {
              const subIdx = Math.floor((x / W) * 7);
              const pluge = subIdx % 2 === 0 ? 34 : 210;
              r = subIdx === 1 ? 38 : pluge;
              g = subIdx === 3 ? 62 : pluge;
              b = subIdx === 5 ? 190 : pluge;
            }
          } else if (ch.mode === "vhs") {
            const diag = (x + rowShift) * 0.7 + y * 0.65 - drift * 1.4;
            const stripe = ((Math.floor(diag / 18) % 3) + 3) % 3;
            const shade = stripe === 0 ? 46 : stripe === 1 ? 112 : 186;
            r = shade;
            g = shade + 4;
            b = shade + 10;
          }

          // VHS white static streaks & analog snow speckles
          if (!isBurst && ch.mode !== "snow" && staticMode !== "CLEAN") {
            const rnd = fastRand();
            if (rnd < grainAmount * 0.18) {
              const flash = 180 + Math.floor(fastRand() * 75);
              r = r * 0.35 + flash * 0.65;
              g = g * 0.35 + flash * 0.65;
              b = b * 0.35 + flash * 0.65;
            } else if (
              (y === tearRowA || y === tearRowB) &&
              rnd < 0.45
            ) {
              r = 235;
              g = 240;
              b = 248;
            }
            // Subtle organic static jitter across pixels
            const jitter = (fastRand() - 0.5) * (grainAmount * 90);
            r += jitter;
            g += jitter;
            b += jitter;
          }

          data[idx] = Math.max(0, Math.min(255, r * scanFactor));
          data[idx + 1] = Math.max(0, Math.min(255, g * scanFactor));
          data[idx + 2] = Math.max(0, Math.min(255, b * scanFactor));
          data[idx + 3] = 255;
        }
      }

      ctx.putImageData(imgData, 0, 0);

      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, []);

  const currentChannel = CHANNELS[channelIdx];
  const dialAngle = channelIdx * 45 - 30;
  const tuneAngle = staticIdx * 55 - 40;

  return (
    <div className="hero-hole flex justify-center">
      <div
        className={`relative flex flex-col items-center ${
          compact ? "w-full" : "w-full sm:w-[27.5rem] shrink-0"
        }`}
      >
        {/* TV Stage + Peeking Retro Pixel Hardware */}
        <div className="relative w-full flex items-end justify-center">
          {/* LEFT PEEKING PIXEL PC (Desktop Home only) */}
          {!compact && (
            <div
              className="hidden sm:block pointer-events-none select-none absolute -left-8 bottom-3 z-0"
              aria-hidden="true"
            >
              <svg width="78" height="72" viewBox="0 0 78 72" className="pixel-crisp">
                {/* Tiny floating pixels */}
                <rect x="4" y="14" width="4" height="4" fill="#38bdf8" opacity="0.8" />
                <rect x="10" y="21" width="3" height="3" fill="#f97316" opacity="0.85" />
                <rect x="7" y="28" width="3" height="3" fill="#a3a3a3" opacity="0.65" />

                {/* Retro Beige Monitor */}
                <rect x="18" y="18" width="52" height="36" rx="2" fill="#d8d1be" stroke="#3f3f46" strokeWidth="2" />
                <rect x="23" y="23" width="38" height="24" fill="#1b3022" stroke="#52525b" strokeWidth="1.5" />
                {/* Green phosphor cursor lines */}
                <rect x="27" y="28" width="14" height="2" fill="#4ade80" />
                <rect x="27" y="33" width="22" height="2" fill="#22c55e" opacity="0.85" />
                <rect x="27" y="38" width="9" height="2" fill="#4ade80" opacity="0.7" />
                {/* Monitor neck & desk base */}
                <rect x="30" y="54" width="24" height="4" fill="#a8a293" />
                <rect x="14" y="58" width="54" height="7" rx="1" fill="#e2dccb" stroke="#3f3f46" strokeWidth="1.5" />
                <rect x="20" y="60" width="32" height="2" fill="#71717a" />
              </svg>
            </div>
          )}

          {/* RIGHT PEEKING PIXEL COMPUTER / FACE & POWER CORD */}
          {!compact && (
            <div
              className="hidden sm:block pointer-events-none select-none absolute -right-7 bottom-2 z-0"
              aria-hidden="true"
            >
              <svg width="72" height="145" viewBox="0 0 72 145" className="pixel-crisp">
                {/* Tiny pixel block buddy peeking upper-right */}
                <rect x="28" y="12" width="3" height="3" fill="#a1a1aa" />
                <rect x="40" y="24" width="20" height="20" rx="2" fill="#d8d1be" stroke="#3f3f46" strokeWidth="1.5" />
                <rect x="44" y="29" width="3" height="3" fill="#18181b" />
                <rect x="53" y="29" width="3" height="3" fill="#18181b" />
                <rect x="46" y="36" width="8" height="2" fill="#3f3f46" />
                <rect x="34" y="48" width="4" height="4" fill="#a1a1aa" />
                <rect x="42" y="56" width="3" height="3" fill="#a1a1aa" opacity="0.7" />

                {/* Retro Mac/Terminal peeking bottom-right */}
                <rect x="18" y="84" width="38" height="44" rx="2" fill="#dcd6c4" stroke="#3f3f46" strokeWidth="1.5" />
                <rect x="23" y="90" width="28" height="20" fill="#27272a" />
                <rect x="26" y="94" width="12" height="2" fill="#a1a1aa" />
                <rect x="36" y="117" width="12" height="2" fill="#52525b" />

                {/* Curved Power Cord */}
                <path
                  d="M6 136 Q28 139 42 128 T66 135"
                  fill="none"
                  stroke="#18181b"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          )}

          {/* MAIN VINTAGE CRT TV CHASSIS */}
          <div className="relative z-10 w-full flex flex-col items-center">
            <div
              className={`w-full rounded-[22px] p-[6px] sm:p-[7px] shadow-[0_18px_36px_-12px_rgba(0,0,0,0.45)] ${
                compact ? "rounded-[18px]" : ""
              }`}
              style={{
                background:
                  "linear-gradient(145deg, #b8b6b0 0%, #6f6d69 18%, #3c3b38 68%, #252422 100%)",
                border: "1.5px solid #27272a",
              }}
            >
              {/* Inner Metallic Recessed Bezel */}
              <div
                className="w-full rounded-[16px] p-2 sm:p-2.5 flex items-stretch gap-2 sm:gap-2.5"
                style={{
                  background:
                    "linear-gradient(180deg, #2b2a28 0%, #1c1b1a 100%)",
                  boxShadow:
                    "inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -2px 6px rgba(0,0,0,0.65)",
                }}
              >
                {/* CURVED CRT SCREEN TUBE */}
                <div
                  ref={stageRef}
                  role="img"
                  aria-label="Retro CRT television showing Manish's cursor-following 3D Minecraft avatar over MTV-style broadcast stripes."
                  className={`relative flex-1 overflow-hidden rounded-[14px] ${
                    compact ? "h-[11.25rem]" : "h-[13.75rem] sm:h-[15.25rem]"
                  }`}
                  style={{
                    background: "#090a0d",
                    border: "2px solid #0e0e11",
                    boxShadow:
                      "inset 0 0 0 2px rgba(255,255,255,0.06), inset 0 6px 18px rgba(0,0,0,0.8)",
                  }}
                >
                  {/* Active CRT Tube Wrapper (handles power-off beam collapse) */}
                  <div
                    className="relative w-full h-full transition-all duration-300 ease-out"
                    style={{
                      transform: powerOn
                        ? "scaleY(1) scaleX(1)"
                        : "scaleY(0.015) scaleX(0.04)",
                      opacity: powerOn ? 1 : 0.08,
                      filter: powerOn ? "none" : "brightness(3)",
                    }}
                  >
                    {/* Live Broadcast Canvas */}
                    <canvas
                      ref={canvasRef}
                      className="absolute inset-0 block h-full w-full"
                      style={{ imageRendering: "pixelated" }}
                      aria-hidden="true"
                    />

                    {/* Cursor-Following 3D Voxel Avatar inside CRT Tube */}
                    <div
                      className="absolute inset-0 flex items-end justify-center pointer-events-none"
                      style={{
                        transform: compact
                          ? "scale(0.68) translateY(8px)"
                          : "scale(0.84) translateY(4px)",
                        transformOrigin: "50% 85%",
                      }}
                    >
                      <VoxelAvatar3D stageRef={stageRef} />
                    </div>

                    {/* Scanline Mesh */}
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        backgroundImage:
                          "repeating-linear-gradient(0deg, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.22) 1px, transparent 1px, transparent 3px)",
                      }}
                      aria-hidden="true"
                    />

                    {/* Curved CRT Tube Vignette & Specular Glass Reflection */}
                    <div
                      className="pointer-events-none absolute inset-0 rounded-[14px]"
                      style={{
                        boxShadow:
                          "inset 0 0 34px rgba(0,0,0,0.68), inset 0 0 10px rgba(0,0,0,0.5)",
                        background:
                          "radial-gradient(ellipse 68% 48% at 18% 16%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 36%, transparent 65%), linear-gradient(125deg, rgba(255,255,255,0.09) 0%, transparent 28%, transparent 82%, rgba(255,255,255,0.05) 100%)",
                      }}
                      aria-hidden="true"
                    />

                    {/* Channel OSD Indicator (fades cleanly or brightens on dial click) */}
                    <div
                      className={`pointer-events-none absolute top-2.5 right-3 font-mono text-[10px] tracking-wider px-1.5 py-0.5 rounded transition-opacity duration-300 ${
                        showOsd ? "opacity-95" : "opacity-0"
                      }`}
                      style={{
                        color: "#4ade80",
                        background: "rgba(0, 0, 0, 0.58)",
                        textShadow: "0 0 6px rgba(74, 222, 128, 0.65)",
                      }}
                    >
                      {currentChannel.id} · {currentChannel.label}
                    </div>
                  </div>
                </div>

                {/* RIGHT CONTROL PANEL: Knobs, Mini Knobs, Speaker Grille, Power LED */}
                <div
                  className={`shrink-0 rounded-[11px] flex flex-col items-center justify-between py-2 px-1.5 select-none ${
                    compact ? "w-[54px]" : "w-[68px] sm:w-[78px]"
                  }`}
                  style={{
                    background:
                      "linear-gradient(180deg, #353432 0%, #242321 55%, #1c1b1a 100%)",
                    border: "1px solid #454340",
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12)",
                  }}
                >
                  {/* Twin Chunky Rotary Dials */}
                  <div className="flex flex-col items-center gap-2 sm:gap-2.5">
                    {/* Dial 1: VHF Channel Selector */}
                    <button
                      type="button"
                      onClick={triggerChannelSwitch}
                      title={`Switch TV channel (${currentChannel.id})`}
                      aria-label={`Switch TV channel, currently ${currentChannel.id}`}
                      className={`group relative rounded-full cursor-pointer transition-transform active:scale-95 flex items-center justify-center ${
                        compact ? "w-9 h-9" : "w-11 h-11 sm:w-12 sm:h-12"
                      }`}
                      style={{
                        background:
                          "conic-gradient(from 0deg, #8b8882, #363533, #9e9b95, #2f2e2c, #8b8882)",
                        boxShadow:
                          "0 3px 6px rgba(0,0,0,0.65), inset 0 1px 2px rgba(255,255,255,0.35)",
                        border: "1.5px solid #18181b",
                      }}
                    >
                      <span
                        className="w-[74%] h-[74%] rounded-full flex items-center justify-center transition-transform duration-200"
                        style={{
                          transform: `rotate(${dialAngle}deg)`,
                          background:
                            "radial-gradient(circle at 35% 30%, #4d4c49, #1b1b1a 75%)",
                          border: "1px solid #6b6863",
                        }}
                      >
                        <span className="w-0.5 h-3.5 sm:h-4 rounded-full bg-zinc-200 -translate-y-1.5 shadow-sm" />
                      </span>
                    </button>

                    {/* Dial 2: VHS Static / Tuning Knob */}
                    <button
                      type="button"
                      onClick={triggerStaticCycle}
                      title={`Adjust VHS tracking (${STATIC_LEVELS[staticIdx]})`}
                      aria-label={`Adjust VHS static, currently ${STATIC_LEVELS[staticIdx]}`}
                      className={`group relative rounded-full cursor-pointer transition-transform active:scale-95 flex items-center justify-center ${
                        compact ? "w-9 h-9" : "w-11 h-11 sm:w-12 sm:h-12"
                      }`}
                      style={{
                        background:
                          "conic-gradient(from 45deg, #8b8882, #363533, #9e9b95, #2f2e2c, #8b8882)",
                        boxShadow:
                          "0 3px 6px rgba(0,0,0,0.65), inset 0 1px 2px rgba(255,255,255,0.35)",
                        border: "1.5px solid #18181b",
                      }}
                    >
                      <span
                        className="w-[74%] h-[74%] rounded-full flex items-center justify-center transition-transform duration-200"
                        style={{
                          transform: `rotate(${tuneAngle}deg)`,
                          background:
                            "radial-gradient(circle at 35% 30%, #4d4c49, #1b1b1a 75%)",
                          border: "1px solid #6b6863",
                        }}
                      >
                        <span className="w-0.5 h-3.5 sm:h-4 rounded-full bg-zinc-200 -translate-y-1.5 shadow-sm" />
                      </span>
                    </button>

                    {/* Mini Metallic Trim Knobs */}
                    <div className="flex items-center justify-center gap-2.5 pt-0.5">
                      <span
                        className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full"
                        style={{
                          background:
                            "radial-gradient(circle at 30% 30%, #d4d4d8, #52525b)",
                          border: "1px solid #18181b",
                          boxShadow: "0 1px 2px rgba(0,0,0,0.6)",
                        }}
                      />
                      <span
                        className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full"
                        style={{
                          background:
                            "radial-gradient(circle at 30% 30%, #d4d4d8, #52525b)",
                          border: "1px solid #18181b",
                          boxShadow: "0 1px 2px rgba(0,0,0,0.6)",
                        }}
                      />
                    </div>
                  </div>

                  {/* Dotted Speaker Grille */}
                  <div
                    className={`w-[82%] rounded bg-[#191817] border border-[#32302e] my-1 ${
                      compact ? "h-6" : "h-9 sm:h-11"
                    }`}
                    style={{
                      backgroundImage:
                        "radial-gradient(circle, #09090b 1.3px, transparent 1.3px)",
                      backgroundSize: "5px 5px",
                      backgroundPosition: "2px 2px",
                    }}
                    aria-hidden="true"
                  />

                  {/* Glowing Red Power Button / LED */}
                  <button
                    type="button"
                    onClick={togglePower}
                    title={powerOn ? "Power off TV" : "Power on TV"}
                    aria-label={powerOn ? "Power off TV" : "Power on TV"}
                    className="w-[74%] h-4 sm:h-[18px] rounded-[4px] bg-[#141313] border border-[#3a3836] flex items-center justify-center cursor-pointer transition-transform active:scale-95"
                  >
                    <span
                      className="w-3/4 h-2 rounded-[2px] transition-all duration-200"
                      style={{
                        background: powerOn
                          ? "linear-gradient(180deg, #f87171 0%, #dc2626 100%)"
                          : "#450a0a",
                        boxShadow: powerOn
                          ? "0 0 8px rgba(239, 68, 68, 0.85)"
                          : "none",
                      }}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Rubber TV Feet */}
            <div className="w-[82%] flex items-start justify-between px-3">
              <div
                className="w-5 sm:w-6 h-2 rounded-b-sm"
                style={{
                  background: "linear-gradient(180deg, #18181b 0%, #09090b 100%)",
                }}
              />
              <div
                className="w-5 sm:w-6 h-2 rounded-b-sm"
                style={{
                  background: "linear-gradient(180deg, #18181b 0%, #09090b 100%)",
                }}
              />
            </div>

            {/* Realistic Soft Table Shadow */}
            <div
              className="w-[88%] h-3 -mt-1 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0) 72%)",
              }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
