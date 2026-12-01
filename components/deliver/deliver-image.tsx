import Image from "next/image";

interface DeliverImageProps {
  name: string;
  className?: string;
}

// Decorative artwork, pre-optimised in /public/images/deliver and served as-is.
export function DeliverImage({ name, className }: DeliverImageProps) {
  return (
    <Image
      src={`/images/deliver/${name}`}
      alt=""
      fill
      sizes="100vw"
      unoptimized
      draggable={false}
      className={`pointer-events-none max-w-none ${className ?? "object-cover"}`}
    />
  );
}
