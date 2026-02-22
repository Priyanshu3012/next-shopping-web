function ProductListCardSkeleton() {
  return (
    <div className="flex flex-col rounded-lg border border-gray-200 bg-white">
      <div className="aspect-square w-full animate-pulse rounded-t-lg bg-gray-200" />
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 h-4 w-3/4 animate-pulse rounded bg-gray-200" />
        <div className="mb-2 h-3 w-20 animate-pulse rounded bg-gray-200" />
        <div className="mb-3 space-y-1">
          <div className="h-3 w-full animate-pulse rounded bg-gray-200" />
          <div className="h-3 w-full animate-pulse rounded bg-gray-200" />
          <div className="h-3 w-2/3 animate-pulse rounded bg-gray-200" />
        </div>
        <div className="mb-2 flex gap-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-4 w-4 animate-pulse rounded bg-gray-200" />
          ))}
          <div className="ml-1 h-4 w-8 animate-pulse rounded bg-gray-200" />
        </div>
        <div className="mt-2 h-6 w-16 animate-pulse rounded bg-gray-200" />
      </div>
    </div>
  );
}

export function ProductListSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {[...Array(8)].map((_, i) => (
        <ProductListCardSkeleton key={i} />
      ))}
    </div>
  );
}

export default function ProductSkeleton() {
    return (
        <div className="grid gap-8 lg:grid-cols-2">
            <div className="aspect-square animate-pulse rounded-lg bg-gray-200" />
            <div className="space-y-4">
                <div className="h-4 w-24 animate-pulse rounded bg-gray-200" />
                <div className="h-8 w-3/4 animate-pulse rounded bg-gray-200" />
                <div className="h-10 w-32 animate-pulse rounded bg-gray-200" />
                <div className="h-6 w-48 animate-pulse rounded bg-gray-200" />
                <div className="space-y-2">
                    <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
                    <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
                </div>
                <div className="flex gap-3 pt-4">
                    <div className="h-12 w-32 animate-pulse rounded bg-gray-200" />
                    <div className="h-12 w-28 animate-pulse rounded bg-gray-200" />
                </div>
            </div>
        </div>
    );
}