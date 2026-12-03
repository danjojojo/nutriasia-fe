import { BrandsImage } from "./brands-image";
import type { BrandsVariant } from "./brands-variant";

// Slot geometry of the television in the Figma desktop (645x449) and mobile (366x255) frames.
const LAYOUT = {
  desktop: {
    root: "top-[180px] left-[420.47px] h-[449px] w-[645.066px]",
    screen: "top-[41.59px] left-[29.71px] h-[317.44px] w-[577.164px]",
    frame: "h-[448.605px] w-[645.066px]",
    starBox: "top-[24.31px] left-[8.33px] h-[202.742px] w-[254.425px]",
    star: "h-[137.213px] w-[221.513px]",
    burst: "top-[163.81px] left-[294.52px] size-[215.588px]",
    label: "top-[calc(50%-47.96px)] left-[calc(50%-49.08px)] text-[57.026px]",
  },
  mobile: {
    root: "top-[282px] left-[3.96px] h-[255px] w-[366.352px]",
    screen: "top-[23.62px] left-[16.87px] h-[180.284px] w-[327.788px]",
    frame: "h-[254.775px] w-[366.352px]",
    starBox: "top-[7px] left-[16.04px] h-[90.731px] w-[113.86px]",
    star: "h-[61.405px] w-[99.131px]",
    burst: "top-[105px] left-[181.04px] h-[111px] w-[112px]",
    label: "top-[98px] left-[151.04px] text-[33.03px]",
  },
} as const;

// The television from the Figma "Our Brands" frames. The screen shows VHS static until the
// "Our Brands" graphic (star, burst and title) is switched on.
export function RetroTv({ variant }: { variant: BrandsVariant }) {
  const layout = LAYOUT[variant];

  return (
    <div data-brands="tv" className={`absolute ${layout.root}`}>
      <div className={`absolute overflow-hidden ${layout.screen}`}>
        <BrandsImage name="tv-static-a.webp" />
        <div data-brands="tv-static" className="absolute inset-0">
          <BrandsImage name="tv-static-b.webp" />
        </div>
        <div data-brands="tv-flash" className="absolute inset-0 bg-white opacity-0" />
      </div>
      <div className={`absolute top-0 left-0 ${layout.frame}`}>
        <BrandsImage name="tv-frame.webp" />
      </div>
      <div data-brands="tv-title" className="absolute inset-0 opacity-0">
        {/* The star is stretched to its slot, as in the design */}
        <div className={`absolute flex items-center justify-center ${layout.starBox}`}>
          <div className={`relative flex-none -rotate-[19.31deg] ${layout.star}`}>
            <BrandsImage name="tv-star.webp" className="object-fill" />
          </div>
        </div>
        <div className={`absolute ${layout.burst}`}>
          <BrandsImage name="tv-burst.webp" />
        </div>
        <p
          className={`absolute -translate-x-1/2 font-recoleta leading-[0.987] font-semibold whitespace-nowrap text-[#ffd923] ${layout.label}`}
        >
          Our Brands
        </p>
      </div>
    </div>
  );
}
