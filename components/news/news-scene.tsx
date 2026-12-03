"use client";

import { useRef } from "react";
import { useNewsScene } from "@/hooks/use-news-scene";
import { ARTICLES } from "./news-articles";
import { NewsCard } from "./news-card";
import { NewsImage } from "./news-image";

// Left edge of each card in the 1440px frame
const CARD_LEFTS = [43, 385.68, 728.37, 1071.05];

// The 1440x810 Figma frame is scaled to the viewport width. Every animated layer is hidden at rest and the
// hook plays them into Figma's final variant.
export function NewsScene() {
  const scope = useRef<HTMLElement>(null);

  useNewsScene(scope);

  return (
    <section
      ref={scope}
      aria-label="What and how we keep creating"
      className="relative h-[calc(810px*var(--hero-width-scale))] overflow-hidden bg-brand-cream max-md:hidden"
    >
      <div className="absolute top-0 left-0 h-[810px] w-[1440px] origin-top-left scale-(--hero-width-scale)">
        <div
          data-news="bulb"
          className="absolute top-[27px] left-[-93px] flex h-[306.733px] w-[304.386px] items-center justify-center opacity-0"
        >
          <div className="relative h-[231.392px] w-[226.362px] flex-none rotate-[25.74deg] overflow-hidden">
            <div className="absolute top-[-43.81%] left-0 h-[199.03%] w-[114.44%]">
              <NewsImage name="lightbulb.webp" className="object-fill" />
            </div>
          </div>
        </div>
        <p
          data-news="header-item"
          className="absolute top-[63px] left-[calc(50%+0.5px)] w-[715px] -translate-x-1/2 text-center text-eyebrow text-[#ff7a00] opacity-0"
        >
          What and how we keep creating
        </p>
        <h2
          data-news="header-item"
          className="absolute top-[105px] left-[calc(50%-0.3px)] w-[1381px] -translate-x-1/2 text-center font-recoleta text-[96px] leading-[1.2] font-semibold text-[#007833] opacity-0"
        >
          Always Cooking Up
          <br />
          Something New
        </h2>
        {ARTICLES.map((article, index) => (
          <article
            key={article.photo}
            data-news="card"
            style={{ left: CARD_LEFTS[index] }}
            className="absolute top-[387px] h-[322.884px] w-[326.682px] opacity-0"
          >
            <NewsCard {...article} />
          </article>
        ))}
      </div>
    </section>
  );
}
