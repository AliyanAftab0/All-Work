"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { formatCurrency, cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { toast } from "sonner";

export default function ProductClient({ product }: { product: any }) {
  const [isAdding, setIsAdding] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      imageRef.current,
      { x: -50, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power3.out" },
    );

    tl.fromTo(
      infoRef.current,
      { x: 50, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power3.out" },
      "-=0.8",
    );
  }, []);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: parseFloat(product.price),
      image:
        product.images[0] ||
        "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1936&auto=format&fit=crop",
    });
    toast.success("Added to bag");
  };

  return (
    <div
      ref={containerRef}
      className="container mx-auto px-6 py-28 md:py-32 min-h-screen mt-28"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-start">
        {/* Image Section */}
        <div
          ref={imageRef}
          className="relative aspect-3/4 bg-neutral-50 overflow-hidden"
        >
          <Image
            src={
              product.images[0] ||
              "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1936&auto=format&fit=crop"
            }
            alt={product.name}
            fill
            className="object-cover transition-all duration-1000"
            priority
          />
        </div>

        {/* Info Section */}
        <div ref={infoRef} className="sticky top-32 flex flex-col gap-8">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-neutral-400 mb-4 block">
              NUR Atelier — {product.category || "Collection"}
            </span>
            <h1 className="text-4xl md:text-7xl font-bold uppercase tracking-tighter mb-4 leading-tight">
              {product.name}
            </h1>
            <p className="text-3xl font-light font-serif italic">
              {formatCurrency(parseFloat(product.price))}
            </p>
          </div>

          <div className="space-y-6 text-neutral-600 leading-relaxed font-light text-sm md:text-base max-w-md">
            <p>{product.description}</p>
          </div>

          <div className="pt-8">
            <button
              onClick={handleAddToCart}
              className="w-full bg-black text-white h-16 uppercase tracking-[0.3em] text-[10px] font-bold hover:bg-neutral-800 transition-all duration-700 flex items-center justify-center gap-2 group"
            >
              Add to Bag
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <div className="flex justify-between items-center mt-6">
              <span className="text-[9px] uppercase tracking-wider text-neutral-400 font-medium">
                Bespoke Production: 7-14 Days
              </span>
              <span className="text-[9px] uppercase tracking-wider text-neutral-400 font-medium">
                Global Shipping Available
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
