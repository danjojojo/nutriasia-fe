"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const card = (name: string) => `[data-bento="${name}"]`;

const OUT = "power3.out";

// Where each card waits outside the section (Figma "Default" variant) and how it slides into its slot.
// Offsets are a percentage of the card's own size, so every card starts fully clipped by the section.
const SLIDES = [
  { name: "since", from: { yPercent: -101 }, duration: 0.9, at: 0 },
  { name: "brands", from: { xPercent: -101 }, duration: 1, at: 0.05 },
  { name: "reach", from: { xPercent: 100 }, duration: 1, at: 0.05 },
  { name: "outlets", from: { xPercent: -126 }, duration: 1, at: 0.25 },
  { name: "moments", from: { yPercent: 102 }, duration: 1.1, at: 0.25 },
] as const;

// Scroll trigger point: the cards start sliding in as the section's top edge reaches 30% of the viewport
const TRIGGER_START = "top 30%";

/** Plays the bento slide-in once, when the section scrolls into view. */
export function useBentoReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const section = scope.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        SLIDES.forEach(({ name, from }) => gsap.set(card(name), from));

        const tl = gsap.timeline({ paused: true, defaults: { ease: OUT } });
        SLIDES.forEach(({ name, from, duration, at }) => {
          const resting = Object.fromEntries(Object.keys(from).map((prop) => [prop, 0]));
          tl.to(card(name), { ...resting, duration }, at);
        });

        ScrollTrigger.create({
          trigger: section,
          start: TRIGGER_START,
          once: true,
          onEnter: () => tl.play(),
        });

        return () => {
          tl.kill();
        };
      });

      return () => mm.revert();
    },
    { scope },
  );
}
