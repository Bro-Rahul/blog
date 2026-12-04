import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header page-shell">
      <Link className="wordmark" href="/" aria-label="Margin home">
        margin<span>.</span>
      </Link>
      <nav className="menu-links" aria-label="Main navigation">
        <Link href="/#stories" id="menu_links">Stories</Link>
        <Link href="/write" id="menu_links">Write</Link>
        <Link href="/#about" id="menu_links">About</Link>
      </nav>
      <Link className="header-cta" href="/write">
        Write a story <span aria-hidden="true">↗</span>
      </Link>
    </header>
  );
}
