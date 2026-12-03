export type MockUser = {
  id: number;
  name: string;
  username: string;
  email: string;
};

export type MockPost = {
  id: number;
  userId: number;
  title: string;
  body: string;
};

export const mockUsers: MockUser[] = [
  {
    id: 1,
    name: "Alex Morgan",
    username: "alexmorgan",
    email: "alex@example.com",
  },
  {
    id: 2,
    name: "Sam Rivera",
    username: "samrivera",
    email: "sam@example.com",
  },
];

export const mockPosts: MockPost[] = [
  {
    id: 1,
    userId: 1,
    title: "A small guide to paying attention",
    body: "Good ideas often start with noticing the ordinary.",
  },
  {
    id: 2,
    userId: 2,
    title: "Making room for the unfinished",
    body: "Progress is easier when every first draft does not need to be perfect.",
  },
];

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
