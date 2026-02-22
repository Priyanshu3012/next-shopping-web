import dynamic from "next/dynamic";
import { getProductListApi } from "../serverApis/productListApi";
import type { Product } from "../types/products";

const AllProduct = dynamic(() => import("./Product/AllProduct"), { ssr: true });
const ProductFilters = dynamic(() => import("./Product/ProductFilters"), { ssr: true });

const SORT_OPTIONS = [
    { value: "1", label: "Price: Low to High" },
    { value: "2", label: "Price: High to Low" },
    { value: "3", label: "Rating: High to Low" },
    { value: "4", label: "Name: A to Z" },
    { value: "5", label: "Name: Z to A" },
] as const;

export default async function HomeContent({
    searchParams,
}: {
    searchParams: Promise<{ search?: string; category?: string; sort?: string }>;
}) {
    const params = await searchParams;
    const searchQuery = params.search ?? "";
    const category = params.category ?? "";
    const sortBy = params.sort ?? "1";

    const allProducts = await getProductListApi({
        searchQuery,
        category,
        sortBy,
    });
    const categories = [...new Set(allProducts.map((p: Product) => p.category))];

    return (
        <>
            <ProductFilters categories={categories} sortOptions={SORT_OPTIONS} />
            <div className="mt-8">
                <AllProduct
                    searchQuery={searchQuery}
                    category={category}
                    sortBy={sortBy}
                />
            </div>
        </>
    );
}