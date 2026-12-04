"use client";

import { useActionState } from "react";
import { CATEGORIES } from "@/lib/blog-types";
import { submitBlog, type BlogFormState } from "@/app/write/actions";

const initialState: BlogFormState = { status: "idle", message: "" };

export function WriteBlogForm() {
  const [state, formAction, isPending] = useActionState(
    submitBlog,
    initialState,
  );

  return (
    <form className="write-form" action={formAction}>
      <div className="form-row">
        <label>
          <span>Story title</span>
          <input name="title" type="text" placeholder="Give your story a title" required />
        </label>
        <label>
          <span>Author name</span>
          <input name="author" type="text" placeholder="Your name" required />
        </label>
      </div>

      <label>
        <span>Category</span>
        <select name="category" defaultValue="Ideas" required>
          <option value="" disabled>Select a category</option>
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </label>

      <label>
        <span>Your story</span>
        <textarea
          name="body"
          rows={12}
          placeholder="Start writing..."
          required
        />
      </label>

      {state.message && (
        <p className={`form-status form-status-${state.status}`} role="status">
          {state.message}
        </p>
      )}

      <button className="publish-button" type="submit" disabled={isPending}>
        {isPending ? "Submitting..." : "Submit story"}
        <span aria-hidden="true">↗</span>
      </button>
    </form>
  );
}
