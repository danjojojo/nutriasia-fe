import Image from "next/image";

interface HeroImageProps {
  name: string;
  alt?: string;
  className?: string;
}

// Hero assets are pre-optimised in /public/images/hero, so they are served as-is and loaded eagerly
// to keep the intro animation from revealing half-loaded layers.
export function HeroImage({ name, alt = "", className }: HeroImageProps) {
  return (
    <Image
      src={`/images/hero/${name}`}
      alt={alt}
      fill
      sizes="100vw"
      unoptimized
      loading="eager"
      draggable={false}
      className={`pointer-events-none max-w-none ${className ?? "object-cover"}`}
    />
  );
}
