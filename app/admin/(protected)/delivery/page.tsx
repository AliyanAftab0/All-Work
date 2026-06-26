"use client";

import { useState, useEffect } from "react";
import { getSetting, updateSetting } from "@/actions/settings";
import { toast } from "sonner";
import { Truck, Save, Loader2 } from "lucide-react";

export default function AdminDeliveryPage() {
  const [loading, setLoading] = useState(true);
  const [deliveryCharge, setDeliveryCharge] = useState("");
  const [freeThreshold, setFreeThreshold] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadSettings() {
      const charge = await getSetting("delivery_charge");
      const threshold = await getSetting("free_delivery_threshold");

      setDeliveryCharge(charge || "200");
      setFreeThreshold(threshold || "10000");
      setLoading(false);
    }
    loadSettings();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await updateSetting("delivery_charge", deliveryCharge);
      await updateSetting("free_delivery_threshold", freeThreshold);
      toast.success("Delivery settings updated successfully");
    } catch (error) {
      toast.error("Failed to update settings");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-6 h-6 animate-spin text-neutral-400" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center">
          <Truck className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-2xl font-bold uppercase tracking-tight">
            Delivery Settings
          </h1>
          <p className="text-neutral-500 text-sm">
            Manage shipping costs and free delivery rules.
          </p>
        </div>
      </div>

      <div className="bg-white border border-neutral-200 rounded-xl p-8 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Standard Charge */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500">
              Standard Delivery Charge (PKR)
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 font-bold">
                Rs.
              </span>
              <input
                type="number"
                value={deliveryCharge}
                onChange={(e) => setDeliveryCharge(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg text-sm font-bold focus:border-black outline-none transition-colors"
                placeholder="200"
                required
              />
            </div>
            <p className="text-[10px] text-neutral-400">
              This amount will be added to the total for orders below the free
              delivery threshold.
            </p>
          </div>

          <div className="h-px bg-neutral-100" />

          {/* Free Threshold */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500">
              Free Delivery Threshold (PKR)
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 font-bold">
                Rs.
              </span>
              <input
                type="number"
                value={freeThreshold}
                onChange={(e) => setFreeThreshold(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg text-sm font-bold focus:border-black outline-none transition-colors"
                placeholder="10000"
                required
              />
            </div>
            <p className="text-[10px] text-neutral-400">
              Orders with a subtotal equal to or greater than this amount will
              qualify for free shipping.
            </p>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full bg-black text-white px-6 py-4 rounded-lg font-bold uppercase text-xs tracking-widest hover:bg-neutral-800 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save Changes
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
