"use client";

import { useDispatch } from "react-redux";
import { Icon } from "@iconify/react";
import type { Product } from "../../types/products";
import { addItemToCart } from "../../store/slices/cartSlice";

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const dispatch = useDispatch();
  const rating = product.rating?.rate ?? 0;
  const reviewCount = product.rating?.count ?? 0;

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Product Image Section */}
      <div className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-lg bg-gray-100">
        {product.image ? (
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-contain p-8"
          />
        ) : (
          <svg
            className="h-32 w-32 text-gray-400"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2L2 22h20L12 2zm0 4.5l6.5 11h-13L12 6.5z" />
          </svg>
        )}
      </div>

      {/* Product Details Section */}
      <div className="flex flex-col">
        <p className="mb-1 text-sm capitalize text-gray-500">{product.category}</p>
        <h1 className="mb-4 text-2xl font-bold text-gray-900 sm:text-3xl">
          {product.title}
        </h1>
        <p className="mb-6 text-3xl font-bold text-gray-900">
          ${product.price.toFixed(2)}
        </p>

        {/* Rating */}
        <div className="mb-6 flex items-center gap-2">
          <div className="flex text-amber-500">
            {[...Array(5)].map((_, i) => (
              <span key={i}>
                <Icon
                  icon={i < Math.round(rating) ? "mdi:star" : "mdi:star-outline"}
                  className="h-6 w-6"
                />
              </span>
            ))}
          </div>
          <span className="text-sm text-gray-600">
            {rating.toFixed(1)} ({reviewCount} reviews)
          </span>
        </div>

        {/* Description */}
        <h2 className="mb-2 text-base font-semibold text-gray-900">
          Description
        </h2>
        <p className="mb-8 text-gray-600">{product.description}</p>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => dispatch(addItemToCart({ product }))}
            className="rounded-md bg-gray-800 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-700"
          >
            ADD TO CART
          </button>
          <button
            onClick={() => dispatch(addItemToCart({ product }))}
            className="rounded-md bg-gray-800 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-700"
          >
            BUY NOW
          </button>
        </div>

        {/* Wishlist */}
        <button className="mt-6 flex items-center gap-2 text-sm text-gray-700 transition-colors hover:text-gray-900">
          <Icon icon="mdi:heart-outline" className="h-5 w-5" />
          Wishlist
        </button>
      </div>
    </div>
  );
}
