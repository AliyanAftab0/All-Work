"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, User, Menu, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useCartStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";

export default function Navbar() {
  const pathname = usePathname();
  const cart = useCartStore((state) => state.items);
  const { data: session } = authClient.useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      gsap.to(menuRef.current, {
        y: 0,
        duration: 0.8,
        ease: "power4.inOut",
      });
      gsap.fromTo(
        ".menu-item",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.7)",
          delay: 0.3,
        },
      );
    } else {
      document.body.style.overflow = "";
      gsap.to(menuRef.current, {
        y: "-100%",
        duration: 0.6,
        ease: "power4.inOut",
      });
    }
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  const NavLink = ({
    href,
    children,
  }: {
    href: string;
    children: React.ReactNode;
  }) => (
    <Link
      href={href}
      className={cn(
        "text-[10px] font-bold uppercase tracking-[0.3em] transition-opacity duration-500",
        pathname === href ? "text-black" : "text-neutral-400 hover:text-black",
      )}
    >
      {children}
    </Link>
  );

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 w-full z-50 transition-all duration-700 flex items-center justify-between px-6 md:px-16",
          isScrolled
            ? "h-20 bg-white/80 backdrop-blur-md border-b border-neutral-100"
            : "h-32 bg-transparent",
        )}
      >
        {/* Mobile Burger / Menu */}
        <button
          onClick={toggleMenu}
          className="group flex flex-col gap-1.5 w-6"
        >
          <span
            className={cn(
              "w-full h-px bg-black transition-all",
              isOpen && "rotate-45 translate-y-2",
            )}
          />
          <span
            className={cn(
              "w-full h-px bg-black transition-all",
              isOpen && "opacity-0",
            )}
          />
          <span
            className={cn(
              "w-full h-px bg-black transition-all",
              isOpen && "-rotate-45 -translate-y-2.5",
            )}
          />
        </button>

        {/* Center: Luxury Logo */}
        <Link
          href="/"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden"
        >
          <span
            className={cn(
              "font-serif text-xl md:text-3xl text-center tracking-widest block transition-all duration-700 ease-in-out font-bold",
              isScrolled ? "scale-90" : "scale-100",
            )}
          >
            ALMEERA COLLECTION
          </span>
        </Link>

        {/* Right: Modern Utility */}
        <div className="flex items-center gap-8 md:gap-12">
          <div className="hidden lg:flex items-center gap-10">
            <NavLink href="/shop">Shop</NavLink>
            <NavLink href="/services">Custom Tailoring</NavLink>
          </div>

          <div className="flex items-center gap-6">
            <Link
              href="/account"
              className="hover:opacity-50 transition-opacity"
            >
              {session?.user?.image ? (
                <div className="w-6 h-6 rounded-full overflow-hidden border border-neutral-100">
                  <Image
                    src={session.user.image}
                    alt={session.user.name || "User"}
                    width={24}
                    height={24}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <User className="w-4 h-4 stroke-[1.2]" />
              )}
            </Link>
            <Link
              href="/cart"
              className="relative hover:opacity-50 transition-opacity"
            >
              <ShoppingBag className="w-4 h-4 stroke-[1.2]" />
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-black text-[7px] text-white">
                  {cart.length}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Full-screen Minimal Menu */}
      <div
        ref={menuRef}
        className="fixed inset-0 bg-white z-40 flex flex-col justify-center items-center -translate-y-full"
      >
        <nav className="flex flex-col items-center gap-6 text-center">
          {[
            { label: "Gallery", href: "/gallery" },
            { label: "Shop", href: "/shop" },
            { label: "Tailoring", href: "/services" },
            { label: "About Us", href: "/about" },
            { label: "Contact Us", href: "/contact" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={toggleMenu}
              className="menu-item font-serif text-4xl md:text-7xl text-black hover:italic transition-all duration-500 ease-out py-2"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
