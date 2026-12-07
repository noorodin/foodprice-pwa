import localFont from "next/font/local"

export const iranYekan = localFont({
  src: [
    {
      path: "./iranyekanwebthinfanum.woff",
      weight: "100",
      style: "normal",
    },
    {
      path: "./iranyekanweblightfanum.woff",
      weight: "300",
      style: "normal",
    },
    {
      path: "./iranyekanwebregularfanum.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "./iranyekanwebmediumfanum.woff",
      weight: "500",
      style: "normal",
    },
    {
      path: "./iranyekanwebboldfanum.woff",
      weight: "600",
      style: "normal",
    },
    {
      path: "./iranyekanwebextraboldfanum.woff",
      weight: "700",
      style: "normal",
    },
    {
      path: "./iranyekanwebblackfanum.woff",
      weight: "800",
      style: "normal",
    },
    {
      path: "./iranyekanwebextrablackfanum.woff",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-iranyekan",
  display: "swap",
  preload: true,
  fallback: ["sans-serif"],
})
