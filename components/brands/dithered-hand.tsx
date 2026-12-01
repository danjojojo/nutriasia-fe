"use client";

import { ShaderEffect, type Shader } from "@figma/expressive-components";
import { manifest, render, setup } from "@/lib/custom-effects/dither";
import { BrandsImage } from "./brands-image";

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

// The hand holding the remote, dithered by the Figma "Dither" effect. Browsers without WebGPU +
// HTML-in-Canvas fall back to the plain image. It rests below the stage (Figma variant 1).
export function DitheredHand() {
  return (
    <div data-brands="hand" className="absolute top-[776px] left-[876px] h-[466px] w-[580px]">
      <ShaderEffect shaders={DITHER} width={580} height={466}>
        <div className="relative h-[466px] w-[580px]">
          <BrandsImage name="hand-remote.webp" />
        </div>
      </ShaderEffect>
    </div>
  );
}
