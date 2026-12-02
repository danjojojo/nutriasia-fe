"use client";

import { useRef, useState } from "react";
import { useLenis } from "lenis/react";

/**
 * Drives the header: transparent only at the very top of the page, hidden while scrolling down,
 * and solid when scrolling up anywhere below the top.
 */
export function useNavVisibility() {
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const lastScroll = useRef(0);

  useLenis((lenis) => {
    const y = lenis.scroll;
    const delta = y - lastScroll.current;
    lastScroll.current = y;

    setSolid(y > 0);

    if (y <= 0) setHidden(false);
    else if (delta > 0) setHidden(true);
    else if (delta < 0) setHidden(false);
  });

  return { hidden, solid };
}
