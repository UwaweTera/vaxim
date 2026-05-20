"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import type { Product, ProductColor, ShopSidebarCategory } from "@/data/products";
import { products } from "@/data/products";
import {
  bestSellerIds,
  DEFAULT_PRICE_RANGE,
  PRICE_MAX,
  PRICE_MIN,
  shopColors,
  shopSidebarCategories,
  sortOptions,
  type SortOptionId,
} from "@/data/shop";

function SearchIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

function StarRating() {
  return (
    <div className="flex gap-0.5" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="text-amber-400"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function sortProducts(list: Product[], sortBy: SortOptionId): Product[] {
  const sorted = [...list];
  switch (sortBy) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "name-asc":
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    default:
      return sorted;
  }
}

export default function ShopPageContent() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<ShopSidebarCategory | "all">("all");
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null);
  const [priceMin, setPriceMin] = useState(DEFAULT_PRICE_RANGE.min);
  const [priceMax, setPriceMax] = useState(DEFAULT_PRICE_RANGE.max);
  const [sortBy, setSortBy] = useState<SortOptionId>("default");

  const bestSellers = useMemo(
    () =>
      bestSellerIds
        .map((id) => products.find((p) => p.id === id))
        .filter((p): p is Product => p != null),
    [],
  );

  const filteredProducts = useMemo(() => {
    let list = products.filter((product) => {
      const matchesSearch =
        search.trim() === "" ||
        product.title.toLowerCase().includes(search.trim().toLowerCase());
      const matchesCategory =
        category === "all" || product.shopCategories.includes(category);
      const matchesColor =
        selectedColor === null || product.color === selectedColor;
      const matchesPrice =
        product.price >= priceMin && product.price <= priceMax;
      return matchesSearch && matchesCategory && matchesColor && matchesPrice;
    });
    return sortProducts(list, sortBy);
  }, [search, category, selectedColor, priceMin, priceMax, sortBy]);

  const minPercent = (priceMin / PRICE_MAX) * 100;
  const maxPercent = (priceMax / PRICE_MAX) * 100;

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-14">
      <div className="flex flex-col gap-10 lg:flex-row lg:gap-12">
        {/* Sidebar */}
        <aside className="w-full shrink-0 lg:w-[280px]">
          <form
            className="flex"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="min-w-0 flex-1 border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-gray-300 focus:outline-none"
            />
            <button
              type="submit"
              className="flex shrink-0 items-center justify-center bg-accent-dark px-3.5 text-white transition-opacity hover:opacity-90"
              aria-label="Search products"
            >
              <SearchIcon />
            </button>
          </form>

          <div className="mt-8">
            <h3 className="text-sm font-bold text-black">Categories</h3>
            <ul className="mt-4 space-y-3">
              {shopSidebarCategories
                .filter((c) => c.id !== "all")
                .map((cat) => (
                  <li key={cat.id}>
                    <button
                      type="button"
                      onClick={() =>
                        setCategory(
                          category === cat.id ? "all" : (cat.id as ShopSidebarCategory),
                        )
                      }
                      className={`cursor-pointer text-sm transition-colors ${
                        category === cat.id
                          ? "font-semibold text-black"
                          : "text-gray-500 hover:text-black"
                      }`}
                    >
                      {cat.label}
                    </button>
                  </li>
                ))}
            </ul>
          </div>

          <div className="mt-8">
            <h3 className="text-sm font-bold text-black">Filter By Color</h3>
            <ul className="mt-4 divide-y divide-dashed divide-gray-200">
              {shopColors.map((color) => (
                <li key={color.id}>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedColor(
                        selectedColor === color.id ? null : color.id,
                      )
                    }
                    className={`flex w-full cursor-pointer items-center gap-3 py-3 text-sm transition-colors ${
                      selectedColor === color.id
                        ? "font-semibold text-black"
                        : "text-gray-600 hover:text-black"
                    }`}
                  >
                    <span
                      className="h-4 w-4 shrink-0 rounded-full border border-gray-200"
                      style={{ backgroundColor: color.hex }}
                    />
                    {color.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <h3 className="text-sm font-bold text-black">Filter by Price</h3>
            <div className="relative mt-6 h-2 rounded-full bg-gray-200">
              <div
                className="absolute h-full rounded-full bg-accent-dark"
                style={{
                  left: `${minPercent}%`,
                  right: `${100 - maxPercent}%`,
                }}
              />
            </div>
            <div className="relative mt-[-18px] h-6">
              <input
                type="range"
                min={PRICE_MIN}
                max={PRICE_MAX}
                value={priceMin}
                onChange={(e) => {
                  const val = Math.min(Number(e.target.value), priceMax - 10);
                  setPriceMin(val);
                }}
                className="pointer-events-none absolute h-6 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-accent-dark"
              />
              <input
                type="range"
                min={PRICE_MIN}
                max={PRICE_MAX}
                value={priceMax}
                onChange={(e) => {
                  const val = Math.max(Number(e.target.value), priceMin + 10);
                  setPriceMax(val);
                }}
                className="pointer-events-none absolute h-6 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-accent-dark"
              />
            </div>
            <div className="mt-4 flex justify-between text-xs text-gray-500">
              <span>${PRICE_MIN}</span>
              <span>${PRICE_MAX}</span>
            </div>
            <p className="mt-2 text-xs text-gray-600">
              Min price:{" "}
              <span className="font-medium text-black">${priceMin}</span>
              {" · "}
              Max price:{" "}
              <span className="font-medium text-black">${priceMax}</span>
            </p>
          </div>

          <div className="mt-8">
            <h3 className="text-sm font-bold text-black">Our Best Sellers</h3>
            <ul className="mt-4 space-y-5">
              {bestSellers.map((product) => (
                <li key={product.id}>
                  <Link
                    href="#"
                    className="flex gap-3 transition-opacity hover:opacity-80"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden bg-gray-100">
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold leading-snug text-black">
                        {product.title}
                      </p>
                      <StarRating />
                      <p className="mt-1 text-sm text-gray-600">
                        ${product.price.toFixed(2)}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Main grid */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-4 border-b border-gray-100 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-gray-600">
              We found{" "}
              <span className="font-bold text-black">
                {filteredProducts.length}
              </span>{" "}
              products available for you
            </p>
            <div className="flex items-center gap-2">
              <label htmlFor="sort-by" className="text-sm text-gray-600">
                Sort By:
              </label>
              <select
                id="sort-by"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOptionId)}
                className="cursor-pointer border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 focus:border-gray-300 focus:outline-none"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <p className="mt-16 text-center text-sm text-gray-500">
              No products match your filters. Try adjusting your search or
              filters.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
