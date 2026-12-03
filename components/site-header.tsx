import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header page-shell">
      <Link className="wordmark" href="/" aria-label="Margin home">
        margin<span>.</span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        <Link href="/#stories">Stories</Link>
        <Link href="/#about">About</Link>
      </nav>
      <Link className="header-cta" href="/#stories">
        Take a look <span aria-hidden="true">↗</span>
      </Link>
    </header>
  );
}
