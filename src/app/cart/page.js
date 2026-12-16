"use client";

import Link from "next/link";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, totalItems, totalPrice } =
    useCart();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0759a5] hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Continue Shopping</span>
        </Link>

        <h1 className="text-2xl font-bold text-slate-900 mb-6">
          Shopping Cart ({totalItems})
        </h1>

        {cart.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center shadow-sm">
            <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h2 className="text-lg font-semibold text-slate-800 mb-2">
              Your cart is empty
            </h2>
            <p className="text-sm text-slate-500 mb-6">
              Browse our catalog and add items to your cart.
            </p>
            <Link
              href="/"
              className="inline-block bg-[#0759a5] hover:bg-[#064885] text-white text-sm font-medium px-5 py-2.5 rounded-md transition"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row items-center gap-4"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-24 h-24 object-cover rounded-lg bg-slate-50 shrink-0"
                  />

                  <div className="flex-1 text-center sm:text-left">
                    <Link
                      href={`/product/${item.id}`}
                      className="font-semibold text-base text-slate-900 hover:text-[#0759a5] transition"
                    >
                      {item.title}
                    </Link>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {item.category}
                    </p>
                    <p className="font-bold text-slate-900 mt-1">
                      ${item.price}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-3">
                    <div className="inline-flex items-center border border-slate-300 rounded-md">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, -1)}
                        aria-label="Decrease quantity"
                        className="p-2 text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3.5 text-sm font-semibold text-slate-900">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                        aria-label="Increase quantity"
                        className="p-2 text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label="Remove item"
                      className="p-2 text-red-500 hover:bg-red-50 rounded-md transition cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Price Summary */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-4">
                Order Summary
              </h2>

              <div className="space-y-2.5 text-sm text-slate-600 border-b border-slate-200 pb-4">
                <div className="flex justify-between">
                  <span>Items ({totalItems})</span>
                  <span className="font-medium text-slate-900">
                    ${totalPrice}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-medium text-green-600">Free</span>
                </div>
              </div>

              <div className="flex justify-between items-center text-base font-bold text-slate-900 mt-4 mb-6">
                <span>Total</span>
                <span>${totalPrice}</span>
              </div>

              <button
                type="button"
                onClick={() => alert("Checkout demo completed!")}
                className="w-full bg-[#0759a5] hover:bg-[#064885] text-white font-medium py-2.5 px-4 rounded-md text-sm transition cursor-pointer"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}