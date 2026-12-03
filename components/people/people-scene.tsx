"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { DESKTOP_PEOPLE, usePeopleScene } from "@/hooks/use-people-scene";
import { PeopleImage } from "./people-image";

// The 1440x880 Figma frame is scaled to the viewport width and anchored to the bottom of the section, so the
// cutouts always reach the screen edges. The textured backdrop is a separate cover layer behind it.
// Every layer rests at Figma's variant 1 (building large and centred, copy hidden, groups off-stage);
// the hook animates them to variant 2.
export function PeopleScene() {
  const scope = useRef<HTMLElement>(null);

  usePeopleScene(scope, DESKTOP_PEOPLE);

  return (
    <section
      ref={scope}
      aria-label="Who makes it happen"
      className="relative h-[calc(880px*var(--hero-width-scale))] overflow-hidden bg-brand-orange max-md:hidden"
    >
      <PeopleImage name="background.webp" />
      <div className="absolute bottom-0 left-0 h-[880px] w-[1440px] origin-bottom-left scale-(--hero-width-scale)">
        <div data-people="parallax" className="absolute top-[260.87px] left-[154.13px] h-[687.446px] w-[1119.996px]">
          <div
            data-people="building"
            className="absolute inset-0 origin-top-left [mask-image:url(/images/people/building-mask.svg)] [mask-position:-1.634px_17.131px] [mask-repeat:no-repeat] [mask-size:1131.5px_671.394px]"
          >
            <PeopleImage name="building.webp" />
          </div>
        </div>
        <div data-people="group-right" className="absolute top-[542px] left-[1402px] h-[484px] w-[554px]">
          <PeopleImage name="group-right.webp" />
        </div>
        <h2
          data-people="headline"
          className="absolute top-[139px] left-[calc(50%+0.5px)] w-[1271px] -translate-x-1/2 text-center font-recoleta text-[112px] leading-[0.87] font-semibold text-white opacity-0"
        >
          Making Masaya happen,
          <br />
          together.
        </h2>
        <p
          data-people="eyebrow"
          className="absolute top-[96px] left-[calc(50%+0.5px)] w-[715px] -translate-x-1/2 text-center text-eyebrow text-white opacity-0"
        >
          Who makes it happen
        </p>
        <p
          data-people="body"
          className="absolute top-[358px] left-[calc(50%-0.5px)] w-[665px] -translate-x-1/2 text-center text-body-lg text-white opacity-0"
        >
          Like a good meal, the best work is shared. At NutriAsia, we bring people together the way food does: with
          warmth, respect, and a happy place for everyone at the table.
        </p>
        <div data-people="group-center" className="absolute top-[851px] left-[514px] h-[430px] w-[645px]">
          <PeopleImage name="group-center.webp" />
        </div>
        <div data-people="group-left" className="absolute top-[494px] left-[-684px] h-[512px] w-[769px]">
          <PeopleImage name="group-left.webp" />
        </div>
        <div data-people="cta" className="absolute top-[491px] left-[calc(50%+21.5px)] -translate-x-1/2 opacity-0">
          <Button href="#" withArrow>
            Life at NutriAsia
          </Button>
        </div>
      </div>
    </section>
  );
}
