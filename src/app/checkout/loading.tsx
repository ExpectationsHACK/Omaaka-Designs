import Skeleton from "@/components/Skeleton";

export default function CheckoutLoading() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-5 gap-12">
      <div className="lg:col-span-3">
        <Skeleton className="h-10 w-40 mb-8" />
        <div className="space-y-8">
          <Skeleton className="h-12 w-full" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
          <Skeleton className="h-14 w-full" />
        </div>
      </div>
      <div className="lg:col-span-2">
        <Skeleton className="h-64 w-full" />
      </div>
    </div>
  );
}
