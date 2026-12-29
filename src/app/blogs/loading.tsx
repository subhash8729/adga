import {
  CardGridSkeleton,
  PageHeaderSkeleton,
  Skeleton,
} from "@/components/ui/Skeleton";

export default function BlogsLoading() {
  return (
    <div role="status" aria-label="Loading blogs" className="min-h-screen bg-white pt-[76px] md:pt-[96px]">
      <PageHeaderSkeleton />
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-8 w-24 rounded-full" />
          ))}
        </div>
        <CardGridSkeleton count={6} />
      </div>
      <span className="sr-only">Loading blogs...</span>
    </div>
  );
}
