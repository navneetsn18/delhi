import type { Metadata } from "next";
import { Instrument_Serif, Outfit, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/ui/SmoothScroll";
import ServiceWorkerRegister from "@/components/ui/ServiceWorkerRegister";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Our Delhi Days",
  description: "Five days, one city, us. Our Delhi + Agra itinerary.",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${outfit.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#0c0f21] text-[#f3edde] overflow-x-hidden selection:bg-[#e8b44c]/30 selection:text-[#f3edde]">
        <ServiceWorkerRegister />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
