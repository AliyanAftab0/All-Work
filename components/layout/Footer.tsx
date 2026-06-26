import Link from "next/link";
import { Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-neutral-100 pt-32 pb-16 px-6 md:px-16">
      <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-12 mb-32">
        {/* Brand/Editorial */}
        <div className="md:col-span-4">
          <h2 className="font-serif text-5xl tracking-tighter mb-10 leading-none">
            ALMEERA COLLECTION
          </h2>
          <p className="text-neutral-400 text-sm leading-loose max-w-sm tracking-wide">
            Dedicated to the pursuit of absolute elegance. Every stitch is a
            testament to the heritage of couture and the precision of modern
            design.
          </p>
        </div>

        {/* Links Column 1 */}
        <div className="md:col-span-2 md:col-start-6">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] mb-10">
            Couture
          </h4>
          <ul className="space-y-6 text-xs font-medium tracking-widest text-neutral-500">
            <li>
              <Link href="/shop" className="hover:text-black transition-colors">
                The Collection
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className="hover:text-black transition-colors"
              >
                Bespoke Orders
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className="hover:text-black transition-colors"
              >
                Our Services
              </Link>
            </li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div className="md:col-span-2">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] mb-10">
            House
          </h4>
          <ul className="space-y-6 text-xs font-medium tracking-widest text-neutral-500">
            <li>
              <Link
                href="/about"
                className="hover:text-black transition-colors"
              >
                The Philosophy
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="hover:text-black transition-colors"
              >
                Presence
              </Link>
            </li>
            <li>
              <Link
                href="/privacy"
                className="hover:text-black transition-colors"
              >
                Privacy
              </Link>
            </li>
            <li>
              <Link
                href="/terms"
                className="hover:text-black transition-colors"
              >
                Legal
              </Link>
            </li>
          </ul>
        </div>

        {/* Socials/Connect */}
        <div className="md:col-span-3">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] mb-10">
            Connect
          </h4>
          <div className="flex gap-8 mb-12">
            <Instagram className="w-4 h-4 cursor-pointer hover:opacity-50 transition-opacity" />
            <Facebook className="w-4 h-4 cursor-pointer hover:opacity-50 transition-opacity" />
            <Twitter className="w-4 h-4 cursor-pointer hover:opacity-50 transition-opacity" />
          </div>

          <div className="relative group max-w-xs">
            <input
              type="email"
              placeholder="ATELIER UPDATES"
              className="w-full bg-transparent border-b border-neutral-200 py-3 text-[10px] tracking-[0.2em] outline-none focus:border-black transition-colors"
            />
            <button className="absolute right-0 bottom-3 text-[10px] font-bold uppercase tracking-widest">
              Sign
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center text-[9px] text-neutral-300 uppercase tracking-[0.4em] pt-12 border-t border-neutral-50">
        <p>&copy; {new Date().getFullYear()} ALMEERA COLLECTION EST. 2024</p>
        <p className="mt-4 md:mt-0 italic font-serif opacity-50">
          Hand-crafted Excellence
        </p>
      </div>
    </footer>
  );
}
