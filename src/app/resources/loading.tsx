import { PageHeaderSkeleton, Skeleton } from "@/components/ui/Skeleton";

export default function ResourcesLoading() {
  return (
    <div role="status" aria-label="Loading resources" className="min-h-screen bg-white pt-[76px] md:pt-[96px]">
      <PageHeaderSkeleton />
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <Skeleton className="h-12 w-12 rounded-xl" />
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-3.5 w-full" />
              <Skeleton className="h-3.5 w-2/3" />
              <Skeleton className="mt-4 h-10 w-full rounded-lg" />
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Loading resources...</span>
    </div>
  );
}
