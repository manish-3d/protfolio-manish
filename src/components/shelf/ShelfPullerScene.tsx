"use client";

import React from "react";
import { Box3D } from "@/components/chrome/Box3D";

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
      className="group relative block w-[252px] h-[15.25rem] bg-transparent border-0 p-0 cursor-pointer text-left focus-visible:outline-none select-none"
    >
      {/* Cute Minecraft Pixel Speech Bubble */}
      <div
        className={`absolute left-[84px] top-[12px] z-30 transition-transform duration-200 ${
          isScrolling ? "-translate-y-1 scale-105" : "animate-pull-bubble"
        }`}
      >
        <div
          className="relative px-2.5 py-1 text-[13px] font-bold leading-none whitespace-nowrap"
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
          <span
            className="absolute -bottom-[7px] left-3.5 w-2.5 h-[7px]"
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

      {/* Braided Rope + Ground Shadow SVG Layer */}
      <svg
        width="252"
        height="244"
        viewBox="0 0 252 244"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pixel-crisp pointer-events-none absolute inset-0 z-10 overflow-visible"
        aria-hidden="true"
      >
        {/* Soft Ground Contact Shadow */}
        <ellipse cx="92" cy="232" rx="46" ry="6" fill="rgba(0,0,0,0.34)" />

        {/* Subtle Pixel Effort Dust Puffs behind braced heel */}
        <g className={isScrolling ? "opacity-90" : "animate-dust-puff"}>
          <rect x="34" y="224" width="5" height="5" fill="#a1a1aa" opacity="0.55" />
          <rect x="24" y="220" width="4" height="4" fill="#d4d4d8" opacity="0.45" />
          <rect x="42" y="229" width="4" height="3" fill="#71717a" opacity="0.45" />
        </g>

        {/* Trailing Rope Slack behind Hands */}
        <path
          d="M 114 168 Q 76 188 58 210 T 16 232"
          stroke="#3b2d1c"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M 114 168 Q 76 188 58 210 T 16 232"
          stroke="#b8986e"
          strokeWidth="3.5"
          strokeDasharray="5 3"
          strokeLinecap="round"
        />

        {/* Taut Rope Pulling Experience Card Left Edge directly from Gripped Hands */}
        <line x1="126" y1="166" x2="252" y2="146" stroke="#3b2d1c" strokeWidth="6.5" />
        <line x1="126" y1="165" x2="252" y2="145" stroke="#c5a67c" strokeWidth="4" />
        <line
          x1="126"
          y1="165"
          x2="252"
          y2="145"
          stroke="#7c6242"
          strokeWidth="4"
          strokeDasharray="4 4"
        />
        {/* Rope Knot Clamped to Experience Card */}
        <rect
          x="245"
          y="139"
          width="7"
          height="12"
          rx="1"
          fill="#9f8159"
          stroke="#3b2d1c"
          strokeWidth="1.2"
        />
      </svg>

      {/* REAL 3D CSS VOXEL CHARACTER STAGE (Matching VoxelAvatar3D geometry & style) */}
      <div
        className={`pointer-events-none absolute left-0 top-0 w-[190px] h-[244px] z-20 flex items-center justify-center ${
          isScrolling ? "" : "animate-tug-strain"
        }`}
        style={{
          perspective: "760px",
          perspectiveOrigin: "54% 44%",
          transformOrigin: "96px 220px",
          transform: isScrolling ? "rotate(-2.5deg) translateX(-3px)" : undefined,
          transition: "transform 0.16s ease-out",
        }}
      >
        <div
          style={{
            position: "relative",
            width: 180,
            height: 220,
            transformStyle: "preserve-3d",
            transformOrigin: "50% 84%",
            transform: "translate3d(0px, 4px, 0) scale(0.56) rotateY(46deg) rotateX(-11deg)",
          }}
        >
          {/* 3D LEGS (Planted in tug-of-war brace, seamlessly joined inside suit waist) */}
          {/* Back Leg (planted left-back) */}
          <Box3D
            w={32}
            h={78}
            d={36}
            x={19}
            y={88}
            z={-15}
            rx={-22}
            frontBg="linear-gradient(180deg, #1e222b 0%, #12151b 100%)"
            leftBg="#14171f"
            rightBg="#0d0f14"
            topBg="#252a36"
            bottomBg="#090a0d"
          />
          <Box3D
            w={34}
            h={18}
            d={46}
            x={19}
            y={128}
            z={-32}
            rx={-6}
            frontBg="#111318"
            leftBg="#0b0c10"
            rightBg="#181b22"
            topBg="#262b36"
            bottomBg="#050608"
          />

          {/* Front Braced Leg (pushing forward toward card) */}
          <Box3D
            w={32}
            h={78}
            d={36}
            x={-19}
            y={88}
            z={16}
            rx={24}
            frontBg="linear-gradient(180deg, #242934 0%, #161922 100%)"
            leftBg="#191d26"
            rightBg="#101218"
            topBg="#2d3341"
            bottomBg="#0a0b0e"
          />
          <Box3D
            w={34}
            h={18}
            d={46}
            x={-19}
            y={128}
            z={36}
            rx={10}
            frontBg="#151820"
            leftBg="#0e1015"
            rightBg="#1f232e"
            topBg="#2d3341"
            bottomBg="#07080a"
          />

          {/* 3D SUIT TORSO (Tailored Blazer, White Shirt & Navy Silk Tie) */}
          <Box3D
            w={76}
            h={84}
            d={42}
            x={0}
            y={18}
            z={0}
            frontBg="linear-gradient(180deg, #1b1f28 0%, #12151c 100%)"
            leftBg="#101319"
            rightBg="#101319"
            topBg="#282d39"
            bottomBg="#0a0b0e"
            frontContent={
              <svg
                width="76"
                height="84"
                viewBox="0 0 78 88"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <polygon points="21,0 57,0 44,54 39,59 34,54" fill="#F8FAFC" />
                <polygon points="21,0 34,54 27,32" fill="#E2E8F0" opacity="0.55" />
                <polygon points="21,0 38,0 33,13 23,11" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.8" />
                <polygon points="57,0 40,0 45,13 55,11" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.8" />
                <polygon points="34,1 44,1 42,11 36,11" fill="#1E3A5F" />
                <polygon points="35,1 40,1 39,10 36,10" fill="#294E7D" />
                <polygon points="36,11 42,11 45,48 39,58 33,48" fill="#162C49" />
                <polygon points="36,11 39,11 40,56 39,58 33,48" fill="#22416A" />
                <rect x="34" y="31" width="9" height="2" rx="0.5" fill="#CBD5E1" />
                <polygon points="15,0 22,0 36,56 26,56 13,26 19,21 12,15" fill="#262B37" />
                <polygon points="63,0 56,0 42,56 52,56 65,26 59,21 66,15" fill="#262B37" />
                <line x1="39" y1="58" x2="39" y2="88" stroke="#0C0E12" strokeWidth="1.5" />
                <circle cx="39" cy="64" r="2.2" fill="#0B0C10" stroke="#374151" strokeWidth="0.7" />
                <circle cx="39" cy="77" r="2.2" fill="#0B0C10" stroke="#374151" strokeWidth="0.7" />
                <polygon points="50,35 61,33 60,39 50,39" fill="#F8FAFC" />
                <rect x="49" y="38" width="13" height="2.2" fill="#0E1015" />
              </svg>
            }
          />

          {/* 3D ARMS REACHING FORWARD TOGETHER ONTO THE ROPE */}
          {/* Right Arm Sleeve + Cuff + Hand (behind rope grip) */}
          <Box3D
            w={26}
            h={76}
            d={28}
            x={30}
            y={-7}
            z={32}
            rx={84}
            rz={18}
            frontBg="linear-gradient(180deg, #1d212b 0%, #12151c 100%)"
            leftBg="#161922"
            rightBg="#0d0f14"
            topBg="#2b303d"
            bottomBg="#f4f4f5"
          />
          <Box3D
            w={22}
            h={22}
            d={22}
            x={14}
            y={-2}
            z={68}
            rx={8}
            frontBg="#f1be97"
            topBg="#fad7bc"
            leftBg="#d69c76"
            rightBg="#d69c76"
            bottomBg="#b87b56"
          />

          {/* 3D Rope Grip Bar Held Inside Both Hands */}
          <Box3D
            w={52}
            h={11}
            d={11}
            x={4}
            y={-2}
            z={69}
            ry={-46}
            rx={11}
            frontBg="#c5a67c"
            topBg="#dfc298"
            leftBg="#7c6242"
            rightBg="#7c6242"
            bottomBg="#5b462d"
          />

          {/* Left Arm Sleeve + Cuff + Hand (gripping foreground side of rope) */}
          <Box3D
            w={26}
            h={76}
            d={28}
            x={-30}
            y={-7}
            z={32}
            rx={84}
            rz={-18}
            frontBg="linear-gradient(180deg, #222733 0%, #151922 100%)"
            leftBg="#1a1e28"
            rightBg="#101319"
            topBg="#303646"
            bottomBg="#f4f4f5"
          />
          <Box3D
            w={23}
            h={23}
            d={23}
            x={-14}
            y={-2}
            z={70}
            rx={8}
            frontBg="#f5c59f"
            topBg="#fce0c8"
            leftBg="#dca079"
            rightBg="#d69c76"
            bottomBg="#b87b56"
          />

          {/* NECK */}
          <Box3D
            w={30}
            h={24}
            d={28}
            x={0}
            y={-30}
            z={0}
            frontBg="linear-gradient(180deg, #b87b56 0%, #e4ac86 55%, #d69c75 100%)"
            leftBg="#b87b56"
            rightBg="#b87b56"
            topBg="#b87b56"
            bottomBg="#9a613f"
          />

          {/* CUTE 3D HEAD RIG (Turned gently toward user with a playful smile!) */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 0,
              height: 0,
              marginTop: -76,
              transformStyle: "preserve-3d",
              transform: "rotateY(-20deg) rotateX(6deg) rotateZ(-4deg)",
            }}
          >
            {/* Main Head Cube */}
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
                    <clipPath id="pullLeftEye">
                      <rect x="12" y="34" width="21" height="15" rx="3" />
                    </clipPath>
                    <clipPath id="pullRightEye">
                      <rect x="53" y="34" width="21" height="15" rx="3" />
                    </clipPath>
                  </defs>

                  {/* Exact Stepped Minecraft Hairline & Temple Sideburns */}
                  <path
                    d="M0 0 H86 V24 H80 V14 L67 18 L63 11 L43 17 L39 10 L21 18 L7 14 V24 H0 Z"
                    fill="#15171d"
                  />
                  <path
                    d="M7 14 L21 18 L39 10 L43 17 L63 11 L67 18 L80 14 V19 L67 22 L63 15 L43 21 L39 14 L21 22 L7 19 Z"
                    fill="#c2855f"
                    opacity="0.45"
                  />

                  {/* Expressive Friendly Eyebrows */}
                  <path d="M11 25 Q22 20 34 25 L33 29 Q22 25 12 29 Z" fill="#15171c" />
                  <path d="M52 25 Q64 20 75 25 L74 29 Q64 25 53 29 Z" fill="#15171c" />

                  {/* Cute Big Shiny Eyes (looking slightly right toward the rope/card) */}
                  <rect x="12" y="34" width="21" height="15" rx="3" fill="#FFFFFF" />
                  <g clipPath="url(#pullLeftEye)">
                    <rect x="19" y="34.5" width="11" height="14" rx="2.5" fill="#2c1d17" />
                    <rect x="21.5" y="37.5" width="6" height="8" rx="1.5" fill="#0b0b0d" />
                    <circle cx="22" cy="38.5" r="2.2" fill="#FFFFFF" />
                    <circle cx="27" cy="44.5" r="1" fill="#FFFFFF" />
                  </g>
                  <path d="M11 35.5 Q22.5 31.5 34 35.5" stroke="#15171c" strokeWidth="3" strokeLinecap="round" />

                  <rect x="53" y="34" width="21" height="15" rx="3" fill="#FFFFFF" />
                  <g clipPath="url(#pullRightEye)">
                    <rect x="60" y="34.5" width="11" height="14" rx="2.5" fill="#2c1d17" />
                    <rect x="62.5" y="37.5" width="6" height="8" rx="1.5" fill="#0b0b0d" />
                    <circle cx="63" cy="38.5" r="2.2" fill="#FFFFFF" />
                    <circle cx="68" cy="44.5" r="1" fill="#FFFFFF" />
                  </g>
                  <path d="M52 35.5 Q63.5 31.5 75 35.5" stroke="#15171c" strokeWidth="3" strokeLinecap="round" />

                  {/* Cute Rosy Cheeks */}
                  <rect x="10" y="51" width="9" height="4.5" rx="2" fill="#ea8c7d" opacity="0.52" />
                  <rect x="67" y="51" width="9" height="4.5" rx="2" fill="#ea8c7d" opacity="0.52" />

                  {/* Cute Little Cheeky Smile */}
                  <path
                    d="M31 62 Q43 71 56 61"
                    stroke="#5b3324"
                    strokeWidth="2.9"
                    strokeLinecap="round"
                  />
                  <path
                    d="M39 70 Q43 72 48 70"
                    stroke="#c78c68"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              }
              leftContent={
                <svg width="80" height="84" viewBox="0 0 80 84" fill="none">
                  <path d="M0 0 H80 V44 H66 V34 H56 V48 H44 V26 H0 Z" fill="#15171d" />
                </svg>
              }
              rightContent={
                <svg width="80" height="84" viewBox="0 0 80 84" fill="none">
                  <path d="M0 0 H80 V26 H36 V48 H24 V34 H14 V44 H0 Z" fill="#15171d" />
                </svg>
              }
            />

            {/* 3D Nose & Ears */}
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
            />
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
            />

            {/* EXACT 3D HAIR CROWN & SPIKY TUFTS FROM VoxelAvatar3D */}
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
    </button>
  );
}
