"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { useFooterMobileScene } from "@/hooks/use-footer-mobile-scene";
import { FOOTER_COLUMNS, FOOTER_SOCIALS } from "./footer-content";
import { FooterImage } from "./footer-image";
import { FOOTER_MOBILE_PRODUCTS, FOOTER_MOBILE_STAGE_HEIGHT } from "./footer-mobile-products";

const LINK_STYLE = "underline-offset-4 hover:underline focus-visible:underline";

// Portrait layout from the 375x892 Figma frame. The details and accordion flow at their natural size so an opened
// section can push the products down; the product stage below is the 375-wide Figma artwork scaled to the viewport
// width. The hook plays the products in once and lifts a bottle on hover or tap.
export function FooterMobile() {
  const scope = useRef<HTMLElement>(null);
  const accordionId = useId();
  const [open, setOpen] = useState<string | null>(null);

  useFooterMobileScene(scope);

  return (
    <footer ref={scope} className="relative isolate overflow-hidden bg-[#047940] md:hidden">
      <FooterImage name="background.webp" className="object-cover mix-blend-darken" />

      <div className="relative flex flex-col items-start gap-8 px-4 pt-10 text-white">
        <Image
          src="/images/footer/logo.svg"
          alt="NutriAsia"
          width={119}
          height={110.25}
          unoptimized
          draggable={false}
        />
        <address className="font-switzer text-[18px] leading-normal font-normal not-italic">
          <p>Nutri-Asia, Inc</p>
          <p>Headquarters: JY Campos Centre, 9th Ave., Taguig, Metro Manila, Philippines</p>
          <p>
            <a href="mailto:hello@nutriasia.com" className={LINK_STYLE}>
              hello@nutriasia.com
            </a>
          </p>
          <p>
            <a href="tel:+63288003888" className={LINK_STYLE}>
              (02) 8800 3888
            </a>
          </p>
        </address>
        <ul className="flex gap-[12.176px]">
          {FOOTER_SOCIALS.map(({ name, icon }) => (
            <li key={name}>
              <a
                href="#"
                aria-label={name}
                className="flex size-[42.618px] items-center justify-center rounded-full bg-white transition-transform duration-300 ease-out active:scale-95"
              >
                <Image
                  src={`/images/footer/${icon}`}
                  alt=""
                  width={30.441}
                  height={30.441}
                  unoptimized
                  draggable={false}
                />
              </a>
            </li>
          ))}
        </ul>
        <nav aria-label="Footer" className="flex w-full flex-col gap-6">
          {FOOTER_COLUMNS.map(({ title, links }) => {
            const isOpen = open === title;
            const id = `${accordionId}-${title}`;

            return (
              <div key={title}>
                <button
                  type="button"
                  id={`${id}-trigger`}
                  aria-expanded={isOpen}
                  aria-controls={`${id}-panel`}
                  onClick={() => setOpen(isOpen ? null : title)}
                  className="flex w-full items-center gap-6 text-left font-switzer text-[18px] leading-none font-semibold tracking-[0.18px]"
                >
                  <span className="min-w-0 flex-1">{title}</span>
                  <Image
                    src="/images/footer/caret-down.svg"
                    alt=""
                    width={24}
                    height={24}
                    unoptimized
                    draggable={false}
                    className={`shrink-0 transition-transform duration-300 ease-out motion-reduce:transition-none ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  id={`${id}-panel`}
                  role="region"
                  aria-labelledby={`${id}-trigger`}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <ul className="flex min-h-0 flex-col items-start gap-3 overflow-hidden pt-4 font-switzer text-[18px] leading-[1.2]">
                    {links.map((link, index) => (
                      <li key={`${link}-${index}`}>
                        <a href="#" className={LINK_STYLE}>
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </nav>
      </div>

      <div data-footer="stage" className="relative" style={{ height: `calc(${FOOTER_MOBILE_STAGE_HEIGHT}px * var(--m-width-scale))` }}>
        <div
          style={{ height: FOOTER_MOBILE_STAGE_HEIGHT }}
          className="absolute top-0 left-0 w-[375px] origin-top-left scale-(--m-width-scale)"
        >
          {FOOTER_MOBILE_PRODUCTS.map(({ name, bottle, splash }) => (
            <div key={name} data-footer="product" className="pointer-events-none absolute top-0 left-0 opacity-0">
              <div data-footer="lift" className="absolute top-0 left-0">
                <div
                  data-footer="bottle"
                  role="img"
                  aria-label={name}
                  style={{ width: bottle.width, height: bottle.height, transform: `matrix(${bottle.matrix.join(",")})` }}
                  className="pointer-events-auto absolute top-0 left-0 origin-top-left"
                >
                  <FooterImage name={bottle.image} />
                </div>
                <div
                  style={{ width: splash.width, height: splash.height, transform: `matrix(${splash.matrix.join(",")})` }}
                  className="absolute top-0 left-0 origin-top-left"
                >
                  <FooterImage name={splash.image} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
