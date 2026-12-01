"use client";

import Image from "next/image";
import { useRef } from "react";
import { useFooterScene } from "@/hooks/use-footer-scene";
import { FooterImage } from "./footer-image";
import { FOOTER_PRODUCTS } from "./footer-products";

const COLUMNS = [
  { title: "Our company", left: 502, links: ["Our Heritage", "Our Values", "Awards"] },
  { title: "Recipes", left: 731, links: ["Our Heritage", "Our Values", "Awards", "Link", "Link"] },
  {
    title: "Our products",
    left: 961,
    links: ["Datu Puti", "Silver Swan", "Mang Tomas", "UFC", "PAPA", "Golden Fiesta", "Jufran", "Locally", "Mafran"],
  },
  { title: "Help and support", left: 1190, links: ["Contact US", "Privacy Policy", "Terms and Condition"] },
];

const SOCIALS = [
  { name: "Facebook", icon: "facebook.svg" },
  { name: "Instagram", icon: "instagram.svg" },
  { name: "TikTok", icon: "tiktok.svg" },
  { name: "YouTube", icon: "youtube.svg" },
];

const LINK_STYLE = "pointer-events-auto underline-offset-4 hover:underline focus-visible:underline";

// The 1440x810 Figma frame is scaled to the viewport width. The product parade rests along the bottom edge with
// each splash tucked below it; the hook lifts the parade in and plays Figma's "Variant2" pose on hover.
// The text columns sit above the parade, so only their links take pointer events.
export function FooterScene() {
  const scope = useRef<HTMLElement>(null);

  useFooterScene(scope);

  return (
    <footer
      ref={scope}
      className="relative isolate h-[calc(810px*var(--hero-width-scale))] overflow-hidden bg-[#047940]"
    >
      <FooterImage name="background.webp" className="object-cover mix-blend-darken" />
      <div className="absolute top-0 left-0 h-[810px] w-[1440px] origin-top-left scale-(--hero-width-scale)">
        <p className="absolute top-[52px] left-[40px] w-[1160px] text-center font-recoleta text-[93.51px] leading-[0.987] font-semibold whitespace-nowrap text-white">
          Masarap, Masaya Nutriasia
        </p>

        <div className="absolute top-[180px] left-[40px] flex w-[325px] flex-col items-start gap-10 text-white">
          <Image
            src="/images/footer/logo.svg"
            alt="NutriAsia"
            width={173.778}
            height={161}
            unoptimized
            draggable={false}
            className="h-[161px] w-[173.778px] max-w-none"
          />
          <address className="text-body not-italic *:leading-normal">
            <p>Nutri-Asia, Inc</p>
            <p>Headquarters: JY Campos Centre, 9th Ave., Taguig, Metro Manila, Philippines</p>
            <p>
              <a href="mailto:hello@nutriasia.com" className="underline-offset-4 hover:underline focus-visible:underline">
                hello@nutriasia.com
              </a>
            </p>
            <p>
              <a href="tel:+63288003888" className="underline-offset-4 hover:underline focus-visible:underline">
                (02) 8800 3888
              </a>
            </p>
          </address>
          <ul className="flex gap-4">
            {SOCIALS.map(({ name, icon }) => (
              <li key={name}>
                <a
                  href="#"
                  aria-label={name}
                  className="flex size-14 items-center justify-center rounded-full bg-white transition-transform duration-300 ease-out hover:scale-110 focus-visible:scale-110"
                >
                  <Image src={`/images/footer/${icon}`} alt="" width={40} height={40} unoptimized draggable={false} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav
          aria-label="Footer"
          className="pointer-events-none absolute inset-0 z-10 text-white"
        >
          {COLUMNS.map(({ title, left, links }) => (
            <div key={title} style={{ left }} className="absolute top-[195px] w-[210px]">
              <h2 className="mb-4 text-eyebrow">{title}</h2>
              <ul className="flex flex-col items-start gap-4">
                {links.map((link, index) => (
                  <li key={`${link}-${index}`} className="text-body">
                    <a href="#" className={LINK_STYLE}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {FOOTER_PRODUCTS.map(({ name, image, splashImage, left, top, width, height, bottle, splash }) => {
          const rise = bottle.rest.cy - bottle.active.cy + 12;

          return (
            <div
              key={name}
              data-footer="product"
              style={{ left, top, width, height }}
              className="pointer-events-none absolute opacity-0"
            >
              <span
                data-footer="hit"
                aria-hidden
                style={{ top: -rise, height: height + rise }}
                className="pointer-events-auto absolute left-0 w-full"
              />
              <div
                data-footer="bottle"
                role="img"
                aria-label={name}
                style={{
                  left: bottle.rest.cx - bottle.width / 2,
                  top: bottle.rest.cy - bottle.height / 2,
                  width: bottle.width,
                  height: bottle.height,
                  transform: `rotate(${bottle.rest.rotate}deg)`,
                }}
                className="absolute"
              >
                <FooterImage name={image} />
              </div>
              <div
                data-footer="splash"
                style={{
                  left: splash.rest.cx - splash.width / 2,
                  top: splash.rest.cy - splash.height / 2,
                  width: splash.width,
                  height: splash.height,
                  transform: splash.rotate ? `rotate(${splash.rotate}deg)` : undefined,
                }}
                className="absolute"
              >
                <FooterImage name={splashImage} />
              </div>
            </div>
          );
        })}
      </div>
    </footer>
  );
}
