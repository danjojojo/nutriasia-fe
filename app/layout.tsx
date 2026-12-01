import type { Metadata } from "next";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { recoleta, robotoCondensed, switzer } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "NutriAsia",
  description: "NutriAsia — the heart of Masarap, Masaya moments.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${recoleta.variable} ${switzer.variable} ${robotoCondensed.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
