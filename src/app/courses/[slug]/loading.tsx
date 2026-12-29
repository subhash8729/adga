import { Skeleton } from "@/components/ui/Skeleton";

export default function CourseDetailLoading() {
  return (
    <div role="status" aria-label="Loading course details" className="min-h-screen bg-white pt-[76px] md:pt-[96px]">
      <div className="bg-gradient-to-br from-orange-50/50 via-white to-amber-50/30 px-4 py-12 md:px-10">
        <div className="mx-auto max-w-6xl">
          <Skeleton className="mb-6 h-4 w-36" />
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div className="space-y-4">
              <Skeleton className="h-6 w-20 rounded-full" />
              <Skeleton className="h-10 w-5/6" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <div className="grid grid-cols-2 gap-3 pt-2">
                <Skeleton className="h-16 rounded-xl" />
                <Skeleton className="h-16 rounded-xl" />
              </div>
              <div className="flex gap-3 pt-2">
                <Skeleton className="h-11 w-36 rounded-lg" />
                <Skeleton className="h-11 w-36 rounded-lg" />
              </div>
            </div>
            <Skeleton className="aspect-[16/11] w-full rounded-3xl" />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-12 md:px-10">
        <Skeleton className="h-40 w-full rounded-2xl" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Skeleton className="h-48 rounded-2xl" />
          <Skeleton className="h-48 rounded-2xl" />
        </div>
      </div>
      <span className="sr-only">Loading course details...</span>
    </div>
  );
}
