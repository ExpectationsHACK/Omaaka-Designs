import BlogForm from "@/components/admin/BlogForm";
import { createPost } from "@/lib/actions/blog";

export default function NewPostPage() {
  return (
    <div>
      <h1 className="font-display text-3xl mb-8">New Post</h1>
      <BlogForm action={createPost} submitLabel="Create Post" />
    </div>
  );
}
