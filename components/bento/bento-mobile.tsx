"use client";

import { useRef } from "react";
import { MOBILE_MEDIA, MOBILE_SLIDES, useBentoReveal } from "@/hooks/use-bento-reveal";
import { BentoImage } from "./bento-image";

const TITLE = "font-recoleta text-[40px] leading-[0.87] font-medium";
const LARGE_TITLE = "font-recoleta text-[48px] leading-[0.87] font-medium";
const SUBTITLE = "font-switzer text-[16px] leading-[1.4] font-normal";

// Portrait layout: a 375x820 design canvas scaled to the viewport width. Cards overlap their neighbours by
// 1px (later siblings cover the overhang) so separately animated cards never leave a hairline seam.
export function BentoMobile() {
  const scope = useRef<HTMLElement>(null);

  useBentoReveal(scope, MOBILE_SLIDES, MOBILE_MEDIA);

  return (
    <section
      ref={scope}
      aria-label="NutriAsia at a glance"
      className="relative h-[calc(820px*var(--m-width-scale))] overflow-hidden bg-brand-cream md:hidden"
    >
      <div className="absolute top-0 left-1/2 h-[820px] w-[375px] origin-top -translate-x-1/2 scale-(--m-width-scale)">
        {/* Green: Iconic Brands */}
        <div
          data-bento="brands"
          className="absolute top-0 left-0 h-[206px] w-[375px] overflow-clip bg-banig-green text-white"
        >
          <div className="absolute inset-0 overflow-hidden mix-blend-color-dodge">
            <BentoImage name="green-texture-m.webp" />
          </div>
          <div className="absolute top-[23px] left-[206px] size-[216px]">
            <BentoImage name="green-products.webp" />
          </div>
          <div className="absolute bottom-[47px] left-[16px] flex w-[209px] flex-col gap-[8px]">
            <p className={`${LARGE_TITLE} w-[240px]`}>Iconic Brands</p>
            <p className={SUBTITLE}>Loved by generations of Filipino families</p>
          </div>
        </div>

        {/* Orange: since 1991 */}
        <div
          data-bento="since"
          className="absolute top-[205px] left-0 h-[206px] w-[189px] overflow-clip bg-banig-orange text-white"
        >
          <div className="absolute inset-0 overflow-hidden opacity-40 mix-blend-hard-light">
            <BentoImage name="orange-texture-m.webp" />
          </div>
          <div className="absolute top-0 left-[94px] flex h-[146px] w-[136px] items-center justify-center">
            <div className="flex-none -rotate-90 -scale-y-100">
              <div className="relative h-[136px] w-[146px] overflow-hidden">
                <div className="relative h-[161.4%] w-full">
                  <BentoImage name="orange-feast.webp" />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-[17px] left-[16px] flex w-[146px] flex-col gap-[8px]">
            <p className={TITLE}>since 1991</p>
            <p className={SUBTITLE}>Bringing Filipino flavors to tables worldwide</p>
          </div>
        </div>

        {/* Blue: 50+ */}
        <div
          data-bento="reach"
          className="absolute top-[205px] left-[188px] h-[206px] w-[187px] overflow-clip bg-banig-blue text-white"
        >
          <div className="absolute inset-0 overflow-hidden mix-blend-overlay">
            <BentoImage name="blue-texture-m.webp" />
          </div>
          <div className="absolute bottom-[103px] left-[16px] flex w-[146px] flex-col gap-[8px]">
            <p className={TITLE}>50+</p>
            <p className={SUBTITLE}>Countries reached by our brands</p>
          </div>
          <div className="absolute top-[93px] left-[52px] size-[195px]">
            <BentoImage name="blue-globe.webp" />
          </div>
        </div>

        {/* Yellow: 1M+ */}
        <div
          data-bento="outlets"
          className="absolute top-[410px] left-0 h-[206px] w-[375px] overflow-clip bg-banig-yellow text-white"
        >
          <div className="absolute inset-0 overflow-hidden opacity-40 mix-blend-overlay">
            <BentoImage name="yellow-texture-m.webp" />
          </div>
          <div className="absolute bottom-[77px] left-[187px] flex w-[169px] flex-col gap-[8px]">
            <p className={`${LARGE_TITLE} w-[240px]`}>1M+</p>
            <p className={SUBTITLE}>Retail outlets carrying our products</p>
          </div>
          <div className="absolute top-[-22px] left-[-69px] size-[256px]">
            <BentoImage name="yellow-basket.webp" />
          </div>
        </div>

        {/* Red: Millions of Moments */}
        <div
          data-bento="moments"
          className="absolute top-[615px] left-0 h-[205px] w-[375px] overflow-clip bg-brand-red text-white"
        >
          <div className="absolute inset-0 overflow-hidden mix-blend-multiply">
            <BentoImage name="red-texture-m.webp" />
          </div>
          {/* Same construction as the desktop card at 0.4039x: rotated photo inside the silhouette mask */}
          <div
            className="absolute top-[123.4px] left-[-116.5px] h-[111.831px] w-[305.07px]"
            style={{
              maskImage: 'url("/images/bento/red-lechon-mask.svg")',
              maskMode: "alpha",
              maskRepeat: "no-repeat",
              maskSize: "100% 100%",
            }}
          >
            <div className="absolute top-[-105.5px] left-[51.2px] h-[313.979px] w-[208.188px] rotate-[72.98deg]">
              <BentoImage name="red-lechon.webp" />
            </div>
          </div>
          <p className={`${LARGE_TITLE} absolute top-[24px] left-[52px] w-[270px]`}>Millions of Moments</p>
          <p className={`${SUBTITLE} absolute top-[120px] left-[199px] w-[169px]`}>
            Made masarap, Masaya around the table
          </p>
        </div>
      </div>
    </section>
  );
}
