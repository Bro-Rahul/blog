import type { Metadata } from "next";
import Link from "next/link";
import { WriteBlogForm } from "@/components/write-blog-form";

export const metadata: Metadata = {
  title: "Write a story",
  description: "Share an idea, reflection, or story with the Margin journal.",
};

export default function WritePage() {
  return (
    <main className="write-page page-shell">
      <Link className="breadcrumbs" href="/">
        <span>Home</span>
        <span aria-hidden="true">/</span>
        <strong>Write</strong>
      </Link>

      <section className="write-heading">
        <p className="eyebrow"><span className="eyebrow-dot" /> Share with the journal</p>
        <h1>Write a new <em>story.</em></h1>
        <p>Put a thought into words. A good story can start with a single honest line.</p>
      </section>

      <WriteBlogForm />
    </main>
  );
}
