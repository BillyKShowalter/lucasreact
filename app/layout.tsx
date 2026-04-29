import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LeadButtons } from "@/components/LeadButtons";
import { localBusinessJsonLd } from "@/lib/seo";
import { defaultMetadata } from "@/lib/seo";
import { PageTransition } from "@/components/PageTransition";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = defaultMetadata;

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
  <html lang="en" className={`${inter.variable} ${montserrat.variable} antialiased scroll-smooth`} data-scroll-behavior="smooth">
      <body className="relative min-h-screen bg-background font-sans text-foreground selection:bg-electric selection:text-white overflow-x-hidden">
        <Navbar />
        <main className="relative flex flex-col w-full min-h-screen">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <div className="relative z-[100]">
          <LeadButtons />
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </body>
    </html>
  );
}
