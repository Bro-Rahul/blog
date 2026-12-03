import { isRecord, mockUsers, type MockUser } from "@/lib/mock-api-data";

export async function GET() {
  return Response.json(mockUsers);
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
    typeof body.name !== "string" ||
    !body.name.trim() ||
    typeof body.username !== "string" ||
    !body.username.trim() ||
    typeof body.email !== "string" ||
    !body.email.trim()
  ) {
    return Response.json(
      { error: "name, username, and email are required." },
      { status: 400 },
    );
  }

  const user: MockUser = {
    id: Math.max(0, ...mockUsers.map((item) => item.id)) + 1,
    name: body.name.trim(),
    username: body.username.trim(),
    email: body.email.trim(),
  };
  mockUsers.push(user);

  return Response.json(user, { status: 201 });
}
