export type Matrix = [a: number, b: number, c: number, d: number, tx: number, ty: number];

interface MobileLayer {
  image: string;
  width: number;
  height: number;
  /** Figma's transform for the layer, relative to the product stage's top-left corner */
  matrix: Matrix;
}

export interface FooterMobileProduct {
  name: string;
  bottle: MobileLayer;
  splash: MobileLayer;
}

// Height of the stage the products sit in: the 892px mobile frame minus the 592px of text above it
export const FOOTER_MOBILE_STAGE_HEIGHT = 300;

// The mobile frame reuses the desktop bottle artwork, but every product is a rotated and resized instance, so each
// layer carries its full Figma transform. Back-to-front order follows the Figma layer stack.
export const FOOTER_MOBILE_PRODUCTS: FooterMobileProduct[] = [
  {
    name: "Locally Pure Organic Coconut Water",
    bottle: { image: "locally.webp", width: 105.456, height: 306.781, matrix: [0.899, -0.184, 0.328, 1.025, -30.944, 67.004] },
    splash: { image: "locally-splash.webp", width: 276, height: 276, matrix: [0.948, 0.318, -0.131, 0.991, -111.488, 278.735] },
  },
  {
    name: "Silver Swan Soy Sauce",
    bottle: { image: "silver-swan.webp", width: 105, height: 282, matrix: [0.993, 0.115, -0.115, 0.993, 262.321, 34.314] },
    splash: { image: "silver-swan-splash.webp", width: 266, height: 149, matrix: [0.966, -0.259, 0.259, 0.966, 156.972, 358.732] },
  },
  {
    name: "Datu Puti Vinegar",
    bottle: { image: "datu-puti.webp", width: 97, height: 275, matrix: [0.992, 0.13, -0.13, 0.992, 163.549, 27.997] },
    splash: { image: "datu-puti-splash.webp", width: 225, height: 268, matrix: [0.967, -0.255, 0.255, 0.967, 114.511, 293.235] },
  },
  {
    name: "Golden Fiesta Canola Oil",
    bottle: { image: "golden-fiesta-canola.webp", width: 114, height: 325, matrix: [0.933, -0.36, 0.36, 0.933, 25, 106.986] },
    splash: { image: "golden-fiesta-canola-splash.webp", width: 283.229, height: 283.229, matrix: [0.722, 0.692, -0.692, 0.722, 139.703, 331.792] },
  },
  {
    name: "Golden Fiesta Cooking Oil",
    bottle: { image: "golden-fiesta.webp", width: 115, height: 326, matrix: [0.97, -0.242, 0.242, 0.97, -33, 161.784] },
    splash: { image: "golden-fiesta-splash.webp", width: 270, height: 270, matrix: [1, 0, 0, 1, -85, 401] },
  },
  {
    name: "UFC Banana Catsup",
    bottle: { image: "ufc.webp", width: 69, height: 234, matrix: [0.991, 0.138, -0.138, 0.991, 222.178, 118] },
    splash: { image: "ufc-splash.webp", width: 234, height: 234, matrix: [0.991, 0.138, -0.138, 0.991, 110.154, 328.596] },
  },
  {
    name: "Mang Tomas All-Around Sarsa",
    bottle: { image: "mang-tomas.webp", width: 68, height: 225, matrix: [0.923, 0.384, -0.384, 0.923, 353.88, 133.38] },
    splash: { image: "mang-tomas-splash.webp", width: 192, height: 192, matrix: [0.987, 0.16, -0.16, 0.987, 212.495, 324.202] },
  },
];
