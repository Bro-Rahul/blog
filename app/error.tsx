"use client";

import { useEffect } from "react";

export default function AppError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="not-found-page page-shell">
      <p className="eyebrow"><span className="eyebrow-dot" /> A pause in the journal</p>
      <h1>We couldn&apos;t load the stories.</h1>
      <p>Please try again. If the problem continues, come back in a little while.</p>
      <button className="round-link retry-button" onClick={retry} type="button">
        <span>Try again</span>
        <span className="round-link-icon" aria-hidden="true">↻</span>
      </button>
    </main>
  );
}
