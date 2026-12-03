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
      className={`fixed top-0 left-0 z-50 h-20 w-screen origin-top-left scale-(--m-width-scale) border-b transition-[background-color,color,border-color,translate] duration-300 ${
        solid ? "border-transparent bg-white text-brand-green" : "border-white bg-transparent text-white"
      } ${hidden ? "-translate-y-[calc(100%*var(--m-width-scale))]" : "translate-y-0"} ${className ?? ""}`}
    >
      <Link href="/" aria-label="NutriAsia home" className="absolute top-2 left-[23px] block h-[55.088px] w-[59.46px]">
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

      <button type="button" aria-label="Open menu" className="absolute top-[20.4px] right-[33px] size-10">
        <MaskIcon src="/images/hero/menu.svg" size={40} />
      </button>
    </header>
  );
}
