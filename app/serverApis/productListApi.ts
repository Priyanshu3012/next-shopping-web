"use cache";
import type { Product } from "../types/products";
// using server component to fetch data from external api, so that we can cache the data and avoid CORS issues in client components
export async function getProductListApi({
    searchQuery,
    category,
    sortBy,
}: {
    searchQuery: string;
    category: string;
    sortBy: string;
}): Promise<Product[]> {
    const hasCategory = Boolean(category && category !== "all")

    const baseUrl = hasCategory
        ? `https://fakestoreapi.com/products/category/${encodeURIComponent(category)}`
        : "https://fakestoreapi.com/products";

    const response = await fetch(baseUrl, {
        next: { revalidate: 1000 },
    });
    let data: Product[] = await response.json();

    if (searchQuery) {
        data = data.filter((product) =>
            product.title.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    return sortProducts(data, sortBy);
}

const sortProductsOptions: { [key: string]: (a: Product, b: Product) => number } = {
    "1": (a, b) => a.price - b.price,
    "2": (a, b) => b.price - a.price,
    "3": (a, b) => (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0),
    "4": (a, b) => a.title.localeCompare(b.title),
    "5": (a, b) => b.title.localeCompare(a.title),
};

function sortProducts(data: Product[], sortBy?: string): Product[] {
    if (!sortBy) return data;
    return [...data].sort(sortProductsOptions[sortBy]);
}

export async function getProductById(id: string): Promise<Product | null> {
    const numericId = parseInt(id);
    if (isNaN(numericId) || numericId < 1) return null;

    const response = await fetch(
        `https://fakestoreapi.com/products/${id}`,
        { next: { revalidate: 1000 } }
    );
    if (!response.ok) return null;

    const text = await response.text();
    if (!text?.trim()) return null;
    try {
        return JSON.parse(text) as Product;
    } catch {
        return null;
    }
}

