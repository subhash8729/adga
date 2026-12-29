import { Skeleton } from "@/components/ui/Skeleton";

export default function BlogDetailLoading() {
  return (
    <div role="status" aria-label="Loading article" className="min-h-screen bg-white pt-[76px] md:pt-[96px]">
      <article className="mx-auto max-w-4xl space-y-5 px-4 py-12 md:px-8">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-6 w-24 rounded-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-5 w-1/2" />
        <Skeleton className="my-6 aspect-[16/9] w-full rounded-2xl" />
        <div className="space-y-3 pt-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-11/12" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
          <Skeleton className="h-4 w-full" />
        </div>
      </article>
      <span className="sr-only">Loading article...</span>
    </div>
  );
}
