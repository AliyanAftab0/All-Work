"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { cn, formatCurrency } from "@/lib/utils";

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  slug: string;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const imageRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    gsap.to(imageRef.current, {
      scale: 1.05,
      duration: 1.2,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(imageRef.current, { scale: 1, duration: 1.2, ease: "power2.out" });
  };

  return (
    <div
      className="group cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link href={`/product/${product.slug}`}>
        <div className="relative aspect-3/4 overflow-hidden bg-neutral-50 mb-6">
          <div
            ref={imageRef}
            className="relative w-full h-full transition-all duration-700"
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>

          {/* Subtle Price Overlay - Only on hover */}
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <span className="text-[10px] font-bold uppercase tracking-widest text-black">
              {formatCurrency(product.price)}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-center text-center gap-2">
          <span className="text-[8px] font-bold text-neutral-400 uppercase tracking-[0.4em]">
            {product.category}
          </span>
          <h3 className="font-serif text-xl md:text-2xl uppercase tracking-tight text-black flex items-center gap-2">
            {product.name}
          </h3>
          <div className="w-8 h-px bg-black/10 group-hover:w-16 transition-all duration-700" />
        </div>
      </Link>
    </div>
  );
}
