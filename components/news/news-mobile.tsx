"use client";

import { useRef, useState } from "react";
import { useNewsScene } from "@/hooks/use-news-scene";
import { ARTICLES } from "./news-articles";
import { NewsCard } from "./news-card";
import { NewsImage } from "./news-image";

// Distance between two card left edges in the carousel: a card plus the gap
const CARD_STEP = 326.682 + 8;

// Portrait layout: the 375x722 Figma frame is scaled to the viewport width. The cards sit in a swipeable
// scroll-snap carousel, one per view, with dots that follow it. The header, lightbulb and cards play the same
// entrance as the desktop scene.
export function NewsMobile() {
  const scope = useRef<HTMLElement>(null);
  const carousel = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useNewsScene(scope);

  const onScroll = () => {
    const track = carousel.current;
    if (!track) return;
    setActive(Math.min(ARTICLES.length - 1, Math.max(0, Math.round(track.scrollLeft / CARD_STEP))));
  };

  const goTo = (index: number) => carousel.current?.scrollTo({ left: index * CARD_STEP, behavior: "smooth" });

  return (
    <section
      ref={scope}
      aria-label="What and how we keep creating"
      className="relative h-[calc(722px*var(--m-width-scale))] overflow-hidden bg-brand-cream md:hidden"
    >
      <div className="absolute top-0 left-0 h-[722px] w-[375px] origin-top-left scale-(--m-width-scale)">
        <div
          data-news="bulb"
          className="absolute top-[113px] left-[-93px] flex h-[244.63px] w-[242.758px] items-center justify-center opacity-0"
        >
          <div className="relative h-[184.543px] w-[180.531px] flex-none rotate-[25.74deg] overflow-hidden">
            <div className="absolute top-[-43.81%] left-0 h-[199.03%] w-[114.44%]">
              <NewsImage name="lightbulb.webp" className="object-fill" />
            </div>
          </div>
        </div>
        <p
          data-news="header-item"
          className="absolute top-[47px] left-1/2 w-[343px] -translate-x-1/2 text-center text-eyebrow text-[#ff7a00] opacity-0"
        >
          What and how we keep creating
        </p>
        <h2
          data-news="header-item"
          className="absolute top-[98px] left-1/2 w-[343px] -translate-x-1/2 text-center font-recoleta text-[52px] leading-[0.987] font-semibold text-[#007833] opacity-0"
        >
          Always Cooking Up Something New
        </h2>
        {/* Vertical padding keeps the cards' entrance and hover movement from being clipped by the scroller */}
        <div
          ref={carousel}
          onScroll={onScroll}
          className="absolute top-[303px] left-0 flex h-[354.884px] w-[375px] snap-x snap-mandatory scroll-px-6 gap-2 overflow-x-auto px-6 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {ARTICLES.map((article) => (
            <article
              key={article.photo}
              data-news="card"
              className="h-[322.884px] w-[326.682px] shrink-0 snap-start opacity-0"
            >
              <NewsCard {...article} />
            </article>
          ))}
        </div>
        <div className="absolute top-[667px] left-1/2 flex -translate-x-1/2 items-start gap-3">
          {ARTICLES.map((article, index) => (
            <button
              key={article.photo}
              type="button"
              aria-label={`Show article ${index + 1} of ${ARTICLES.length}`}
              aria-current={index === active}
              onClick={() => goTo(index)}
              className={`relative h-[6px] rounded-full transition-all duration-300 ease-out before:absolute before:-inset-2 before:content-[''] ${
                index === active ? "w-6 bg-[#007833]" : "w-[13px] bg-[#818f99] opacity-30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
