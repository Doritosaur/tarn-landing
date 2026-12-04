import "./globals.css";

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { MotionProvider } from "@/components/motion-provider";
import { Nav } from "@/components/nav";
import { SITE } from "@/lib/site";

const sans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name}: go-to-market that finds its own pipeline`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  // "./" resolves to each page's own URL, so every route gets a self-referencing canonical.
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_US",
    title: `${SITE.name}: go-to-market that finds its own pipeline`,
    description: SITE.description,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen font-sans text-base leading-[1.55]">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: SITE.name,
            url: SITE.url,
            email: SITE.email,
            description: SITE.description,
          }}
        />
        <MotionProvider>
          <div className="border-line bg-paper mx-auto min-h-screen max-w-[1100px] border-x">
            <Nav />
            <main>{children}</main>
            <Footer />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
