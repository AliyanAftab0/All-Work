"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ProductCard from "@/components/shop/ProductCard";
import { formatCurrency } from "@/lib/utils";

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  slug: string;
  images: string[];
}

export default function ShopClient({
  initialProducts,
}: {
  initialProducts: any[];
}) {
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState("All");

  const categories = [
    "All",
    ...new Set(initialProducts.map((p) => p.category)),
  ];

  const filteredProducts =
    filter === "All"
      ? initialProducts
      : initialProducts.filter((p) => p.category === filter);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      headerRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    );

    const cards = gridRef.current?.children;
    if (cards) {
      tl.fromTo(
        cards,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" },
        "-=0.5"
      );
    }
  }, [filter]); // Re-run animation when filter changes

  return (
    <div className="container mx-auto px-6 py-24 md:py-32 mt-28 pt-28 ">
      <div
        ref={headerRef}
        className="mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-end gap-8"
      >
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-8xl font-bold uppercase tracking-tighter mb-4 leading-none">
            The
            <br />
            Collection
          </h1>
          <p className="text-neutral-500 max-w-md text-sm font-light leading-relaxed">
            Timeless pieces designed for the modern muse. Meticulously crafted
            in our atelier using ancestral techniques.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 overflow-x-auto pb-4 md:pb-0">
          {categories.map((cat: any) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-[10px] font-bold uppercase tracking-[0.4em] pb-1 border-b transition-all duration-300 cursor-pointer ${
                filter === cat
                  ? "border-black text-black"
                  : "border-transparent text-neutral-400 hover:text-black"
              }`}
            >
              {cat?.trim()}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={gridRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12"
      >
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={{
              ...product,
              image:
                product.images[0] ||
                "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1936&auto=format&fit=crop",
            }}
          />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="py-32 text-center">
          <p className="text-neutral-400 uppercase text-[10px] tracking-[0.5em]">
            No pieces found in this category.
          </p>
        </div>
      )}
    </div>
  );
}
