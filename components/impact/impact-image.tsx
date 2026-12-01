import Image from "next/image";

interface ImpactImageProps {
  name: string;
  className?: string;
}

// Decorative artwork, pre-optimised in /public/images/impact and served as-is.
export function ImpactImage({ name, className }: ImpactImageProps) {
  return (
    <Image
      src={`/images/impact/${name}`}
      alt=""
      fill
      sizes="100vw"
      unoptimized
      draggable={false}
      className={`pointer-events-none max-w-none ${className ?? "object-fill"}`}
    />
  );
}
