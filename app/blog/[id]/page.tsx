import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPost, getBlogPosts } from "@/lib/posts";

type PostPageProps = {
  params: Promise<{ id: string }>;
};

function parsePostId(value: string) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ id: String(post.id) }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { id: value } = await params;
  const id = parsePostId(value);
  if (id === null) return { title: "Story not found" };


  const post = await getBlogPost(id);
  if (!post) return { title: "Story not found" };

  const title = post.title.charAt(0).toUpperCase() + post.title.slice(1);
  return {
    title,
    description: post.body,
    openGraph: {
      title,
      description: post.body,
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }: PostPageProps) {
  const { id: value } = await params;
  await new Promise((resolve, reject) => {
    setTimeout(resolve, 5000);
  });
  const id = parsePostId(value);
  if (id === null) notFound();

  const [post, allPosts] = await Promise.all([
    getBlogPost(id),
    getBlogPosts(),
  ]);
  if (!post) notFound();

  const relatedPosts = allPosts
    .filter((item) => item.id !== post.id)
    .slice(0, 3);
  const title = post.title.charAt(0).toUpperCase() + post.title.slice(1);
  const paragraphs = post.body.split("\n").filter(Boolean);

  return (
    <main className="post-page page-shell">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/#stories">Stories</Link>
        <span aria-hidden="true">/</span>
        <span>{post.category}</span>
      </nav>

      <article className="post-article">
        <header className="post-header">
          <p className="story-category">{post.category} <span> / </span> Story {String(post.id).padStart(2, "0")}</p>
          <h1>{title}</h1>
          <p className="post-deck">{post.body.split("\n")[0]}</p>
          <div className="post-byline">
            <div className="author-avatar" aria-hidden="true">{post.author.charAt(0)}</div>
            <div>
              <span className="byline-name">{post.author}</span>
              <span className="byline-handle">@{post.username}</span>
            </div>
            <span className="byline-divider" aria-hidden="true" />
            <span>{Math.max(1, Math.ceil(post.body.trim().split(/\s+/).length / 200))} min read</span>
          </div>
        </header>

        <div className={`post-art cover-${post.category.toLowerCase()}`} aria-hidden="true">
          <span className="cover-index">{String(post.id).padStart(2, "0")}</span>
          <span className="cover-shape cover-shape-one" />
          <span className="cover-shape cover-shape-two" />
          <span className="cover-label">{post.category} / Journal</span>
        </div>

        <div className="post-body">
          {paragraphs.map((paragraph, index) => (
            <p className={index === 0 ? "post-dropcap" : undefined} key={`${post.id}-${index}`}>
              {paragraph}
            </p>
          ))}
          <div className="post-end-mark" aria-hidden="true">✳</div>
        </div>
      </article>

      <section className="related-section" aria-labelledby="related-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Keep wandering</p>
            <h2 id="related-heading">More to explore</h2>
          </div>
          <Link className="text-link" href="/#stories">All stories <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="related-grid">
          {relatedPosts.map((related) => (
            <Link className="related-card" href={`/blog/${related.id}`} key={related.id}>
              <span className={`related-art cover-${related.category.toLowerCase()}`} aria-hidden="true">
                <span className="cover-shape cover-shape-one" />
                <span className="cover-shape cover-shape-two" />
              </span>
              <span className="story-category">{related.category} <span> / </span> Story {String(related.id).padStart(2, "0")}</span>
              <span className="related-title">{related.title.charAt(0).toUpperCase() + related.title.slice(1)}</span>
              <span className="related-author">{related.author}</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
