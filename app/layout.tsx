import type { Metadata, Viewport } from "next";
import { Anton, Syne } from "next/font/google";
import "./globals.css";

const displayFallback = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin", "latin-ext"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "Filip Milovanović — Software Engineer",
  description:
    "Software engineer in Belgrade. I turn the processes your team runs by hand into software people actually like using.",
  icons: { icon: "/images/fm-logo.svg" },
};

export const viewport: Viewport = {
  themeColor: "#142222",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${displayFallback.variable} ${syne.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
