"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { useImpactScene } from "@/hooks/use-impact-scene";
import { IMPACT_LAYERS } from "./impact-layers";
import { ImpactImage } from "./impact-image";

// The 1440x810 Figma frame is fitted to the viewport and anchored to its bottom left, over a full-bleed banig backdrop.
// On windows wider than 16:9 the photos run on past the frame, and the pan stops short so the coast fills the edge.
// The stage is pinned while a 3187px-wide track pans under it, from the harvest field to the coastal waters.
// The photo cutouts rest at Figma's variant 1 and the copy is hidden; the hook animates them through the
// other variants. The track is not clipped, so cutouts that reach above the frame stay whole on tall windows.
export function ImpactScene() {
  const scope = useRef<HTMLElement>(null);

  useImpactScene(scope);

  return (
    <section ref={scope} aria-label="How we create responsibly" className="relative overflow-hidden bg-[#669f3e]">
      <div data-impact="stage" className="relative isolate h-svh overflow-hidden bg-[#669f3e]">
        <ImpactImage name="background.webp" className="object-cover opacity-80 mix-blend-soft-light" />
        <div className="absolute bottom-0 left-0 h-[810px] w-[1440px] origin-bottom-left scale-(--deliver-scale)">
          <div data-impact="track" className="absolute top-0 left-0 h-[810px] w-[3187px]">
            {IMPACT_LAYERS.map(({ name, image, boxes: [[left, top, width, height]] }) => (
              <div
                key={name}
                data-impact={name}
                className="absolute origin-top-left"
                style={{ left, top, width, height }}
              >
                <ImpactImage name={image} />
              </div>
            ))}
            <p data-impact="eyebrow" className="absolute top-[184px] left-[115px] w-[715px] text-eyebrow text-white opacity-0">
              How we create responsibly
            </p>
            <h2 className="absolute top-0 left-0 font-recoleta text-[112px] leading-[0.87] font-semibold text-white">
              <span data-impact="headline-1" className="absolute top-[226px] left-[107px] w-[1192px] opacity-0">
                Masarap for today.
              </span>
              <span data-impact="headline-2" className="absolute top-[368px] left-[107px] w-[1131px] opacity-0">
                Masaya for tomorrow.
              </span>
            </h2>
            <p data-impact="body" className="absolute top-[200px] left-[2168px] w-[665px] text-body-lg text-white opacity-0">
              Good food should do good beyond the table. We support local farmers and fisherfolk, work to keep our
              products within reach of Filipino families, and continuously look for better ways to make and share what
              we bring to every home.
            </p>
            <div data-impact="cta" className="absolute top-[355px] left-[2319.5px] -translate-x-1/2 opacity-0">
              <Button href="#" withArrow>
                Explore our impact
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
