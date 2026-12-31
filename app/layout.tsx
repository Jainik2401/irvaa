import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import QuickInquiry from "@/components/QuickInquiry";
import Scene from "@/components/Scene";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const font = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "800"], display: "swap" });

export const metadata: Metadata = {
  title: { default: `${siteConfig.name} — Run every order, everywhere, from one place`, template: `%s · ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
};

export const viewport: Viewport = { themeColor: "#0a76bf" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={font.className}>
        <a className="skip" href="#main">Skip to content</a>
        <Scene />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <QuickInquiry />
      </body>
    </html>
  );
}
