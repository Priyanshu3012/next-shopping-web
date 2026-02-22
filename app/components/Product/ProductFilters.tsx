"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Icon } from "@iconify/react";

interface SortOption {
  value: string;
  label: string;
}

interface ProductFiltersProps {
  categories: string[];
  sortOptions: readonly SortOption[];
}

export default function ProductFilters({
  categories,
  sortOptions,
}: ProductFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const searchFromUrl = searchParams.get("search") ?? "";
  const categoryFromUrl = searchParams.get("category") ?? "all";
  const sortFromUrl = searchParams.get("sort") ?? "1";

  const [search, setSearch] = useState(searchFromUrl);

  const updateParams = (
    searchVal: string,
    categoryVal: string,
    sortVal: string
  ): void => {
    const params = new URLSearchParams();
    if (searchVal) params.set("search", searchVal);
    if (categoryVal && categoryVal !== "all") params.set("category", categoryVal);
    if (sortVal && sortVal !== "1") params.set("sort", sortVal);
    const query = params.toString();
    router.push(query ? `/?${query}` : "/");
  };

  const handleSearchSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    updateParams(search, categoryFromUrl, sortFromUrl);
  };

  const handleCategoryChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ): void => {
    const category = e.target.value;
    updateParams(search, category, sortFromUrl);
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    const sort = e.target.value;
    updateParams(search, categoryFromUrl, sort);
  };

  return (
    <form
      onSubmit={handleSearchSubmit}
      className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6"
    >
      <div className="flex flex-1 items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-1">
        <Icon icon="mdi:search" className="h-5 w-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search products by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border-none bg-transparent text-sm outline-none placeholder:text-gray-500"
        />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <label htmlFor="category" className="text-sm font-medium text-gray-700">
          Category
        </label>
        <select
          id="category"
          value={categoryFromUrl}
          onChange={handleCategoryChange}
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
        >
          <option value="all">All categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
        <label htmlFor="sort" className="text-sm font-medium text-gray-700">
          Sort by
        </label>
        <select
          id="sort"
          value={sortFromUrl}
          onChange={handleSortChange}
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-800"
        >
          Search
        </button>
      </div>
    </form>
  );
}
