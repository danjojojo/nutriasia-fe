"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { HeroDesktop } from "./hero-desktop";
import { HeroMobile } from "./hero-mobile";

// Renders both layouts (CSS shows one) and owns the scroll lock that lasts until the intro has played.
export function HeroBanner() {
  const lenis = useLenis();
  const [introDone, setIntroDone] = useState(false);
  const introPlayed = useRef(false);

  const handleIntroComplete = useCallback(() => {
    introPlayed.current = true;
    setIntroDone(true);
  }, []);

  // The intro locks scrolling, so it must always play from the top. Without this, a refresh restores
  // the previous scroll position and the visitor is stuck mid-page until the intro finishes.
  useEffect(() => {
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true, force: true });
  }, [lenis]);

  useEffect(() => {
    if (!lenis) return;
    if (introDone) lenis.start();
    else lenis.stop();
  }, [lenis, introDone]);

  return (
    <>
      <HeroDesktop onIntroComplete={handleIntroComplete} introPlayed={introPlayed} />
      <HeroMobile onIntroComplete={handleIntroComplete} introPlayed={introPlayed} />
    </>
  );
}
