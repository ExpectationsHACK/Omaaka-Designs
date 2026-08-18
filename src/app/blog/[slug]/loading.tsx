import Skeleton from "@/components/Skeleton";

export default function BlogPostLoading() {
  return (
    <article className="pb-20">
      <Skeleton className="h-[50vh] min-h-[360px] w-full" />
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 pt-12">
        <Skeleton className="h-3 w-32 mb-6" />
        <Skeleton className="h-3 w-48 mb-3" />
        <Skeleton className="h-10 w-full mb-8" />
        <div className="space-y-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      </div>
    </article>
  );
}
