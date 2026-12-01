import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  href: string;
  children: ReactNode;
  withArrow?: boolean;
  className?: string;
}

export function Button({ href, children, withArrow = false, className }: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex h-[62px] items-center justify-center gap-4 rounded-full bg-white font-switzer text-[20px] leading-normal font-semibold text-brand-green uppercase whitespace-nowrap ${
        withArrow ? "py-1 pr-2 pl-6" : "px-6 py-2"
      } ${className ?? ""}`}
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
