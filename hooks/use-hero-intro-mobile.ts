"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useRef, type RefObject } from "react";
import { MOBILE_QUERY } from "@/lib/breakpoints";

gsap.registerPlugin(useGSAP);

const hero = (name: string) => `[data-hero="${name}"]`;

const OUT = "power3.out";
const IN_OUT = "power3.inOut";

// Cue points (seconds) of the portrait intro. The shutter closes slowly, then holds before the swap.
const CUE = {
  bayong: 0.7,
  exit: 1.8,
  cooking: 1.9,
  capizClose: 3.8,
  sceneSwap: 5.7,
  heroReveal: 6.2,
} as const;

const CAPIZ_CLOSE_DURATION = 1.7;
// Each big shutter starts this far outside its closed position and retreats by CAPIZ_OPEN_OFFSET when opened.
const CAPIZ_START_OFFSET = 200;
const CAPIZ_OPEN_OFFSET = 192;
const STEAM_TILE_HEIGHT = 868;

const SCENE_LAYERS = [
  "weave",
  "adobo",
  "suka",
  "stall-left",
  "stall-right",
  "taste",
  "bayong-float",
  "spatula",
  "splash",
] as const;

// Revealed with autoAlpha (opacity is already at its resting value)
const HERO_LAYERS = ["hero-bg", "cloth-right", "cloth-left", "capiz-left-v2", "capiz-right-v2", "family"] as const;
// Revealed by visibility only: their opacity is animated from 0
const FADE_IN_LAYERS = ["paper", "headline", "cta"] as const;

const CAPIZ_PANELS = ["capiz-left", "capiz-right"] as const;

/**
 * Portrait intro: splash -> market bayong -> cooking -> capiz shutter close -> hero reveal.
 * Offsets are relative to each layer's resting (CSS) position, taken from the mobile Figma frames.
 * `onComplete` fires once the hero has settled (or immediately when reduced motion is preferred);
 * when the intro already played (e.g. a rotation switched layouts) the final state is applied instantly.
 */
