"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Image from "next/image";
import { getProjects } from "@/actions/website";

export default function GalleryPage() {
  const [items, setItems] = useState<any[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    getProjects().then(setItems);
  }, []);

  useEffect(() => {
    if (items.length > 0) {
      const elements = containerRef.current?.querySelectorAll(".gallery-item");
      if (elements) {
        gsap.fromTo(
          elements,
          { opacity: 0, y: 100 },
          { opacity: 1, y: 0, duration: 1.5, stagger: 0.2, ease: "power4.out" },
        );
      }
    }
  }, [items]);

  return (
    <div className="container mx-auto px-6 py-28 md:py-32 min-h-screen mt-28">
      <div className="mb-24 md:mb-32 text-center">
        <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-neutral-400 mb-6 block">
          Our Oeuvre
        </span>
        <h1 className="text-5xl md:text-9xl font-bold uppercase tracking-tighter leading-[0.8]">
          The
          <br />
          Atelier
          <br />
          Gallery
        </h1>
      </div>

      <div
        ref={containerRef}
        className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24"
      >
        {items.map((item, idx) => (
          <div
            key={item.id}
            className={cn(
              "gallery-item flex flex-col gap-6",
              idx % 2 !== 0 && "md:mt-32",
            )}
          >
            <div className="relative aspect-4/5 overflow-hidden group">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-110 transition-all duration-1000"
              />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[9px] uppercase tracking-widest text-neutral-400">
                  {item.category}
                </span>
                <h3 className="text-2xl font-bold uppercase tracking-tight mt-1">
                  {item.title}
                </h3>
              </div>
              <p className="text-[10px] font-serif italic text-neutral-400">
                0{idx + 1}
              </p>
            </div>
            <p className="text-sm font-light text-neutral-500 max-w-sm lowercase leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      {items.length === 0 && (
        <div className="py-32 text-center text-neutral-400 uppercase text-[10px] tracking-[0.5em]">
          Curating the gallery...
        </div>
      )}
    </div>
  );
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(" ");
}
