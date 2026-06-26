"use client";

import { useState, useEffect } from "react";
import {
  getCoupons,
  createCoupon,
  deleteCoupon,
  toggleCouponStatus,
} from "@/actions/coupon";
import { useFormState } from "react-dom"; // Correct import for Next.js 14/15/16 server actions
import { Plus, Trash2, Power, Loader2, Tag } from "lucide-react";
import { toast } from "sonner";
import { Input, Select, Button } from "@/components/ui";
import { formatCurrency } from "@/lib/utils";

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  // Form handling
  // We'll wrap the server action to handle client-side success/toast
  async function handleCreate(formData: FormData) {
    const res = await createCoupon(null, formData);
    if (res.success) {
      toast.success(res.message);
      setShowForm(false);
      refreshCoupons();
    } else {
      toast.error(res.message);
    }
  }

  useEffect(() => {
    refreshCoupons();
  }, []);

  async function refreshCoupons() {
    setLoading(true);
    const data = await getCoupons();
    setCoupons(data);
    setLoading(false);
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this coupon?")) return;
    const res = await deleteCoupon(id);
    if (res.success) {
      toast.success("Coupon deleted");
      refreshCoupons();
    } else {
      toast.error("Failed to delete");
    }
  }

  async function handleToggle(id: string, currentStatus: boolean) {
    const res = await toggleCouponStatus(id, !currentStatus);
    if (res.success) {
      toast.success("Status updated");
      refreshCoupons();
    } else {
      toast.error("Update failed");
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold uppercase tracking-tight">Coupons</h1>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="w-4 h-4" />
          {showForm ? "Cancel" : "Create Coupon"}
        </Button>
      </div>

      {showForm && (
        <div className="bg-white p-6 border border-neutral-200 rounded-xl mb-8 shadow-sm animate-in fade-in slide-in-from-top-4">
          <form action={handleCreate} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1">
                  Code
                </label>
                <input
                  name="code"
                  required
                  placeholder="SUMMER2025"
                  className="w-full border p-2 text-sm rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1">
                  Discount Type
                </label>
                <select
                  name="discountType"
                  className="w-full border p-2 text-sm rounded-md"
                >
                  <option value="PERCENTAGE">Percentage (%)</option>
                  <option value="FIXED">Fixed Amount ($)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1">
                  Value
                </label>
                <input
                  name="value"
                  type="number"
                  step="0.01"
                  required
                  placeholder="10"
                  className="w-full border p-2 text-sm rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1">
                  Min Order Amount
                </label>
                <input
                  name="minOrderAmount"
                  type="number"
                  defaultValue="0"
                  className="w-full border p-2 text-sm rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1">
                  Usage Limit (Optional)
                </label>
                <input
                  name="usageLimit"
                  type="number"
                  placeholder="Unlimited"
                  className="w-full border p-2 text-sm rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1">
                  Expires At (Optional)
                </label>
                <input
                  name="expiresAt"
                  type="date"
                  className="w-full border p-2 text-sm rounded-md"
                />
              </div>
            </div>
            <div className="flex justify-end pt-4">
              <button
                type="submit"
                className="bg-black text-white px-6 py-2 text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors border border-black"
              >
                Save Coupon
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="animate-spin text-neutral-300" />
        </div>
      ) : (
        <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-sm overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-neutral-50 border-b border-neutral-100 uppercase tracking-wider text-xs font-bold text-neutral-500">
              <tr>
                <th className="px-6 py-4">Code</th>
                <th className="px-6 py-4">Discount</th>
                <th className="px-6 py-4">Min Order</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {coupons.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-neutral-400">
                    No coupons found.
                  </td>
                </tr>
              ) : (
                coupons.map((coupon) => (
                  <tr key={coupon.id} className="hover:bg-neutral-50">
                    <td className="px-6 py-4 font-mono font-bold">
                      {coupon.code}
                    </td>
                    <td className="px-6 py-4">
                      {coupon.discount_type === "PERCENTAGE"
                        ? `${coupon.value}%`
                        : formatCurrency(coupon.value)}
                    </td>
                    <td className="px-6 py-4 text-neutral-500">
                      {parseFloat(coupon.min_order_amount) > 0
                        ? formatCurrency(coupon.min_order_amount)
                        : "-"}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() =>
                          handleToggle(coupon.id, coupon.is_active)
                        }
                        className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${
                          coupon.is_active
                            ? "bg-green-100 text-green-700 border-green-200"
                            : "bg-red-50 text-red-500 border-red-100"
                        }`}
                      >
                        {coupon.is_active ? "Active" : "Inactive"}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleDelete(coupon.id)}
                        className="text-neutral-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
