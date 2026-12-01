interface BottlePose {
  /** Centre of the bottle, relative to the product frame's top-left corner */
  cx: number;
  cy: number;
  rotate: number;
}

interface SplashPose {
  cx: number;
  cy: number;
  scale?: number;
}

export interface FooterProduct {
  name: string;
  image: string;
  splashImage: string;
  /** Product frame in the 1440x810 footer frame (Figma's resting "Default" variant) */
  left: number;
  top: number;
  width: number;
  height: number;
  bottle: { width: number; height: number; rest: BottlePose; active: BottlePose };
  splash: { width: number; height: number; rotate?: number; rest: SplashPose; active: SplashPose };
}

// Taken from each bottle's Figma component set. The resting variant keeps the splash below the footer's
// bottom edge; the "Variant2" pose lifts the bottle out of the footer with its splash. Poses are stored as
// element centres so the hook can tween the bottle and splash with plain x/y/rotation/scale deltas.
export const FOOTER_PRODUCTS: FooterProduct[] = [
  {
    name: "Locally Pure Organic Coconut Water",
    image: "locally.webp",
    splashImage: "locally-splash.webp",
    left: 273,
    top: 608,
    width: 236.955,
    height: 320.422,
    bottle: {
      width: 105.456,
      height: 306.781,
      rest: { cx: 118.478, cy: 160.211, rotate: -27.95 },
      active: { cx: 46.473, cy: 88.21, rotate: -37.52 },
    },
    splash: {
      width: 276,
      height: 276,
      rest: { cx: 126, cy: 420 },
      active: { cx: 102, cy: 152.58 },
    },
  },
  {
    name: "Golden Fiesta Cooking Oil",
    image: "golden-fiesta.webp",
    splashImage: "golden-fiesta-splash.webp",
    left: 431,
    top: 617,
    width: 190.356,
    height: 344.127,
    bottle: {
      width: 115,
      height: 326,
      rest: { cx: 95.178, cy: 172.064, rotate: -13.98 },
      active: { cx: 47.18, cy: 116.07, rotate: -21.79 },
    },
    splash: {
      width: 270,
      height: 270,
      rest: { cx: 83, cy: 402 },
      active: { cx: 83, cy: 154 },
    },
  },
  {
    name: "Golden Fiesta Canola Oil",
    image: "golden-fiesta-canola.webp",
    splashImage: "golden-fiesta-canola-splash.webp",
    left: 492,
    top: 540,
    width: 223.222,
    height: 344.255,
    bottle: {
      width: 114,
      height: 325,
      rest: { cx: 111.611, cy: 172.128, rotate: -21.07 },
      active: { cx: 55.617, cy: 84.13, rotate: -38.28 },
    },
    splash: {
      width: 283.229,
      height: 283.229,
      rotate: 43.77,
      rest: { cx: 119.016, cy: 466.016 },
      active: { cx: 119.022, cy: 194.022, scale: 293.123 / 283.229 },
    },
  },
  {
    name: "UFC Banana Catsup",
    image: "ufc.webp",
    splashImage: "ufc-splash.webp",
    left: 676,
    top: 629,
    width: 69,
    height: 234,
    bottle: {
      width: 69,
      height: 234,
      rest: { cx: 34.5, cy: 117, rotate: 0 },
      active: { cx: 34.5, cy: 31, rotate: 0 },
    },
    splash: {
      width: 234,
      height: 234,
      rest: { cx: 35, cy: 341 },
      active: { cx: 35, cy: 144 },
    },
  },
  {
    name: "Mang Tomas All-Around Sarsa",
    image: "mang-tomas.webp",
    splashImage: "mang-tomas-splash.webp",
    left: 746,
    top: 641,
    width: 118.161,
    height: 234.624,
    bottle: {
      width: 68,
      height: 225,
      rest: { cx: 59.081, cy: 117.312, rotate: 13.36 },
      active: { cx: 75.081, cy: 53.31, rotate: 18.84 },
    },
    splash: {
      width: 192,
      height: 192,
      rest: { cx: 39, cy: 307 },
      active: { cx: 39, cy: 139 },
    },
  },
  {
    name: "Datu Puti Vinegar",
    image: "datu-puti.webp",
    splashImage: "datu-puti-splash.webp",
    left: 801,
    top: 591,
    width: 193.778,
    height: 291.261,
    bottle: {
      width: 97,
      height: 275,
      rest: { cx: 96.889, cy: 145.631, rotate: 22.22 },
      active: { cx: 112.886, cy: 81.62, rotate: 27.84 },
    },
    splash: {
      width: 225,
      height: 268,
      rest: { cx: 101.5, cy: 378 },
      active: { cx: 125.5, cy: 146 },
    },
  },
  {
    name: "Silver Swan Soy Sauce",
    image: "silver-swan.webp",
    splashImage: "silver-swan-splash.webp",
    left: 891,
    top: 632,
    width: 201.492,
    height: 300.849,
    bottle: {
      width: 105,
      height: 282,
      rest: { cx: 100.746, cy: 150.425, rotate: 21.61 },
      active: { cx: 156.749, cy: 86.42, rotate: 30.76 },
    },
    splash: {
      width: 266,
      height: 149,
      rest: { cx: 51, cy: 360.5 },
      active: { cx: 91, cy: 192.5 },
    },
  },
];
