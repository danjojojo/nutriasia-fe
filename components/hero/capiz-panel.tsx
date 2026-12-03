import { HeroImage } from "./hero-image";

interface CapizPanelProps {
  name: string;
  left: number;
  top?: number;
  width?: number;
  height?: number;
}

// Closed-shutter position of a capiz window panel. Slide, swing and flip states are driven by the intro timeline.
export function CapizPanel({ name, left, top = 13, width = 490, height = 915 }: CapizPanelProps) {
  return (
    <div data-hero={name} className="invisible absolute" style={{ left, top, width, height }}>
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-8.05%] left-[-58.47%] h-[116.1%] w-[216.95%]">
          <HeroImage name="capiz.webp" />
        </div>
      </div>
    </div>
  );
}
