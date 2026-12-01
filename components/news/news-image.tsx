import Image from "next/image";

interface NewsImageProps {
  name: string;
  className?: string;
}

// Artwork pre-optimised in /public/images/news and served as-is. Decorative: nearby text describes it.
export function NewsImage({ name, className }: NewsImageProps) {
  return (
    <Image
      src={`/images/news/${name}`}
      alt=""
      fill
      sizes="(min-width: 1024px) 25vw, 50vw"
      unoptimized
      draggable={false}
      className={`pointer-events-none max-w-none ${className ?? "object-cover"}`}
    />
  );
}
