"use client";

import React, { useEffect, useRef } from "react";

interface Box3DProps {
  w: number;
  h: number;
  d: number;
  x?: number;
  y?: number;
  z?: number;
  rx?: number;
  ry?: number;
  rz?: number;
  frontBg: string;
  backBg?: string;
  leftBg?: string;
  rightBg?: string;
  topBg?: string;
  bottomBg?: string;
  frontContent?: React.ReactNode;
  leftContent?: React.ReactNode;
  rightContent?: React.ReactNode;
  topContent?: React.ReactNode;
}

function Box3D({
  w,
  h,
  d,
  x = 0,
  y = 0,
  z = 0,
  rx = 0,
  ry = 0,
  rz = 0,
  frontBg,
  backBg = "#111216",
  leftBg,
  rightBg,
  topBg,
  bottomBg,
  frontContent,
  leftContent,
  rightContent,
  topContent,
}: Box3DProps) {
  const sideLeft = (w - d) / 2;
  const topOffset = (h - d) / 2;

  const baseFace: React.CSSProperties = {
    position: "absolute",
    backfaceVisibility: "hidden",
    WebkitBackfaceVisibility: "hidden",
    pointerEvents: "none",
  };

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: w,
        height: h,
        marginLeft: -w / 2,
        marginTop: -h / 2,
        transformStyle: "preserve-3d",
        transform: `translate3d(${x}px, ${y}px, ${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`,
      }}
    >
      {/* Front */}
      <div
        style={{
          ...baseFace,
          width: w,
          height: h,
          background: frontBg,
          transform: `translateZ(${d / 2}px)`,
        }}
      >
        {frontContent}
      </div>

      {/* Back */}
      <div
        style={{
          ...baseFace,
          width: w,
          height: h,
          background: backBg,
          transform: `rotateY(180deg) translateZ(${d / 2}px)`,
        }}
      />

      {/* Right */}
      <div
        style={{
          ...baseFace,
          width: d,
          height: h,
          left: sideLeft,
          background: rightBg ?? frontBg,
          transform: `rotateY(90deg) translateZ(${w / 2}px)`,
        }}
      >
        {rightContent}
      </div>

      {/* Left */}
      <div
        style={{
          ...baseFace,
          width: d,
          height: h,
          left: sideLeft,
          background: leftBg ?? frontBg,
          transform: `rotateY(-90deg) translateZ(${w / 2}px)`,
        }}
      >
        {leftContent}
      </div>

      {/* Top */}
      <div
        style={{
          ...baseFace,
          width: w,
          height: d,
          top: topOffset,
          background: topBg ?? frontBg,
          transform: `rotateX(90deg) translateZ(${h / 2}px)`,
        }}
      >
        {topContent}
      </div>

      {/* Bottom */}
      <div
        style={{
          ...baseFace,
          width: w,
          height: d,
          top: topOffset,
          background: bottomBg ?? frontBg,
          transform: `rotateX(-90deg) translateZ(${h / 2}px)`,
        }}
      />
    </div>
  );
}

