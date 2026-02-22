"use client";

import React from "react";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { Icon } from "@iconify/react";
import type { Product } from "../../types/products";
import { addItemToCart } from "../../store/slices/cartSlice";

export default function ProductListCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const dispatch = useDispatch();
  const rating = product.rating?.rate ?? 0;

  return (
    <Link
      href={`/product/${product.id}`}
      key={product.id}
      className="flex flex-col rounded-lg border border-gray-200 bg-white transition-shadow hover:shadow-md"
    >
      <div className="flex aspect-square w-full items-center justify-center overflow-hidden bg-gray-100">
        {product.image ? (
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-contain p-2"
          />
        ) : (
          <svg
            className="h-16 w-16 text-gray-400"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2L2 22h20L12 2zm0 4.5l6.5 11h-13L12 6.5z" />
          </svg>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base font-semibold text-gray-900 line-clamp-2">
          {product.title}
        </h3>
        <p className="mb-2 text-sm text-gray-600">{product.category}</p>
        <p className="mb-3 line-clamp-3 text-sm text-gray-500">
          {product.description}
        </p>
        <div className="mt-auto flex items-center gap-1">
          <div className="flex text-amber-500">
            {[...Array(5)].map((_, i) => (
              <span key={i}>
                <Icon
                  icon="mdi:star"
                  className={`h-4 w-4 ${
                    i < Math.round(rating) ? "text-amber-500" : "text-gray-400"
                  }`}
                />
              </span>
            ))}
          </div>
          <span className="ml-1 text-sm text-gray-500">
            ({product.rating?.count ?? 0})
          </span>
        </div>
        <p className="mt-2 text-lg font-semibold text-gray-900">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </Link>
  );
}
