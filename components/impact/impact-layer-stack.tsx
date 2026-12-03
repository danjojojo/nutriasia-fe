import { ImpactImage } from "./impact-image";
import type { ImpactLayer } from "./impact-layers";

// Places each photo cutout at its resting (variant 1) box; the hook animates them from there.
export function ImpactLayerStack({ layers }: { layers: readonly ImpactLayer[] }) {
  return layers.map(({ name, image, crop, boxes: [[left, top, width, height]] }) => (
    <div
      key={name}
      data-impact={name}
      className={`absolute origin-top-left ${crop ? "overflow-hidden" : ""}`}
      style={{ left, top, width, height }}
    >
      {crop ? (
        <div className="absolute inset-y-0" style={{ [crop.align]: 0, width: `${crop.width}%` }}>
          <ImpactImage name={image} />
        </div>
      ) : (
        <ImpactImage name={image} />
      )}
    </div>
  ));
}
