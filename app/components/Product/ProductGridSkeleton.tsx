export default function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="flex flex-col rounded-lg border border-gray-200 bg-white"
        >
          <div className="aspect-square w-full animate-pulse bg-gray-200" />
          <div className="flex flex-1 flex-col p-4">
            <div className="mb-2 h-4 w-3/4 animate-pulse rounded bg-gray-200" />
            <div className="mb-2 h-3 w-1/2 animate-pulse rounded bg-gray-200" />
            <div className="mb-3 space-y-2">
              <div className="h-3 w-full animate-pulse rounded bg-gray-200" />
              <div className="h-3 w-full animate-pulse rounded bg-gray-200" />
              <div className="h-3 w-2/3 animate-pulse rounded bg-gray-200" />
            </div>
            <div className="mb-2 flex gap-1">
              {[...Array(5)].map((_, j) => (
                <div
                  key={j}
                  className="h-4 w-4 animate-pulse rounded bg-gray-200"
                />
              ))}
            </div>
            <div className="mt-2 h-6 w-1/4 animate-pulse rounded bg-gray-200" />
          </div>
        </div>
      ))}
    </div>
  );
}
