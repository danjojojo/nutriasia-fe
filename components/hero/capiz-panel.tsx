import { HeroImage } from "./hero-image";

interface CapizPanelProps {
  name: string;
  left: number;
}

// Closed-shutter position of a capiz window panel. Slide, swing and flip states are driven by the intro timeline.
export function CapizPanel({ name, left }: CapizPanelProps) {
  return (
    <div
      data-hero={name}
      className="invisible absolute top-[13px] h-[915px] w-[490px]"
      style={{ left }}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-8.05%] left-[-58.47%] h-[116.1%] w-[216.95%]">
          <HeroImage name="capiz.webp" />
        </div>
      </div>
    </div>
  );
}
