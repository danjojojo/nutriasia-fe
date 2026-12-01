import Image from "next/image";

interface BentoImageProps {
  name: string;
  className?: string;
}

// Decorative artwork, pre-optimised in /public/images/bento and served as-is.
export function BentoImage({ name, className }: BentoImageProps) {
  return (
    <Image
      src={`/images/bento/${name}`}
      alt=""
      fill
      sizes="100vw"
      unoptimized
      draggable={false}
      className={`pointer-events-none max-w-none ${className ?? "object-cover"}`}
    />
  );
}
