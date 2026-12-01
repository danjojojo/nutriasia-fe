"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const deliver = (name: string) => `[data-deliver="${name}"]`;

const OUT = "power2.out";
const IN = "power2.in";

// Offsets from the layers' resting (CSS) positions, i.e. off-stage on the left (Figma variant 1 shifted
// OFFSTAGE_EXTRA further left, so nothing peeks in on windows wider than the 16:9 frame), to the Figma
// variants, in 1440x810 stage pixels.
// Variant 1 -> 2: the hand carries the truck in; 2 -> 3: the hand lets go and backs all the way out
// (Figma's variant 3 leaves a sliver of it on stage, so it returns to its off-stage start instead).
const OFFSTAGE_EXTRA = 400;
const CARRY_IN = { x: 750 + OFFSTAGE_EXTRA, y: 224 };
const HAND_OUT = { x: 0, y: 0 };
// Variant 3 -> 4: the track (2559px wide) pans left by its overflow past the 1440px stage
const TRACK_PAN_X = -1119;

const TRUCK_BOB_PX = 3;
const TRUCK_BOB_SECONDS = 0.11;
const TRUCK_BOB_REPEATS = 19; // an even number of legs, so the truck settles back on its mark
const ROUTE_STAGGER = 0.08;
const ROUTES_HOLD = 1.2; // scroll spent on the finished map before the pin releases

// The scroll-scrubbed sequence is pinned for this many viewport heights
const PIN_DISTANCE = "+=300%";

/**
 * Pins the "How we deliver at scale" stage and plays: the hand places the delivery truck -> the
 * track pans from the chefs' panel to the export map while the truck stays put, so it reads as
 * driving across -> the shipping routes draw out from the Philippines hub, which then pulses.
 * With reduced motion the scene jumps straight to its end state and nothing is pinned.
 */
export function useDeliverScene(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const section = scope.current;
      if (!section) return;

      const q = gsap.utils.selector(section);
      const el = (name: string) => q(deliver(name));

      const mm = gsap.matchMedia();

      mm.add(
        {
          fullMotion: "(prefers-reduced-motion: no-preference)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const reduceMotion = Boolean(context.conditions?.reduceMotion);

          // Ambient pulse on the hub, running only once everything has settled
          const pulse = reduceMotion
            ? undefined
            : gsap.fromTo(
                el("hub-pulse"),
                { scale: 1, opacity: 0.7 },
                {
                  scale: 2.2,
                  opacity: 0,
                  duration: 1.8,
                  ease: "power1.out",
                  repeat: -1,
                  paused: true,
                  immediateRender: false,
                },
              );
          let pulseFrom = 1;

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
                  onUpdate: (self) => pulse?.paused(self.progress < pulseFrom),
                },
          });

          // 1. The hand brings the truck in and sets it down; 2. it lets go and backs out
          tl.to([el("hand"), el("truck")], { ...CARRY_IN, duration: 1.2 }, 0).to(
            el("hand"),
            { ...HAND_OUT, duration: 0.9, ease: IN },
            1.4,
          );

          // 3. The track pans to the export map; the truck bobs on its mark as the scenery rolls past
          tl.addLabel("pan", 2.5)
            .to(el("track"), { x: TRACK_PAN_X, duration: 2.2, ease: "none" }, "pan")
            .to(
              el("truck"),
              {
                y: CARRY_IN.y - TRUCK_BOB_PX,
                duration: TRUCK_BOB_SECONDS,
                repeat: TRUCK_BOB_REPEATS,
                yoyo: true,
                ease: "sine.inOut",
              },
              "pan",
            );

          // 4. Shipping routes draw out from the hub, then the scene holds
          tl.fromTo(
            el("route"),
            { "--reveal": "0%" },
            { "--reveal": "100%", duration: 1, stagger: ROUTE_STAGGER, ease: OUT },
            "pan+=1.6",
          );
          const routesEnd = tl.duration();
          tl.set({}, {}, routesEnd + ROUTES_HOLD);

          if (reduceMotion) {
            tl.progress(1);
            return;
          }

          pulseFrom = routesEnd / tl.duration();
        },
      );

      return () => mm.revert();
    },
    { scope },
  );
}
