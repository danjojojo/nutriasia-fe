"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { MOBILE_DELIVER, useDeliverScene } from "@/hooks/use-deliver-scene";
import { DeliverImage } from "./deliver-image";
import { ExportRoutes } from "./export-routes";

// The banig photo is mirrored upwards so the red panel can run past the 810px frame on taller screens
const BANIG_TILES = ["top-0 left-[282px]", "top-[-810px] left-[282px] -scale-y-100"];

// Portrait layout: the 375x810 Figma frame is fitted to the viewport and anchored to its bottom, so the chefs,
// bottles and truck are never cropped; the cream / red panels run on past the frame to fill any extra space.
// Same sequence as the desktop stage (hand places the truck, the track pans to the export map), on a 604px pan.
// The map, routes and hub reuse the desktop artwork and coordinates, shifted 1116px left, and are clipped to
// the red panel's 1682px container like in the design.
export function DeliverMobile() {
  const scope = useRef<HTMLElement>(null);

  useDeliverScene(scope, MOBILE_DELIVER);

  return (
    <section ref={scope} aria-label="How we deliver at scale" className="relative overflow-hidden bg-brand-cream md:hidden">
      <div data-deliver="stage" className="relative h-svh overflow-hidden">
        <div className="absolute bottom-0 left-1/2 h-[810px] w-[375px] origin-bottom -translate-x-1/2 scale-(--deliver-m-scale)">
          <div data-deliver="track" className="absolute top-0 left-0 h-[810px] w-[1967px]">
            <div className="absolute top-[-3000px] left-[-3000px] h-[3810px] w-[3282px] bg-brand-cream" />
            <div className="absolute top-[-3000px] left-[282px] h-[3810px] w-[4000px] bg-[#c42a20]" />
            {BANIG_TILES.map((position) => (
              <div key={position} className={`absolute h-[810px] w-[1619px] ${position}`}>
                <DeliverImage name="banig-red.webp" />
              </div>
            ))}
            <div className="absolute top-0 left-[285px] h-[810px] w-[1682px] overflow-clip">
              <div className="absolute top-0 left-[-1401px]">
                <div className="absolute top-[231px] left-[680px] h-[732px] w-[2245px]">
                  <div className="absolute inset-[-0.59%_0_-1.68%_0]">
                    <DeliverImage name="world-map.webp" className="object-fill" />
                  </div>
                </div>
                <ExportRoutes />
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
              </div>
              <p className="absolute top-[40px] left-[341px] w-[343px] font-switzer text-[16px] leading-[1.2] text-white">
                Behind every brand is a team dedicated to bringing trusted NutriAsia flavors to more people. Through
                our Foodservice and Exports businesses, we partner with restaurants, food entrepreneurs, and
                distributors to bring our brands to kitchens and dining tables across the Philippines and around the
                world.
              </p>
              <div className="absolute top-[203px] left-[341px] flex flex-col items-start gap-6">
                <Button href="#" withArrow>
                  Food service
                </Button>
                <Button href="#" withArrow>
                  Export operations
                </Button>
              </div>
            </div>
            <p className="absolute top-[47px] left-4 w-[266px] text-eyebrow whitespace-nowrap text-[#ff7a00]">
              How we deliver at scale
            </p>
            <h2 className="absolute top-[98px] left-4 w-[266px] font-recoleta text-[52px] leading-[0.987] font-semibold text-[#007833]">
              Bringing our brands to more table
            </h2>
            <div className="absolute top-[326px] left-[-22px] h-[497px] w-[538px]">
              <DeliverImage name="chefs-outlined.webp" className="object-fill" />
            </div>
          </div>
          <div
            data-deliver="hand"
            className="absolute top-[38px] left-[-1108px] flex h-[483.733px] w-[644.978px] items-center justify-center"
          >
            <div className="relative h-[644.978px] w-[483.733px] flex-none -rotate-90 -scale-y-100">
              <DeliverImage name="hand-dithered.webp" />
            </div>
          </div>
          <div data-deliver="truck" className="absolute top-[402.91px] left-[-629.05px] h-[158.594px] w-[238.049px]">
            <DeliverImage name="truck.webp" />
          </div>
        </div>
      </div>
    </section>
  );
}
