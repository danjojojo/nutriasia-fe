import Image from "next/image";

interface BrandsImageProps {
  name: string;
  className?: string;
}

// Decorative artwork, pre-optimised in /public/images/brands and served as-is.
export function BrandsImage({ name, className }: BrandsImageProps) {
  return (
    <Image
      src={`/images/brands/${name}`}
      alt=""
      fill
      sizes="100vw"
      unoptimized
      draggable={false}
      className={`pointer-events-none max-w-none ${className ?? "object-cover"}`}
    />
  );
}
