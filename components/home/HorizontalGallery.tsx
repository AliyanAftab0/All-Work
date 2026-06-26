"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProductCard from "../shop/ProductCard";
import Link from "next/link";
import { getProjects } from "@/actions/website";

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalGallery() {
  const [galleryItems, setGalleryItems] = useState<any[]>([]);
  const triggerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    getProjects().then(setGalleryItems);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || galleryItems.length === 0) return;

    const scrollWidth = section.scrollWidth;
    const windowWidth = window.innerWidth;

    // Calculate total distance to scroll: (Total width of content) - (Width of the viewport)
    const xDist = -(scrollWidth - windowWidth);

    const pin = gsap.fromTo(
      section,
      { x: 0 },
      {
        x: xDist,
        ease: "none",
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: () => `+=${scrollWidth}`,
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      },
    );

    return () => {
      pin.kill();
    };
  }, [galleryItems]);

  return (
    <div className="overflow-hidden">
      <div
        ref={triggerRef}
        className="h-screen flex flex-col bg-white overflow-hidden"
      >
        <div className="px-6 md:px-16 pt-24 pb-2 flex flex-col md:flex-row justify-between md:items-end shrink-0">
          <h2 className="font-serif text-5xl md:text-8xl tracking-tighter uppercase whitespace-pre-wrap leading-[0.8] mb-4 md:mb-0">
            The New
            <br />
            Season.
          </h2>
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-30">
            Gallery 01 — Modernity
          </span>
        </div>

        <div
          ref={sectionRef}
          className="flex-1 w-max flex flex-row items-center px-[5vw] gap-12 md:gap-24 min-h-[75vh]"
        >
          {galleryItems.map((item) => (
            <div key={item.id} className="h-full w-[80vw] md:w-[25vw] shrink-0">
              <ProductCard
                product={{
                  id: item.id,
                  name: item.title,
                  category: item.category,
                  image: item.image,
                  slug: item.title.toLowerCase().replace(/\s+/g, "-"),
                  price: 0,
                }}
              />
            </div>
          ))}

          {/* Final CTA in Horizontal Scroll */}
          <div className="w-screen h-full flex flex-col items-center justify-center text-center shrink-0">
            <h3 className="font-serif text-4xl md:text-7xl uppercase mb-12">
              Witness Excellence
            </h3>
            <Link
              href="/shop"
              className="px-16 py-6 border border-black text-[10px] font-bold uppercase tracking-[0.4em] hover:bg-black hover:text-white transition-all duration-700"
            >
              View Full Shop
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
