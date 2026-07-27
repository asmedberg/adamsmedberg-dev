import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono } from "next/font/google";
import { SanityLive } from "@/sanity/lib/live";
import SkipLink from "@/components/SkipLink";
import PointCloud from "@/components/PointCloud";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"]
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"]
});

export const metadata: Metadata = {
  title: "Adam Smedberg",
  description: "Web developer based in Portland, OR"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${spaceMono.variable}`}>
      <body>
        <SkipLink />
        <PointCloud />
        <Header />
        {children}
        <Footer />
        <SanityLive />
        <Analytics />
      </body>
    </html>
  );
}
