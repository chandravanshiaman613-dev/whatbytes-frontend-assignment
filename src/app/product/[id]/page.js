"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Minus, Plus, Star } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";

function ProductDetailContent() {
  const params = useParams();
  const { addToCart } = useCart();

  const product = products.find((item) => item.id === params.id);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 max-w-4xl mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-3">
            Product not found
          </h1>
          <p className="text-slate-600 mb-6">
            The item you are looking for does not exist or may have been removed.
          </p>
          <Link
            href="/"
            className="inline-block bg-[#0759a5] text-white px-5 py-2.5 rounded-md text-sm font-medium hover:bg-[#064885] transition"
          >
            Back to Products
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const handleAdd = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0759a5] hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Product Listing</span>
        </Link>

        <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left: Product Image */}
          <div className="w-full h-80 sm:h-96 rounded-lg overflow-hidden bg-slate-50 flex items-center justify-center">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right: Product Details */}
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-wide text-[#0759a5] bg-blue-50 px-2.5 py-1 rounded">
              {product.category}
            </span>

            <h1 className="text-3xl font-bold text-slate-900 mt-3">
              {product.title}
            </h1>

            <div className="flex items-center gap-1.5 mt-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.round(product.rating)
                      ? "fill-[#0759a5] text-[#0759a5]"
                      : "text-slate-300"
                  }`}
                />
              ))}
              <span className="text-xs text-slate-500 ml-1">
                ({product.rating} / 5)
              </span>
            </div>

            <p className="text-2xl font-bold text-slate-900 mt-4">
              ${product.price}
            </p>

            <p className="text-slate-600 text-sm leading-relaxed mt-4">
              {product.description}
            </p>

            {/* Quantity Selector */}
            <div className="mt-6">
              <p className="text-sm font-semibold text-slate-800 mb-2">
                Quantity
              </p>
              <div className="inline-flex items-center border border-slate-300 rounded-md">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-2.5 text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-5 py-1.5 text-sm font-semibold text-slate-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="p-2.5 text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="mt-6 w-full sm:w-auto min-w-[200px] bg-[#0759a5] hover:bg-[#064885] text-white font-medium py-3 px-6 rounded-md text-sm transition cursor-pointer"
            >
              {added ? "Added to Cart!" : "Add to Cart"}
            </button>
          </div>
        </div>

        {/* Customer Reviews Section */}
        <section className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm mt-8">
          <h2 className="text-lg font-bold text-slate-900 mb-4">
            Customer Reviews
          </h2>
          <div className="space-y-4 divide-y divide-slate-100">
            <div className="pt-2">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-sm text-slate-800">Rohan S.</p>
                <span className="text-xs text-slate-400">Verified Buyer</span>
              </div>
              <p className="text-sm text-slate-600 mt-1">
                Build quality is solid and matches the exact description. Fast delivery too.
              </p>
            </div>
            <div className="pt-4">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-sm text-slate-800">Ananya M.</p>
                <span className="text-xs text-slate-400">Verified Buyer</span>
              </div>
              <p className="text-sm text-slate-600 mt-1">
                Worth the price. Comfortable to use and arrived well packaged.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading product...</div>}>
      <ProductDetailContent />
    </Suspense>
  );
}