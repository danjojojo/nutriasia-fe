import { NewsImage } from "./news-image";

interface NewsCardProps {
  photo: string;
  title: string;
  year: string;
  href: string;
}

// A 326.682x322.884 Figma article card: framed photo, year badge and a headline clamped to three lines.
// The photo, badge and headline carry Figma's slight -0.39deg tilt.
export function NewsCard({ photo, title, year, href }: NewsCardProps) {
  return (
    <a
      href={href}
      className="relative block size-full overflow-hidden rounded-[6.768px] bg-white transition-transform duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.015] focus-visible:-translate-y-1.5 focus-visible:scale-[1.015]"
    >
      <div className="absolute top-[13.86px] left-[16.89px] h-[160px] w-[295px] -rotate-[0.39deg]">
        <NewsImage name={photo} />
      </div>
      <div className="absolute top-[193.89px] left-1/2 flex w-[299.634px] -translate-x-1/2 -rotate-[0.39deg] flex-col items-start gap-2">
        <p className="rounded-full bg-[#ffd923] px-4 py-1 font-switzer text-[16px] leading-[1.2] tracking-[-0.32px] text-[#003f1b]">
          {year}
        </p>
        <h3 className="line-clamp-3 w-full font-switzer text-[22px] leading-[1.2] font-normal text-[#2d3b33]">{title}</h3>
      </div>
    </a>
  );
}