export function useHeroIntroMobile(
  scope: RefObject<HTMLElement | null>,
  onComplete: () => void,
  introPlayed: RefObject<boolean>,
) {
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useGSAP(
    () => {
      const q = gsap.utils.selector(scope);
      const el = (name: string) => q(hero(name))[0];
      const all = (names: readonly string[]) => names.map(el);
      const steamWindows = q("[data-steam]") as HTMLElement[];

      const setInitialStates = () => {
        gsap.set(all(SCENE_LAYERS), { autoAlpha: 1 });
        gsap.set(el("weave"), { opacity: 0 });
        gsap.set(el("logo"), { scale: 0.96 });

        gsap.set(el("bayong"), { x: 569.36, y: 580.77, rotation: 14.95 });
        gsap.set(el("stall-left"), { x: -184, y: 352 });
        gsap.set(el("stall-right"), { x: 104, y: 352 });

        gsap.set(el("adobo"), { x: -19.01, y: 255.83, scale: 0.8634, rotation: -61.71 });
        gsap.set(el("suka"), { x: 271.99, y: -88, rotation: 16.99 });
        gsap.set(el("spatula"), { x: -262.25, y: -139.25, rotation: 132.98, scaleY: -1 });
        gsap.set(el("splash"), { x: -16.29, y: 323, scale: 0.8463 });
        gsap.set(el("taste"), { opacity: 0, y: 40, scale: 0.95 });

        // Panels stay hidden and fully outside the 375px stage until the shutter starts closing
        gsap.set(el("capiz-left"), { x: -CAPIZ_START_OFFSET });
        gsap.set(el("capiz-right"), { x: CAPIZ_START_OFFSET });

        // Hero layers are staged under the closed shutter; each cloth is one rigid group
        gsap.set(el("cloth-right"), { x: 191.1, y: 325, rotation: -30 });
        gsap.set(el("cloth-left"), { x: 4.8, y: 474.3, rotation: 30 });
        gsap.set(el("capiz-left-v2"), { x: -46.45, y: 252.73, rotation: -86.94 });
        gsap.set(el("capiz-right-v2"), { x: 50.64, y: 251.68, rotation: 85.94 });
        gsap.set(el("paper"), { opacity: 0 });
        gsap.set(el("family"), { y: 144 });
        gsap.set(el("headline"), { y: 40, opacity: 0 });
        gsap.set(el("cta"), { y: 40, opacity: 0 });
        gsap.set(el("nav"), { y: -96, opacity: 0 });
      };

      const buildTimeline = () => {
        const tl = gsap.timeline({
          defaults: { ease: OUT },
          onComplete: () => onCompleteRef.current(),
        });

        // 1. Splash: logo settles, then spins away counter-clockwise
        tl.to(el("logo"), { scale: 1, duration: 0.4, ease: "power2.out" }, 0).to(
          el("logo"),
          { rotation: -165, opacity: 0, duration: 0.3, ease: "power2.in" },
          0.4,
        );

        // 2. Market: bayong rises, stalls slide in, then a short idle float
        tl.addLabel("bayong", CUE.bayong)
          .to(el("weave"), { opacity: 0.3, duration: 0.6, ease: "power1.out" }, "bayong")
          .to(el("bayong"), { x: 0, y: 0, rotation: 0, duration: 0.8 }, "bayong")
          .to([el("stall-left"), el("stall-right")], { x: 0, y: 0, duration: 0.8 }, "bayong+=0.05")
          .to(
            el("bayong-float"),
            { y: -8, duration: 0.15, ease: "sine.inOut", yoyo: true, repeat: 1 },
            "bayong+=0.8",
          );

        // Unlike desktop, the hand lifts the bayong up and out through the top edge
        tl.addLabel("exit", CUE.exit)
          .to(el("bayong"), { x: 951.4, y: -795.66, rotation: 26.44, duration: 0.8, ease: "power2.in" }, "exit")
          .to(el("stall-left"), { x: -192, duration: 0.8, ease: IN_OUT }, "exit")
          .to(el("stall-right"), { x: 120, duration: 0.8, ease: IN_OUT }, "exit");

        // 3. Cooking: pot, ladle, vinegar pour and heading arrive
        tl.addLabel("cooking", CUE.cooking)
          .to(el("adobo"), { x: 0, y: 0, scale: 1, rotation: -7.13, duration: 0.9 }, "cooking")
          .to(el("suka"), { x: 0, y: 0, rotation: 0, duration: 0.9 }, "cooking+=0.1")
          .to(el("spatula"), { x: 0, y: 0, rotation: 157.19, duration: 0.9 }, "cooking+=0.1")
          .to(el("splash"), { x: 0, y: 0, scale: 1, duration: 0.7 }, "cooking+=0.2")
          .to(el("taste"), { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power2.out" }, "cooking+=0.2")
          .to(
            [el("suka-float"), el("spatula-float")],
            { y: -3, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 1 },
            "cooking+=0.9",
          );

        // 4. Capiz shutter closes over the cooking scene, then the hero mounts underneath
        tl.addLabel("capizClose", CUE.capizClose)
          .set(all(CAPIZ_PANELS), { autoAlpha: 1 }, "capizClose")
          .to(all(CAPIZ_PANELS), { x: 0, duration: CAPIZ_CLOSE_DURATION, ease: "power2.inOut" }, "capizClose")
          .set(all(SCENE_LAYERS), { autoAlpha: 0 }, CUE.sceneSwap)
          .set(el("logo"), { autoAlpha: 0 }, CUE.sceneSwap)
          .set(all(HERO_LAYERS), { autoAlpha: 1 }, CUE.sceneSwap)
          .set(all(FADE_IN_LAYERS), { visibility: "visible" }, CUE.sceneSwap);

        // 5. Hero reveal: shutter opens to the edges, tilted panels swing up, copy and family slide in
        tl.addLabel("heroReveal", CUE.heroReveal)
          .to(el("capiz-left"), { x: -CAPIZ_OPEN_OFFSET, duration: 1.3, ease: IN_OUT }, "heroReveal")
          .to(el("capiz-right"), { x: CAPIZ_OPEN_OFFSET, duration: 1.3, ease: IN_OUT }, "heroReveal")
          .to(el("capiz-left-v2"), { x: 0, y: 0, rotation: -15.92, duration: 1.3, ease: IN_OUT }, "heroReveal")
          .to(el("capiz-right-v2"), { x: 0, y: 0, rotation: 15, duration: 1.3, ease: IN_OUT }, "heroReveal")
          .to([el("cloth-right"), el("cloth-left")], { x: 0, y: 0, rotation: 0, duration: 1.3 }, "heroReveal+=0.1")
          .to(el("paper"), { opacity: 0.5, duration: 1, ease: "power1.out" }, "heroReveal+=0.2")
          .to(el("family"), { y: 0, duration: 1 }, "heroReveal+=0.4")
          .to(el("headline"), { y: 0, opacity: 1, duration: 0.8 }, "heroReveal+=0.5")
          .to(el("cta"), { y: 0, opacity: 1, duration: 0.7 }, "heroReveal+=0.8")
          .to(el("nav"), { autoAlpha: 1, y: 0, duration: 0.6 }, "heroReveal+=1");

        // Ambient loops that live outside the sequence
        const splashLoop = gsap.fromTo(
          el("splash-float"),
          { scale: 1, rotation: -2 },
          { scale: 1.05, rotation: 2, duration: 0.7, ease: "sine.inOut", yoyo: true, repeat: -1 },
        );
        tl.call(() => {
          splashLoop.kill();
        }, undefined, CUE.sceneSwap);

        steamWindows.forEach((steam, index) => {
          const offset = Number(steam.dataset.steamOffset);
          gsap
            .to(steam, {
              "--steam-y": `${offset - STEAM_TILE_HEIGHT}px`,
              duration: 7 + index * 1.5,
              ease: "none",
              repeat: -1,
            })
            .progress(index * 0.3);
        });

        return tl;
      };

      const mm = gsap.matchMedia(scope.current ?? undefined);
      mm.add(
        {
          reduceMotion: `${MOBILE_QUERY} and (prefers-reduced-motion: reduce)`,
          fullMotion: `${MOBILE_QUERY} and (prefers-reduced-motion: no-preference)`,
        },
        (context) => {
          setInitialStates();
          const timeline = buildTimeline();

          if (context.conditions?.reduceMotion) {
            timeline.progress(1, true);
            gsap.killTweensOf([...steamWindows, el("splash-float")]);
            onCompleteRef.current();
          } else if (introPlayed.current) {
            timeline.progress(1, true);
            gsap.killTweensOf(el("splash-float"));
          }
        },
      );

      return () => mm.revert();
    },
    { scope },
  );
}
