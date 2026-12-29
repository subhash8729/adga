import { Skeleton } from "@/components/ui/Skeleton";

export default function RootLoading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="min-h-screen bg-white"
    >
      {/* Top Navbar shimmer */}
      <div className="fixed inset-x-0 top-0 z-50 border-b border-gray-100 bg-white px-4 py-3 shadow-sm md:px-8">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between">
          <Skeleton className="h-12 w-12 rounded-xl" />
          <div className="hidden items-center gap-6 lg:flex">
            {Array.from({ length: 7 }).map((_, i) => (
              <Skeleton key={i} className="h-4 w-20" />
            ))}
          </div>
          <Skeleton className="h-10 w-28 rounded-md" />
        </div>
      </div>

      {/* Main content shimmer */}
      <div className="pt-[76px] md:pt-[96px]">
        <Skeleton className="h-14 w-full rounded-none" />
        <Skeleton className="aspect-[16/5] w-full rounded-none" />

        <div className="mx-auto max-w-6xl space-y-6 px-4 py-12 md:px-8">
          <div className="flex flex-col items-center gap-3">
            <Skeleton className="h-8 w-56" />
            <Skeleton className="h-1 w-16 rounded-full" />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="space-y-3 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
              >
                <Skeleton className="h-12 w-12 rounded-xl" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="h-3.5 w-4/5" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <span className="sr-only">Loading...</span>
    </div>
  );
}
