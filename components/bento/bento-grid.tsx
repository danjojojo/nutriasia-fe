"use client";

import { useRef } from "react";
import { DESKTOP_MEDIA, DESKTOP_SLIDES, useBentoReveal } from "@/hooks/use-bento-reveal";
import { BentoImage } from "./bento-image";
import { BentoMobile } from "./bento-mobile";

const TITLE = "font-recoleta text-[80px] leading-[0.87] font-medium";
const LARGE_TITLE = "font-recoleta text-[96px] leading-[0.87] font-medium";
const SUBTITLE = "font-switzer text-[24px] leading-[1.4] font-normal";

// Renders both layouts (CSS shows one). Cards are 1px larger than their grid slot (later siblings cover
// the overhang) so scaled, separately animated layers never leave a hairline seam between them.
export function BentoGrid() {
  return (
    <>
      <BentoDesktop />
      <BentoMobile />
    </>
  );
}

function BentoDesktop() {
  const scope = useRef<HTMLElement>(null);

  useBentoReveal(scope, DESKTOP_SLIDES, DESKTOP_MEDIA);

  return (
    <section
      ref={scope}
      aria-label="NutriAsia at a glance"
      className="relative h-[calc(754px*var(--hero-width-scale))] overflow-hidden bg-brand-cream max-md:hidden"
    >
      {/* 1440x754 design canvas, scaled to the viewport width */}
      <div className="absolute top-0 left-1/2 h-[754px] w-[1440px] origin-top -translate-x-1/2 scale-(--hero-width-scale)">
        {/* Green: Iconic Brands */}
        <div
          data-bento="brands"
          className="absolute top-0 left-0 h-[378px] w-[708px] overflow-clip bg-banig-green text-white"
        >
          <div className="absolute inset-0 overflow-hidden mix-blend-color-dodge">
            <BentoImage name="green-texture.webp" />
          </div>
          <div className="absolute top-[40px] left-[375px] size-[422px]">
            <BentoImage name="green-products.webp" />
          </div>
          <div className="absolute top-[40px] left-[40px] flex w-[527px] flex-col gap-[24px]">
            <p className={LARGE_TITLE}>Iconic Brands</p>
            <p className={`${SUBTITLE} w-[335px]`}>Loved by generations of Filipino families</p>
          </div>
        </div>

        {/* Orange: since 1991 */}
        <div
          data-bento="since"
          className="absolute top-0 left-[707px] h-[378px] w-[367.5px] overflow-clip bg-banig-orange text-white"
        >
          <div className="absolute inset-0 overflow-hidden opacity-40 mix-blend-hard-light">
            <BentoImage name="orange-texture.webp" />
          </div>
          <div className="absolute top-[-26px] left-[116px] flex h-[295px] w-[275px] items-center justify-center">
            <div className="flex-none -rotate-90 -scale-y-100">
              <div className="relative h-[275px] w-[295px] overflow-hidden">
                <div className="relative h-[161.4%] w-full">
                  <BentoImage name="orange-feast.webp" />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-[41px] left-[40px] flex w-[286px] flex-col gap-[24px]">
            <p className={TITLE}>since 1991</p>
            <p className={SUBTITLE}>Bringing Filipino flavors to tables worldwide</p>
          </div>
        </div>

        {/* Blue: 50+ */}
        <div
          data-bento="reach"
          className="absolute top-0 left-[1073.5px] h-[378px] w-[366.5px] overflow-clip bg-banig-blue text-white"
        >
          <div className="absolute inset-0 overflow-hidden mix-blend-overlay">
            <BentoImage name="blue-texture.webp" />
          </div>
          <div className="absolute top-[45px] left-[40.5px] flex w-[286px] flex-col gap-[24px]">
            <p className={TITLE}>50+</p>
            <p className={SUBTITLE}>Countries reached by our brands</p>
          </div>
          <div className="absolute top-[105px] left-[54.5px] size-[461px]">
            <BentoImage name="blue-globe.webp" />
          </div>
        </div>

        {/* Yellow: 1M+ */}
        <div
          data-bento="outlets"
          className="absolute top-[377px] left-0 h-[377px] w-[461px] overflow-clip bg-banig-yellow text-white"
        >
          <div className="absolute inset-0 overflow-hidden opacity-40 mix-blend-overlay">
            <BentoImage name="yellow-texture.webp" />
          </div>
          <div className="absolute bottom-[126px] left-[242px] flex w-[178px] flex-col gap-[24px]">
            <p className={TITLE}>1M+</p>
            <p className={SUBTITLE}>Retail outlets carrying our products</p>
          </div>
          <div className="absolute top-[30px] left-[-116px] size-[393px]">
            <BentoImage name="yellow-basket.webp" />
          </div>
        </div>

        {/* Red: Millions of Moments */}
        <div
          data-bento="moments"
          className="absolute top-[377px] left-[460px] h-[377px] w-[980px] overflow-clip bg-brand-red text-white"
        >
          <div className="absolute inset-0 overflow-hidden mix-blend-multiply">
            <BentoImage name="red-texture.webp" />
          </div>
          {/* The photo is rotated 72.98deg; the banana-leaf silhouette mask lives in card space (rotated 88deg) */}
          <div
            className="absolute top-[135px] left-[-305px] h-[276.886px] w-[755.332px]"
            style={{
              maskImage: 'url("/images/bento/red-lechon-mask.svg")',
              maskMode: "alpha",
              maskRepeat: "no-repeat",
              maskSize: "100% 100%",
            }}
          >
            <div className="absolute top-[-261.1px] left-[126.9px] h-[777.392px] w-[515.46px] rotate-[72.98deg]">
              <BentoImage name="red-lechon.webp" />
            </div>
          </div>
          <div className="absolute top-[40px] left-[453px] flex w-[527px] flex-col gap-[24px]">
            <p className={LARGE_TITLE}>Millions of Moments</p>
            <p className={`${SUBTITLE} w-[335px]`}>Made masarap, Masaya around the table</p>
          </div>
        </div>
      </div>
    </section>
  );
}
