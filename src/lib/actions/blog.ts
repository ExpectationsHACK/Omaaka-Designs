"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { assertValidImageFile } from "./upload-validation";

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

async function uploadCoverIfProvided(
  supabase: Awaited<ReturnType<typeof createClient>>,
  file: FormDataEntryValue | null,
  fallbackUrl: string
): Promise<string | null> {
  if (file instanceof File && file.size > 0) {
    assertValidImageFile(file);
    const ext = file.name.split(".").pop() || "jpg";
    const path = `${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from("blog-images").upload(path, file);
    if (error) throw new Error(error.message);
    const { data } = supabase.storage.from("blog-images").getPublicUrl(path);
    return data.publicUrl;
  }
  return fallbackUrl || null;
}

function readPostFields(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const author = String(formData.get("author") ?? "OMAAKA Studio").trim() || "OMAAKA Studio";
  const published = formData.get("published") === "on";

  return { title, slug: slugify(slugInput || title), excerpt, content, author, published };
}

export async function createPost(_prevState: { error: string | null }, formData: FormData) {
  const supabase = await createClient();
  const fields = readPostFields(formData);

  if (!fields.title) return { error: "Title is required." };

  try {
    const coverUrl = await uploadCoverIfProvided(
      supabase,
      formData.get("coverFile"),
      String(formData.get("coverUrl") ?? "")
    );

    const { error } = await supabase.from("blog_posts").insert({
      title: fields.title,
      slug: fields.slug,
      excerpt: fields.excerpt,
      content: fields.content,
      author: fields.author,
      cover_image_url: coverUrl,
      published: fields.published,
      published_at: fields.published ? new Date().toISOString() : null,
    });

    if (error) return { error: error.message };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Failed to create post." };
  }

  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  redirect(`/admin/blog?success=${encodeURIComponent(`"${fields.title}" was created.`)}`);
}

export async function updatePost(
  id: string,
  _prevState: { error: string | null },
  formData: FormData
) {
  const supabase = await createClient();
  const fields = readPostFields(formData);

  if (!fields.title) return { error: "Title is required." };

  try {
    const { data: existing } = await supabase
      .from("blog_posts")
      .select("cover_image_url, slug, published, published_at")
      .eq("id", id)
      .single();

    const coverUrl = await uploadCoverIfProvided(
      supabase,
      formData.get("coverFile"),
      String(formData.get("coverUrl") ?? existing?.cover_image_url ?? "")
    );

    const publishedAt = fields.published
      ? existing?.published_at ?? new Date().toISOString()
      : null;

    const { error } = await supabase
      .from("blog_posts")
      .update({
        title: fields.title,
        slug: fields.slug,
        excerpt: fields.excerpt,
        content: fields.content,
        author: fields.author,
        cover_image_url: coverUrl,
        published: fields.published,
        published_at: publishedAt,
      })
      .eq("id", id);

    if (error) return { error: error.message };

    revalidatePath(`/blog/${existing?.slug}`);
    revalidatePath(`/blog/${fields.slug}`);
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Failed to update post." };
  }

  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  redirect(`/admin/blog?success=${encodeURIComponent(`"${fields.title}" was updated.`)}`);
}

export async function deletePost(id: string) {
  const supabase = await createClient();
  await supabase.from("blog_posts").delete().eq("id", id);
  revalidatePath("/admin/blog");
  revalidatePath("/blog");
}
