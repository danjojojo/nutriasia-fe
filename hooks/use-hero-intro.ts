"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useRef, type RefObject } from "react";
import { DESKTOP_QUERY } from "@/lib/breakpoints";

gsap.registerPlugin(useGSAP);

const hero = (name: string) => `[data-hero="${name}"]`;

const OUT = "power3.out";
const IN_OUT = "power3.inOut";

// Cue points (seconds) of the intro. The capiz shutter closes slowly, then holds before the swap.
const CUE = {
  bayong: 0.8,
  cooking: 2.6,
  capizClose: 4.8,
  sceneSwap: 6.5,
  heroReveal: 7.0,
} as const;

const CAPIZ_CLOSE_DURATION = 1.7;

// Capiz panels are drawn larger than the 915px artwork so the closed shutter never leaves a gap at the stage edges.
const CAPIZ_COVER_SCALE = 1.1;
const CAPIZ_INNER_SCALE = 0.6946;
// The enlarged outer panels need this much travel to clear the 1440px stage completely.
const CAPIZ_OUTER_OFFSET = 400;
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

const HERO_LAYERS = ["hero-bg", "paper", "cloths", "headline", "family", "cta"] as const;

const CAPIZ_PANELS = ["capiz-left", "capiz-left-2", "capiz-right", "capiz-right-2"] as const;

/**
 * Master intro: splash -> market bayong -> cooking -> capiz shutter close -> hero reveal.
 * Positions are relative to each layer's resting (CSS) position, taken from the Figma frames.
 * `onComplete` fires once the hero has settled (or immediately when reduced motion is preferred).
 */
