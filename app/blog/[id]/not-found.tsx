import Link from "next/link";

export default function PostNotFound() {
  return (
    <main className="not-found-page page-shell">
      <p className="eyebrow"><span className="eyebrow-dot" /> Lost in the margins</p>
      <p className="not-found-code">404</p>
      <h1>This story isn&apos;t here.</h1>
      <p>The page may have moved, or the story may never have been written.</p>
      <Link className="round-link" href="/">
        <span>Back to the journal</span>
        <span className="round-link-icon" aria-hidden="true">↗</span>
      </Link>
    </main>
  );
}
