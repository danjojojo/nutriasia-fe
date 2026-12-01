import Image from "next/image";

interface PeopleImageProps {
  name: string;
  className?: string;
}

// Decorative artwork, pre-optimised in /public/images/people and served as-is.
export function PeopleImage({ name, className }: PeopleImageProps) {
  return (
    <Image
      src={`/images/people/${name}`}
      alt=""
      fill
      sizes="100vw"
      unoptimized
      draggable={false}
      className={`pointer-events-none max-w-none ${className ?? "object-cover"}`}
    />
  );
}
