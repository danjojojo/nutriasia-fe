"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const news = (name: string) => `[data-news="${name}"]`;

const OUT = "power3.out";

// Alternating Polaroid-style tilts the cards unwind from
const CARD_TILTS = [-3.5, 4, -4, 3.5];

/**
 * Plays once as the "What and how we keep creating" section scrolls into view: the header rises in and the
 * lightbulb slides in from the left edge while the four cards rise and straighten from alternating tilts.
 * With reduced motion the scene jumps straight to its end state.
 */
export function useNewsScene(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const section = scope.current;
      if (!section) return;

      const q = gsap.utils.selector(section);
      const el = (name: string) => q(news(name));

      const mm = gsap.matchMedia();

      mm.add(
        {
          fullMotion: "(prefers-reduced-motion: no-preference)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const reduceMotion = Boolean(context.conditions?.reduceMotion);

          const tl = gsap.timeline({
            defaults: { ease: OUT },
            paused: reduceMotion,
            scrollTrigger: reduceMotion
              ? undefined
              : {
                  trigger: section,
                  start: "top 65%",
                  once: true,
                },
          });

          tl.fromTo(el("header-item"), { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.08 }, 0)
            .fromTo(
              el("bulb"),
              { xPercent: -60, rotation: -8, opacity: 0 },
              { xPercent: 0, rotation: 0, opacity: 1, duration: 0.85 },
              0.1,
            )
            .fromTo(
              el("card"),
              { y: 65, opacity: 0, rotation: (index: number) => CARD_TILTS[index % CARD_TILTS.length] },
              { y: 0, opacity: 1, rotation: 0, duration: 0.95, stagger: 0.08 },
              0.15,
            );

          if (reduceMotion) tl.progress(1);
        },
      );

      return () => mm.revert();
    },
    { scope },
  );
}
