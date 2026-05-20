"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import {
  productCategories,
  products,
  type FilterCategory,
} from "@/data/products";

const PRODUCTS_PER_PAGE = 6; // 2 rows × 3 columns

export default function NewArrivalSection() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("all");

  const filteredProducts = useMemo(() => {
    const list =
      activeCategory === "all"
        ? products
        : products.filter((p) => p.categories.includes(activeCategory));
    return list.slice(0, PRODUCTS_PER_PAGE);
  }, [activeCategory]);

  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-black sm:text-3xl">
            New Arrival Products
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-gray-500">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full bg-gray-100 p-1">
            {productCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-colors ${
                  activeCategory === cat.id
                    ? "bg-white text-black shadow-sm"
                    : "text-gray-600 hover:text-black"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="mt-12 text-center text-sm text-gray-500">
            No products in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}
