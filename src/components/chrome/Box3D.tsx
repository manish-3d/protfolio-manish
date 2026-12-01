import React from "react";

export interface Box3DProps {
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

export function Box3D({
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
