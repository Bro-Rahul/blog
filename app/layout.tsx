import type { Metadata } from "next";
import Link from "next/link";
import { Geist } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";
import { GoogleTagManager } from "@next/third-parties/google";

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
        <div id="whatsapp-btn" className="pointer-events-none fixed inset-0 z-50">
          <Link
            href="#"
            data-gtm="whatsapp-button"
            aria-label="Open WhatsApp"
            className="pointer-events-auto absolute bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(37,211,102,0.35)] transition-transform duration-300 hover:scale-110 hover:animate-pulse focus:outline-none focus:ring-4 focus:ring-[#25D366]/30"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-7 w-7"
            >
              <path
                d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4A8.5 8.5 0 1 1 20 11.5Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M8.2 8.3c.4-.5 1-.4 1.2.1l.7 1.5c.2.4 0 .7-.4 1l-.5.4c.6 1.2 1.5 2.1 2.8 2.8l.4-.5c.3-.4.6-.5 1-.3l1.4.7c.5.2.6.8.2 1.2-.5.6-1.2.8-2 .6-2.6-.7-5-3.1-5.7-5.7-.2-.7 0-1.4.9-1.8Z"
                fill="currentColor"
              />
            </svg>
            <span className="absolute -z-10 h-14 w-14 animate-ping rounded-full bg-[#25D366]/25" />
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
