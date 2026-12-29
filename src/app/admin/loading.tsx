import { Skeleton, TableSkeleton } from "@/components/ui/Skeleton";

export default function AdminLoading() {
  return (
    <div role="status" aria-label="Loading admin panel" className="space-y-6">
      <div className="space-y-3 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
        <Skeleton className="h-7 w-64" />
        <Skeleton className="h-4 w-96 max-w-full" />
        <div className="flex flex-wrap gap-3 pt-2">
          <Skeleton className="h-9 w-32 rounded-lg" />
          <Skeleton className="h-9 w-32 rounded-lg" />
          <Skeleton className="h-9 w-28 rounded-lg" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center justify-between rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100"
          >
            <div className="space-y-2">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-8 w-12" />
            </div>
            <Skeleton className="h-12 w-12 rounded-xl" />
          </div>
        ))}
      </div>

      <TableSkeleton rows={6} />
      <span className="sr-only">Loading admin panel...</span>
    </div>
  );
}
