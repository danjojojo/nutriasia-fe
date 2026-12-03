"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const footer = (name: string) => `[data-footer="${name}"]`;

// How long a tapped product stays lifted on touch screens, which have no hover to end it
const TOUCH_HOLD = 1.6;
const LIFT = -30;

/**
 * Plays once as the mobile footer's product stage scrolls into view: the products rise from the bottom edge,
 * staggered. Hovering (or tapping, on touch screens) a bottle lifts it with its splash. With reduced motion the
 * products are simply shown.
 */
export function useFooterMobileScene(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const section = scope.current;
      if (!section) return;

      const q = gsap.utils.selector(section);
      const stage = q(footer("stage"))[0];
      const products = q(footer("product"));
      if (!stage) return;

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

          products.forEach((product) => {
            const liftEl = product.querySelector(footer("lift"));
            const hit = product.querySelector<HTMLElement>(footer("bottle"));
            if (!liftEl || !hit) return;

            let holdCall: gsap.core.Tween | undefined;

            const lift = (open: boolean) => {
              holdCall?.kill();
              gsap.set(product, { zIndex: open ? 5 : 0 });
              gsap.to(liftEl, {
                y: open ? LIFT : 0,
                duration: open ? 0.5 : 0.4,
                ease: open ? "back.out(1.6)" : "power2.out",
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
            { y: 160, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.07,
              ease: "back.out(1.3)",
              scrollTrigger: { trigger: stage, start: "top 85%", once: true },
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
