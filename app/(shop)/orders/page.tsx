"use client";

import { useEffect, useState } from "react";
import { getOrders } from "@/actions/order";
import { formatCurrency } from "@/lib/utils";
import { Package, ChevronRight, ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function OrderListPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // getOrders detects session automatically
    getOrders().then((data) => {
      setOrders(data);
      setLoading(false);
    });
  }, []);

  if (loading)
    return (
      <div className="p-12 text-center text-neutral-400 min-h-screen pt-32 mt-28">
        Loading Orders...
      </div>
    );

  return (
    <div className="container mx-auto px-6 py-32 min-h-screen">
      <h1 className="text-3xl font-bold uppercase tracking-tight mb-8">
        My Orders
      </h1>

      <div className="space-y-4">
        {orders.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-neutral-300 rounded-xl">
            <ShoppingBag className="w-12 h-12 mx-auto text-neutral-300 mb-4" />
            <p className="text-neutral-500 mb-6">
              You haven't placed any orders yet.
            </p>
            <Link
              href="/shop"
              className="bg-black text-white px-6 py-3 rounded-lg uppercase font-bold text-xs tracking-wider"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          orders.map((order) => (
            <Link
              href={`/orders/${order.id}`}
              key={order.id}
              className="block bg-white border border-neutral-200 p-6 rounded-xl hover:border-black transition-colors group"
            >
              <div className="flex justify-between items-center mb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                    Order ID
                  </span>
                  <p className="font-mono font-bold">{order.id}</p>
                </div>
                <div
                  className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${
                    order.status === "DELIVERED"
                      ? "bg-black text-white border-black"
                      : "bg-neutral-50 text-neutral-600 border-neutral-200"
                  }`}
                >
                  {order.status.replace(/_/g, " ")}
                </div>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-neutral-500">
                  {new Date(order.created_at).toLocaleDateString()}
                </span>
                <div className="flex items-center gap-2 font-bold">
                  {formatCurrency(order.total_amount)}
                  <ChevronRight className="w-4 h-4 text-neutral-300 group-hover:text-black transition-colors" />
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
