import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ORVÉA Group — Creative Infrastructure & Luxury Positioning",
  description:
    "ORVÉA Group is a modern consulting and creative infrastructure firm for founders, clinics, luxury brands, and premium businesses seeking unmatched positioning, systems, and digital presence.",
  keywords: [
    "luxury branding",
    "creative infrastructure",
    "founder branding",
    "AI automation",
    "premium positioning",
    "digital presence",
    "luxury consulting",
    "brand strategy",
  ],
  openGraph: {
    title: "ORVÉA Group — Creative Infrastructure & Luxury Positioning",
    description:
      "Luxury positioning, intelligent systems, and digital presence for founders and premium businesses.",
    type: "website",
    locale: "en_US",
    siteName: "ORVÉA Group",
  },
  twitter: {
    card: "summary_large_image",
    title: "ORVÉA Group — The Architecture of Perception",
    description:
      "Creative Infrastructure & Luxury Positioning for premium businesses.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
