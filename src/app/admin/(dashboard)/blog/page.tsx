import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { deletePost } from "@/lib/actions/blog";
import ConfirmDeleteButton from "@/components/admin/ConfirmDeleteButton";
import ToastOnMount from "@/components/admin/ToastOnMount";
import { PlusIcon, PencilIcon } from "@/components/icons";

export default async function AdminBlogPage({
  searchParams,
}: {
  searchParams: Promise<{ success?: string }>;
}) {
  const { success } = await searchParams;
  const supabase = await createClient();
  const { data: posts } = await supabase
    .from("blog_posts")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <ToastOnMount message={success} />
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl">Blog</h1>
        <Link
          href="/admin/blog/new"
          className="flex items-center gap-2 bg-ink text-cream px-5 py-3 text-xs tracking-[0.15em] uppercase font-medium hover:bg-ink-soft transition-colors"
        >
          <PlusIcon className="w-4 h-4" />
          New Post
        </Link>
      </div>

      <div className="bg-white border border-line overflow-x-auto">
        <table className="w-full text-sm min-w-[600px]">
          <thead>
            <tr className="border-b border-line text-left text-xs tracking-[0.15em] uppercase text-ink/50">
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Author</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {(posts ?? []).map((post) => (
              <tr key={post.id} className="border-b border-line last:border-0">
                <td className="px-4 py-3 font-medium">{post.title}</td>
                <td className="px-4 py-3 text-ink/60">{post.author}</td>
                <td className="px-4 py-3">
                  <span
                    className={`text-[10px] tracking-[0.15em] uppercase font-medium px-2 py-1 ${
                      post.published ? "bg-green-100 text-green-700" : "bg-cream-soft text-ink/50"
                    }`}
                  >
                    {post.published ? "Published" : "Draft"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-4 justify-end">
                    <Link
                      href={`/admin/blog/${post.id}/edit`}
                      className="text-xs hover:underline inline-flex items-center gap-1"
                    >
                      <PencilIcon className="w-3.5 h-3.5" />
                      Edit
                    </Link>
                    <ConfirmDeleteButton action={deletePost.bind(null, post.id)} itemLabel={post.title} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {(!posts || posts.length === 0) && (
          <p className="text-sm text-ink/50 text-center py-12">No posts yet.</p>
        )}
      </div>
    </div>
  );
}
