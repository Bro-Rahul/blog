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
          <button
            type="button"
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
                d="M20.52 3.48A11.8 11.8 0 0 0 12.12 0C5.58 0 .24 5.34.24 11.88c0 2.1.54 4.14 1.56 5.94L.12 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.44h.01c6.54 0 11.88-5.34 11.88-11.88 0-3.18-1.24-6.16-3.48-8.43Zm-8.4 18.3a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.38a9.86 9.86 0 0 1-1.5-5.28c0-5.46 4.44-9.9 9.91-9.9a9.84 9.84 0 0 1 7.02 2.91 9.82 9.82 0 0 1 2.89 7.01c0 5.46-4.44 9.9-9.94 9.9Zm5.43-7.41c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.34.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.14-.13.3-.34.45-.51.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.09 3.18 5.06 4.47.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"
                fill="currentColor"
              />
            </svg>
            <span className="absolute -z-10 h-14 w-14 animate-ping rounded-full bg-[#25D366]/25" />
          </button>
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
