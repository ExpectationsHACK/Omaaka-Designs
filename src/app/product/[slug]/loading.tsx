import Skeleton from "@/components/Skeleton";

export default function ProductLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        <div>
          <Skeleton className="aspect-[4/5] w-full mb-3" />
          <div className="flex gap-3">
            <Skeleton className="w-20 aspect-[4/5]" />
            <Skeleton className="w-20 aspect-[4/5]" />
          </div>
        </div>
        <div className="lg:pt-4">
          <Skeleton className="h-5 w-16 mb-4" />
          <Skeleton className="h-10 w-3/4 mb-3" />
          <Skeleton className="h-4 w-1/4 mb-4" />
          <Skeleton className="h-6 w-24 mb-6" />
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-5/6 mb-8" />
          <Skeleton className="h-3 w-16 mb-3" />
          <div className="flex gap-2 mb-8">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-11 w-11" />
            ))}
          </div>
          <Skeleton className="h-14 w-full sm:w-72" />
        </div>
      </div>
    </div>
  );
}
