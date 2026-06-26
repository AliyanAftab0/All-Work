"use client";

import { useEffect, useState } from "react";
import { getDashboardStats } from "@/actions/dashboard";
import { formatCurrency } from "@/lib/utils";
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  AlertTriangle,
} from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStats().then((data) => {
      setStats(data);
      setLoading(false);
    });
  }, []);

  if (loading)
    return (
      <div className="p-12 text-center text-neutral-400">
        Loading Dashboard...
      </div>
    );
  if (!stats)
    return <div className="p-12 text-center">Failed to load stats</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold uppercase tracking-tight mb-8">
        Dashboard Overview
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {/* Revenue */}
        <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
              Total Revenue
            </span>
            <LayoutDashboard className="w-4 h-4 text-neutral-300" />
          </div>
          <p className="text-3xl font-bold">
            {formatCurrency(stats.totalRevenue)}
          </p>
        </div>

        {/* Orders */}
        <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
              Total Orders
            </span>
            <ShoppingBag className="w-4 h-4 text-neutral-300" />
          </div>
          <p className="text-3xl font-bold">{stats.totalOrders}</p>
        </div>

        {/* Customers */}
        <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
              Active Customers
            </span>
            <Users className="w-4 h-4 text-neutral-300" />
          </div>
          <p className="text-3xl font-bold">{stats.totalCustomers}</p>
        </div>

        {/* Low Stock */}
        <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm group cursor-pointer hover:border-red-200 transition-colors">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 group-hover:text-red-400">
              Low Stock Alert
            </span>
            <AlertTriangle className="w-4 h-4 text-neutral-300 group-hover:text-red-400" />
          </div>
          <p
            className={`text-3xl font-bold ${
              stats.lowStockCount > 0 ? "text-red-500" : "text-black"
            }`}
          >
            {stats.lowStockCount}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-neutral-100 flex justify-between items-center">
          <h2 className="font-bold">Recent Orders</h2>
          <Link
            href="/admin/orders"
            className="text-xs font-bold uppercase tracking-wider text-neutral-400 hover:text-black"
          >
            View All
          </Link>
        </div>

        {stats.recentOrders.length === 0 ? (
          <div className="p-6 text-center text-neutral-500 text-sm py-12">
            No recent orders to display.
          </div>
        ) : (
          <div className="divide-y divide-neutral-100">
            {stats.recentOrders.map((order: any) => (
              <div
                key={order.id}
                className="p-4 flex items-center justify-between hover:bg-neutral-50 transition-colors"
              >
                <div>
                  <p className="font-bold text-sm mb-1">
                    {order.customerName || "Guest User"}
                  </p>
                  <p className="text-xs text-neutral-400">Order #{order.id}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-sm">
                    {formatCurrency(order.total_amount)}
                  </p>
                  <span className="text-[10px] uppercase tracking-wide px-2 py-0.5 bg-neutral-100 rounded-full">
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
