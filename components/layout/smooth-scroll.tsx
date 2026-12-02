"use client";

import gsap from "gsap";
import { ReactLenis, type LenisRef } from "lenis/react";
import "lenis/dist/lenis.css";
import { useEffect, useRef } from "react";

// Mouse-wheel distance multiplier (1 = default); lower is slower.
const SCROLL_SPEED = 0.6;

// Lenis is driven by the GSAP ticker so scroll-linked animations stay in sync.
export function SmoothScroll() {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => gsap.ticker.remove(update);
  }, []);

  return <ReactLenis root ref={lenisRef} options={{ autoRaf: false, wheelMultiplier: SCROLL_SPEED }} />;
}
