import type { Metadata } from "next";
import Link from "next/link";
import { Geist } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";
import { GoogleTagManager } from "@next/third-parties/google";
import { MessageCircle } from 'lucide-react'


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Margin — A journal for curious minds",
    template: "%s | Margin",
  },
  description:
    "Notes on the things we make, the lives we lead, and everything that happens between the lines.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID!;

  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <GoogleTagManager gtmId={GTM_ID} />

        {children}
        <div
          id="whatsapp-btn"
          className="pointer-events-none fixed inset-0 z-50"
        >
          <Link
            href="https://wa.me/8828193065"
            target="_blank"
            rel="noopener noreferrer"
            data-gtm="whatsapp-button"
            aria-label="Open WhatsApp"
            className="pointer-events-auto absolute bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(37,211,102,0.35)] transition-transform duration-300 hover:scale-110 hover:animate-pulse focus:outline-none focus:ring-4 focus:ring-[#25D366]/30"
          >
            <MessageCircle
              className="h-7 w-7"
              strokeWidth={2}
            />
          </Link>
        </div>
        <footer className="site-footer" id="about">
          <div className="page-shell footer-inner">
            <Link className="wordmark" href="/" aria-label="Margin home">
              margin<span>.</span>
            </Link>
            <p>A little room for the ideas that stay with us.</p>
            <nav className="footer-links" aria-label="Footer navigation">
              <Link href="/#stories">Stories</Link>
              <Link href="/write">Write a story</Link>
              <Link href="/#about">About</Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
