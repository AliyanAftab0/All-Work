"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      ".p-text",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 2,
        stagger: 0.3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-black text-white py-48 md:py-72 px-6 flex flex-col items-center justify-center"
    >
      <div className="max-w-5xl mx-auto text-center">
        <span className="p-text block text-[9px] font-bold uppercase tracking-[0.5em] text-neutral-500 mb-12">
          The Statement
        </span>
        <h2 className="text-white font-serif text-4xl md:text-7xl lg:text-8xl tracking-tight leading-[0.9] md:leading-[1.1] mb-16 uppercase">
          <span className="text-white font-serif text-4xl md:text-7xl lg:text-8xl tracking-tight leading-[0.9] md:leading-[1.1] mb-16 uppercase">
            "Precision is not just a <span className="italic">measurement</span>
            .
            <br className="hidden md:block text-white" /> It is a form of{" "}
            <span className="font-light text-white">worship</span>."
          </span>
        </h2>
        <div className="p-text w-px h-32 bg-white/20 mx-auto" />
      </div>
    </section>
  );
}
