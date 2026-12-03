"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";
import { DESKTOP_MEDIA, MOBILE_MEDIA } from "./use-bento-reveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const brands = (name: string) => `[data-brands="${name}"]`;

const OUT = "power3.out";
const IN_OUT = "power2.inOut";

interface Offset {
  x: number;
  y: number;
}

interface Transform extends Offset {
  rotation: number;
  scale: number;
}

interface BrandsMotion {
  media: string;
  handIn: Offset;
  handOut: Partial<Offset>;
  tv: Transform;
  snacks: Transform;
  paperRise: number;
}

// Offsets from the layers' resting (CSS) positions to the Figma variants, in stage pixels.
// Variant 1 -> 2: the hand slides up from below the stage; 3 -> 4: everything scatters to the corners.
export const DESKTOP_BRANDS: BrandsMotion = {
  media: DESKTOP_MEDIA,
  handIn: { x: -16, y: -346 },
  handOut: { x: 569 },
  tv: { x: -627.79, y: 107.9, rotation: 17.11, scale: 0.478 },
  snacks: { x: 608.79, y: -238.5, rotation: -17.55, scale: 0.556 },
  paperRise: -341,
};

// 375x820 stage: the TV tucks into the bottom-left, the snacks into the bottom-right, and the hand
// ends up behind the paper in the Figma final frame
export const MOBILE_BRANDS: BrandsMotion = {
  media: MOBILE_MEDIA,
  handIn: { x: -224, y: -272 },
  handOut: { x: -8, y: 24 },
  tv: { x: -129.02, y: 240.75, rotation: 19.19, scale: 0.638 },
  snacks: { x: 104.67, y: -79.12, rotation: -9.97, scale: 0.524 },
  paperRise: -232,
};

// Frames of the static flicker: mirrored noise reads as a new frame without any extra asset
const STATIC_FRAMES = [
  { scaleX: 1, scaleY: 1 },
  { scaleX: -1, scaleY: 1 },
  { scaleX: -1, scaleY: -1 },
  { scaleX: 1, scaleY: -1 },
] as const;
const STATIC_FRAME_SECONDS = 0.07;

// The scroll-scrubbed sequence is pinned for this many viewport heights
const PIN_DISTANCE = "+=220%";

/**
 * Pins the "Our Brands" stage and plays: remote enters -> TV switches channel -> TV, snacks and hand
 * scatter to the corners while the copy appears and the torn paper rises over them.
 * With reduced motion the scene jumps straight to its end state and nothing is pinned. The desktop and
 * mobile layouts are separate sections, so each only builds its timeline while its own media query matches.
 */
export function useBrandsScene(scope: RefObject<HTMLElement | null>, motion: BrandsMotion) {
  useGSAP(
    () => {
      const section = scope.current;
      if (!section) return;

      const q = gsap.utils.selector(section);
      const el = (name: string) => q(brands(name));

      const mm = gsap.matchMedia();

      mm.add(
        {
          fullMotion: `${motion.media} and (prefers-reduced-motion: no-preference)`,
          reduceMotion: `${motion.media} and (prefers-reduced-motion: reduce)`,
        },
        (context) => {
          const reduceMotion = Boolean(context.conditions?.reduceMotion);

          const tl = gsap.timeline({
            defaults: { ease: OUT },
            scrollTrigger: reduceMotion
              ? undefined
              : {
                  trigger: el("stage")[0],
                  start: "top top",
                  end: PIN_DISTANCE,
                  pin: true,
                  scrub: 1,
                  anticipatePin: 1,
                  invalidateOnRefresh: true,
                },
          });

          // 1. Remote enters from the bottom-right and points at the TV
          tl.to(el("hand"), { ...motion.handIn, duration: 1 }, 0)
            .to(el("hand"), { rotation: -2, duration: 0.15, ease: "power1.inOut" }, 1.05)
            .to(el("hand"), { rotation: 0, duration: 0.15, ease: "power1.inOut" }, 1.2);

          // 2. Click: a CRT flash covers the switch from static to the "Our Brands" graphic
          tl.to(el("tv-flash"), { opacity: 0.85, duration: 0.1, ease: "none" }, 1.3)
            .set(el("tv-static"), { opacity: 0 }, 1.4)
            .set(el("tv-title"), { opacity: 1 }, 1.4)
            .to(el("tv-flash"), { opacity: 0, duration: 0.25, ease: "power1.out" }, 1.4);

          // 3. Scatter: TV bottom-left, snacks + hand bottom-right, torn paper rises over them
          tl.to(el("tv"), { ...motion.tv, duration: 1.5, ease: IN_OUT }, 2)
            .to(el("snacks"), { ...motion.snacks, duration: 1.5, ease: IN_OUT }, 2)
            .to(el("hand"), { ...motion.handOut, duration: 1.5, ease: IN_OUT }, 2)
            .to(el("paper"), { y: motion.paperRise, duration: 1.3 }, 2.2)
            .fromTo(
              el("eyebrow"),
              { autoAlpha: 0, y: 32 },
              { autoAlpha: 1, y: 0, duration: 1 },
              2.8,
            )
            .fromTo(
              [el("headline"), el("body"), el("cta")],
              { autoAlpha: 0, y: 20, scale: 0.95 },
              { autoAlpha: 1, y: 0, scale: 1, duration: 1.2, stagger: 0.1 },
              2.85,
            )
            .set({}, {}, 4.4);

          if (reduceMotion) {
            tl.progress(1);
            return;
          }

          // Snacks rise into place as the section scrolls into view
          gsap.set(el("snacks"), { yPercent: 100 });
          ScrollTrigger.create({
            trigger: section,
            start: "top 85%",
            once: true,
            onEnter: () => {
              gsap.to(el("snacks"), { yPercent: 0, duration: 1, ease: OUT });
            },
          });

          // Static flickers until the channel changes
          const flicker = gsap.timeline({ repeat: -1 });
          STATIC_FRAMES.forEach((frame, index) => {
            flicker.set(el("tv-static"), frame, index * STATIC_FRAME_SECONDS);
          });
          flicker.set({}, {}, STATIC_FRAMES.length * STATIC_FRAME_SECONDS);
        },
      );

      return () => mm.revert();
    },
    { scope },
  );
}
