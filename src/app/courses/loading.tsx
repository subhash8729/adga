import {
  CardGridSkeleton,
  PageHeaderSkeleton,
  Skeleton,
} from "@/components/ui/Skeleton";

export default function CoursesLoading() {
  return (
    <div role="status" aria-label="Loading courses" className="min-h-screen bg-white pt-[76px] md:pt-[96px]">
      <PageHeaderSkeleton />
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          <Skeleton className="h-9 w-20 rounded-full" />
          <Skeleton className="h-9 w-24 rounded-full" />
          <Skeleton className="h-9 w-20 rounded-full" />
        </div>
        <CardGridSkeleton count={6} />
      </div>
      <span className="sr-only">Loading courses...</span>
    </div>
  );
}
