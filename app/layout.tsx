import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SplashScreen } from "@/components/SplashScreen";
import { localBusinessJsonLd } from "@/lib/seo";
import { defaultMetadata } from "@/lib/seo";
import { PerformanceMetrics } from "@/components/PerformanceMetrics";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata: Metadata = defaultMetadata;

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className="scroll-smooth antialiased"
      data-scroll-behavior="smooth"
    >
      <head>
        <link rel="preconnect" href="https://va.vercel-scripts.com" />
        <link rel="dns-prefetch" href="https://va.vercel-scripts.com" />
        {/* Font loading optimization: Preconnect to font sources */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Font display swap is handled in globals.css via @font-face */}
      </head>
      <body className="relative min-h-screen overflow-x-hidden bg-background font-sans text-foreground selection:bg-electric selection:text-white">
        <SplashScreen />
        <Navbar />
        <main className="relative flex min-h-screen w-full flex-col">
          {children}
        </main>
        <PerformanceMetrics />
        <Analytics />
        <SpeedInsights />
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
      </body>
    </html>
  );
}
