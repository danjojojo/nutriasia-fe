import { HeroImage } from "./hero-image";

interface Bounds {
  left: number;
  top: number;
}

interface ClothLayout {
  name: string;
  image: string;
  tile: { width: number; height: number };
  // Rotated bounding box of each Figma tile (all tiles share one size)
  bounds: { width: number; height: number };
  rotation: number;
  flippedRotation?: number;
  tiles: Array<Bounds & { flipped?: boolean }>;
}

// Settled layout (final Figma frame). Each cloth moves as one rigid group, so the timeline only
// tweens the group container instead of every tile.
const RIGHT_CLOTH: ClothLayout = {
  name: "cloth-right",
  image: "tablecloth-right.webp",
  tile: { width: 250.033, height: 279.107 },
  bounds: { width: 313.752, height: 334.31 },
  rotation: -15,
  tiles: [
    { left: 406.43, top: 276.57 },
    { left: 478.67, top: 546.16 },
    { left: 647.95, top: 211.86 },
    { left: 720.18, top: 481.45 },
    { left: 164.92, top: 341.28 },
    { left: 237.16, top: 610.87 },
  ],
};

const LEFT_CLOTH: ClothLayout = {
  name: "cloth-left",
  image: "tablecloth-left.webp",
  tile: { width: 525.739, height: 525.739 },
  bounds: { width: 643.896, height: 643.896 },
  rotation: 15,
  flippedRotation: -165,
  tiles: [
    { left: -1632.39, top: -42 },
    { left: -1180.43, top: 79.1, flipped: true },
    { left: -750.23, top: 194.38 },
    { left: -298.26, top: 315.48, flipped: true },
    { left: -1736, top: 344.67 },
    { left: -1284.03, top: 465.77, flipped: true },
    { left: -853.83, top: 581.04 },
    { left: -401.87, top: 702.15, flipped: true },
  ],
};

function Cloth({ layout }: { layout: ClothLayout }) {
  return (
    <div data-hero={layout.name} className="invisible absolute inset-0">
      {layout.tiles.map(({ left, top, flipped }) => (
        <div
          key={`${left}-${top}`}
          className="absolute"
          style={{
            left: left + (layout.bounds.width - layout.tile.width) / 2,
            top: top + (layout.bounds.height - layout.tile.height) / 2,
            width: layout.tile.width,
            height: layout.tile.height,
            rotate: `${flipped ? layout.flippedRotation : layout.rotation}deg`,
            scale: flipped ? "1 -1" : undefined,
          }}
        >
          <HeroImage name={layout.image} />
        </div>
      ))}
    </div>
  );
}

export function MobileTableCloths() {
  return (
    <>
      <Cloth layout={RIGHT_CLOTH} />
      <Cloth layout={LEFT_CLOTH} />
    </>
  );
}
