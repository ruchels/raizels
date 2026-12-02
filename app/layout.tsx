import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { MouseFollower } from "@/components/animations/MouseFollower";
import { PageReveal } from "@/components/animations/PageTransition";
import { AssetPreloader } from "@/components/animations/AssetPreloader";
import { LanguageProvider } from "@/lib/language";
import { FloatingDock } from "@/components/ui/FloatingDock";
import { CommandPalette } from "@/components/ui/CommandPalette";

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ruchel.dev"),
  title: "Ruchel Afwa Mabrur (Raizel) — Developer · Cybersecurity · AI",
  description:
    "Portfolio of Ruchel Afwa Mabrur (Raizel) — Developer & Cybersecurity researcher building systems across web, security, and AI.",
  keywords: ["Ruchel Afwa Mabrur", "Raizel", "Cybersecurity", "Developer", "AI", "Portfolio", "Next.js"],
  openGraph: {
    title: "Ruchel Afwa Mabrur (Raizel) — Developer · Cybersecurity · AI",
    description: "Membangun sistem di persimpangan web, keamanan siber, dan AI.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <body
        className="bg-[#080808] text-[#f0ece4] antialiased overflow-x-hidden"
        suppressHydrationWarning
      >
        <div className="noise-overlay" aria-hidden="true" />
        <PageReveal />
        <AssetPreloader />
        <LanguageProvider>
          <SmoothScrollProvider>
            <MouseFollower />
            <FloatingDock />
            <CommandPalette />
            {children}
          </SmoothScrollProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
