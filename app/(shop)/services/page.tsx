"use client";

import { useEffect, useState } from "react";
import { getServices } from "@/actions/website";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ServicesPage() {
  const [services, setServices] = useState<any[]>([]);

  useEffect(() => {
    getServices().then(setServices);
  }, []);

  return (
    <div className="container mx-auto px-6 py-28 md:py-48 min-h-screen mt-28 ">
      <div className="max-w-4xl mx-auto mb-32">
        <h1 className="text-5xl md:text-8xl font-bold uppercase tracking-tighter mb-8 leading-none">
          Couture
          <br />
          Services
        </h1>
        <p className="text-xl md:text-2xl text-neutral-500 font-light italic font-serif leading-relaxed">
          From simple alterations to grand bridal ensembles, we apply the same
          precision and artistry to every stitch.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-px bg-neutral-100 border-y border-neutral-100">
        {services.map((service) => (
          <div key={service.id} className="bg-white group">
            <div className="py-20 flex flex-col md:flex-row md:items-center justify-between gap-12 group-hover:px-4 transition-all duration-700">
              <div className="max-w-xl">
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-neutral-300 mb-4 block">
                  Service Type
                </span>
                <h2 className="text-4xl font-bold uppercase tracking-tighter mb-4">
                  {service.name}
                </h2>
                <p className="text-neutral-500 font-light leading-relaxed mb-8">
                  {service.description}
                </p>
                <p className="text-sm font-bold uppercase tracking-widest">
                  Base Rate: From {formatCurrency(service.base_price)}
                </p>
              </div>

              <Link
                href={`/services/${service.id}`}
                className="w-full md:w-auto bg-black text-white px-12 py-6 uppercase font-bold text-[10px] tracking-[0.3em] flex items-center justify-center gap-4 hover:bg-neutral-800 transition-all duration-500"
              >
                Book Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-32 p-12 bg-neutral-50 border border-neutral-100 text-center">
        <h3 className="text-xl font-bold uppercase tracking-tighter mb-4">
          Sample Pickup Service
        </h3>
        <p className="text-sm text-neutral-500 max-w-lg mx-auto mb-8 font-light">
          Can't make it to the atelier? Our concierge service can collect your
          sample garment for measurements. Available for all Modern and Bridal
          ensemble services.
        </p>
        <Link
          href="/contact"
          className="text-[10px] font-bold uppercase tracking-[0.4em] border-b border-black pb-1 hover:border-neutral-300 transition-all"
        >
          Inquire details
        </Link>
      </div>
    </div>
  );
}
