"use client";

import { useActionState } from "react";
import { createProduct } from "@/actions/product";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";

export default function NewProductPage() {
  const [state, formAction, isPending] = useActionState(createProduct, null);

  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/admin/products"
          className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-bold uppercase tracking-tight">
          New Product
        </h1>
      </div>

      <div className="bg-white border border-neutral-200 rounded-xl p-8 max-w-2xl shadow-sm">
        <form action={formAction} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider block">
              Product Name
            </label>
            <input
              name="name"
              required
              className="w-full bg-neutral-50 border border-neutral-200 p-3 rounded text-sm focus:border-black outline-none transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider block">
                Price ($)
              </label>
              <input
                type="number"
                name="price"
                step="0.01"
                required
                className="w-full bg-neutral-50 border border-neutral-200 p-3 rounded text-sm focus:border-black outline-none transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider block">
                Category
              </label>
              <select
                name="category"
                className="w-full bg-neutral-50 border border-neutral-200 p-3 rounded text-sm focus:border-black outline-none transition-colors"
              >
                <option>Ready to Wear</option>
                <option>Couture</option>
                <option>Accessories</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider block">
                Type
              </label>
              <select
                name="type"
                className="w-full bg-neutral-50 border border-neutral-200 p-3 rounded text-sm focus:border-black outline-none transition-colors"
              >
                <option value="READY_MADE">Ready Made</option>
                <option value="UNSTITCHED">Unstitched</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider block">
                Stock
              </label>
              <input
                type="number"
                name="stock"
                defaultValue="10"
                required
                className="w-full bg-neutral-50 border border-neutral-200 p-3 rounded text-sm focus:border-black outline-none transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider block">
              Description
            </label>
            <textarea
              name="description"
              required
              className="w-full bg-neutral-50 border border-neutral-200 p-3 rounded text-sm focus:border-black outline-none transition-colors min-h-[100px]"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="is_stitched"
              value="true"
              id="is_stitched"
            />
            <label
              htmlFor="is_stitched"
              className="text-xs font-bold uppercase tracking-wider"
            >
              Default Stitched
            </label>
          </div>

          {state?.message && (
            <div className="p-4 bg-black text-white text-xs font-bold uppercase tracking-wider rounded">
              {state.message}
            </div>
          )}

          <button
            disabled={isPending}
            className="w-full bg-black text-white h-12 uppercase font-bold text-xs tracking-widest hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2 rounded mt-8"
          >
            <Save className="w-4 h-4" />
            {isPending ? "Saving..." : "Create Product"}
          </button>
        </form>
      </div>
    </div>
  );
}
