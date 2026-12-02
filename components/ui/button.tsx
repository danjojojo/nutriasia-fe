import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  href: string;
  children: ReactNode;
  withArrow?: boolean;
  variant?: "light" | "green";
  className?: string;
}

const VARIANTS = {
  light: "bg-white text-brand-green",
  green: "bg-brand-green text-white",
} as const;

export function Button({ href, children, withArrow = false, variant = "light", className }: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex h-[62px] items-center justify-center gap-4 rounded-full font-switzer text-[20px] leading-normal font-semibold uppercase whitespace-nowrap transition-colors duration-300 ${
        VARIANTS[variant]
      } ${withArrow ? "py-1 pr-2 pl-6" : "px-6 py-2"} ${className ?? ""}`}
    >
      {children}
      {withArrow && (
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-green">
          <Image src="/images/hero/arrow-right.svg" alt="" width={24} height={24} />
        </span>
      )}
    </Link>
  );
}
