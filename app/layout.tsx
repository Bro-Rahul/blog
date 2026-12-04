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
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <GoogleTagManager gtmId={GTM_ID} />

        {children}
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
