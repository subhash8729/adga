import { PageHeaderSkeleton, Skeleton } from "@/components/ui/Skeleton";

export default function CoursesLoading() {
  return (
    <div
      role="status"
      aria-label="Loading courses"
      className="min-h-screen bg-white pt-[76px] md:pt-[96px]"
    >
      <PageHeaderSkeleton />
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="mb-10 flex flex-wrap justify-center gap-3 md:mb-12">
          <Skeleton className="h-[38px] w-16 rounded-md" />
          <Skeleton className="h-[38px] w-20 rounded-md" />
          <Skeleton className="h-[38px] w-14 rounded-md" />
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col items-center rounded-xl border border-gray-100 bg-[#f8f9fb] px-6 py-8 shadow-[0_6px_22px_rgba(15,23,42,0.06)]"
            >
              <Skeleton className="mb-5 h-14 w-14 rounded-xl" />
              <Skeleton className="h-5 w-4/5" />
              <Skeleton className="mt-2 h-5 w-1/2" />
              <Skeleton className="mt-4 h-3.5 w-full" />
              <Skeleton className="mt-2 h-3.5 w-5/6" />
              <Skeleton className="mt-2 h-3.5 w-2/3" />
              <Skeleton className="mt-7 h-10 w-[136px] rounded-md" />
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Loading courses...</span>
    </div>
  );
}
