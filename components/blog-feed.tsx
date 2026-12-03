"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CATEGORIES, type BlogPost, type Category } from "@/lib/blog-types";

function titleCase(title: string) {
  return title.charAt(0).toUpperCase() + title.slice(1);
}

function readingTime(body: string) {
  return Math.max(1, Math.ceil(body.trim().split(/\s+/).length / 200));
}

function StoryCover({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  return (
    <div
      className={`story-cover cover-${post.category.toLowerCase()}${featured ? " story-cover-featured" : ""}`}
      aria-hidden="true"
    >
      <span className="cover-index">{String(post.id).padStart(2, "0")}</span>
      <span className="cover-shape cover-shape-one" />
      <span className="cover-shape cover-shape-two" />
      <span className="cover-label">{post.category} / Journal</span>
    </div>
  );
}

function StoryMeta({ post }: { post: BlogPost }) {
  return (
    <div className="story-meta">
      <span>{post.author}</span>
      <span className="meta-separator" aria-hidden="true">·</span>
      <span>{readingTime(post.body)} min read</span>
    </div>
  );
}

export function BlogFeed({ posts }: { posts: BlogPost[] }) {
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        activeCategory === "All" || post.category === activeCategory;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${post.title} ${post.body} ${post.author} ${post.category}`
          .toLowerCase()
          .includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, posts, query]);

  const featuredPost = filteredPosts[0];
  const morePosts = filteredPosts.slice(1, page * 9);

  return (
    <div className="feed">
      <div className="feed-controls">
        <div className="category-list" aria-label="Filter stories by category">
          {(["All", ...CATEGORIES] as const).map((category) => (
            <button
              className={`category-button${activeCategory === category ? " is-active" : ""}`}
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setPage(1);
              }}
              type="button"
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
        </div>
        <label className="search-field">
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
            <circle cx="8.8" cy="8.8" r="5.8" />
            <path d="m13.2 13.2 4 4" />
          </svg>
          <input
            type="search"
            placeholder="Search stories"
            aria-label="Search stories"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
          />
          <span className="search-shortcut" aria-hidden="true">⌕</span>
        </label>
      </div>

      <p className="results-count" aria-live="polite">
        Showing <strong>{filteredPosts.length}</strong>{" "}
        {filteredPosts.length === 1 ? "story" : "stories"}
      </p>

      {featuredPost ? (
        <>
          <article className="featured-story">
            <Link
              className="featured-cover-link"
              href={`/blog/${featuredPost.id}`}
              aria-label={`Read ${titleCase(featuredPost.title)}`}
            >
              <StoryCover post={featuredPost} featured />
            </Link>
            <div className="featured-copy">
              <p className="eyebrow"><span className="eyebrow-dot" /> Editor&apos;s pick</p>
              <p className="story-category">{featuredPost.category} <span> / </span> Featured story</p>
              <h3>
                <Link href={`/blog/${featuredPost.id}`}>
                  {titleCase(featuredPost.title)}
                </Link>
              </h3>
              <p className="story-excerpt">{featuredPost.body}</p>
              <StoryMeta post={featuredPost} />
              <Link className="round-link" href={`/blog/${featuredPost.id}`}>
                <span>Read the story</span>
                <span className="round-link-icon" aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>

          {morePosts.length > 0 && (
            <div className="story-grid">
              {morePosts.map((post) => (
                <article className="story-card" key={post.id}>
                  <Link
                    className="story-card-cover"
                    href={`/blog/${post.id}`}
                    aria-label={`Read ${titleCase(post.title)}`}
                  >
                    <StoryCover post={post} />
                  </Link>
                  <div className="story-card-copy">
                    <p className="story-category">{post.category} <span> / </span> Story {String(post.id).padStart(2, "0")}</p>
                    <h3>
                      <Link href={`/blog/${post.id}`}>{titleCase(post.title)}</Link>
                    </h3>
                    <p className="story-excerpt">{post.body}</p>
                    <StoryMeta post={post} />
                  </div>
                </article>
              ))}
            </div>
          )}
          {filteredPosts.length > page * 9 && (
            <div className="load-more-wrap">
              <button
                className="load-more"
                onClick={() => setPage((currentPage) => currentPage + 1)}
                type="button"
              >
                Load more stories <span aria-hidden="true">↓</span>
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="empty-state">
          <span className="empty-mark" aria-hidden="true">○</span>
          <h3>No stories found</h3>
          <p>Try a different search or choose another topic.</p>
          <button
            className="text-link"
            type="button"
            onClick={() => {
              setActiveCategory("All");
              setQuery("");
              setPage(1);
            }}
          >
            Clear filters <span aria-hidden="true">↗</span>
          </button>
        </div>
      )}
    </div>
  );
}
