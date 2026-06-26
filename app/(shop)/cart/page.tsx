"use client";

import Link from "next/link";
import { useCartStore } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import { Trash2, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { getSetting } from "@/actions/settings";
import { validateCoupon } from "@/actions/website";

export default function CartPage() {
  const {
    items,
    removeItem,
    total,
    discount,
    couponCode: storedCode,
    applyCoupon,
    removeCoupon,
  } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const [deliveryCharge, setDeliveryCharge] = useState(0);
  const [threshold, setThreshold] = useState(15000);
  const [couponCode, setCouponCode] = useState(storedCode || "");
  const [couponError, setCouponError] = useState("");

  useEffect(() => {
    setMounted(true);
    setCouponCode(storedCode || "");
    const fetchSettings = async () => {
      const dc = await getSetting("delivery_charge");
      const th = await getSetting("free_delivery_threshold");
      if (dc) setDeliveryCharge(parseFloat(dc));
      if (th) setThreshold(parseFloat(th));
    };
    fetchSettings();
  }, [storedCode]); // Sync local input if store changes externally (unlikely but good practice)

  const handleApplyCoupon = async () => {
    setCouponError("");
    if (!couponCode) return;

    const res = await validateCoupon(couponCode);
    console.log("Coupon Validation Result:", res);
    if (res.success) {
      console.log("Applying coupon:", res.coupon.code, res.coupon.percentage);
      applyCoupon(res.coupon.code, res.coupon.percentage);
      setCouponError("");
    } else {
      setCouponError(res.message || "Invalid coupon");
      applyCoupon("", 0); // Reset if invalid attempt? Or keep previous? Let's reset to be strict or could just fail.
      // Actually per plan: "Fix missing ... logic".
      // Better: Don't remove existing valid coupon on typo. Just show error.
      // But if they explicitly try a new code, we should probably verify it.
    }
  };

  const handleRemoveCoupon = () => {
    removeCoupon();
    setCouponCode("");
    setCouponError("");
  };

  if (!mounted) return null;

  const subtotal = total();
  const safeDiscount = isNaN(Number(discount)) ? 0 : Number(discount);
  const discountAmount = (subtotal * safeDiscount) / 100;
  const shipping = subtotal - discountAmount >= threshold ? 0 : deliveryCharge;
  const finalTotal = subtotal - discountAmount + shipping;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-6 py-32 mt-28 min-h-screen flex flex-col items-center justify-center text-center">
        <h1 className="text-4xl font-bold uppercase tracking-tighter mb-6">
          Your Bag is Empty
        </h1>
        <p className="text-neutral-500 mb-8 max-w-md">
          It seems you haven't discovered our collection yet. Explore our latest
          pieces and find your perfect fit.
        </p>
        <Link
          href="/shop"
          className="bg-black text-white px-8 py-4 uppercase tracking-widest text-xs font-bold hover:bg-neutral-800 transition-colors"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-24 md:py-32 min-h-screen">
      <h1 className="text-3xl font-bold uppercase tracking-tighter mb-12">
        Shopping Bag ({items.length})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 text-sm">
        <div className="lg:col-span-2 space-y-8">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex gap-6 border-b border-neutral-100 pb-8 last:border-0"
            >
              <div className="relative w-20 h-28 shrink-0 bg-neutral-100 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 flex flex-col justify-between py-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold uppercase tracking-wide">
                      {item.name}
                    </h3>
                    <p className="text-neutral-500 mt-1">
                      {formatCurrency(item.price)}
                    </p>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-neutral-400 hover:text-black transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex items-center gap-4 text-xs font-medium">
                  <span className="uppercase tracking-wider text-neutral-400">
                    Qty: {item.quantity}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-neutral-50 p-8 sticky top-32">
            {/* Coupon Field */}
            <div className="mb-8 group">
              <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-2 block">
                Exclusive Ribbon / Code
              </label>
              <div className="flex gap-2">
                <input
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="ENTER CODE"
                  className="flex-1 bg-neutral-50 border border-neutral-100 p-3 text-[10px] font-bold tracking-[0.2em] outline-none focus:border-black transition-all"
                />
                <button
                  onClick={handleApplyCoupon}
                  className="bg-black text-white px-6 py-3 text-[9px] font-bold uppercase tracking-widest hover:bg-neutral-800 transition-all"
                >
                  Apply
                </button>
              </div>
              {couponError && (
                <p className="text-[9px] text-red-500 mt-2 font-bold uppercase">
                  {couponError}
                </p>
              )}
              {discount > 0 && (
                <p className="text-[9px] text-green-600 mt-2 font-bold uppercase tracking-widest">
                  Privilege Applied: {discount}% OFF
                  <button
                    onClick={handleRemoveCoupon}
                    className="ml-2 text-[9px] underline text-red-500 hover:text-red-700"
                  >
                    REMOVE
                  </button>
                </p>
              )}
            </div>

            <div className="space-y-4 mb-8 text-neutral-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600 font-medium">
                  <span>Discount ({discount}%)</span>
                  <span>-{formatCurrency(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>
                  {shipping === 0 ? "Free" : formatCurrency(shipping)}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-[10px] text-neutral-400 font-light text-center py-2 bg-neutral-100/50">
                  Add {formatCurrency(threshold - (subtotal - discountAmount))}{" "}
                  more for free delivery
                </p>
              )}
            </div>

            <div className="flex justify-between font-bold text-lg mb-8 border-t border-dashed border-neutral-300 pt-4">
              <span>Total</span>
              <span>{formatCurrency(finalTotal)}</span>
            </div>

            <Link
              href="/checkout"
              className="w-full bg-black text-white h-12 uppercase font-bold text-xs tracking-widest hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
            >
              Proceed to Checkout <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
