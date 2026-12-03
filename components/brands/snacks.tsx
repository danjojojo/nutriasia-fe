import { BrandsImage } from "./brands-image";
import type { BrandsVariant } from "./brands-variant";

interface CroppedProps {
  name: string;
  className: string;
}

// The artwork is cropped by its slot, exactly as the Figma image fill is.
function Cropped({ name, className }: CroppedProps) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className={`absolute ${className}`}>
        <BrandsImage name={name} />
      </div>
    </div>
  );
}

// Desktop is 638x413; mobile is the same arrangement at 0.6223x (397x257).
const LAYOUT = {
  desktop: {
    root: "top-[483px] left-[406px] h-[413px] w-[638px]",
    locally: "top-[12px] left-[449px] h-[378px] w-[189px]",
    fries: "top-[146px] left-[98px] h-[267px] w-[428px]",
    ketchup: "h-[412px] w-[167px]",
  },
  mobile: {
    root: "top-[607px] left-[-12px] h-[257px] w-[397.012px]",
    locally: "top-[7.47px] left-[279.4px] h-[235.22px] w-[117.61px]",
    fries: "top-[90.85px] left-[60.98px] h-[166.303px] w-[266.085px]",
    ketchup: "h-[256.053px] w-[104.052px]",
  },
} as const;

// UFC Banana Catsup, a bowl of fries and a Locally Pomelo can.
export function Snacks({ variant }: { variant: BrandsVariant }) {
  const layout = LAYOUT[variant];

  return (
    <div data-brands="snacks" className={`absolute ${layout.root}`}>
      <div className={`absolute ${layout.locally}`}>
        <Cropped name="locally.webp" className="top-[-9.52%] left-[-69.05%] h-[119.05%] w-[238.1%]" />
      </div>
      <div className={`absolute ${layout.fries}`}>
        <Cropped name="fries.webp" className="top-[-50%] left-0 h-[200%] w-full" />
      </div>
      <div className={`absolute top-0 left-0 ${layout.ketchup}`}>
        <Cropped name="ketchup.webp" className="top-[-13.69%] left-[-106.74%] h-[127.39%] w-[313.48%]" />
      </div>
    </div>
  );
}
