import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import QuickInquiry from "@/components/QuickInquiry";
import NeuralSky from "@/components/art/NeuralSky";
import Fx from "@/components/Fx";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const font = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], display: "swap" });

export const metadata: Metadata = {
  title: { default: `${siteConfig.name} — Run every order, everywhere, from one place`, template: `%s · ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
};

export const viewport: Viewport = { themeColor: "#ffffff" };

// White is the default. A saved choice is applied before the page paints, so it never flashes.
const themeScript = `try{var t=localStorage.getItem("theme")}catch(e){}if(t==="dark")document.documentElement.dataset.theme=t`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={font.className}>
        <a className="skip" href="#main">Skip to content</a>
        <NeuralSky />
        <Fx />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <QuickInquiry />
      </body>
    </html>
  );
}
