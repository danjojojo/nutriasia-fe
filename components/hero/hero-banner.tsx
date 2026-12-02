"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { MainNavigation } from "@/components/layout/main-navigation";
import { Button } from "@/components/ui/button";
import { useHeroIntro } from "@/hooks/use-hero-intro";
import { CapizPanel } from "./capiz-panel";
import { HeroImage } from "./hero-image";
import { Steam } from "./steam";
import { TableCloths } from "./table-cloth";

// Layers are hidden (`invisible`) until the intro timeline reveals them, so the server-rendered
// markup only ever shows the orange splash with the NutriAsia logo.
export function HeroBanner() {
  const scope = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const [introDone, setIntroDone] = useState(false);

  useHeroIntro(scope, () => setIntroDone(true));

  // The intro locks scrolling, so it must always play from the top. Without this, a refresh restores
  // the previous scroll position and the visitor is stuck mid-page until the intro finishes.
  useEffect(() => {
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true, force: true });
  }, [lenis]);

  useEffect(() => {
    if (!lenis) return;
    if (introDone) lenis.start();
    else lenis.stop();
  }, [lenis, introDone]);

  return (
    <section
      ref={scope}
      aria-label="NutriAsia"
      className="relative h-[calc(941px*var(--hero-scale))] overflow-hidden bg-brand-orange"
    >
      <MainNavigation data-hero="nav" className="invisible" />

      {/* 1440x941 design canvas, scaled to cover the viewport */}
      <div className="absolute top-0 left-1/2 h-[941px] w-[1440px] origin-top -translate-x-1/2 scale-(--hero-scale)">
        <div className="absolute inset-0 bg-brand-orange" />

        {/* Hero (revealed once the capiz shutter is closed) */}
        <div data-hero="weave" className="invisible absolute inset-0 mix-blend-hard-light">
          <HeroImage name="weave-bg.webp" />
        </div>
        <div data-hero="hero-bg" className="invisible absolute inset-0 bg-brand-red" />
        <div
          data-hero="paper"
          className="invisible absolute top-0 left-0 h-[941px] w-[1453px] mix-blend-soft-light"
        >
          <HeroImage name="paper-texture.webp" />
        </div>
        <TableCloths />
        <div data-hero="headline" className="invisible absolute inset-x-0 top-[122px] flex justify-center">
          <h1 className="text-center font-recoleta text-[112px] leading-[0.87] font-semibold whitespace-nowrap text-white">
            <span className="block">The Heart of</span>
            <span className="block">Masarap, Masaya</span>
            <span className="block">moments</span>
          </h1>
        </div>
        <div data-hero="family" className="invisible absolute top-[366px] left-[-104px] h-[789px] w-[1557px]">
          <HeroImage name="family.webp" />
          <Steam />
        </div>
        <div data-hero="cta" className="invisible absolute inset-x-0 top-[437px] flex justify-center">
          <Button href="#" withArrow>
            Our Story
          </Button>
        </div>

        {/* Market + cooking scenes: a 1440x810 frame (the Figma frame size) centred on the viewport */}
        <div className="intro-frame absolute left-0 h-[810px] w-[1440px]">
        <div data-hero="adobo" className="invisible absolute top-[413px] left-[370px] size-[729px]">
          <HeroImage name="adobo.webp" />
        </div>
        <div data-hero="suka" className="invisible absolute top-[18px] left-[410px] h-[789px] w-[1080px]">
          <div data-hero="suka-float" className="absolute inset-0 overflow-hidden">
            <div className="relative h-[136.88%] w-full">
              <HeroImage name="vinegar.webp" />
            </div>
          </div>
        </div>
        <div data-hero="stall-left" className="invisible absolute top-[26px] left-[-452px] h-[804px] w-[761px]">
          <HeroImage name="stall-left.webp" />
        </div>
        <div data-hero="stall-right" className="invisible absolute top-[10px] left-[1184px] h-[802px] w-[319px]">
          <HeroImage name="stall-right.webp" className="object-contain" />
        </div>
        <div data-hero="taste" className="invisible absolute inset-x-0 top-[359px] flex justify-center">
          <p className="w-[1006px] text-center font-recoleta text-[93.513px] leading-[0.987] font-medium text-white">
            The Taste of Home
          </p>
        </div>
        <div data-hero="bayong-float" className="invisible absolute inset-0">
          <div data-hero="bayong" className="absolute top-[-191px] left-[-120.83px] h-[1697.037px] w-[1767.721px]">
            <div className="absolute top-[34.79px] left-0 h-[1662.243px] w-[1687.727px]">
              <HeroImage name="bayong.webp" />
            </div>
            <div data-hero="hand" className="absolute top-[1.49px] left-[669.07px] h-[580.214px] w-[1097.869px]">
              <HeroImage name="hand.webp" />
            </div>
          </div>
        </div>
        <div data-hero="spatula" className="invisible absolute top-[8px] left-[-16px] size-[896px]">
          <div data-hero="spatula-float" className="absolute inset-0">
            <HeroImage name="spatula.webp" />
          </div>
        </div>
        <div data-hero="splash" className="invisible absolute top-[467px] left-[663px] h-[407px] w-[342px]">
          <div data-hero="splash-float" className="absolute inset-0">
            <HeroImage name="vinegar-splash.webp" />
          </div>
        </div>

        {/* Splash: the only layer visible before hydration */}
        <div data-hero="logo" className="absolute top-[298px] left-[605px] h-[213.088px] w-[230px]">
          <HeroImage name="logo.svg" alt="NutriAsia" className="object-contain" />
        </div>
        </div>

        {/* Capiz shutter. The artwork has ~5.6% transparent margin per side, so panels are placed so the
            visible wooden frames meet edge to edge (1px overlap hides the seam) */}
        <CapizPanel name="capiz-left" left={236} />
        <CapizPanel name="capiz-right" left={714} />
        <CapizPanel name="capiz-right-2" left={1192} />
        <CapizPanel name="capiz-left-2" left={-242} />
      </div>
    </section>
  );
}
