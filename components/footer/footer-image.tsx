import Image from "next/image";

interface FooterImageProps {
  name: string;
  className?: string;
}

// Artwork pre-optimised in /public/images/footer and served as-is. Decorative: nearby text names each product.
export function FooterImage({ name, className }: FooterImageProps) {
  return (
    <Image
      src={`/images/footer/${name}`}
      alt=""
      fill
      sizes="(min-width: 1024px) 25vw, 50vw"
      unoptimized
      draggable={false}
      className={`pointer-events-none max-w-none ${className ?? "object-fill"}`}
    />
  );
}
