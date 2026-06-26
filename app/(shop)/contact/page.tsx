"use client";

import { Mail, MapPin, Phone, Instagram, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export default function ContactPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent. Our concierge will be in touch shortly.");
    // fast reset
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="container mx-auto px-6 py-28 md:py-48 min-h-screen  mt-28">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 lg:gap-48">
          <div>
            <h1 className="text-6xl md:text-9xl font-bold uppercase tracking-tighter mb-12 leading-none">
              Get In
              <br />
              Touch
            </h1>
            <p className="text-lg md:text-xl text-neutral-500 font-light italic font-serif leading-relaxed mb-16">
              Our concierge team is available to assist with bespoke orders,
              inquiries, or private consultations.
            </p>

            <div className="space-y-12">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-neutral-50 rounded-full flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-black" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-300 mb-1 block">
                    Inquiries
                  </span>
                  <a
                    href="mailto:orlisseclothes@gmail.com"
                    className="text-xl font-medium tracking-tight hover:text-neutral-500 transition-all"
                  >
                    orlisseclothes@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 bg-neutral-50 rounded-full flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-black" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-300 mb-1 block">
                    Direct Concierge
                  </span>
                  <a
                    href="tel:+923360396465"
                    className="text-xl font-medium tracking-tight hover:text-neutral-500 transition-all"
                  >
                    +92 336 0396465
                  </a>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 bg-neutral-50 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-black" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-300 mb-1 block">
                    Atelier Location
                  </span>
                  <p className="text-xl font-medium tracking-tight">
                    Shop # M-46, Mazznine Floor, C.T.C Shopping Mall, Teen
                    Talwar, Clifton, Karachi.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-24 flex gap-8">
              <a
                href="#"
                className="p-4 border border-neutral-100 rounded-full hover:bg-black hover:text-white transition-all duration-500"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <div className="bg-neutral-50 p-12 lg:p-20 border border-neutral-100">
              <h3 className="text-2xl font-bold uppercase tracking-tight mb-8">
                Send a Message
              </h3>
              <form className="space-y-8" onSubmit={handleSubmit}>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-neutral-400">
                    Full Name
                  </label>
                  <input
                    required
                    className="w-full bg-transparent border-b border-neutral-200 py-4 outline-none focus:border-black transition-all text-sm"
                    placeholder="Zoya Khan"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-neutral-400">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    className="w-full bg-transparent border-b border-neutral-200 py-4 outline-none focus:border-black transition-all text-sm"
                    placeholder="zoya@nur.com"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-neutral-400">
                    Inquiry Type
                  </label>
                  <select className="w-full bg-transparent border-b border-neutral-200 py-4 outline-none focus:border-black transition-all text-sm appearance-none">
                    <option>General Inquiry</option>
                    <option>Bespoke Consultation</option>
                    <option>Order Assistance</option>
                    <option>Press & Media</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-neutral-400">
                    Message
                  </label>
                  <textarea
                    required
                    className="w-full bg-transparent border-b border-neutral-200 py-4 outline-none focus:border-black transition-all text-sm min-h-[150px]"
                    placeholder="How can we assist you today?"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-black text-white h-16 uppercase font-bold text-[10px] tracking-[0.4em] flex items-center justify-center gap-4 hover:bg-neutral-800 transition-all"
                >
                  Send message
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
