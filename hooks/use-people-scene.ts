"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const people = (name: string) => `[data-people="${name}"]`;

const OUT = "power3.out";

interface PeopleLayout {
  building: { x: number; y: number; scale: number };
  groups: Record<string, { x?: number; y?: number }>;
}

// Offsets from the layers' resting (CSS) positions, i.e. Figma variant 1, to variant 2, in frame pixels.
// The building keeps its mask because it scales with the element: variant 2 is variant 1 scaled down.
export const DESKTOP_PEOPLE: PeopleLayout = {
  building: { x: 159.04, y: 156.83, scale: 0.7188 },
  groups: {
    "group-left": { x: 633 },
    "group-center": { y: -279 },
    "group-right": { x: -404 },
  },
};

// 375x820 mobile frame
export const MOBILE_PEOPLE: PeopleLayout = {
  building: { x: 131.07, y: 155.98, scale: 0.6356 },
  groups: {
    "group-left": { x: 120 },
    "group-center": { y: -168 },
    "group-right": { x: -112 },
  },
};

const COPY_RISE = 40;

// Subtle depth: the headquarters drifts up relative to the foreground as the section scrolls past
const BUILDING_PARALLAX_PX = -15;

/**
 * Plays once as the "Who makes it happen" section scrolls into view: the headquarters building settles
 * back -> the copy rises in, one line at a time -> the employee groups slide in around it.
 * With reduced motion the scene jumps straight to its end state.
 */
export function usePeopleScene(scope: RefObject<HTMLElement | null>, layout: PeopleLayout) {
  useGSAP(
    () => {
      const section = scope.current;
      if (!section) return;

      const q = gsap.utils.selector(section);
      const el = (name: string) => q(people(name));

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
                  start: "top 50%",
                  once: true,
                },
          });

          tl.to(el("building"), { ...layout.building, duration: 1.2, ease: "power3.inOut" }, 0);

          const copy = ["eyebrow", "headline", "body", "cta"].flatMap(el);
          tl.to(copy, { y: -COPY_RISE, opacity: 1, duration: 0.85, stagger: 0.1 }, 0.6);

          Object.entries(layout.groups).forEach(([name, offset], index) => {
            tl.to(el(name), { ...offset, duration: 1.1 }, 0.8 + index * 0.1);
          });

          if (reduceMotion) {
            tl.progress(1);
            return;
          }

          gsap.to(el("parallax"), {
            y: BUILDING_PARALLAX_PX,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        },
      );

      return () => mm.revert();
    },
    { scope },
  );
}
