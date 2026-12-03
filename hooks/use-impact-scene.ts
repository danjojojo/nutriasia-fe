"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";
import { DESKTOP_MEDIA, MOBILE_MEDIA } from "./use-bento-reveal";
import { IMPACT_LAYERS, MOBILE_IMPACT_LAYERS, type Box, type ImpactLayer } from "@/components/impact/impact-layers";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const impact = (name: string) => `[data-impact="${name}"]`;

const OUT = "power3.out";

export interface ImpactMotion {
  media: string;
  layers: readonly ImpactLayer[];
  frameWidth: number; // the Figma frame is fitted to the viewport, so a wider window shows more of the track
  // Track offsets for Figma variants 2 -> 3 -> 4, in frame pixels
  trackX: readonly [number, number, number];
  coastEdge: number; // where the sea photo ends in the track
  // How far each hidden piece of copy rises into place (Figma's resting offset), in frame pixels
  headlineRise: Record<string, number>;
  headlineOnArrival: boolean; // plays once on arrival; otherwise it reveals as part of the scrub
  copyRise: { body: number; cta: number };
  hold: number; // scroll spent on the settled farm before the first pan
  pinDistance: string; // the scrubbed sequence is pinned for this many viewport heights
}

// 1440x810 stage: the farm settles in place, then the track pans past the fisherman to the coast
export const DESKTOP_IMPACT: ImpactMotion = {
  media: DESKTOP_MEDIA,
  layers: IMPACT_LAYERS,
  frameWidth: 1440,
  trackX: [0, -1063, -1747],
  coastEdge: 3439,
  headlineRise: { eyebrow: 40, "headline-1": 40, "headline-2": 69 },
  headlineOnArrival: true,
  copyRise: { body: 40, cta: 40 },
  hold: 0.4,
  pinDistance: "+=350%",
};

// 375x810 stage: the first pan reveals the headline, so it needs a longer look
export const MOBILE_IMPACT: ImpactMotion = {
  media: MOBILE_MEDIA,
  layers: MOBILE_IMPACT_LAYERS,
  frameWidth: 375,
  trackX: [-145, -744, -1346],
  coastEdge: 1938,
  headlineRise: { eyebrow: 40, headline: 40 },
  headlineOnArrival: false,
  copyRise: { body: 77, cta: 97 },
  hold: 0.8,
  pinDistance: "+=400%",
};

// Scrub timeline, in timeline seconds: settle -> hold -> pan to the fisherman -> pan to the coast
const SETTLE = 0.9;
const PAN_1 = 1.6;
const END_HOLD = 0.7; // scroll spent on the finished coast before the pin releases

// Layers rest at their variant 1 box and have a top-left origin, so a box is a translate + uniform scale from it
const toBox = (from: Box, to: Box) => ({ x: to[0] - from[0], y: to[1] - from[1], scale: to[2] / from[2] });

/**
 * Pins the "How we create responsibly" stage and scrubs: the farm settles -> the panorama pans past the
 * fisherman -> on to the coast, where the copy and call to action rise in. The headline rises in on arrival
 * (desktop) or as the first pan settles (mobile). With reduced motion the scene jumps straight to its end
 * state and nothing is pinned. The desktop and mobile layouts are separate sections, so each only builds its
 * timelines while its own media query matches.
 */
export function useImpactScene(scope: RefObject<HTMLElement | null>, motion: ImpactMotion) {
  useGSAP(
    () => {
      const section = scope.current;
      if (!section) return;

      const q = gsap.utils.selector(section);
      const el = (name: string) => q(impact(name));

      const mm = gsap.matchMedia();

      mm.add(
        {
          fullMotion: `${motion.media} and (prefers-reduced-motion: no-preference)`,
          reduceMotion: `${motion.media} and (prefers-reduced-motion: reduce)`,
        },
        (context) => {
          const reduceMotion = Boolean(context.conditions?.reduceMotion);
          const { layers, trackX, headlineRise, copyRise } = motion;

          const intro = motion.headlineOnArrival
            ? gsap.timeline({
                defaults: { ease: OUT },
                paused: reduceMotion,
                scrollTrigger: reduceMotion
                  ? undefined
                  : {
                      trigger: section,
                      start: "top 65%",
                      once: true,
                    },
              })
            : undefined;

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: reduceMotion
              ? undefined
              : {
                  trigger: el("stage")[0],
                  start: "top top",
                  end: motion.pinDistance,
                  pin: true,
                  scrub: 1,
                  anticipatePin: 1,
                  invalidateOnRefresh: true,
                },
          });

          const layerTo = (variant: 1 | 2 | 3, at: number, duration: number, ease = "none") => {
            layers.forEach(({ name, boxes }) => {
              const [from, to, previous] = [boxes[0], boxes[variant], boxes[variant - 1]];
              if (to.every((value, i) => value === previous[i])) return;
              tl.to(el(name), { ...toBox(from, to), duration, ease }, at);
            });
          };

          const pan1At = SETTLE + motion.hold;
          const coastAt = pan1At + PAN_1;
          const pan2 = (PAN_1 * (trackX[1] - trackX[2])) / (trackX[0] - trackX[1]); // same panning speed

          // 1. The farm settles back; 2. the panorama pans past the fisherman; 3. on to the coast
          layerTo(1, 0, SETTLE, "power2.inOut");
          layerTo(2, pan1At, PAN_1);
          layerTo(3, coastAt, pan2);

          // A wider window shows more of the track: stop the final pan short when it would run past the sea photo
          const coastX = () => {
            const stage = el("stage")[0];
            const fit = Math.min(stage.clientWidth / motion.frameWidth, stage.clientHeight / 810);
            return Math.max(trackX[2], stage.clientWidth / fit - motion.coastEdge);
          };
          tl.to(el("track"), { x: trackX[0], duration: SETTLE, ease: "power2.inOut" }, 0)
            .to(el("track"), { x: trackX[1], duration: PAN_1 }, pan1At)
            .to(el("track"), { x: coastX, duration: pan2 }, coastAt);

          Object.entries(headlineRise).forEach(([name, rise], index) => {
            const vars = { y: -rise, opacity: 1, duration: 0.85 };
            if (intro) intro.to(el(name), vars, index * 0.12);
            else tl.to(el(name), { ...vars, ease: OUT }, 0.3 + index * 0.1);
          });

          // 4. The copy and call to action rise in as the coast settles into view
          (["body", "cta"] as const).forEach((name, index) => {
            tl.to(
              el(name),
              { y: -copyRise[name], opacity: 1, duration: 0.8, ease: OUT },
              coastAt + pan2 * 0.4 + index * 0.12,
            );
          });
          tl.set({}, {}, tl.duration() + END_HOLD);

          if (reduceMotion) {
            tl.progress(1);
            intro?.progress(1);
          }
        },
      );

      return () => mm.revert();
    },
    { scope },
  );
}
