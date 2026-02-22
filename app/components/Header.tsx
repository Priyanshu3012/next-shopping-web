"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store/store";

export default function Header() {
  const cartCount = useSelector((state: RootState) => state.cart.items.reduce((sum, item) => sum + item.quantity, 0));

  return (
    <header className="border-b border-gray-200 px-6 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link href="/" className="text-xl font-semibold hover:text-gray-600">
          Ecommerce Store
        </Link>
        <Link
          href="/cart"
          className="relative rounded-md p-2 hover:bg-gray-100"
          aria-label="View cart"
        >
          <Icon icon="mdi:cart-outline" className="h-6 w-6" />
          {cartCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gray-800 text-xs font-medium text-white">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
