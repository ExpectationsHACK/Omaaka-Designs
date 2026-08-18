import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import BlogForm from "@/components/admin/BlogForm";
import { updatePost } from "@/lib/actions/blog";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: post } = await supabase.from("blog_posts").select("*").eq("id", id).single();
  if (!post) notFound();

  return (
    <div>
      <h1 className="font-display text-3xl mb-8">Edit Post</h1>
      <BlogForm
        action={updatePost.bind(null, id)}
        initial={{
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          content: post.content,
          author: post.author,
          cover_image_url: post.cover_image_url,
          published: post.published,
        }}
        submitLabel="Save Changes"
      />
    </div>
  );
}
