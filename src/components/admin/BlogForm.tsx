"use client";

import { useActionState } from "react";
import ImageUploadField from "./ImageUploadField";
import { SpinnerIcon } from "@/components/icons";

type InitialPost = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  cover_image_url: string | null;
  published: boolean;
};

type FormAction = (
  prevState: { error: string | null },
  formData: FormData
) => Promise<{ error: string | null }>;

export default function BlogForm({
  action,
  initial,
  submitLabel,
}: {
  action: FormAction;
  initial?: InitialPost;
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState(action, { error: null });

  return (
    <form action={formAction} className="max-w-2xl space-y-8">
      {state.error && (
        <p className="text-sm bg-red-50 border border-red-200 text-red-700 px-4 py-3">
          {state.error}
        </p>
      )}

      <div>
        <label className="text-xs text-ink/60 block mb-1.5">Title</label>
        <input
          required
          name="title"
          defaultValue={initial?.title}
          className="w-full border border-line px-3 py-2.5 text-sm focus:outline-none focus:border-ink"
        />
      </div>

      <div>
        <label className="text-xs text-ink/60 block mb-1.5">
          Slug <span className="text-ink/30">(auto-generated if blank)</span>
        </label>
        <input
          name="slug"
          defaultValue={initial?.slug}
          className="w-full border border-line px-3 py-2.5 text-sm focus:outline-none focus:border-ink"
        />
      </div>

      <div>
        <label className="text-xs text-ink/60 block mb-1.5">Author</label>
        <input
          name="author"
          defaultValue={initial?.author ?? "OMAAKA Studio"}
          className="w-full border border-line px-3 py-2.5 text-sm focus:outline-none focus:border-ink"
        />
      </div>

      <div>
        <label className="text-xs text-ink/60 block mb-1.5">Excerpt</label>
        <textarea
          name="excerpt"
          rows={2}
          defaultValue={initial?.excerpt}
          className="w-full border border-line px-3 py-2.5 text-sm focus:outline-none focus:border-ink"
        />
      </div>

      <div>
        <label className="text-xs text-ink/60 block mb-1.5">
          Content <span className="text-ink/30">(separate paragraphs with a blank line)</span>
        </label>
        <textarea
          name="content"
          rows={12}
          defaultValue={initial?.content}
          className="w-full border border-line px-3 py-2.5 text-sm focus:outline-none focus:border-ink"
        />
      </div>

      <ImageUploadField
        label="Cover Image"
        fileFieldName="coverFile"
        urlFieldName="coverUrl"
        initialUrl={initial?.cover_image_url}
      />

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          name="published"
          defaultChecked={initial?.published ?? false}
          className="w-4 h-4"
        />
        Published (visible on the public Journal)
      </label>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center gap-2 bg-ink text-cream px-8 py-4 text-xs tracking-[0.2em] uppercase font-medium hover:bg-ink-soft transition-colors disabled:opacity-50"
      >
        {pending && <SpinnerIcon className="w-4 h-4" />}
        {pending ? "Saving…" : submitLabel}
      </button>
    </form>
  );
}
