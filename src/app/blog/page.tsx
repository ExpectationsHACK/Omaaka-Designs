import Image from "next/image";
import Link from "next/link";
import { getPublishedPosts } from "@/lib/blog";

export default async function BlogIndexPage() {
  const posts = await getPublishedPosts();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12 text-center">
        <p className="text-xs tracking-[0.25em] uppercase text-blush font-medium mb-2">
          The OMAAKA Journal
        </p>
        <h1 className="font-display text-4xl sm:text-5xl">Stories &amp; Notes</h1>
      </div>

      {posts.length === 0 ? (
        <p className="text-sm text-ink/50 text-center py-16">No posts published yet — check back soon.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {posts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden bg-cream-soft mb-4">
                {post.cover_image_url && (
                  <Image
                    src={post.cover_image_url}
                    alt={post.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
              </div>
              <p className="text-xs text-ink/50 uppercase tracking-wide mb-2">
                {post.published_at &&
                  new Date(post.published_at).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
              </p>
              <h2 className="font-display text-xl mb-2 group-hover:opacity-70 transition-opacity">
                {post.title}
              </h2>
              <p className="text-sm text-ink/60 line-clamp-2">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
