import type { Metadata, Viewport } from "next";
import { Anton, Syne } from "next/font/google";
import { profile } from "./data/profile";
import { siteUrl } from "./lib/site";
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

const description =
  "Full-stack software engineer in Belgrade, Serbia. I build web apps, data pipelines and dashboards with Next.js, TypeScript, PostgreSQL and BigQuery.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.name} | ${profile.role}`,
  description,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: profile.name,
    title: `${profile.name} | ${profile.role}`,
    description,
    locale: "en_US",
    firstName: "Filip",
    lastName: "Milovanović",
  },
  twitter: { card: "summary_large_image", title: `${profile.name} | ${profile.role}`, description },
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
