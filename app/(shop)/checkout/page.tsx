"use client";

import { useActionState, useEffect, useState } from "react";
import { useCartStore } from "@/lib/store";
import { createOrder } from "@/actions/order";
import { formatCurrency } from "@/lib/utils";
import { getSetting } from "@/actions/settings";

import { ChevronRight, Check } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

export default function CheckoutPage() {
  const { items, total, clearCart, discount, couponCode } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const [deliveryCharge, setDeliveryCharge] = useState(0);
  const [threshold, setThreshold] = useState(15000);
  const [state, formAction, isPending] = useActionState(createOrder, null);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);

    // Auth Check
    const checkAuth = async () => {
      const { data: session } = await authClient.getSession();
      if (!session) {
        toast.error("Please login to proceed to checkout");
        router.push("/account?callbackUrl=/checkout");
        return;
      }
    };
    checkAuth();

    const fetchSettings = async () => {
      const dc = await getSetting("delivery_charge");
      const th = await getSetting("free_delivery_threshold");
      if (dc) setDeliveryCharge(parseFloat(dc));
      if (th) setThreshold(parseFloat(th));
    };
    fetchSettings();
  }, [router]);

  const subtotal = total();
  const discountAmount = (subtotal * discount) / 100;
  const shipping = subtotal - discountAmount >= threshold ? 0 : deliveryCharge;
  const finalTotal = subtotal - discountAmount + shipping;

  useEffect(() => {
    if (state?.success) {
      clearCart();
    }
  }, [state, clearCart]);

  if (!mounted) return null;

  if (state?.success) {
    return (
      <div className="container mx-auto px-6 py-32 mt-28 min-h-screen flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center text-white mb-6 animate-[fadeIn_0.5s_ease-out]">
          <Check className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold uppercase tracking-tighter mb-4">
          Order Confirmed
        </h1>
        <p className="text-neutral-500 mb-2">Order ID: {state.orderId}</p>
        <p className="text-neutral-500 mb-8 max-w-md">
          Thank you for your purchase. We have received your order and will
          begin crafting your items immediately.
        </p>
        <Link
          href="/shop"
          className="bg-black text-white px-8 py-4 uppercase tracking-widest text-xs font-bold hover:bg-neutral-800 transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    router.push("/cart");
    return null;
  }

  return (
    <div className="container mx-auto px-6 py-24 md:py-32 min-h-screen">
      <h1 className="text-3xl font-bold uppercase tracking-tighter mb-12">
        Checkout
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider mb-6 border-b border-neutral-200 pb-2">
            Shipping Details
          </h2>
          <form action={formAction} className="space-y-6">
            <input type="hidden" name="items" value={JSON.stringify(items)} />
            <input type="hidden" name="total" value={finalTotal} />
            <input type="hidden" name="coupon" value={couponCode || ""} />
            <input type="hidden" name="discount" value={discount} />

            <div className="space-y-6">
              <input
                name="name"
                placeholder="Full Name"
                required
                className="w-full bg-neutral-50 border border-neutral-100 p-4 text-xs font-bold uppercase tracking-widest focus:border-black outline-none transition-colors"
              />
              <input
                name="mobile"
                placeholder="Mobile Number (Primary contact for COD)"
                required
                className="w-full bg-neutral-50 border border-neutral-100 p-4 text-xs font-bold uppercase tracking-widest focus:border-black outline-none transition-colors"
              />
              <div className="grid grid-cols-2 gap-6">
                <input
                  name="city"
                  placeholder="City"
                  required
                  className="w-full bg-neutral-50 border border-neutral-100 p-4 text-xs font-bold uppercase tracking-widest focus:border-black outline-none transition-colors"
                />
                <input
                  name="area"
                  placeholder="Area / Sector"
                  required
                  className="w-full bg-neutral-50 border border-neutral-100 p-4 text-xs font-bold uppercase tracking-widest focus:border-black outline-none transition-colors"
                />
              </div>
              <input
                name="address"
                placeholder="Complete Delivery Address"
                required
                className="w-full bg-neutral-50 border border-neutral-100 p-4 text-xs font-bold uppercase tracking-widest focus:border-black outline-none transition-colors"
              />
            </div>

            <div className="bg-black text-white p-6 mt-8">
              <p className="font-bold text-[10px] uppercase tracking-[0.4em] mb-2">
                Enforced Payment Method
              </p>
              <p className="text-sm font-light italic">
                Cash on Delivery (COD) — Our representative will contact you for
                confirmation.
              </p>
            </div>

            <button
              disabled={isPending}
              className="w-full bg-black text-white h-16 uppercase font-bold text-[10px] tracking-[0.4em] hover:bg-neutral-800 transition-all flex items-center justify-center gap-2 mt-12 disabled:opacity-50"
            >
              {isPending ? "Confirming Atelier Order..." : "Confirm Purchase"}
              <ChevronRight className="w-4 h-4" />
            </button>

            {state?.message && !state.success && (
              <p className="text-red-500 text-xs text-center font-bold">
                {state.message}
              </p>
            )}
          </form>
        </div>

        <div className="bg-neutral-50 p-8 h-fit">
          <h2 className="text-sm font-bold uppercase tracking-wider mb-6 border-b border-neutral-200 pb-2">
            Order Summary
          </h2>
          <div className="space-y-4 mb-6 text-sm">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between">
                <span className="text-neutral-600">
                  {item.name} x {item.quantity}
                </span>
                <span className="font-medium">
                  {formatCurrency(item.price * item.quantity)}
                </span>
              </div>
            ))}
            {discount > 0 && (
              <div className="flex justify-between text-green-600 font-medium">
                <span>Discount ({discount}%)</span>
                <span>-{formatCurrency(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-neutral-600">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : formatCurrency(shipping)}</span>
            </div>
          </div>
          <div className="flex justify-between font-bold text-lg border-t border-neutral-200 pt-4">
            <span>Total</span>
            <span>{formatCurrency(finalTotal)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
