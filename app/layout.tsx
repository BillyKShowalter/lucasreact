import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LeadButtons } from "@/components/LeadButtons";
import { localBusinessJsonLd } from "@/lib/seo";
import { defaultMetadata } from "@/lib/seo";
import { PerformanceMetrics } from "@/components/PerformanceMetrics";
import { PageTransition } from "@/components/PageTransition";
import { Analytics } from "@vercel/analytics/next";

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
      className="antialiased scroll-smooth"
      data-scroll-behavior="smooth"
    >
      <head>
        <link rel="preconnect" href="https://va.vercel-scripts.com" />
        <link rel="dns-prefetch" href="https://va.vercel-scripts.com" />
      </head>
      <body className="relative min-h-screen bg-background font-sans text-foreground selection:bg-electric selection:text-white overflow-x-hidden">
        <Navbar />
        <main className="relative flex flex-col w-full min-h-screen">
          <PageTransition>{children}</PageTransition>
        </main>
        <PerformanceMetrics />
        <Analytics />
        <Footer />
        <div className="relative z-100">
          <LeadButtons />
        </div>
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
