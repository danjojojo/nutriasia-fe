"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { MOBILE_BRANDS, useBrandsScene } from "@/hooks/use-brands-scene";
import { BrandsImage } from "./brands-image";
import { DitheredHand } from "./dithered-hand";
import { RetroTv } from "./retro-tv";
import { Snacks } from "./snacks";

// Portrait layout: a 375x820 stage covering the viewport, pinned while the TV scene plays. Like the desktop
// stage, the paper starts below it and keeps scrolling into the 564px tail (Figma frame is 375x1384).
export function BrandsMobile() {
  const scope = useRef<HTMLElement>(null);

  useBrandsScene(scope, MOBILE_BRANDS);

  return (
    <section ref={scope} aria-label="Our brands" className="relative overflow-hidden bg-brand-cream md:hidden">
      <div data-brands="stage" className="relative h-[calc(820px*var(--m-scale))]">
        <div className="absolute top-0 left-1/2 h-[820px] w-[375px] origin-top -translate-x-1/2 scale-(--m-scale)">
          <div className="absolute inset-0 overflow-clip">
            <div className="absolute top-[-1px] left-0 h-[821px] w-[1456px]">
              <BrandsImage name="background.webp" />
            </div>
            <RetroTv variant="mobile" />
            <Snacks variant="mobile" />
            <DitheredHand variant="mobile" />
            <p
              data-brands="eyebrow"
              className="invisible absolute inset-x-0 top-[56px] mx-auto w-[343px] text-center text-eyebrow text-white"
            >
              What people experience
            </p>
            <h2
              data-brands="headline"
              className="invisible absolute inset-x-0 top-[98px] mx-auto w-[343px] text-center font-recoleta text-[52px] leading-[0.987] font-medium text-white"
            >
              Masarap starts with the flavors we love.
            </h2>
            <div
              data-brands="body"
              className="invisible absolute inset-x-0 top-[328px] mx-auto w-[343px] text-center font-switzer text-[16px] leading-[1.2] text-white"
            >
              <p>At NutriAsia, we believe that great food starts with knowing what people love.</p>
              <p>
                Our brands bring together familiar flavors, trusted quality, and a deep understanding of Filipino
                tastes. From household favorites to new flavors for the next generation, each one carries the same
                promise of good food.
              </p>
            </div>
            <div data-brands="cta" className="invisible absolute inset-x-0 top-[503px] flex justify-center">
              <Button href="#" withArrow>
                Meet our brands
              </Button>
            </div>
          </div>
          <div data-brands="paper" className="absolute top-[804px] left-0 h-[812px] w-[375px]">
            <BrandsImage name="paper-logos-m.webp" />
          </div>
        </div>
      </div>
      <div aria-hidden className="h-[calc(564px*var(--m-scale))]" />
    </section>
  );
}
