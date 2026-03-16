import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "../../components/Header";
import ProductDetail from "../../components/Product/ProductDetail";
import { getProductById } from "../../serverApis/productListApi";
import ProductSkeleton from "@/app/components/ui/skeletons";

interface ProductPageProps {
  params: Promise<{ id: string }>;
  
}

async function ProductContent({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) notFound();

  return (
    <>
      <ProductDetail product={product} />
    </>
  );
}


export default async function ProductPage({ params }: ProductPageProps) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Suspense fallback={<ProductSkeleton />}>
          <ProductContent params={params} />
        </Suspense>
      </main>
    </div>
  );
}
