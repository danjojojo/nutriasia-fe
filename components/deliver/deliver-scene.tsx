"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { DESKTOP_DELIVER, useDeliverScene } from "@/hooks/use-deliver-scene";
import { DeliverImage } from "./deliver-image";
import { ExportRoutes } from "./export-routes";

// The banig photo is mirrored outwards so the red panel can run past the 1440x810 frame seamlessly
const BANIG_TILES = [
  "top-0 left-[940px]",
  "top-0 left-[2559px] -scale-x-100",
  "top-[-810px] left-[940px] -scale-y-100",
  "top-[-810px] left-[2559px] -scale-100",
];

// The 1440x810 Figma frame is fitted to the viewport and anchored to its bottom, so the chefs, bottles and
// truck are never cropped; the cream / red panels run on past the frame to fill any extra width or height.
// The stage is pinned while a 2559px-wide track pans under it: the cream "Bringing our brands to more table"
// panel slides away to the red export-map panel. The hand and its delivery truck sit outside the track and
// start off-stage on the left (Figma variant 1). The chef outline and hand dither are the Figma shader
// effects, pre-rendered into the images: they are static, and running them live re-rendered the GPU
// passes on every scrolled frame.
export function DeliverScene() {
  const scope = useRef<HTMLElement>(null);

  useDeliverScene(scope, DESKTOP_DELIVER);

  return (
    <section ref={scope} aria-label="How we deliver at scale" className="relative overflow-hidden bg-brand-cream max-md:hidden">
      <div data-deliver="stage" className="relative h-svh overflow-hidden">
        <div className="absolute bottom-0 left-1/2 h-[810px] w-[1440px] origin-bottom -translate-x-1/2 scale-(--deliver-scale)">
          <div data-deliver="track" className="absolute top-0 left-0 h-[810px] w-[2559px]">
            <div className="absolute top-[-3000px] left-[-3000px] h-[3810px] w-[3940px] bg-brand-cream" />
            <div className="absolute top-[-3000px] left-[940px] h-[3810px] w-[4619px] bg-[#c42a20]" />
            {BANIG_TILES.map((position) => (
              <div key={position} className={`absolute h-[810px] w-[1619px] ${position}`}>
                <DeliverImage name="banig-red.webp" />
              </div>
            ))}
            <div className="absolute top-[231px] left-[680px] h-[732px] w-[2245px]">
              <div className="absolute inset-[-0.59%_0_-1.68%_0]">
                <DeliverImage name="world-map.webp" className="object-fill" />
              </div>
            </div>
            <ExportRoutes />
            <p className="absolute top-[92px] left-[70px] w-[715px] text-eyebrow text-[#ff7a00]">
              How we deliver at scale
            </p>
            <h2 className="absolute top-[130px] left-[70px] w-[785px] text-heading text-[#007833]">
              Bringing our brands to more table
            </h2>
            <p className="absolute top-[121px] left-[1750px] w-[665px] text-body-lg text-white">
              Behind every brand is a team dedicated to bringing trusted NutriAsia flavors to more people. Through our
              Foodservice and Exports businesses, we partner with restaurants, food entrepreneurs, and distributors to
              bring our brands to kitchens and dining tables across the Philippines and around the world.
            </p>
            <div className="absolute top-[343px] left-[1750px] flex items-start gap-6">
              <Button href="#" withArrow>
                Explore food service
              </Button>
              <Button href="#" withArrow>
                Explore export operations
              </Button>
            </div>
            <div
              data-deliver="hub-pulse"
              className="absolute top-[598px] left-[1890px] size-[68px] rounded-full border-2 border-white opacity-0"
            />
            <div className="absolute top-[598px] left-[1890px] size-[68px] overflow-clip rounded-full bg-white">
              <div className="absolute inset-y-[18.97%] left-1/2 aspect-[325/307] -translate-x-1/2">
                <div className="absolute inset-x-0 top-[-0.34%] h-[100.69%]">
                  <DeliverImage name="hub-logo.webp" className="object-fill" />
                </div>
              </div>
            </div>
            <div className="absolute top-[-115px] left-[629px] h-[939px] w-[1017px]">
              <DeliverImage name="chefs-outlined.webp" className="object-fill" />
            </div>
          </div>
          <div
            data-deliver="hand"
            className="absolute top-[-310px] left-[-1747px] flex h-[900px] w-[1200px] items-center justify-center"
          >
            <div className="relative h-[1200px] w-[900px] flex-none -rotate-90 -scale-y-100">
              <DeliverImage name="hand-dithered.webp" />
            </div>
          </div>
          <div data-deliver="truck" className="absolute top-[369px] left-[-856px] h-[295px] w-[443px]">
            <DeliverImage name="truck.webp" />
          </div>
        </div>
      </div>
    </section>
  );
}
