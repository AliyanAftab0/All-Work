"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Showcase() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const images = gsap.utils.toArray(".showcase-item");

    images.forEach((img: any, i) => {
      gsap.fromTo(
        img,
        { clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" },
        {
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
          duration: 1.5,
          ease: "power4.inOut",
          scrollTrigger: {
            trigger: img,
            start: "top 80%",
          },
          delay: i * 0.2,
        },
      );
    });
  }, []);

  const features = [
    {
      title: "Ready-to-Wear",
      desc: "Seamless elegance for the effortless day.",
      img: "/bridal.jpg",
      span: "md:col-span-7 h-[50vh] md:h-[70vh]",
    },
    {
      title: "Bespoke Couture",
      desc: "One-of-one pieces crafted for your silhouette.",
      img: "/walima.jpg",
      span: "md:col-span-5 h-[50vh] md:h-[70vh]",
    },
    {
      title: "Heritage Craft",
      desc: "Traditional techniques meet modern sensibilities.",
      img: "/mehndi.jpg",
      span: "md:col-span-12 h-[60vh] md:h-[80vh]",
    },
  ];

  return (
    <section ref={sectionRef} className="py-32 md:py-48 px-6 text-white">
      <div className="max-w-[1700px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between md:items-end mb-24 gap-8">
          <h2 className="font-serif text-5xl md:text-8xl tracking-tighter uppercase leading-none">
            The
            <br />
            Edit.
          </h2>
          <p className="max-w-md text-sm text-neutral-400 font-light leading-relaxed tracking-wide">
            Exploring the boundaries between fabric and form. A curated
            selection of our latest seasonal masterpieces.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-1 md:gap-4 lg:gap-8 text-white">
          {features.map((f, i) => (
            <div
              key={i}
              className={cn(
                "relative group overflow-hidden showcase-item",
                f.span,
              )}
            >
              <div className="overflow-hidden h-full relative">
                <Image
                  src={f.img}
                  alt={f.title}
                  fill
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>

              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex flex-col justify-end p-8 md:p-12 text-white">
                <div className="flex justify-between items-end">
                  <div className="text-white">
                    <span className="block text-[8px] font-bold uppercase tracking-[0.4em] mb-4 opacity-70">
                      Category {i + 1}
                    </span>
                    <h3 className="font-serif text-white text-3xl md:text-5xl uppercase mb-6 tracking-tight">
                      {f.title}
                    </h3>
                    <p className="text-xs font-light tracking-wide max-w-xs">
                      {f.desc}
                    </p>
                  </div>
                  <ArrowUpRight className="w-8 h-8 md:w-12 md:h-12 stroke-1" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <Link
            href="/shop"
            className="text-[10px] font-bold uppercase tracking-[0.4em] border-b border-white pb-2 hover:opacity-50 transition-all text-white"
          >
            Explore All Works
          </Link>
        </div>
      </div>
    </section>
  );
}
