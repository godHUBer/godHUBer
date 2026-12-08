import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import localFont from "next/font/local";
import "./globals.css";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { ScrollProgress, Spotlight } from "@/components/fx/cursor-fx";
import { LightDropCursor } from "@/components/fx/light-drop-cursor";

const clashDisplay = localFont({
  src: "../../public/fonts/ClashDisplay-Semibold.ttf",
  weight: "600",
  variable: "--font-clash",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: DATA.name,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  openGraph: {
    title: `${DATA.name}`,
    description: DATA.description,
    url: DATA.url,
    siteName: `${DATA.name}`,
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: `${DATA.name}`,
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased relative overflow-x-clip",
          GeistSans.variable,
          GeistMono.variable,
          clashDisplay.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="light">
          <TooltipProvider delayDuration={0}>
            <div className="pointer-events-none fixed inset-0 z-0">
              <FlickeringGrid
                className="h-full w-full"
                squareSize={4}
                gridGap={6}
                maxDpr={1}
                fps={24}
                style={{
                  maskImage:
                    "radial-gradient(ellipse at center, black 35%, transparent 85%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse at center, black 35%, transparent 85%)",
                }}
              />
            </div>
            <Spotlight />
            <ScrollProgress />
            <LightDropCursor />
            <div className="relative z-10 w-full px-5 sm:px-8 lg:px-16 2xl:px-24 py-12 pb-28 sm:py-20">
              {children}
            </div>
            <Navbar />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
