import { BrandsImage } from "./brands-image";

// 645x449 television from the Figma "Our Brands" frames. The screen shows VHS static until the
// "Our Brands" graphic (star, burst and title) is switched on.
export function RetroTv() {
  return (
    <div data-brands="tv" className="absolute top-[180px] left-[420.47px] h-[449px] w-[645.066px]">
      <div className="absolute top-[41.59px] left-[29.71px] h-[317.44px] w-[577.164px] overflow-hidden">
        <BrandsImage name="tv-static-a.webp" />
        <div data-brands="tv-static" className="absolute inset-0">
          <BrandsImage name="tv-static-b.webp" />
        </div>
        <div data-brands="tv-flash" className="absolute inset-0 bg-white opacity-0" />
      </div>
      <div className="absolute top-0 left-0 h-[448.605px] w-[645.066px]">
        <BrandsImage name="tv-frame.webp" />
      </div>
      <div data-brands="tv-title" className="absolute inset-0 opacity-0">
        {/* The star is stretched to its 221x137 slot, as in the design */}
        <div className="absolute top-[24.31px] left-[8.33px] flex h-[202.742px] w-[254.425px] items-center justify-center">
          <div className="relative h-[137.213px] w-[221.513px] flex-none -rotate-[19.31deg]">
            <BrandsImage name="tv-star.webp" className="object-fill" />
          </div>
        </div>
        <div className="absolute top-[163.81px] left-[294.52px] size-[215.588px]">
          <BrandsImage name="tv-burst.webp" />
        </div>
        <p className="absolute top-[calc(50%-47.96px)] left-[calc(50%-49.08px)] -translate-x-1/2 font-recoleta text-[57.026px] leading-[0.987] font-semibold whitespace-nowrap text-[#ffd923]">
          Our Brands
        </p>
      </div>
    </div>
  );
}
