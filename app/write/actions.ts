"use server";

export type BlogFormState = {
  status: "idle" | "success" | "error";
  message: string;
};

export async function submitBlog(
  _previousState: BlogFormState,
  formData: FormData,
): Promise<BlogFormState> {
  const title = String(formData.get("title") ?? "").trim();
  const author = String(formData.get("author") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();

  if (!title || !author || !category || !body) {
    return { status: "error", message: "Please complete every field." };
  }

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, author, category, body, userId: 1 }),
    });

    if (!response.ok) {
      throw new Error(`Submission failed (${response.status}).`);
    }

    return {
      status: "success",
      message: "Your story has been submitted successfully.",
    };
  } catch {
    return {
      status: "error",
      message: "We could not submit your story. Please try again.",
    };
  }
}
