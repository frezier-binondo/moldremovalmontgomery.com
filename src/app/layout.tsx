import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/data/site";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: "Mold Removal Montgomery AL",
    template: "%s",
  },
  description:
    "Phone-first mold removal, inspection, testing, and remediation in Montgomery, AL and nearby River Region cities. Tap Call Now to reach a local specialist.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_CONFIG.brandLogo,
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "LfkWolslAfT5NdOQbusdna4hJwfvomivi4k-XPjAVJc",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${sourceSerif.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#f5f7fa] text-[#0f172a]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