export default function VoxelAvatar3D({
  stageRef,
}: {
  stageRef: React.RefObject<HTMLDivElement | null>;
}) {
  const torsoRef = useRef<HTMLDivElement | null>(null);
  const headRigRef = useRef<HTMLDivElement | null>(null);
  const leftPupilRef = useRef<SVGGElement | null>(null);
  const rightPupilRef = useRef<SVGGElement | null>(null);
  const blinkLeftRef = useRef<SVGRectElement | null>(null);
  const blinkRightRef = useRef<SVGRectElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const handlePointerMove = (e: PointerEvent) => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / Math.max(rect.width * 0.65, 220);
      const dy = (e.clientY - cy) / Math.max(rect.height * 0.7, 180);
      targetX = Math.max(-1, Math.min(1, dx));
      targetY = Math.max(-1, Math.min(1, dy));
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    const tick = () => {
      frame++;
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;

      const idleBob = prefersReduced ? 0 : Math.sin(frame * 0.045) * 1.5;

      // Subtle torso follow
      if (torsoRef.current) {
        const torsoYaw = (currentX * 10).toFixed(2);
        const torsoPitch = (-currentY * 4).toFixed(2);
        torsoRef.current.style.transform = `translate3d(0, ${idleBob.toFixed(
          2
        )}px, 0) rotateX(${torsoPitch}deg) rotateY(${torsoYaw}deg)`;
      }

      // Expressive real 3D head rotation (starts at 0,0 front profile)
      if (headRigRef.current) {
        const headYaw = (currentX * 30).toFixed(2);
        const headPitch = (-currentY * 18).toFixed(2);
        const headRoll = (currentX * 2.5).toFixed(2);
        headRigRef.current.style.transform = `translate3d(0, ${(
          idleBob * 0.8
        ).toFixed(2)}px, 4px) rotateX(${headPitch}deg) rotateY(${headYaw}deg) rotateZ(${headRoll}deg)`;
      }

      // Clipped eye tracking
      if (leftPupilRef.current && rightPupilRef.current) {
        const ex = (currentX * 3.1).toFixed(2);
        const ey = (currentY * 1.7).toFixed(2);
        leftPupilRef.current.setAttribute("transform", `translate(${ex}, ${ey})`);
        rightPupilRef.current.setAttribute("transform", `translate(${ex}, ${ey})`);
      }

      // Natural blink every ~220 frames
      if (!prefersReduced && blinkLeftRef.current && blinkRightRef.current) {
        const cycle = frame % 240;
        const blinking = cycle >= 230 && cycle <= 236;
        const h = blinking ? "16" : "0";
        blinkLeftRef.current.setAttribute("height", h);
        blinkRightRef.current.setAttribute("height", h);
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [stageRef]);

  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-center"
      style={{
        height: "100%",
        perspective: "680px",
        perspectiveOrigin: "50% 44%",
      }}
    >
      {/* 3D Character Stage Root */}
      <div
        style={{
          position: "relative",
          width: 240,
          height: 240,
          transformStyle: "preserve-3d",
          transform: "translateY(14px)",
        }}
      >
        {/* 3D TORSO & SHOULDERS GROUP */}
        <div
          ref={torsoRef}
          style={{
            position: "absolute",
            inset: 0,
            transformStyle: "preserve-3d",
          }}
        >
          {/* Neck */}
          <Box3D
            w={32}
            h={28}
            d={30}
            y={32}
            z={0}
            frontBg="linear-gradient(180deg, #b87b56 0%, #e4ac86 55%, #d69c75 100%)"
            leftBg="linear-gradient(180deg, #a76e4a 0%, #c98f69 100%)"
            rightBg="linear-gradient(180deg, #a76e4a 0%, #c98f69 100%)"
            topBg="#b87b56"
            bottomBg="#9a613f"
          />

          {/* Center Chest Torso — Tailored Suit Coat, White Dress Shirt & Silk Tie */}
          <Box3D
            w={78}
            h={88}
            d={42}
            y={86}
            z={0}
            frontBg="linear-gradient(180deg, #1b1f28 0%, #12151c 100%)"
            leftBg="#0e1015"
            rightBg="#0e1015"
            topBg="#282d39"
            bottomBg="#0a0b0e"
            frontContent={
              <svg
                width="78"
                height="88"
                viewBox="0 0 78 88"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Crisp White Dress Shirt V-Front */}
                <polygon points="21,0 57,0 44,54 39,59 34,54" fill="#F8FAFC" />
                <polygon points="21,0 34,54 27,32" fill="#E2E8F0" opacity="0.55" />

                {/* Shirt Collar Flaps */}
                <polygon points="21,0 38,0 33,13 23,11" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.8" />
                <polygon points="57,0 40,0 45,13 55,11" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.8" />

                {/* Silk Tie (Knot + Blade + Subtle Sheen + Tie Clip) */}
                <polygon points="34,1 44,1 42,11 36,11" fill="#1E3A5F" />
                <polygon points="35,1 40,1 39,10 36,10" fill="#294E7D" />
                <polygon points="36,11 42,11 45,48 39,58 33,48" fill="#162C49" />
                <polygon points="36,11 39,11 40,56 39,58 33,48" fill="#22416A" />
                {/* Subtle Silver Tie Bar */}
                <rect x="34" y="31" width="9" height="2" rx="0.5" fill="#CBD5E1" />

                {/* Tailored Blazer Lapels (Left & Right) */}
                <polygon points="15,0 22,0 36,56 26,56 13,26 19,21 12,15" fill="#262B37" />
                <polygon points="63,0 56,0 42,56 52,56 65,26 59,21 66,15" fill="#262B37" />
                {/* Lapel inner edge highlights */}
                <path d="M22 0 L36 56 M56 0 L42 56" stroke="#333A4A" strokeWidth="1" />

                {/* Blazer Closure Seam & Buttons */}
                <line x1="39" y1="58" x2="39" y2="88" stroke="#0C0E12" strokeWidth="1.5" />
                <circle cx="39" cy="64" r="2.2" fill="#0B0C10" stroke="#374151" strokeWidth="0.7" />
                <circle cx="39" cy="77" r="2.2" fill="#0B0C10" stroke="#374151" strokeWidth="0.7" />

                {/* Crisp White Pocket Square on Left Chest */}
                <polygon points="50,35 61,33 60,39 50,39" fill="#F8FAFC" />
                <rect x="49" y="38" width="13" height="2.2" fill="#0E1015" />
              </svg>
            }
          />

          {/* Left Arm / Suit Sleeve */}
          <Box3D
            w={30}
            h={86}
            d={40}
            x={-54}
            y={88}
            z={-1}
            rz={5}
            frontBg="linear-gradient(180deg, #1d212b 0%, #12151c 100%)"
            leftBg="#161922"
            rightBg="#0d0f14"
            topBg="#2b303d"
            bottomBg="#0a0b0e"
          />

          {/* Right Arm / Suit Sleeve */}
          <Box3D
            w={30}
            h={86}
            d={40}
            x={54}
            y={88}
            z={-1}
            rz={-5}
            frontBg="linear-gradient(180deg, #1d212b 0%, #12151c 100%)"
            leftBg="#0d0f14"
            rightBg="#161922"
            topBg="#2b303d"
            bottomBg="#0a0b0e"
          />
        </div>

        {/* 3D HEAD RIG (Rotates freely in 3D toward cursor; starts at 0,0 front profile) */}
        <div
          ref={headRigRef}
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 0,
            height: 0,
            marginTop: -22,
            transformStyle: "preserve-3d",
            transformOrigin: "0px 30px 0px",
          }}
        >
          {/* Main Blocky Minecraft Head Cube */}
          <Box3D
            w={86}
            h={84}
            d={80}
            y={0}
            z={0}
            frontBg="linear-gradient(165deg, #fad6ba 0%, #f0be98 58%, #e0a57c 100%)"
            backBg="#14151a"
            leftBg="linear-gradient(180deg, #dca079 0%, #bc805b 100%)"
            rightBg="linear-gradient(180deg, #dca079 0%, #bc805b 100%)"
            topBg="#16181e"
            bottomBg="#b37753"
            frontContent={
              <svg
                width="86"
                height="84"
                viewBox="0 0 86 84"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <clipPath id="vLeftEye">
                    <rect x="12" y="34" width="21" height="15" rx="3" />
                  </clipPath>
                  <clipPath id="vRightEye">
                    <rect x="53" y="34" width="21" height="15" rx="3" />
                  </clipPath>
                </defs>

                {/* Stepped Minecraft Dark Hairline & Temple Sideburns */}
                <path
                  d="M0 0 H86 V24 H80 V14 L67 18 L63 11 L43 17 L39 10 L21 18 L7 14 V24 H0 Z"
                  fill="#15171d"
                />
                {/* Hair shadow on forehead */}
                <path
                  d="M7 14 L21 18 L39 10 L43 17 L63 11 L67 18 L80 14 V19 L67 22 L63 15 L43 21 L39 14 L21 22 L7 19 Z"
                  fill="#c2855f"
                  opacity="0.45"
                />

                {/* Thick Expressive Eyebrows */}
                <path
                  d="M11 26 Q22 21 34 25 L33 30 Q22 27 12 31 Z"
                  fill="#15171c"
                />
                <path
                  d="M52 25 Q64 21 75 26 L74 31 Q64 27 53 30 Z"
                  fill="#15171c"
                />

                {/* Left Eye */}
                <rect x="12" y="34" width="21" height="15" rx="3" fill="#FFFFFF" />
                <g clipPath="url(#vLeftEye)">
                  <g ref={leftPupilRef}>
                    <rect x="17" y="34.5" width="11" height="14" rx="2.5" fill="#2c1d17" />
                    <rect x="19.5" y="37.5" width="6" height="8" rx="1.5" fill="#0b0b0d" />
                    <circle cx="20" cy="38.5" r="2.1" fill="#FFFFFF" />
                    <circle cx="25.2" cy="44.5" r="0.95" fill="#FFFFFF" />
                  </g>
                  <rect
                    ref={blinkLeftRef}
                    x="12"
                    y="34"
                    width="21"
                    height="0"
                    fill="#eab58e"
                  />
                </g>
                <path
                  d="M11 35.5 Q22.5 31.5 34 35.5"
                  stroke="#15171c"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M13 49.5 Q22.5 51 32 49.5"
                  stroke="#c58a66"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />

                {/* Right Eye */}
                <rect x="53" y="34" width="21" height="15" rx="3" fill="#FFFFFF" />
                <g clipPath="url(#vRightEye)">
                  <g ref={rightPupilRef}>
                    <rect x="58" y="34.5" width="11" height="14" rx="2.5" fill="#2c1d17" />
                    <rect x="60.5" y="37.5" width="6" height="8" rx="1.5" fill="#0b0b0d" />
                    <circle cx="61" cy="38.5" r="2.1" fill="#FFFFFF" />
                    <circle cx="66.2" cy="44.5" r="0.95" fill="#FFFFFF" />
                  </g>
                  <rect
                    ref={blinkRightRef}
                    x="53"
                    y="34"
                    width="21"
                    height="0"
                    fill="#eab58e"
                  />
                </g>
                <path
                  d="M52 35.5 Q63.5 31.5 75 35.5"
                  stroke="#15171c"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M54 49.5 Q63.5 51 73 49.5"
                  stroke="#c58a66"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />

                {/* Confident Friendly Half-Smile */}
                <path
                  d="M32 64 Q43 70 55 62"
                  stroke="#5b3324"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <path
                  d="M39 70 Q43 71.8 48 70"
                  stroke="#c78c68"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            }
            leftContent={
              <svg width="80" height="84" viewBox="0 0 80 84" fill="none">
                {/* Side hair fade & sideburn */}
                <path d="M0 0 H80 V44 H66 V34 H56 V48 H44 V26 H0 Z" fill="#15171d" />
              </svg>
            }
            rightContent={
              <svg width="80" height="84" viewBox="0 0 80 84" fill="none">
                {/* Mirror side hair fade & sideburn */}
                <path d="M0 0 H80 V26 H36 V48 H24 V34 H14 V44 H0 Z" fill="#15171d" />
              </svg>
            }
          />

          {/* 3D Extruded Nose Box */}
          <Box3D
            w={10}
            h={9}
            d={7}
            x={0}
            y={12}
            z={43}
            frontBg="#f1be97"
            topBg="#fad7bc"
            leftBg="#cf926e"
            rightBg="#cf926e"
            bottomBg="#b57753"
          />

          {/* 3D Left Ear Box */}
          <Box3D
            w={7}
            h={22}
            d={16}
            x={-45}
            y={10}
            z={-4}
            frontBg="#d69c76"
            leftBg="#c78c66"
            topBg="#e3ab86"
            bottomBg="#aa6f4c"
            leftContent={
              <div
                style={{
                  width: 8,
                  height: 12,
                  margin: "5px auto 0",
                  background: "#a36947",
                  borderRadius: 1,
                }}
              />
            }
          />

          {/* 3D Right Ear Box */}
          <Box3D
            w={7}
            h={22}
            d={16}
            x={45}
            y={10}
            z={-4}
            frontBg="#d69c76"
            rightBg="#c78c66"
            topBg="#e3ab86"
            bottomBg="#aa6f4c"
            rightContent={
              <div
                style={{
                  width: 8,
                  height: 12,
                  margin: "5px auto 0",
                  background: "#a36947",
                  borderRadius: 1,
                }}
              />
            }
          />

          {/* 3D HAIR CROWN & SPIKY BLOCKY TUFTS */}
          {/* Main Top Hair Cap */}
          <Box3D
            w={90}
            h={14}
            d={84}
            y={-43}
            z={0}
            frontBg="#1a1c23"
            backBg="#111217"
            leftBg="#14161c"
            rightBg="#14161c"
            topBg="#252832"
            bottomBg="#0e0f13"
          />

          {/* Left Spiky Tuft */}
          <Box3D
            w={26}
            h={18}
            d={36}
            x={-26}
            y={-52}
            z={6}
            rx={14}
            rz={-12}
            frontBg="#1d2028"
            leftBg="#14161c"
            rightBg="#2a2e39"
            topBg="#313542"
            backBg="#111217"
          />

          {/* Center-Left Tall Hero Spike */}
          <Box3D
            w={30}
            h={22}
            d={44}
            x={-4}
            y={-56}
            z={10}
            rx={18}
            rz={6}
            frontBg="#22252e"
            leftBg="#16181e"
            rightBg="#2b2f3a"
            topBg="#363b49"
            backBg="#121318"
          />

          {/* Center-Right Swept Spike */}
          <Box3D
            w={28}
            h={20}
            d={40}
            x={22}
            y={-54}
            z={6}
            rx={15}
            rz={14}
            frontBg="#1b1e25"
            leftBg="#282c36"
            rightBg="#14161b"
            topBg="#2f3340"
            backBg="#101115"
          />

          {/* Back Crown Volume Spike */}
          <Box3D
            w={58}
            h={18}
            d={30}
            x={2}
            y={-51}
            z={-22}
            rx={-10}
            frontBg="#232630"
            leftBg="#15171d"
            rightBg="#15171d"
            topBg="#2c303b"
            backBg="#101115"
          />
        </div>
      </div>
    </div>
  );
}
