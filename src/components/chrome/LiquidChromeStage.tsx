"use client";

import React, { useEffect, useRef } from "react";
import VoxelAvatar3D from "@/components/chrome/VoxelAvatar3D";

export default function LiquidChromeStage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Chunky 2D Minecraft pixel grid
    const W = 64;
    const H = 44;
    canvas.width = W;
    canvas.height = H;

    let buf1 = new Float32Array(W * H);
    let buf2 = new Float32Array(W * H);
    const imgData = ctx.createImageData(W, H);
    const data = imgData.data;

    let rafId = 0;
    let frame = 0;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const disturb = (gx: number, gy: number, radius: number, strength: number) => {
      const ix = Math.round(gx);
      const iy = Math.round(gy);
      for (let dy = -radius; dy <= radius; dy++) {
        for (let dx = -radius; dx <= radius; dx++) {
          const x = ix + dx;
          const y = iy + dy;
          if (x > 0 && x < W - 1 && y > 0 && y < H - 1) {
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist <= radius) {
              const falloff = 1 - dist / radius;
              buf1[y * W + x] += strength * falloff;
            }
          }
        }
      }
    };

    disturb(W * 0.5, H * 0.52, 5, 140);
    disturb(W * 0.65, H * 0.35, 3, 95);

    const handleContainerPointer = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const gx = ((e.clientX - rect.left) / rect.width) * W;
      const gy = ((e.clientY - rect.top) / rect.height) * H;
      disturb(gx, gy, 3, e.type === "pointerdown" ? 210 : 85);
    };

    container.addEventListener("pointermove", handleContainerPointer);
    container.addEventListener("pointerdown", handleContainerPointer);

    const LIGHT_PALETTE = [
      [14, 165, 233],
      [56, 189, 248],
      [125, 211, 252],
      [186, 230, 253],
      [240, 249, 255],
    ];

    const DARK_PALETTE = [
      [3, 5, 10],
      [7, 12, 24],
      [11, 20, 40],
      [17, 32, 64],
      [34, 62, 114],
    ];

    const step = () => {
      frame++;
      const isDark = document.documentElement.classList.contains("dark");
      const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;

      if (!prefersReduced && frame % 55 === 0) {
        const rx = 6 + ((frame * 17) % (W - 12));
        const ry = 6 + ((frame * 13) % (H - 12));
        disturb(rx, ry, 2, 75);
      }

      for (let y = 1; y < H - 1; y++) {
        const row = y * W;
        for (let x = 1; x < W - 1; x++) {
          const idx = row + x;
          const avg =
            (buf1[idx - 1] +
              buf1[idx + 1] +
              buf1[idx - W] +
              buf1[idx + W]) *
            0.5;
          buf2[idx] = (avg - buf2[idx]) * 0.94;
        }
      }

      const tmp = buf1;
      buf1 = buf2;
      buf2 = tmp;

      for (let y = 0; y < H; y++) {
        const row = y * W;
        for (let x = 0; x < W; x++) {
          const idx = row + x;
          const p = idx * 4;

          const h = buf1[idx];
          const nx = x > 0 && x < W - 1 ? buf1[idx - 1] - buf1[idx + 1] : 0;
          const ambient =
            Math.sin(x * 0.25 + frame * 0.05) *
            Math.cos(y * 0.3 - frame * 0.04) *
            8;
          const val = h + nx * 0.5 + ambient;

          let tier = 1;
          if (val < -14) tier = 0;
          else if (val < 6) tier = 1;
          else if (val < 24) tier = 2;
          else if (val < 46) tier = 3;
          else tier = 4;

          const [r, g, b] = palette[tier];
          data[p] = r;
          data[p + 1] = g;
          data[p + 2] = b;
          data[p + 3] = 255;
        }
      }

      ctx.putImageData(imgData, 0, 0);

      if (!prefersReduced) {
        rafId = requestAnimationFrame(step);
      }
    };

    step();

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", handleContainerPointer);
      container.removeEventListener("pointerdown", handleContainerPointer);
    };
  }, []);

  return (
    <div className="hero-hole">
      <div
        ref={containerRef}
        className="chrome-stage"
        role="img"
        aria-label="2D pixel Minecraft river with a cursor-following 3D Minecraft character avatar."
      >
        <div className="relative h-full w-full overflow-hidden">
          <canvas
            ref={canvasRef}
            className="absolute inset-0 block h-full w-full"
            style={{ imageRendering: "pixelated" }}
            aria-hidden="true"
          />
          <VoxelAvatar3D stageRef={containerRef} />
        </div>
      </div>
    </div>
  );
}
