"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { HeroImage } from "@/components/hero/hero-image";
import { MaskIcon } from "@/components/ui/mask-icon";
import { useNavVisibility } from "@/hooks/use-nav-visibility";

// Laid out on the 375px mobile design width and scaled to the viewport width.
export function MobileNavigation({ className, ...props }: ComponentProps<"header">) {
  const { hidden, solid } = useNavVisibility();

  return (
    <header
      {...props}
      inert={hidden}
      // Slid via `top`: the hero intro (GSAP) owns this element's transform and resets `translate` to none.
      className={`fixed left-0 z-50 h-20 w-full origin-top-left border-b transition-[background-color,color,border-color,top] duration-300 ${
        solid ? "border-transparent bg-white text-brand-green" : "border-white bg-transparent text-white"
      } ${hidden ? "-top-20" : "top-0"} ${className ?? ""} flex justify-between items-center px-4`}
    >
      <Link href="/" aria-label="NutriAsia home" className="relative block h-[55.088px] w-[59.46px]">
        <HeroImage
          name="logo-nav.svg"
          alt=""
          className={`object-contain transition-opacity duration-300 ${solid ? "opacity-0" : "opacity-100"}`}
        />
        <HeroImage
          name="logo-nav-color.png"
          alt="NutriAsia"
          className={`object-contain transition-opacity duration-300 ${solid ? "opacity-100" : "opacity-0"}`}
        />
      </Link>

      <button type="button" aria-label="Open menu" className="relative size-10">
        <MaskIcon src="/images/hero/menu.svg" size={40} />
      </button>
    </header>
  );
}
