import localFont from "next/font/local";

export const recoleta = localFont({
  src: [
    {
      path: "../public/fonts/Recoleta Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/Recoleta SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--next-font-recoleta",
  display: "swap",
});

export const switzer = localFont({
  src: "../public/fonts/Switzer Variable.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--next-font-switzer",
  display: "swap",
});

export const robotoCondensed = localFont({
  src: "../public/fonts/Roboto Condensed Medium.woff2",
  weight: "500",
  style: "normal",
  variable: "--next-font-roboto-condensed",
  display: "swap",
});
