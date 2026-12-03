"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const card = (name: string) => `[data-bento="${name}"]`;

const OUT = "power3.out";

interface Slide {
  name: string;
  from: { xPercent: number } | { yPercent: number };
  duration: number;
  at: number;
}

// Where each card waits outside the section (Figma "Default" variant) and how it slides into its slot.
// Offsets are a percentage of the card's own size, so every card starts fully clipped by the section.
export const DESKTOP_SLIDES: Slide[] = [
  { name: "since", from: { yPercent: -101 }, duration: 0.9, at: 0 },
  { name: "brands", from: { xPercent: -101 }, duration: 1, at: 0.05 },
  { name: "reach", from: { xPercent: 100 }, duration: 1, at: 0.05 },
  { name: "outlets", from: { xPercent: -126 }, duration: 1, at: 0.25 },
  { name: "moments", from: { yPercent: 102 }, duration: 1.1, at: 0.25 },
];

// Stacked rows: the top card drops in, the half-width pair slides in from both sides, then the last two
export const MOBILE_SLIDES: Slide[] = [
  { name: "brands", from: { yPercent: -102 }, duration: 0.9, at: 0 },
  { name: "since", from: { xPercent: -102 }, duration: 1, at: 0.2 },
  { name: "reach", from: { xPercent: 101 }, duration: 1, at: 0.2 },
  { name: "outlets", from: { xPercent: -102 }, duration: 1, at: 0.4 },
  { name: "moments", from: { yPercent: 102 }, duration: 1, at: 0.6 },
];

export const DESKTOP_MEDIA = "(min-width: 768px)";
export const MOBILE_MEDIA = "(max-width: 767.98px)";

// Scroll trigger point: the cards start sliding in as the section's top edge reaches 30% of the viewport
const TRIGGER_START = "top 30%";

/**
 * Plays the bento slide-in once, when the section scrolls into view. The desktop and mobile layouts are
 * separate sections, so each only arms its trigger while its own media query matches.
 */
export function useBentoReveal(scope: RefObject<HTMLElement | null>, slides: Slide[], media: string) {
  useGSAP(
    () => {
      const section = scope.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add(`${media} and (prefers-reduced-motion: no-preference)`, () => {
        slides.forEach(({ name, from }) => gsap.set(card(name), from));

        const tl = gsap.timeline({ paused: true, defaults: { ease: OUT } });
        slides.forEach(({ name, from, duration, at }) => {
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
