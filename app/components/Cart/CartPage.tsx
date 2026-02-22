"use client";

import { useSelector, useDispatch } from "react-redux";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { RootState } from "@/app/store/store";
import {
  removeItemFromCart,
  updateItemQuantity,
} from "../../store/slices/cartSlice";

const TAX_RATE = 0.08;

export default function CartPage() {
  const items = useSelector((state: RootState) => state.cart.items);
  const subtotal = useSelector((state: RootState) => state.cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0));
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;
  const dispatch = useDispatch();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
      <p className="mt-1 text-sm text-gray-600">
        Review and manage your cart items.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Cart Items</h2>
          {items.length === 0 ? (
            <div className="rounded-lg border border-gray-200 bg-white p-12 text-center">
              <p className="text-gray-600">Your cart is empty.</p>
              <Link
                href="/"
                className="mt-4 inline-block text-gray-800 font-medium hover:underline"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex gap-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
              >
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded bg-gray-100">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-full w-full object-contain p-2"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <Icon
                        icon="mdi:image-outline"
                        className="h-10 w-10 text-gray-400"
                      />
                    </div>
                  )}
                </div>
                <div className="flex flex-1 min-w-0 flex-col">
                  <h3 className="font-semibold text-gray-900 line-clamp-2">
                    {product.title}
                  </h3>
                  <p className="line-clamp-2 text-sm text-gray-500">
                    {product.description}
                  </p>
                  <div className="mt-1 flex items-center gap-2 text-sm text-gray-600">
                    <span className="capitalize">{product.category}</span>
                    <span className="flex items-center gap-1 text-amber-500">
                      <Icon icon="mdi:star" className="h-4 w-4" />
                      {(product.rating?.rate ?? 0).toFixed(1)} (
                      {product.rating?.count ?? 0})
                    </span>
                  </div>
                  <p className="mt-2 font-semibold text-gray-900">
                    ${(product.price * quantity).toFixed(2)}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      onClick={() =>
                        dispatch(
                          updateItemQuantity({
                            productId: product.id,
                            quantity: quantity - 1,
                          })
                        )
                      }
                      className="flex h-8 w-8 items-center justify-center rounded border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="min-w-8 text-center">{quantity}</span>
                    <button
                      onClick={() =>
                        dispatch(
                          updateItemQuantity({
                            productId: product.id,
                            quantity: quantity + 1,
                          })
                        )
                      }
                      className="flex h-8 w-8 items-center justify-center rounded border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => dispatch(removeItemFromCart(product.id))}
                    className="mt-1 self-start text-sm text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Order Summary */}
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-6">
          <h2 className="text-lg font-semibold text-gray-900">Order Summary</h2>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span>$0.00</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between border-t border-gray-200 pt-2 text-base font-bold text-gray-900">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          <button className="mt-4 w-full rounded-md bg-gray-800 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-700">
            Proceed to Checkout
          </button>
          <Link
            href="/"
            className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-center text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
