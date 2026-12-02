"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { HeroImage } from "@/components/hero/hero-image";
import { Button } from "@/components/ui/button";
import { useNavVisibility } from "@/hooks/use-nav-visibility";

interface NavItem {
  label: string;
  href: string;
  hasMenu?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Our Company", href: "#", hasMenu: true },
  { label: "Our Brands", href: "#", hasMenu: true },
  { label: "Our Recipes", href: "#", hasMenu: true },
  { label: "Our Partnerships", href: "#", hasMenu: true },
  { label: "News", href: "#", hasMenu: true },
  { label: "Careers", href: "#" },
];

// The white SVG icons are used as masks so they follow the current text colour.
function MaskIcon({ src, size }: { src: string; size: number }) {
  return (
    <span
      aria-hidden
      className="block shrink-0 bg-current"
      style={{
        width: size,
        height: size,
        maskImage: `url(${src})`,
        maskSize: "contain",
        maskRepeat: "no-repeat",
        maskPosition: "center",
      }}
    />
  );
}

// Laid out on the 1440px design width and scaled to the viewport width, like the hero canvas.
export function MainNavigation({ className, ...props }: ComponentProps<"header">) {
  const { hidden, solid } = useNavVisibility();

  return (
    <header
      {...props}
      inert={hidden}
      className={`fixed top-0 left-0 z-50 flex w-[1440px] origin-top-left scale-(--hero-width-scale) items-center justify-between px-10 py-4 transition-[background-color,color,border-color,translate] duration-300 border-b ${
        solid ? "border-none bg-white text-brand-green" : "border-white/40 bg-transparent text-white"
      } ${hidden ? "-translate-y-[calc(100%*var(--hero-width-scale))]" : "translate-y-0"} ${className ?? ""}`}
    >
      <Link href="/" aria-label="NutriAsia home" className="relative block h-[55.088px] w-[59.46px] shrink-0">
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

      <nav aria-label="Main">
        <ul className="flex items-center gap-8">
          {NAV_ITEMS.map(({ label, href, hasMenu }) => (
            <li key={label}>
              <Link
                href={href}
                className="flex items-center gap-1 font-switzer text-base leading-normal font-medium whitespace-nowrap uppercase"
              >
                {label}
                {hasMenu && <MaskIcon src="/images/hero/caret-down.svg" size={16} />}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Search"
          className="flex size-[62px] items-center justify-center rounded-full border border-current"
        >
          <MaskIcon src="/images/hero/search.svg" size={32} />
        </button>
        <Button href="#" variant={solid ? "green" : "light"}>
          Contact Us
        </Button>
      </div>
    </header>
  );
}
