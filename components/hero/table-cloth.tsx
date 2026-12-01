import { HeroImage } from "./hero-image";

interface Corner {
  left: number;
  top: number;
}

interface ClothTile {
  from: Corner;
  to: Corner;
  flipped?: boolean;
}

interface ClothLayout {
  tileWidth: number;
  tileHeight: number;
  fromBounds: { width: number; height: number };
  toBounds: { width: number; height: number };
  fromRotation: number;
  toRotation: number;
  flippedFromRotation?: number;
  flippedToRotation?: number;
  image: string;
  tiles: ClothTile[];
}

// Corners are the rotated bounding boxes from Figma (reveal start -> settled), listed in paint order.
const RIGHT_CLOTH: ClothLayout = {
  tileWidth: 332.909,
  tileHeight: 371.619,
  fromBounds: { width: 445.12, height: 417.747 },
  toBounds: { width: 417.747, height: 445.12 },
  fromRotation: -75,
  toRotation: -15,
  image: "tablecloth-right.webp",
  tiles: [
    { from: { left: 1467.37, top: 663.57 }, to: { left: 996.57, top: 428.16 } },
    { from: { left: 1826.32, top: 759.75 }, to: { left: 1092.75, top: 787.11 } },
    { from: { left: 1553.54, top: 342 }, to: { left: 1318.13, top: 342 } },
    { from: { left: 1912.48, top: 438.18 }, to: { left: 1414.31, top: 700.95 } },
    { from: { left: 1381.21, top: 985.13 }, to: { left: 675, top: 514.33 } },
    { from: { left: 1740.16, top: 1081.31 }, to: { left: 771.18, top: 873.27 } },
  ],
};

const LEFT_CLOTH: ClothLayout = {
  tileWidth: 700,
  tileHeight: 700,
  fromBounds: { width: 956.218, height: 956.218 },
  toBounds: { width: 857.321, height: 857.321 },
  fromRotation: 30,
  toRotation: 15,
  flippedFromRotation: -150,
  flippedToRotation: -165,
  image: "tablecloth-left.webp",
  tiles: [
    { from: { left: -1886.88, top: 4 }, to: { left: -1718.05, top: 4 } },
    { from: { left: -1347.34, top: 315.5 }, to: { left: -1116.28, top: 165.24 }, flipped: true },
    { from: { left: -833.79, top: 612 }, to: { left: -543.48, top: 318.72 } },
    { from: { left: -294.26, top: 923.5 }, to: { left: 58.29, top: 479.97 }, flipped: true },
    { from: { left: -2153.37, top: 465.59 }, to: { left: -1856, top: 518.83 } },
    { from: { left: -1613.84, top: 777.09 }, to: { left: -1254.23, top: 680.08 }, flipped: true },
    { from: { left: -1100.29, top: 1073.59 }, to: { left: -681.43, top: 833.56 } },
    { from: { left: -560.75, top: 1385.09 }, to: { left: -79.66, top: 994.8 }, flipped: true },
  ],
};

const center = ({ left, top }: Corner, { width, height }: { width: number; height: number }) => ({
  x: left + width / 2,
  y: top + height / 2,
});

// Tiles are laid out at their settled position; the timeline reads the data attributes to slide them in.
function Cloth({ layout }: { layout: ClothLayout }) {
  return layout.tiles.map(({ from, to, flipped }, index) => {
    const start = center(from, layout.fromBounds);
    const end = center(to, layout.toBounds);

    return (
      <div
        key={index}
        data-cloth-tile
        data-from-x={start.x - end.x}
        data-from-y={start.y - end.y}
        data-from-rotation={flipped ? layout.flippedFromRotation : layout.fromRotation}
        data-to-rotation={flipped ? layout.flippedToRotation : layout.toRotation}
        data-flipped={flipped ? "" : undefined}
        className="absolute"
        style={{
          left: end.x - layout.tileWidth / 2,
          top: end.y - layout.tileHeight / 2,
          width: layout.tileWidth,
          height: layout.tileHeight,
        }}
      >
        <HeroImage name={layout.image} />
      </div>
    );
  });
}

export function TableCloths() {
  return (
    <div data-hero="cloths" className="invisible absolute inset-0">
      <Cloth layout={RIGHT_CLOTH} />
      <Cloth layout={LEFT_CLOTH} />
    </div>
  );
}
