import type { Metadata } from "next";
import "./globals.css";
import "./editorial.css";
import "./case-studies.css";
import "./apple-typography.css";
import "./about-universe.css";
import "./refine.css";
import "./type-fraunces.css";
import { GlobalStarTrail } from "./GlobalStarTrail";

export const metadata: Metadata = {
  icons: { icon: "/favicon.svg" },
  metadataBase: new URL(
    "https://suoweiwu66.com",
  ),
  title: "Suowei Wu — Product & Experience Designer",
  description: "A portfolio exploring AI products, interaction design, and visual storytelling.",
  openGraph: {
    title: "Suowei Wu — Product & Experience Designer",
    description: "A portfolio exploring AI products, interaction design, and visual storytelling.",
    images: ["/og-max-wu.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-max-wu.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="apple-typography">
        {children}
        <GlobalStarTrail />
      </body>
    </html>
  );
}
