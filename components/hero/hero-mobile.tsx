"use client";

import { useRef, type RefObject } from "react";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { Button } from "@/components/ui/button";
import { useHeroIntroMobile } from "@/hooks/use-hero-intro-mobile";
import { CapizPanel } from "./capiz-panel";
import { HeroImage } from "./hero-image";
import { MobileTableCloths } from "./mobile-table-cloth";
import { Steam } from "./steam";

interface HeroMobileProps {
  onIntroComplete: () => void;
  introPlayed: RefObject<boolean>;
}

// The family art is shared with desktop (1557x789); the portrait design shows it at 895px wide.
const FAMILY_SCALE = 895 / 1557;

// Portrait hero on a 375x812 design canvas scaled to cover the viewport. Layers are hidden (`invisible`)
// until the intro timeline reveals them, so the server-rendered markup only shows the orange splash logo.
export function HeroMobile({ onIntroComplete, introPlayed }: HeroMobileProps) {
  const scope = useRef<HTMLElement>(null);

  useHeroIntroMobile(scope, onIntroComplete, introPlayed);

  return (
    <section
      ref={scope}
      aria-label="NutriAsia"
      className="relative h-[calc(812px*var(--m-scale))] overflow-hidden bg-brand-orange md:hidden"
    >
      <MobileNavigation data-hero="nav" className="invisible" />

      <div className="absolute top-0 left-1/2 h-[812px] w-[375px] origin-top -translate-x-1/2 scale-(--m-scale)">
        <div className="absolute inset-0 bg-brand-orange" />

        {/* Hero (revealed once the capiz shutter is closed) */}
        <div data-hero="weave" className="invisible absolute top-[-75px] left-1/2 h-[960px] w-[1440px] -translate-x-1/2 mix-blend-hard-light">
          <HeroImage name="weave-bg.webp" />
        </div>
        <div data-hero="hero-bg" className="invisible absolute inset-0 bg-brand-red" />
        <div
          data-hero="paper"
          className="invisible absolute top-[-64.5px] left-1/2 h-[941px] w-[1453px] -translate-x-1/2 mix-blend-soft-light"
        >
          <HeroImage name="paper-texture.webp" />
        </div>
        <MobileTableCloths />
        <CapizPanel name="capiz-left-v2" left={-131} top={212} width={208.738} height={390.058} />
        <CapizPanel name="capiz-right-v2" left={301.52} top={212} width={208.738} height={390.058} />
        <div data-hero="family" className="invisible absolute top-[388px] left-[-260px] h-[453.536px] w-[895px]">
          <div
            className="absolute top-0 left-0 h-[789px] w-[1557px] origin-top-left"
            style={{ scale: FAMILY_SCALE }}
          >
            <HeroImage name="family.webp" />
            <Steam />
          </div>
        </div>
        <div data-hero="headline" className="invisible absolute inset-x-0 top-[116px] flex justify-center">
          <h1 className="text-display text-center whitespace-nowrap text-white">
            <span className="block">The Heart of</span>
            <span className="block">Masarap,</span>
            <span className="block">Masaya</span>
            <span className="block">moments</span>
          </h1>
        </div>
        <div data-hero="cta" className="invisible absolute inset-x-0 top-[373px] flex justify-center">
          <Button href="#" withArrow>
            Our Story
          </Button>
        </div>

        {/* Market + cooking scenes: a 375x812 frame (the Figma frame size) centred on the viewport */}
        <div className="intro-frame-mobile absolute left-0 h-[812px] w-[375px]">
          <div data-hero="stall-left" className="invisible absolute top-[14.56px] left-[-268px] h-[480.439px] w-[454.744px]">
            <HeroImage name="stall-left.webp" />
          </div>
          <div data-hero="stall-right" className="invisible absolute top-[5px] left-[257px] h-[479.244px] w-[190.622px]">
            <HeroImage name="stall-right.webp" className="object-contain" />
          </div>
          <div data-hero="bayong-float" className="invisible absolute inset-0">
            <div data-hero="bayong" className="absolute top-[115px] left-[-268.29px] h-[926.279px] w-[964.86px]">
              <div className="absolute top-[18.99px] left-0 h-[907.288px] w-[921.198px]">
                <HeroImage name="bayong.webp" />
              </div>
              <div data-hero="hand" className="absolute top-[0.81px] left-[365.19px] h-[316.694px] w-[599.241px]">
                <HeroImage name="hand.webp" />
              </div>
            </div>
          </div>
          <div data-hero="adobo" className="invisible absolute top-[506.65px] left-[-39.51px] size-[466.165px]">
            <HeroImage name="adobo.webp" />
          </div>
          <div data-hero="suka" className="invisible absolute top-[49px] left-[-49px] h-[504.532px] w-[690.614px]">
            <div data-hero="suka-float" className="absolute inset-0 overflow-hidden">
              <div className="relative h-[136.88%] w-full">
                <HeroImage name="vinegar.webp" />
              </div>
            </div>
          </div>
          <div data-hero="spatula" className="invisible absolute top-[297.66px] left-[-200.34px] size-[572.954px]">
            <div data-hero="spatula-float" className="absolute inset-0">
              <HeroImage name="spatula.webp" />
            </div>
          </div>
          <div data-hero="splash" className="invisible absolute top-[413px] left-[74px] h-[407px] w-[342px]">
            <div data-hero="splash-float" className="absolute inset-0">
              <HeroImage name="vinegar-splash.webp" />
            </div>
          </div>
          <div data-hero="taste" className="invisible absolute inset-x-0 top-[327px] flex justify-center">
            <p className="text-display text-center whitespace-nowrap text-white">
              <span className="block">The Taste of</span>
              <span className="block">Home</span>
            </p>
          </div>

          {/* Splash: the only layer visible before hydration */}
          <div data-hero="logo" className="absolute top-[352.66px] left-[132px] h-[103.765px] w-[112px]">
            <HeroImage name="logo.svg" alt="NutriAsia" className="object-contain" />
          </div>
        </div>

        {/* Capiz shutter. The artwork has ~5.6% transparent margin per side, so the closed panels
            (left/right of the centre seam) overlap by 2px to hide the join */}
        <CapizPanel name="capiz-left" left={-251.21} top={-29.53} width={466.144} height={871.058} />
        <CapizPanel name="capiz-right" left={160.86} top={-29.53} width={466.144} height={871.058} />
      </div>
    </section>
  );
}
