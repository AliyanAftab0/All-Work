import Hero from "@/components/home/Hero";
import HorizontalGallery from "@/components/home/HorizontalGallery";
import Philosophy from "@/components/home/Philosophy";
import Showcase from "@/components/home/Showcase";
import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-white">
      <Hero />
      <HorizontalGallery />
      <Showcase />
      <Philosophy />

      {/* Visual Quote / Final Statement */}
      <section className="relative bg-white py-32 md:py-48 px-6 text-center border-t border-neutral-50 overflow-hidden">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image
            src="/img5.jpg"
            alt="Almeera Excellence"
            fill
            className="object-cover opacity-10"
          />
        </div>
        <div className="relative z-10 max-w-[400px] mx-auto">
          <h3 className="font-serif text-2xl md:text-3xl tracking-tight mb-12">
            "Elegance is the only beauty that never fades."
          </h3>
          <p className="text-[9px] font-bold uppercase tracking-[0.5em] text-neutral-300">
            — AUDREY HEPBURN
          </p>
        </div>
      </section>
    </div>
  );
}
