import Image from "next/image";
import Link from "next/link";
import type { ComponentProps } from "react";
import { HeroImage } from "@/components/hero/hero-image";
import { Button } from "@/components/ui/button";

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

// Laid out on the 1440px design width and scaled to the viewport width, like the hero canvas.
export function MainNavigation({ className, ...props }: ComponentProps<"header">) {
  return (
    <header
      {...props}
      className={`fixed top-0 left-0 z-50 flex w-[1440px] origin-top-left scale-(--hero-width-scale) items-center justify-between border-b border-white/40 px-10 py-4 ${className ?? ""}`}
    >
      <Link href="/" aria-label="NutriAsia home" className="relative block h-[55.088px] w-[59.46px] shrink-0">
        <HeroImage name="logo-nav.svg" alt="NutriAsia" className="object-contain" />
      </Link>

      <nav aria-label="Main">
        <ul className="flex items-center gap-8">
          {NAV_ITEMS.map(({ label, href, hasMenu }) => (
            <li key={label}>
              <Link
                href={href}
                className="flex items-center gap-1 font-switzer text-base leading-normal font-medium whitespace-nowrap text-white uppercase"
              >
                {label}
                {hasMenu && <Image src="/images/hero/caret-down.svg" alt="" width={16} height={16} />}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Search"
          className="flex size-[62px] items-center justify-center rounded-full border border-white"
        >
          <Image src="/images/hero/search.svg" alt="" width={32} height={32} />
        </button>
        <Button href="#">Contact Us</Button>
      </div>
    </header>
  );
}
