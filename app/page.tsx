import type { Metadata } from "next";
import Link from "next/link";
import { BlogFeed } from "@/components/blog-feed";
import { getBlogPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Stories for your in-between",
  description:
    "A thoughtful collection of stories about creativity, culture, work, and the everyday.",
};

export default async function Home() {
  const posts = await getBlogPosts();

  return (
    <main>
      <section className="intro page-shell">
        <div className="intro-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> A journal for curious minds</p>
          <h1>Stories for your <em>in-between.</em></h1>
          <p className="intro-description">
            Notes on the things we make, the lives we lead, and everything that
            happens between the lines.
          </p>
          <Link className="text-link" href="#stories">
            Find your next read <span aria-hidden="true">↓</span>
          </Link>
          <span className="intro-link-divider" aria-hidden="true">·</span>
          <Link className="text-link" href="/write">
            Write your own <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="intro-art" aria-hidden="true">
          <div className="art-sun" />
          <div className="art-orbit art-orbit-one" />
          <div className="art-orbit art-orbit-two" />
          <span className="art-caption">VOL. 01&nbsp; / &nbsp;EST. 2025</span>
          <span className="art-side-note">A LITTLE SPACE TO THINK</span>
        </div>
        <div className="intro-bottom">
          <span>Independent ideas, shared openly.</span>
          <span>Scroll to explore <span aria-hidden="true">↓</span></span>
        </div>
      </section>

      <section className="stories-section" id="stories">
        <div className="page-shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">The latest from the journal</p>
              <h2>Explore the stories</h2>
            </div>
            <p className="section-note">A fresh perspective, whenever you need one.</p>
          </div>
          <BlogFeed posts={posts} />
        </div>
      </section>
    </main>
  );
}
