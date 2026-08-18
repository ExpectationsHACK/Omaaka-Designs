import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedPostBySlug } from "@/lib/blog";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) notFound();

  const paragraphs = post.content.split(/\n{2,}/).filter(Boolean);

  return (
    <article className="pb-20">
      {post.cover_image_url && (
        <div className="relative h-[50vh] min-h-[360px] bg-ink">
          <Image src={post.cover_image_url} alt={post.title} fill className="object-cover opacity-80" />
        </div>
      )}

      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 pt-12">
        <Link href="/blog" className="text-xs tracking-[0.15em] uppercase font-medium text-ink/50 hover:text-ink">
          &larr; Back to Journal
        </Link>
        <p className="text-xs text-ink/50 uppercase tracking-wide mt-6 mb-2">
          {post.author}
          {post.published_at &&
            ` · ${new Date(post.published_at).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}`}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl mb-8">{post.title}</h1>

        <div className="prose-content space-y-5">
          {paragraphs.map((p, i) => (
            <p key={i} className="text-ink/80 leading-relaxed">
              {p}
            </p>
          ))}
        </div>
      </div>
    </article>
  );
}
