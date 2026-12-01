// Left, top, width, height of a layer in the 1440x810 Figma frame's 3187px-wide track.
export type Box = readonly [left: number, top: number, width: number, height: number];

export interface ImpactLayer {
  name: string;
  image: string;
  // Figma variants 1..4: the first is the CSS resting box, the hook animates through the rest
  boxes: readonly [Box, Box, Box, Box];
}

// Bottom to top, as stacked in Figma
export const IMPACT_LAYERS: readonly ImpactLayer[] = [
  {
    name: "sea",
    image: "sea.webp",
    boxes: [
      [1920, 0, 1393, 929],
      [1920, 0, 1393, 929],
      [1920, 0, 1393, 929],
      [1920, -84, 1519, 1013],
    ],
  },
  {
    name: "field",
    image: "field.webp",
    boxes: [
      [0, 129, 1942, 864],
      [-161, 57, 2103, 936],
      [-161, 57, 2103, 936],
      [-161, 57, 2103, 936],
    ],
  },
  {
    name: "farmer",
    image: "farmer.webp",
    boxes: [
      [798, -55, 920, 1008],
      [718, -278, 1123, 1231],
      [480, -395, 1230, 1348],
      [638, -143, 1000, 1096],
    ],
  },
  {
    name: "boat",
    image: "boat.webp",
    boxes: [
      [2239, 510, 1072, 419],
      [2239, 510, 1072, 419],
      [2577, 570, 918, 359],
      [2011, 510, 1072, 419],
    ],
  },
  {
    name: "fisherman",
    image: "fisherman.webp",
    boxes: [
      [1438, -224, 679, 1624],
      [1526, 57, 562, 1343],
      [1422, -224, 679, 1624],
      [1366, -143, 645, 1543],
    ],
  },
];
