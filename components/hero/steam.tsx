import type { CSSProperties } from "react";
import { HeroImage } from "./hero-image";

type SteamStyle = CSSProperties & { "--steam-y": string };

const steamStyle = (offset: number): SteamStyle => ({ "--steam-y": `${offset}px` });

// Each `data-steam` window is looped upwards by the intro timeline, starting from `data-steam-offset`.
export function Steam() {
  return (
    <>
      <div className="absolute top-[152px] left-[536px] h-[268px] w-[232px] overflow-hidden">
        <div
          data-steam
          data-steam-offset={-108}
          className="steam-window absolute top-[12px] left-[-6px] size-[243px] [--steam-w:211px] [--steam-x:16px]"
          style={steamStyle(-108)}
        >
          <HeroImage name="steam-texture.png" />
        </div>
      </div>

      <div className="steam-shape-large absolute top-[110px] left-[1025px] h-[272px] w-[211px]">
        <div
          data-steam
          data-steam-offset={-42}
          className="steam-window size-full bg-[#d9d9d9]"
          style={steamStyle(-42)}
        />
      </div>

      <div className="steam-shape-small absolute top-[305px] left-[779px] size-[154px]">
        <div
          data-steam
          data-steam-offset={-357}
          className="steam-window size-full bg-[#d9d9d9]"
          style={steamStyle(-357)}
        />
      </div>
    </>
  );
}
