import { BrandsImage } from "./brands-image";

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

// UFC Banana Catsup, a bowl of fries and a Locally Pomelo can (638x413).
export function Snacks() {
  return (
    <div data-brands="snacks" className="absolute top-[483px] left-[406px] h-[413px] w-[638px]">
      <div className="absolute top-[12px] left-[449px] h-[378px] w-[189px]">
        <Cropped name="locally.webp" className="top-[-9.52%] left-[-69.05%] h-[119.05%] w-[238.1%]" />
      </div>
      <div className="absolute top-[146px] left-[98px] h-[267px] w-[428px]">
        <Cropped name="fries.webp" className="top-[-50%] left-0 h-[200%] w-full" />
      </div>
      <div className="absolute top-0 left-0 h-[412px] w-[167px]">
        <Cropped name="ketchup.webp" className="top-[-13.69%] left-[-106.74%] h-[127.39%] w-[313.48%]" />
      </div>
    </div>
  );
}
