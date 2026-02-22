import { Suspense } from "react";
import Header from "./components/Header";
import dynamic from "next/dynamic";
const HomeContent = dynamic(() => import("./components/HomePage"), { ssr: true });
import { ProductListSkeleton } from "./components/ui/skeletons";

interface PageProps {
  searchParams: Promise<{ search?: string; category?: string; sort?: string }>;
}

export default function Home({ searchParams }: PageProps) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <>
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                <div className="h-10 flex-1 animate-pulse rounded-lg border border-gray-300 bg-gray-200" />
                <div className="flex gap-3">
                  <div className="h-10 w-36 animate-pulse rounded-lg bg-gray-200" />
                  <div className="h-10 w-32 animate-pulse rounded-lg bg-gray-200" />
                </div>
              </div>
              <div className="mt-8">
                <ProductListSkeleton />
              </div>
            </>
          }
        >
          <HomeContent searchParams={searchParams} />
        </Suspense>
      </main>
    </div>
  );
}
