import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz"],
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const SITE = "https://shubhrajyoti-sarkar.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Shubhrajyoti Sarkar — Urban & Regional Planner",
    template: "%s · Shubhrajyoti Sarkar",
  },
  description:
    "Portfolio of Shubhrajyoti Sarkar — Bachelor of Planning, SPA New Delhi. GIS-based spatial analysis, climate resilience, regional planning, housing, and evidence-led urban policy.",
  keywords: [
    "Urban Planner",
    "Regional Planning",
    "GIS",
    "Climate Resilience",
    "Spatial Analysis",
    "SPA New Delhi",
    "Bachelor of Planning",
    "Urban Flood Resilience",
    "Shubhrajyoti Sarkar",
  ],
  authors: [{ name: "Shubhrajyoti Sarkar" }],
  openGraph: {
    title: "Shubhrajyoti Sarkar — Urban & Regional Planner",
    description:
      "GIS-based spatial analysis, climate resilience, and evidence-led urban planning. Bachelor of Planning, SPA New Delhi.",
    url: SITE,
    siteName: "Shubhrajyoti Sarkar",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shubhrajyoti Sarkar — Urban & Regional Planner",
    description: "GIS, climate resilience, and evidence-led urban planning.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${hanken.variable} ${mono.variable}`}>
      <body className="grain font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
