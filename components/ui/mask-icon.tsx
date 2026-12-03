interface MaskIconProps {
  src: string;
  size: number;
}

// The white SVG icons are used as masks so they follow the current text colour.
export function MaskIcon({ src, size }: MaskIconProps) {
  return (
    <span
      aria-hidden
      className="block shrink-0 bg-current"
      style={{
        width: size,
        height: size,
        maskImage: `url(${src})`,
        maskSize: "contain",
        maskRepeat: "no-repeat",
        maskPosition: "center",
      }}
    />
  );
}
