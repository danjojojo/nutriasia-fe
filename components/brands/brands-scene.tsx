"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { DESKTOP_BRANDS, useBrandsScene } from "@/hooks/use-brands-scene";
import { BrandsImage } from "./brands-image";
import { BrandsMobile } from "./brands-mobile";
import { DitheredHand } from "./dithered-hand";
import { RetroTv } from "./retro-tv";
import { Snacks } from "./snacks";

// Renders both layouts (CSS shows one).
export function BrandsScene() {
  return (
    <>
      <BrandsDesktop />
      <BrandsMobile />
    </>
  );
}

// 1440x810 stage covering the viewport, pinned while the TV scene plays. Copy and the paper start
// hidden / below the stage (Figma variant 3) and the paper keeps scrolling into the 278px tail.
function BrandsDesktop() {
  const scope = useRef<HTMLElement>(null);

  useBrandsScene(scope, DESKTOP_BRANDS);

  return (
    <section ref={scope} aria-label="Our brands" className="relative overflow-hidden bg-brand-cream max-md:hidden">
      <div data-brands="stage" className="relative h-[calc(810px*var(--intro-scale))]">
        <div className="absolute top-0 left-1/2 h-[810px] w-[1440px] origin-top -translate-x-1/2 scale-(--intro-scale)">
          <div className="absolute inset-0 overflow-clip">
            <div className="absolute top-[-1px] left-0 h-[812px] w-[1440px]">
              <BrandsImage name="background.webp" />
            </div>
            <RetroTv variant="desktop" />
            <DitheredHand variant="desktop" />
            <Snacks variant="desktop" />
            <p
              data-brands="eyebrow"
              className="invisible absolute inset-x-0 top-[56px] text-center text-eyebrow text-white"
            >
              What people experience
            </p>
            <h2
              data-brands="headline"
              className="invisible absolute inset-x-0 top-[94px] text-center font-recoleta text-[112px] leading-[0.987] font-semibold text-white"
            >
              <span className="block">Masarap starts with the</span>
              <span className="block">flavors we love.</span>
            </h2>
            <div
              data-brands="body"
              className="invisible absolute inset-x-0 top-[340px] mx-auto w-[921px] text-center text-body-lg text-white"
            >
              <p>At NutriAsia, we believe that great food starts with knowing what people love.</p>
              <p>
                Our brands bring together familiar flavors, trusted quality, and a deep understanding of Filipino
                tastes. From household favorites to new flavors for the next generation, each one carries the same
                promise of good food.
              </p>
            </div>
            <div data-brands="cta" className="invisible absolute inset-x-0 top-[481px] flex justify-center">
              <Button href="#" withArrow>
                Meet our brands
              </Button>
            </div>
          </div>
          <div data-brands="paper" className="absolute top-[821px] left-0 h-[759px] w-[1440px]">
            <BrandsImage name="paper-logos.webp" />
          </div>
        </div>
      </div>
      <div aria-hidden className="h-[calc(278px*var(--intro-scale))]" />
    </section>
  );
}
