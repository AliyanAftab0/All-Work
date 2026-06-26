"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";
import Image from "next/image";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef(null);

  useEffect(() => {
    // Initial reveal
    const tl = gsap.timeline();

    tl.fromTo(
      ".hero-bg",
      { scale: 1.2, opacity: 0 },
      { scale: 1, opacity: 1, duration: 2.5, ease: "expo.out" },
    )
      .fromTo(
        ".reveal-up",
        { y: 150, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.8, ease: "expo.out", stagger: 0.15 },
        "-=1.8",
      )
      .fromTo(
        ".cta-btn",
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" },
        "-=0.8",
      );

    // Parallax
    gsap.to(".hero-bg", {
      y: 100,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center bg-white px-6"
    >
      {/* Cinematic Background Layer */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full bg-neutral-50 hero-bg overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop"
            fill
            priority
            className="w-full h-full object-cover"
            alt="Couture Handcrafting"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-white/20" />
        </div>
      </div>

      {/* Editorial Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-[1200px]">
        <div className="overflow-hidden mb-8">
          <span className="reveal-up block text-[10px] font-bold uppercase tracking-[0.6em]">
            Hand-finished in Lahore
          </span>
        </div>

        <div className="overflow-hidden mb-12">
          <h1 className="reveal-up font-serif text-7xl md:text-[8rem] lg:text-[11rem] leading-[0.8] tracking-tighter uppercase">
            The New
            <br />
            <span className="italic pl-12 font-extralight md:pl-24">
              Couture
            </span>
          </h1>
        </div>

        <div className="overflow-hidden max-w-lg mb-16">
          <p className="reveal-up text-sm md:text-md font-light leading-relaxed tracking-wide">
            Crafting tomorrow's heritage. A unique blend of ancestral precision
            and modern feminine grace.
          </p>
        </div>

        <div className="cta-btn flex flex-col md:flex-row items-center gap-8">
          <Link
            href="/shop"
            className="px-12 py-5 bg-black text-white text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-neutral-800 transition-all duration-500"
          >
            Order Catalogue
          </Link>
          <Link
            href="/services"
            className="text-[10px] font-bold uppercase tracking-[0.3em] border-b border-black pb-1 hover:opacity-50 transition-all"
          >
            Custom Fitting
          </Link>
        </div>
      </div>

      {/* High-end Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 reveal-up">
        <span className="text-[9px] uppercase tracking-[0.4em]">Scroll</span>
        <div className="w-px h-12 bg-black/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-black animate-scroll-line" />
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll-line {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(200%);
          }
        }
        .animate-scroll-line {
          animation: scroll-line 2s infinite cubic-bezier(0.83, 0, 0.17, 1);
        }
      `}</style>
    </section>
  );
}