export function useHeroIntro(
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
      const all = (names: readonly string[]) => names.map((name) => q(hero(name))[0]);
      const el = (name: string) => q(hero(name))[0];
      const clothTiles = q("[data-cloth-tile]") as HTMLElement[];
      const steamWindows = q("[data-steam]") as HTMLElement[];

      const setInitialStates = () => {
        gsap.set(all(SCENE_LAYERS), { autoAlpha: 1 });
        gsap.set(el("weave"), { opacity: 0 });
        gsap.set(el("logo"), { scale: 0.95 });

        gsap.set(el("bayong"), { x: 304.83, y: 1036, rotation: 13.71 });
        gsap.set(el("hand"), { x: -78.67, y: -103.41, rotation: -0.16 });
        gsap.set(el("stall-left"), { x: -301 });
        gsap.set(el("stall-right"), { x: 232 });

        gsap.set(el("adobo"), { y: 264, scale: 0.735, rotation: -45 });
        gsap.set(el("suka"), { x: 851.9, y: -354.85, rotation: 30 });
        gsap.set(el("spatula"), { x: -700.44, y: -112, rotation: 134.76, scaleY: -1 });
        gsap.set(el("splash"), { x: -0.5, y: 272, scale: 0.805 });
        gsap.set(el("taste"), { opacity: 0, y: 74, scale: 0.96 });

        // Panels stay hidden and fully outside the 1440px stage until the shutter starts closing
        gsap.set(el("capiz-left-2"), { x: -CAPIZ_OUTER_OFFSET, scale: CAPIZ_COVER_SCALE });
        gsap.set(el("capiz-left"), { x: -1000, scale: CAPIZ_COVER_SCALE });
        gsap.set(el("capiz-right"), {
          x: 1000,
          rotation: 180,
          scaleX: CAPIZ_COVER_SCALE,
          scaleY: -CAPIZ_COVER_SCALE,
        });
        gsap.set(el("capiz-right-2"), {
          x: CAPIZ_OUTER_OFFSET,
          rotation: 180,
          scaleX: CAPIZ_COVER_SCALE,
          scaleY: -CAPIZ_COVER_SCALE,
        });

        clothTiles.forEach((tile) => {
          gsap.set(tile, {
            x: Number(tile.dataset.fromX),
            y: Number(tile.dataset.fromY),
            rotation: Number(tile.dataset.fromRotation),
            scaleY: tile.dataset.flipped === undefined ? 1 : -1,
          });
        });
        gsap.set(el("paper"), { opacity: 0 });
        gsap.set(el("headline"), { y: 40 });
        gsap.set(el("family"), { y: 447 });
        gsap.set(el("cta"), { y: 40, opacity: 0 });
        gsap.set(el("nav"), { opacity: 0 });
      };

      const buildTimeline = () => {
        const tl = gsap.timeline({
          defaults: { ease: OUT },
          onComplete: () => onCompleteRef.current(),
        });

        // 1. Splash: logo settles, then spins away
        tl.to(el("logo"), { scale: 1, duration: 0.4, ease: "power2.out" }, 0).to(
          el("logo"),
          { x: 9, scale: 0.088, rotation: 165, opacity: 0, duration: 0.3, ease: "power2.in" },
          0.5,
        );

        // 2. Market: bayong rises, stalls slide in, then it idles
        tl.addLabel("bayong", CUE.bayong)
          .to(el("weave"), { opacity: 0.3, duration: 0.7, ease: "power1.out" }, "bayong")
          .to(el("bayong"), { x: 0, y: 0, rotation: 0, duration: 0.9 }, "bayong")
          .to(el("hand"), { x: 0, y: 0, duration: 0.9 }, "bayong+=0.1")
          .to([el("stall-left"), el("stall-right")], { x: 0, duration: 0.9 }, "bayong+=0.05")
          .to(
            el("bayong-float"),
            { y: -14, duration: 0.45, ease: "sine.inOut", yoyo: true, repeat: 1 },
            "bayong+=0.9",
          );

        // 3. Cooking: the hand lifts the bayong away while the pot, arms and heading arrive
        tl.addLabel("cooking", CUE.cooking)
          .to(el("bayong"), { x: 191.32, y: -1444.16, rotation: 21.14, duration: 0.9, ease: IN_OUT }, "cooking")
          .to(el("hand"), { x: -125.54, y: -139.79, duration: 0.9, ease: IN_OUT }, "cooking")
          .to(el("stall-left"), { x: -393.5, y: -111.5, scale: 1.277, duration: 0.9, ease: IN_OUT }, "cooking")
          .to(el("stall-right"), { x: 287, y: -138.5, scale: 1.345, duration: 0.9, ease: IN_OUT }, "cooking")
          .to(el("adobo"), { y: 0, scale: 1, rotation: -7.13, duration: 0.9 }, "cooking+=0.1")
          .to(el("suka"), { x: 0, y: 0, rotation: 0, duration: 0.9 }, "cooking+=0.2")
          .to(el("spatula"), { x: 0, y: 0, rotation: 157.19, duration: 0.9 }, "cooking+=0.2")
          .to(el("splash"), { x: 0, y: 0, scale: 1, duration: 0.7 }, "cooking+=0.3")
          .to(el("taste"), { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power2.out" }, "cooking+=0.4")
          .to(
            [el("suka-float"), el("spatula-float")],
            { y: -4, duration: 0.65, ease: "sine.inOut", yoyo: true, repeat: 1 },
            "cooking+=0.9",
          );

        // 4. Capiz shutter closes over the cooking scene, then the hero mounts underneath
        tl.addLabel("capizClose", CUE.capizClose)
          .set(all(CAPIZ_PANELS), { autoAlpha: 1 }, "capizClose")
          .to([el("capiz-left"), el("capiz-left-2"), el("capiz-right"), el("capiz-right-2")], {
            x: 0,
            duration: CAPIZ_CLOSE_DURATION,
            ease: "power2.inOut",
          }, "capizClose")
          .set(all(SCENE_LAYERS), { autoAlpha: 0 }, CUE.sceneSwap)
          .set(el("logo"), { autoAlpha: 0 }, CUE.sceneSwap)
          .set(all(HERO_LAYERS), { autoAlpha: 1 }, CUE.sceneSwap)
          .set(el("cta"), { opacity: 0 }, CUE.sceneSwap)
          .set(el("paper"), { opacity: 0 }, CUE.sceneSwap);

        // 5. Hero reveal: shutter swings open to frame the family, cloths and copy slide in
        tl.addLabel("heroReveal", CUE.heroReveal)
          .to(el("capiz-left-2"), { x: -CAPIZ_OUTER_OFFSET, duration: 1.3, ease: IN_OUT }, "heroReveal")
          .to(el("capiz-right-2"), { x: CAPIZ_OUTER_OFFSET, duration: 1.3, ease: IN_OUT }, "heroReveal")
          .to(
            el("capiz-left"),
            { x: -500.66, y: 90.97, rotation: -13.21, scale: CAPIZ_INNER_SCALE, duration: 1.3, ease: IN_OUT },
            "heroReveal",
          )
          .to(
            el("capiz-right"),
            {
              x: 500.34,
              y: 102,
              rotation: 193.21,
              scaleX: CAPIZ_INNER_SCALE,
              scaleY: -CAPIZ_INNER_SCALE,
              duration: 1.3,
              ease: IN_OUT,
            },
            "heroReveal",
          )
          .to(el("paper"), { opacity: 0.5, duration: 1, ease: "power1.out" }, "heroReveal+=0.2")
          .to(el("headline"), { y: 0, duration: 0.9 }, "heroReveal+=0.3")
          .to(el("family"), { y: 0, duration: 1 }, "heroReveal+=0.6")
          .to(el("cta"), { y: 0, opacity: 1, duration: 0.6 }, "heroReveal+=1")
          .to(el("nav"), { autoAlpha: 1, duration: 0.6 }, "heroReveal+=1.2");

        clothTiles.forEach((tile, index) => {
          tl.to(
            tile,
            { x: 0, y: 0, rotation: Number(tile.dataset.toRotation), duration: 1.2 },
            `heroReveal+=${0.1 + index * 0.04}`,
          );
        });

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
          reduceMotion: `${DESKTOP_QUERY} and (prefers-reduced-motion: reduce)`,
          fullMotion: `${DESKTOP_QUERY} and (prefers-reduced-motion: no-preference)`,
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
