export const CATEGORIES = ["Ideas", "Culture", "Work", "Design", "Living"] as const;

export type Category = (typeof CATEGORIES)[number];

export type BlogPost = {
  id: number;
  userId: number;
  title: string;
  body: string;
  author: string;
  username: string;
  category: Category;
};
