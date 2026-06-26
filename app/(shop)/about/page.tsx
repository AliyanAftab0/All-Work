import Image from "next/image";
import { Quote } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-12 mt-28">
      {/* Hero Section */}
      <section className="container mx-auto px-6 mb-24 md:mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-4/5 bg-neutral-100 overflow-hidden">
            {/* Placeholder for Tailor Image - using a generic elegant placeholder if real one not provided */}
            <div className="absolute inset-0 bg-neutral-200 flex items-center justify-center text-neutral-400 font-serif italic text-2xl">
              Master Tailor Portrait
            </div>
            {/* <Image src="/path/to/tailor.jpg" fill className="object-cover" alt="Head Tailor" /> */}
          </div>
          <div className="space-y-8 lg:pl-12">
            <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter leading-none">
              The Hands <br /> Behind The <br /> Fit
            </h1>
            <p className="text-lg text-neutral-600 font-serif italic leading-relaxed max-w-md">
              "We don't just stitch fabric; we sculpt confidence. Every seam is
              a promise of perfection, every cut a legacy of Pakistani
              craftsmanship."
            </p>
            <div className="flex gap-12 border-t border-neutral-100 pt-8">
              <div>
                <span className="text-4xl font-bold block mb-1">25+</span>
                <span className="text-[10px] uppercase tracking-widest text-neutral-400">
                  Years Experience
                </span>
              </div>
              <div>
                <span className="text-4xl font-bold block mb-1">5k+</span>
                <span className="text-[10px] uppercase tracking-widest text-neutral-400">
                  Bespoke Creations
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="bg-neutral-50 py-24 md:py-32">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <Quote className="w-12 h-12 mx-auto text-black mb-12 opacity-20" />
          <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight mb-8">
            A Legacy of Thread & Needle
          </h2>
          <div className="space-y-6 text-neutral-600 leading-relaxed font-light text-lg">
            <p>
              Born from a lineage of master craftsmen in Karachi, the Almeera
              Collection was founded on a simple principle: true luxury implies
              a perfect personal fit. In an era of fast fashion, we persist in
              the slow, deliberate art of bespoke tailoring.
            </p>
            <p>
              Our Head Tailor leads a dedicated team of artisans who understand
              that a woman's silhouette is unique. From simple lawn suits to
              intricate bridal couture, we treat every commission with the
              reverence it deserves.
            </p>
          </div>
        </div>
      </section>

      {/* Trust/Process */}
      <section className="container mx-auto px-6 py-24 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="space-y-4">
            <div className="text-xs font-bold uppercase tracking-[0.2em] border border-black inline-block px-4 py-2 rounded-full mb-4">
              Precision
            </div>
            <h3 className="text-2xl font-bold font-serif italic">
              The Perfect Cut
            </h3>
            <p className="text-neutral-500 text-sm leading-relaxed">
              We double-check every measurement. If it's not perfect, it doesn't
              leave our table.
            </p>
          </div>
          <div className="space-y-4">
            <div className="text-xs font-bold uppercase tracking-[0.2em] border border-black inline-block px-4 py-2 rounded-full mb-4">
              Quality
            </div>
            <h3 className="text-2xl font-bold font-serif italic">
              Premium Finishing
            </h3>
            <p className="text-neutral-500 text-sm leading-relaxed">
              Overlocking, piping, and hand-hemmed edges. The inside looks as
              good as the outside.
            </p>
          </div>
          <div className="space-y-4">
            <div className="text-xs font-bold uppercase tracking-[0.2em] border border-black inline-block px-4 py-2 rounded-full mb-4">
              Service
            </div>
            <h3 className="text-2xl font-bold font-serif italic">
              Doorstep Comfort
            </h3>
            <p className="text-neutral-500 text-sm leading-relaxed">
              From pickup to delivery, you never have to leave your home for
              luxury.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
