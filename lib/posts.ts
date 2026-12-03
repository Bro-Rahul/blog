import { cacheLife } from "next/cache";
import { CATEGORIES, type BlogPost, type Category } from "@/lib/blog-types";

const API_URL = "https://jsonplaceholder.typicode.com";

type ApiPost = {
  id: number;
  userId: number;
  title: string;
  body: string;
};

type ApiUser = {
  id: number;
  name: string;
  username: string;
};

function isApiPost(value: unknown): value is ApiPost {
  if (typeof value !== "object" || value === null) return false;
  const post = value as Record<string, unknown>;
  return (
    typeof post.id === "number" &&
    typeof post.userId === "number" &&
    typeof post.title === "string" &&
    typeof post.body === "string"
  );
}

function isApiUser(value: unknown): value is ApiUser {
  if (typeof value !== "object" || value === null) return false;
  const user = value as Record<string, unknown>;
  return (
    typeof user.id === "number" &&
    typeof user.name === "string" &&
    typeof user.username === "string"
  );
}

function categoryForPost(id: number): Category {
  return CATEGORIES[(id - 1) % CATEGORIES.length];
}

async function fetchPosts(): Promise<ApiPost[]> {
  const response = await fetch(`${API_URL}/posts`);
  if (!response.ok) {
    throw new Error(`Could not load blog posts (HTTP ${response.status}).`);
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data) || !data.every(isApiPost)) {
    throw new Error("The blog posts API returned data in an unexpected format.");
  }
  return data;
}

async function fetchUsers(): Promise<ApiUser[]> {
  const response = await fetch(`${API_URL}/users`);
  if (!response.ok) {
    throw new Error(`Could not load post authors (HTTP ${response.status}).`);
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data) || !data.every(isApiUser)) {
    throw new Error("The authors API returned data in an unexpected format.");
  }
  return data;
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  "use cache";
  cacheLife("hours");

  const [posts, users] = await Promise.all([fetchPosts(), fetchUsers()]);
  const authors = new Map(users.map((user) => [user.id, user]));

  return posts.map((post) => {
    const author = authors.get(post.userId);
    if (!author) {
      throw new Error(`No author was found for post ${post.id}.`);
    }

    return {
      ...post,
      author: author.name,
      username: author.username,
      category: categoryForPost(post.id),
    };
  });
}

export async function getBlogPost(id: number): Promise<BlogPost | null> {
  "use cache";
  cacheLife("hours");

  const response = await fetch(`${API_URL}/posts/${id}`);
  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`Could not load post ${id} (HTTP ${response.status}).`);
  }

  const data: unknown = await response.json();
  if (!isApiPost(data) || data.id !== id) return null;

  const authorResponse = await fetch(`${API_URL}/users/${data.userId}`);
  if (!authorResponse.ok) {
    throw new Error(
      `Could not load the author for post ${id} (HTTP ${authorResponse.status}).`,
    );
  }

  const authorData: unknown = await authorResponse.json();
  if (!isApiUser(authorData)) {
    throw new Error(`The author for post ${id} has an unexpected format.`);
  }

  return {
    ...data,
    author: authorData.name,
    username: authorData.username,
    category: categoryForPost(data.id),
  };
}
