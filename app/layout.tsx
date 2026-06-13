import type { Metadata, Viewport } from "next";
import { Anton, Inter, Oswald } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EmailGate } from "@/components/gate/EmailGate";
import { PersistentPlayer } from "@/components/player/PersistentPlayer";
import { env } from "@/lib/env";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: {
    default: "Dangerous Ink — Heron Demarco",
    template: "%s — Dangerous Ink",
  },
  description:
    "Dangerous Ink — the premium digital music platform of Heron Demarco. Albums, videos, photography, and live experiences.",
  openGraph: {
    title: "Dangerous Ink — Heron Demarco",
    description: "A premium digital music platform.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#F5F5F5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${anton.variable} ${oswald.variable}`}
    >
      <body>
        <Providers>
          <Navbar />
          <main className="min-h-[60vh]">{children}</main>
          <Footer />
          <PersistentPlayer />
          <EmailGate />
        </Providers>
      </body>
    </html>
  );
}
