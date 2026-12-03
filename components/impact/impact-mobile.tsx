"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { MOBILE_IMPACT, useImpactScene } from "@/hooks/use-impact-scene";
import { ImpactImage } from "./impact-image";
import { ImpactLayerStack } from "./impact-layer-stack";
import { MOBILE_IMPACT_LAYERS } from "./impact-layers";

// Portrait layout: the 375x810 Figma frame is fitted to the viewport and anchored to its bottom left, over a
// full-bleed banig backdrop. The pinned stage pans the 3187px-wide track from the harvest field, past the
// fisherman, to the coast. The headline reveals as the first pan settles; the copy and call to action rise in
// at the coast. Photos and copy are the desktop ones, re-cropped and re-set for the narrow frame.
export function ImpactMobile() {
  const scope = useRef<HTMLElement>(null);

  useImpactScene(scope, MOBILE_IMPACT);

  return (
    <section
      ref={scope}
      aria-label="How we create responsibly"
      className="relative overflow-hidden bg-[#669f3e] md:hidden"
    >
      <div data-impact="stage" className="relative isolate h-svh overflow-hidden bg-[#669f3e]">
        <ImpactImage name="background.webp" className="object-cover opacity-80 mix-blend-soft-light" />
        <div className="absolute bottom-0 left-0 h-[810px] w-[375px] origin-bottom-left scale-(--deliver-m-scale)">
          <div data-impact="track" className="absolute top-0 left-0 h-[810px] w-[3187px]">
            <ImpactLayerStack layers={MOBILE_IMPACT_LAYERS} />
            <p data-impact="eyebrow" className="absolute top-[87px] left-[178px] w-[343px] text-eyebrow text-white opacity-0">
              How we create responsibly
            </p>
            <h2
              data-impact="headline"
              className="absolute top-[138px] left-[178px] w-[343px] font-recoleta text-[52px] leading-[0.987] font-semibold text-white opacity-0"
            >
              <span className="block">Masarap for today.</span>
              <span className="mt-6 block">Masaya for tomorrow.</span>
            </h2>
            <p
              data-impact="body"
              className="absolute top-[208px] left-[1368px] w-[343px] font-switzer text-[16px] leading-[1.2] text-white opacity-0"
            >
              Good food should do good beyond the table. We support local farmers and fisherfolk, work to keep our
              products within reach of Filipino families, and continuously look for better ways to make and share what
              we bring to every home.
            </p>
            <div data-impact="cta" className="absolute top-[363px] left-[1519.5px] -translate-x-1/2 opacity-0">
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
