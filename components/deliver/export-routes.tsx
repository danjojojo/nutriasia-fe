import { DeliverImage } from "./deliver-image";

interface Route {
  src: string;
  // Placement of the route's box on the 2559x810 track, as in the Figma frame
  box: string;
  // The artwork is drawn in its own box, then rotated / mirrored around the box centre
  transform: string;
  size: string;
  // The artwork's bleed past its box so the 2px stroke is not clipped
  bleed: string;
  // Side of the artwork the Philippines hub sits on: routes are revealed outward from it
  hub: "left" | "right";
}

const ROUTES: Route[] = [
  {
    src: "route-1.svg",
    box: "top-[390px] left-[1570px] h-[260.873px] w-[391.467px]",
    transform: "-scale-y-100 rotate-[-166.02deg]",
    size: "h-[179.516px] w-[358.721px]",
    bleed: "inset-[-0.56%_0_-0.26%_-0.25%]",
    hub: "left",
  },
  {
    src: "route-2.svg",
    box: "top-[429px] left-[1827px] h-[188.46px] w-[150.035px]",
    transform: "-rotate-120 -scale-y-100",
    size: "h-[71.408px] w-[176.388px]",
    bleed: "inset-[-1.4%_0_-0.78%_-0.47%]",
    hub: "left",
  },
  {
    src: "route-3.svg",
    box: "top-[591px] left-[1791px] h-[165.443px] w-[153.888px]",
    transform: "-scale-y-100 rotate-[130.12deg]",
    size: "h-[65.306px] w-[161.316px]",
    bleed: "inset-[-1.53%_0_-0.85%_-0.52%]",
    hub: "left",
  },
  {
    src: "route-4.svg",
    box: "top-[652.72px] left-[1898.25px] h-[75.633px] w-[83.705px]",
    transform: "-scale-y-100 rotate-[-141.82deg]",
    size: "h-[32.699px] w-[80.772px]",
    bleed: "inset-[-3.06%_-0.19%_-1.7%_-1.03%]",
    hub: "right",
  },
  {
    src: "route-5.svg",
    box: "top-[643.55px] left-[1823.65px] h-[166.653px] w-[147.999px]",
    transform: "rotate-[-52.97deg]",
    size: "h-[64.741px] w-[159.919px]",
    bleed: "inset-[-1.54%_0_-0.86%_-0.52%]",
    hub: "right",
  },
  {
    src: "route-6.svg",
    box: "top-[506px] left-[1666px] h-[157.028px] w-[265.424px]",
    transform: "-scale-y-100 rotate-[-172.62deg]",
    size: "h-[125.784px] w-[251.349px]",
    bleed: "inset-[-0.8%_0_-0.38%_-0.35%]",
    hub: "left",
  },
];

// Dotted shipping arcs from the Philippines hub. Each arc is revealed from the hub outwards by
// animating --reveal (see .route-reveal in globals.css).
export function ExportRoutes() {
  return (
    <>
      {ROUTES.map((route) => (
        <div key={route.src} className={`absolute flex items-center justify-center ${route.box}`}>
          <div className={`flex-none ${route.transform}`}>
            <div className={`relative ${route.size}`}>
              <div
                data-deliver="route"
                className={`route-reveal ${route.hub === "right" ? "route-reveal-right" : ""} absolute ${route.bleed}`}
              >
                <DeliverImage name={route.src} className="object-fill" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
