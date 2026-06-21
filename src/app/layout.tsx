import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/cart";
import Navigation from "@/components/Navigation";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://channel47.dev"),
  title: {
    default: "channel47 — Skills for vibe marketers",
    template: "%s",
  },
  description:
    "AI-powered marketing skills for vibe marketers — customer research, personas, angles, and advertorials that run inside Claude. Plus a done-for-you option. Built by a media buyer managing $6M+ in DTC spend.",
  openGraph: {
    title: "channel47 — Skills for vibe marketers",
    description:
      "AI-powered marketing skills that run inside Claude, plus a done-for-you option. Built from real DTC accounts.",
    url: "https://channel47.dev",
    siteName: "channel47",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "channel47 — Skills for vibe marketers",
    description:
      "AI-powered marketing skills that run inside Claude, plus a done-for-you option. Built from real DTC accounts.",
    creator: "@ctrlswing",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-fg">
        <CartProvider>
          <Navigation />
          {children}
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
