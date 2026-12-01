"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";
import { IMPACT_LAYERS, type Box } from "@/components/impact/impact-layers";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const impact = (name: string) => `[data-impact="${name}"]`;

const OUT = "power3.out";

// Track offsets for Figma variants 2 -> 3 -> 4, in 1440x810 frame pixels
const TRACK_X = [0, -1063, -1747];
const FRAME_WIDTH = 1440;
const COAST_RIGHT_EDGE = 3439; // where the sea photo ends in the track

// How far each hidden piece of copy rises into place (Figma's resting offset), in frame pixels
const HEADLINE_RISE = { eyebrow: 40, "headline-1": 40, "headline-2": 69 };
const BODY_RISE = 40;

// Scrub timeline, in timeline seconds: settle -> hold -> pan to the fisherman -> pan to the coast
const SETTLE = 0.9;
const HOLD = 0.4;
const PAN_1 = 1.6;
const PAN_2 = (PAN_1 * (TRACK_X[1] - TRACK_X[2])) / (TRACK_X[0] - TRACK_X[1]); // same panning speed
const END_HOLD = 0.7; // scroll spent on the finished coast before the pin releases

// The scroll-scrubbed sequence is pinned for this many viewport heights
const PIN_DISTANCE = "+=350%";

// Layers rest at their variant 1 box and have a top-left origin, so a box is a translate + uniform scale from it
const toBox = (from: Box, to: Box) => ({ x: to[0] - from[0], y: to[1] - from[1], scale: to[2] / from[2] });

/**
 * Plays as the "How we create responsibly" section arrives: the headline rises in. Then pins the stage and
 * scrubs: the farm settles -> the panorama pans past the fisherman -> on to the coast, where the copy and
 * call to action rise in. With reduced motion the scene jumps straight to its end state and nothing is pinned.
 */
export function useImpactScene(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const section = scope.current;
      if (!section) return;

      const q = gsap.utils.selector(section);
      const el = (name: string) => q(impact(name));

      const mm = gsap.matchMedia();

      mm.add(
        {
          fullMotion: "(prefers-reduced-motion: no-preference)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const reduceMotion = Boolean(context.conditions?.reduceMotion);

          const intro = gsap.timeline({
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

          Object.entries(HEADLINE_RISE).forEach(([name, rise], index) => {
            intro.to(el(name), { y: -rise, opacity: 1, duration: 0.85 }, index * 0.12);
          });

          const tl = gsap.timeline({
            defaults: { ease: "none" },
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

          const layerTo = (variant: 1 | 2 | 3, at: string | number, duration: number, ease = "none") => {
            IMPACT_LAYERS.forEach(({ name, boxes }) => {
              const [from, to, previous] = [boxes[0], boxes[variant], boxes[variant - 1]];
              if (to.every((value, i) => value === previous[i])) return;
              tl.to(el(name), { ...toBox(from, to), duration, ease }, at);
            });
          };

          // 1. The farm settles back; 2. the panorama pans past the fisherman; 3. on to the coast
          layerTo(1, 0, SETTLE, "power2.inOut");
          tl.addLabel("pan", SETTLE + HOLD).addLabel("coast", `pan+=${PAN_1}`);
          layerTo(2, "pan", PAN_1);
          layerTo(3, "coast", PAN_2);
          // The frame is fitted to the viewport, so a wider window shows more of the track: stop the pan short
          // of Figma's end when it would otherwise run past the sea photo
          const coastX = () => {
            const stage = el("stage")[0];
            const fit = Math.min(stage.clientWidth / FRAME_WIDTH, stage.clientHeight / 810);
            return Math.max(TRACK_X[2], stage.clientWidth / fit - COAST_RIGHT_EDGE);
          };
          tl.to(el("track"), { x: TRACK_X[1], duration: PAN_1 }, "pan").to(
            el("track"),
            { x: coastX, duration: PAN_2 },
            "coast",
          );

          // 4. The copy and call to action rise in as the coast settles into view
          tl.to(
            ["body", "cta"].flatMap(el),
            { y: -BODY_RISE, opacity: 1, duration: 0.8, stagger: 0.12, ease: OUT },
            `coast+=${PAN_2 * 0.4}`,
          );
          tl.set({}, {}, tl.duration() + END_HOLD);

          if (reduceMotion) {
            tl.progress(1);
            intro.progress(1);
          }
        },
      );

      return () => mm.revert();
    },
    { scope },
  );
}
