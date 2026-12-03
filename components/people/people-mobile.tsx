"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { MOBILE_PEOPLE, usePeopleScene } from "@/hooks/use-people-scene";
import { PeopleImage } from "./people-image";

// Portrait layout: the 375x820 Figma frame is scaled to the viewport width and anchored to the bottom of the
// section. The textured backdrop is a 1456px-wide layer clipped to the frame, like in the design.
// Same sequence as the desktop scene; every layer rests at Figma's variant 1 and the hook animates it to variant 2.
export function PeopleMobile() {
  const scope = useRef<HTMLElement>(null);

  usePeopleScene(scope, MOBILE_PEOPLE);

  return (
    <section
      ref={scope}
      aria-label="Who makes it happen"
      className="relative h-[calc(820px*var(--m-width-scale))] overflow-hidden bg-brand-orange md:hidden"
    >
      <div className="absolute bottom-0 left-0 h-[820px] w-[375px] origin-bottom-left scale-(--m-width-scale) overflow-clip">
        <div className="absolute top-[-1px] left-0 h-[821px] w-[1456px]">
          <PeopleImage name="background.webp" />
        </div>
        <div data-people="parallax" className="absolute top-[385.08px] left-[-187.41px] h-[438.346px] w-[714.159px]">
          <div
            data-people="building"
            className="absolute inset-0 origin-top-left [mask-image:url(/images/people/building-mask.svg)] [mask-position:-1.04px_10.924px] [mask-repeat:no-repeat] [mask-size:721.494px_428.111px]"
          >
            <PeopleImage name="building.webp" />
          </div>
        </div>
        <h2
          data-people="headline"
          className="absolute top-[138px] left-1/2 w-[343px] -translate-x-1/2 text-center font-recoleta text-[52px] leading-[0.987] font-medium text-white opacity-0"
        >
          Making Masaya happen, together.
        </h2>
        <p
          data-people="eyebrow"
          className="absolute top-[96px] left-1/2 w-[343px] -translate-x-1/2 text-center text-eyebrow text-white opacity-0"
        >
          Who makes it happen
        </p>
        <p
          data-people="body"
          className="absolute top-[368px] left-1/2 w-[343px] -translate-x-1/2 text-center font-switzer text-[16px] leading-[1.2] text-white opacity-0"
        >
          Like a good meal, the best work is shared. At NutriAsia, we bring people together the way food does: with
          warmth, respect, and a happy place for everyone at the table.
        </p>
        <div data-people="cta" className="absolute top-[470px] left-[calc(50%-0.5px)] -translate-x-1/2 opacity-0">
          <Button href="#" withArrow>
            Life at NutriAsia
          </Button>
        </div>
        <div data-people="group-right" className="absolute top-[635px] left-[362.68px] h-[190.769px] w-[218.469px]">
          <PeopleImage name="group-right.webp" />
        </div>
        <div data-people="group-center" className="absolute top-[824px] left-[76px] h-[169.538px] w-[254.275px]">
          <PeopleImage name="group-center.webp" />
        </div>
        <div data-people="group-left" className="absolute top-[618px] left-[-272px] h-[201.888px] w-[303.129px]">
          <PeopleImage name="group-left.webp" />
        </div>
      </div>
    </section>
  );
}
