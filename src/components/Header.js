"use client";

import Link from "next/link";
import { Search, ShoppingCart, User } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Header({ searchQuery = "", onSearchChange }) {
  const { totalItems } = useCart();

  return (
    <header className="bg-[#0759a5] text-white sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="text-2xl font-bold tracking-tight shrink-0">
          Logo
        </Link>

        <div className="flex-1 max-w-md mx-2">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-blue-200 absolute left-3.5 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder="Search for products..."
              className="w-full bg-[#0a66ba] text-white placeholder-blue-200 text-sm rounded-md pl-10 pr-4 py-2 border border-blue-400/50 focus:outline-none focus:border-white"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/cart"
            className="flex items-center gap-2 bg-[#003b73] hover:bg-[#002c57] text-white px-4 py-2 rounded-md text-sm font-medium transition"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Cart</span>
            <span
              aria-label={`${totalItems} items in cart`}
              className="bg-red-500 text-white text-xs font-semibold px-1.5 py-0.5 rounded-full"
            >
              {totalItems}
            </span>
          </Link>

          <button
            type="button"
            aria-label="Account"
            className="p-2 rounded-full bg-[#003b73] hover:bg-[#002c57] transition"
          >
            <User className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>
    </header>
  );
}
