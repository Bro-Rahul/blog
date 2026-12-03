import {
  isRecord,
  mockPosts,
  mockUsers,
  type MockPost,
} from "@/lib/mock-api-data";

export async function GET() {
  return Response.json(mockPosts);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Request body must be valid JSON." },
      { status: 400 },
    );
  }

  if (
    !isRecord(body) ||
    typeof body.userId !== "number" ||
    !Number.isInteger(body.userId) ||
    typeof body.title !== "string" ||
    !body.title.trim() ||
    typeof body.body !== "string" ||
    !body.body.trim()
  ) {
    return Response.json(
      { error: "userId, title, and body are required." },
      { status: 400 },
    );
  }

  if (!mockUsers.some((user) => user.id === body.userId)) {
    return Response.json(
      { error: "userId must reference an existing user." },
      { status: 400 },
    );
  }

  const post: MockPost = {
    id: Math.max(0, ...mockPosts.map((item) => item.id)) + 1,
    userId: body.userId,
    title: body.title.trim(),
    body: body.body.trim(),
  };
  mockPosts.push(post);

  return Response.json(post, { status: 201 });
}
