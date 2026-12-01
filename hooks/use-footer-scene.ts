"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";
import { FOOTER_PRODUCTS } from "@/components/footer/footer-products";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const footer = (name: string) => `[data-footer="${name}"]`;

// How long a tapped product stays lifted on touch screens, which have no hover to end it
const TOUCH_HOLD = 1.6;

/**
 * Plays once as the footer scrolls into view: the product parade rises from the bottom edge and untwists
 * into its resting pose. Hovering a product (or tapping it on touch screens) lifts the bottle out of the
 * footer with its splash, matching Figma's "Variant2". With reduced motion the parade is simply shown.
 */
export function useFooterScene(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const section = scope.current;
      if (!section) return;

      const q = gsap.utils.selector(section);
      const products = q(footer("product"));

      const mm = gsap.matchMedia();

      mm.add(
        {
          fullMotion: "(prefers-reduced-motion: no-preference)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
          canHover: "(hover: hover)",
        },
        (context) => {
          const { reduceMotion, canHover } = context.conditions ?? {};

          if (reduceMotion) {
            gsap.set(products, { opacity: 1 });
            return;
          }

          const cleanups: Array<() => void> = [];

          products.forEach((product, index) => {
            const { bottle, splash } = FOOTER_PRODUCTS[index];
            const bottleEl = product.querySelector(footer("bottle"));
            const splashEl = product.querySelector(footer("splash"));
            const hit = product.querySelector<HTMLElement>(footer("hit"));
            if (!bottleEl || !splashEl || !hit) return;

            gsap.set(bottleEl, { rotation: bottle.rest.rotate });
            gsap.set(splashEl, { rotation: splash.rotate ?? 0 });

            let holdCall: gsap.core.Tween | undefined;

            const lift = (open: boolean) => {
              holdCall?.kill();
              gsap.set(product, { zIndex: open ? 5 : 0 });

              gsap.to(bottleEl, {
                x: open ? bottle.active.cx - bottle.rest.cx : 0,
                y: open ? bottle.active.cy - bottle.rest.cy : 0,
                rotation: open ? bottle.active.rotate : bottle.rest.rotate,
                duration: open ? 0.55 : 0.45,
                ease: open ? "back.out(1.6)" : "power2.out",
                overwrite: "auto",
              });
              gsap.to(splashEl, {
                x: open ? splash.active.cx - splash.rest.cx : 0,
                y: open ? splash.active.cy - splash.rest.cy : 0,
                scale: open ? (splash.active.scale ?? 1) : 1,
                duration: open ? 0.6 : 0.45,
                ease: open ? "power3.out" : "power2.out",
                overwrite: "auto",
              });
            };

            if (canHover) {
              const onEnter = () => lift(true);
              const onLeave = () => lift(false);
              hit.addEventListener("pointerenter", onEnter);
              hit.addEventListener("pointerleave", onLeave);
              cleanups.push(() => {
                hit.removeEventListener("pointerenter", onEnter);
                hit.removeEventListener("pointerleave", onLeave);
              });
            } else {
              const onTap = () => {
                lift(true);
                holdCall = gsap.delayedCall(TOUCH_HOLD, () => lift(false));
              };
              hit.addEventListener("pointerdown", onTap);
              cleanups.push(() => hit.removeEventListener("pointerdown", onTap));
            }
          });

          gsap.fromTo(
            products,
            { y: 150, opacity: 0, rotation: (index: number) => (index % 2 ? 7 : -7), transformOrigin: "50% 100%" },
            {
              y: 0,
              opacity: 1,
              rotation: 0,
              duration: 0.9,
              stagger: 0.06,
              ease: "back.out(1.4)",
              scrollTrigger: { trigger: section, start: "top 60%", once: true },
            },
          );

          return () => cleanups.forEach((cleanup) => cleanup());
        },
      );

      return () => mm.revert();
    },
    { scope },
  );
}
