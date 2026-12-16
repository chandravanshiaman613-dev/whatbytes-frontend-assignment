"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Star } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";

const CATEGORIES = ["All", "Electronics", "Clothing", "Home"];

function StoreContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addToCart } = useCart();

  const initialCategory = CATEGORIES.includes(searchParams.get("category"))
    ? searchParams.get("category")
    : "All";
  const rawPrice = searchParams.get("price");
  const parsedPrice = Number(rawPrice);
  const initialPrice = rawPrice !== null && Number.isFinite(parsedPrice)
    ? Math.max(0, Math.min(1000, parsedPrice))
    : 1000;

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sliderPrice, setSliderPrice] = useState(initialPrice);
  const [customMaxPrice, setCustomMaxPrice] = useState(5000);
  const [searchQuery, setSearchQuery] = useState("");
  const [addedId, setAddedId] = useState(null);

  useEffect(() => {
    const catParam = searchParams.get("category");
    const priceParam = searchParams.get("price");

    setSelectedCategory(CATEGORIES.includes(catParam) ? catParam : "All");
    const parsed = Number(priceParam);
    if (priceParam !== null && Number.isFinite(parsed)) {
      setSliderPrice(Math.max(0, Math.min(1000, parsed)));
    } else if (priceParam === null) setSliderPrice(1000);
  }, [searchParams]);

  const updateUrl = (category, price) => {
    const params = new URLSearchParams();
    if (category && category !== "All") {
      params.set("category", category);
    }
    if (price < 1000) params.set("price", String(price));
    const queryString = params.toString();
    router.replace(queryString ? `/?${queryString}` : "/", { scroll: false });
  };

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    updateUrl(cat, sliderPrice);
  };

  const handleSliderChange = (val) => {
    const numeric = Number(val);
    setSliderPrice(numeric);
    updateUrl(selectedCategory, numeric);
  };

  const filteredProducts = useMemo(() => {
    const activeLimit = Math.min(sliderPrice, customMaxPrice);

    return products.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" ||
        item.category.toLowerCase() === selectedCategory.toLowerCase();

      const matchesPrice = item.price <= activeLimit;

      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        item.title.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);

      return matchesCategory && matchesPrice && matchesSearch;
    });
  }, [selectedCategory, sliderPrice, customMaxPrice, searchQuery]);

  const handleQuickAdd = (product) => {
    addToCart(product, 1);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 900);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left Sidebar */}
          <aside className="w-full lg:w-64 shrink-0 space-y-6">
            {/* Blue Filters Card */}
            <div className="bg-[#0759a5] text-white rounded-xl p-5 shadow-sm">
              <h2 className="text-lg font-bold mb-4">Filters</h2>

              <div className="mb-5">
                <p className="text-sm font-semibold mb-2.5">Category</p>
                <div className="space-y-2">
                  {CATEGORIES.map((cat) => (
                    <label
                      key={`blue-${cat}`}
                      className="flex items-center gap-2.5 text-sm cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="category-primary"
                        checked={selectedCategory === cat}
                        onChange={() => handleCategoryChange(cat)}
                        className="accent-white w-3.5 h-3.5 cursor-pointer"
                      />
                      <span>{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold mb-2">Price</p>
                <input
                  type="range"
                  min={0}
                  max={1000}
                  step={10}
                  value={sliderPrice}
                  onChange={(e) => handleSliderChange(e.target.value)}
                  className="w-full accent-white cursor-pointer"
                />
                <div className="flex justify-between text-xs text-blue-100 mt-1">
                  <span>0</span>
                  <span>{sliderPrice}</span>
                </div>
              </div>
            </div>

            {/* White Secondary Filter Card */}
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
              <p className="text-base font-bold text-slate-800 mb-3">Category</p>
              <div className="space-y-2 mb-5">
                {CATEGORIES.map((cat) => (
                  <label
                    key={`white-${cat}`}
                    className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="category-secondary"
                      checked={selectedCategory === cat}
                      onChange={() => handleCategoryChange(cat)}
                      className="accent-[#0759a5] w-3.5 h-3.5 cursor-pointer"
                    />
                    <span>{cat}</span>
                  </label>
                ))}
              </div>

              <div>
                <label
                  htmlFor="max-price-input"
                  className="block text-sm font-bold text-slate-800 mb-2"
                >
                  Price
                </label>
                <input
                  id="max-price-input"
                  type="number"
                  min={0}
                  max={10000}
                  value={customMaxPrice}
                  onChange={(e) => {
                    const value = e.target.value;
                    setCustomMaxPrice(value === "" ? 0 : Math.max(0, Number(value)));
                  }}
                  className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm text-slate-800 focus:outline-none focus:border-[#0759a5]"
                />
              </div>
            </div>
          </aside>

          {/* Right Product Grid */}
          <section className="flex-1 w-full">
            <h1 className="text-2xl font-bold text-slate-900 mb-6">
              Product Listing
            </h1>

            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
                <p className="text-slate-600 text-base font-medium mb-3">
                  No products found matching your filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSliderPrice(1000);
                    setCustomMaxPrice(5000);
                    setSearchQuery("");
                    router.replace("/", { scroll: false });
                  }}
                  className="bg-[#0759a5] hover:bg-[#064885] text-white text-sm font-medium px-4 py-2 rounded-md transition"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  if (product.featured) {
                    return (
                      <div
                        key={product.id}
                        className="md:col-span-2 bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row gap-6 items-center"
                      >
                        <Link
                          href={`/product/${product.id}`}
                          className="w-full sm:w-1/2 h-64 rounded-lg overflow-hidden bg-slate-50 flex items-center justify-center shrink-0"
                        >
                          <img
                            src={product.image}
                            alt={product.title}
                            className="w-full h-full object-cover hover:scale-105 transition duration-300"
                          />
                        </Link>

                        <div className="flex-1 flex flex-col justify-between w-full">
                          <div>
                            <Link href={`/product/${product.id}`}>
                              <h2 className="text-2xl font-bold text-slate-900 hover:text-[#0759a5] transition">
                                {product.title}
                              </h2>
                            </Link>
                            <p className="text-xl font-bold text-slate-900 mt-1">
                              ${product.price}
                            </p>

                            <div className="flex items-center gap-1 mt-2 text-[#0759a5]">
                              {Array.from({ length: 5 }).map((_, idx) => (
                                <Star
                                  key={idx}
                                  className={`w-4 h-4 ${
                                    idx < Math.round(product.rating)
                                      ? "fill-[#0759a5] text-[#0759a5]"
                                      : "text-slate-300"
                                  }`}
                                />
                              ))}
                            </div>

                            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                              {product.description}
                            </p>

                            <div className="mt-4 text-sm">
                              <p className="text-slate-500">Category</p>
                              <p className="font-medium text-slate-800">
                                {product.category}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleQuickAdd(product)}
                            className="mt-5 w-full bg-[#0759a5] hover:bg-[#064885] text-white font-medium py-2.5 px-4 rounded-md text-sm transition cursor-pointer"
                          >
                            {addedId === product.id ? "Added!" : "Add to Cart"}
                          </button>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={product.id}
                      className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col justify-between"
                    >
                      <div>
                        <Link
                          href={`/product/${product.id}`}
                          className="block w-full h-44 rounded-lg overflow-hidden bg-slate-50 mb-4"
                        >
                          <img
                            src={product.image}
                            alt={product.title}
                            className="w-full h-full object-cover hover:scale-105 transition duration-300"
                          />
                        </Link>

                        <Link href={`/product/${product.id}`}>
                          <h2 className="font-semibold text-base text-slate-900 hover:text-[#0759a5] transition">
                            {product.title}
                          </h2>
                        </Link>
                        <p className="font-bold text-base text-slate-900 mt-1">
                          ${product.price}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleQuickAdd(product)}
                        className="mt-4 w-full bg-[#0759a5] hover:bg-[#064885] text-white font-medium py-2 px-4 rounded-md text-sm transition cursor-pointer"
                      >
                        {addedId === product.id ? "Added!" : "Add to Cart"}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading products...</div>}>
      <StoreContent />
    </Suspense>
  );
}
