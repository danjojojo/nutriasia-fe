"use client";

import { ShaderEffect, type Shader } from "@figma/expressive-components";
import { manifest, render, setup } from "@/lib/custom-effects/dither";
import { BrandsImage } from "./brands-image";
import type { BrandsVariant } from "./brands-variant";

// Kept at module scope so the shader chain stays stable across renders.
const DITHER: Shader[] = [
  {
    setup,
    render,
    params: {
      algorithm: "Bayer 16x16",
      monoColor: { r: 1, g: 1, b: 1, a: 1 },
      contrast: 1,
      levels: 3,
      mono: false,
      brightness: 100,
      pixelSize: 2,
    },
    manifest,
  },
];

// Each variant rests below the stage (Figma variant 1).
const LAYOUT = {
  desktop: { root: "top-[776px] left-[876px]", width: 580, height: 466 },
  mobile: { root: "top-[817px] left-[358px]", width: 313.648, height: 252.173 },
} as const;

// The hand holding the remote, dithered by the Figma "Dither" effect. Browsers without WebGPU +
// HTML-in-Canvas fall back to the plain image.
export function DitheredHand({ variant }: { variant: BrandsVariant }) {
  const { root, width, height } = LAYOUT[variant];

  return (
    <div data-brands="hand" className={`absolute ${root}`} style={{ width, height }}>
      <ShaderEffect shaders={DITHER} width={width} height={height}>
        <div className="relative" style={{ width, height }}>
          <BrandsImage name="hand-remote.webp" />
        </div>
      </ShaderEffect>
    </div>
  );
}
