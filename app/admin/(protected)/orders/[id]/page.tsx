"use client";

import { use, useState, useEffect } from "react";
import {
  getOrderDetails,
  updateOrderStatus,
  deleteOrder,
} from "@/actions/order";
import ChatBox from "@/components/admin/ChatBox";
import { formatCurrency } from "@/lib/utils";
import { ChevronLeft, Package, User, MapPin, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminOrderDetailPage(props: {
  params: Promise<{ id: string }>;
}) {
  const params = use(props.params);
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    getOrderDetails(params.id).then((data) => {
      setOrder(data);
      setLoading(false);
    });
  }, [params.id]);

  const handleStatusChange = async (newStatus: string) => {
    await updateOrderStatus(params.id, newStatus);
    setOrder({ ...order, status: newStatus });
  };

  if (loading)
    return (
      <div className="p-12 text-center text-neutral-400">Loading Order...</div>
    );
  if (!order) return <div className="p-12 text-center">Order not found</div>;

  const items = order.items || []; // items is JSONB

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8 flex items-center gap-4">
        <Link
          href="/admin/orders"
          className="w-10 h-10 flex items-center justify-center border border-neutral-200 rounded-full hover:bg-neutral-50 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold uppercase tracking-tight">
            Order #{order.id}
          </h1>
          <p className="text-neutral-500 text-sm">
            {new Date(order.created_at).toLocaleString()}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-8">
          {/* Status Card */}
          <div className="bg-white border border-neutral-200 p-6 rounded-xl">
            <h3 className="font-bold uppercase text-xs tracking-wider mb-4 text-neutral-400">
              Order Status
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                "PENDING", // Added Pending
                "PLACED",
                "CONFIRMED",
                "STITCHING_IN_PROGRESS",
                "READY",
                "OUT_FOR_DELIVERY",
                "DELIVERED",
                "COMPLETED", // Added Completed
                "CANCELLED", // Added Cancelled
              ].map((status) => (
                <button
                  key={status}
                  onClick={() => handleStatusChange(status)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wide border transition-all ${
                    order.status === status
                      ? "bg-black text-white border-black"
                      : "bg-white text-neutral-500 border-neutral-200 hover:border-black"
                  }`}
                >
                  {status.replace(/_/g, " ")}
                </button>
              ))}
            </div>
          </div>

          {/* Items */}
          <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden">
            <div className="bg-neutral-50 p-4 border-b border-neutral-100 font-bold uppercase text-xs tracking-wider">
              Items
            </div>
            <div className="divide-y divide-neutral-100">
              {items.map((item: any, idx: number) => (
                <div
                  key={idx}
                  className="p-4 flex justify-between items-center text-sm"
                >
                  <div>
                    <p className="font-bold">{item.name || "Product"}</p>
                    <p className="text-neutral-500">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-medium">
                    {formatCurrency(item.price * item.quantity)}
                  </p>
                </div>
              ))}
              <div className="p-4 bg-neutral-50/50 flex justify-between font-bold border-t border-neutral-100">
                <span>Total</span>
                <span>{formatCurrency(order.total_amount)}</span>
              </div>
            </div>
          </div>

          {/* Customer Details */}
          <div className="bg-white border border-neutral-200 rounded-xl p-6">
            <h3 className="font-bold uppercase text-xs tracking-wider mb-6 text-neutral-400 flex items-center gap-2">
              <User className="w-4 h-4" /> Customer Details
            </h3>
            <div className="grid grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-neutral-500 mb-1">Name</p>
                <p className="font-bold">
                  {order.customer_name || order.customer?.name || "Guest"}
                </p>
              </div>
              <div>
                <p className="text-neutral-500 mb-1">Phone</p>
                <p className="font-medium font-mono">
                  {order.contact_phone || order.customer?.phone}
                </p>
              </div>
              <div>
                <p className="text-neutral-500 mb-1">City</p>
                <p className="font-medium">{order.city || "N/A"}</p>
              </div>
              <div>
                <p className="text-neutral-500 mb-1">Area</p>
                <p className="font-medium">{order.area || "N/A"}</p>
              </div>
              <div className="col-span-2">
                <p className="text-neutral-500 mb-1 flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> Delivery Address
                </p>
                <p className="font-medium bg-neutral-50 p-3 rounded-lg border border-neutral-100">
                  {order.address}
                </p>
              </div>
            </div>
          </div>

          {/* Stitching Details Section */}
          {items.some((i: any) => i.stitchingDetails) && (
            <div className="bg-white border border-neutral-200 rounded-xl p-6">
              <h3 className="font-bold uppercase text-xs tracking-wider mb-6 text-neutral-400 flex items-center gap-2">
                <Package className="w-4 h-4" /> Bespoke Stitching Specs
              </h3>
              <div className="space-y-6">
                {items
                  .filter((i: any) => i.stitchingDetails)
                  .map((item: any, idx: number) => (
                    <div key={idx} className="border-l-2 border-black pl-4">
                      <p className="font-bold text-xs uppercase mb-2">
                        {item.name}
                      </p>
                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div>
                          <p className="text-neutral-400 mb-1">Method</p>
                          <p className="font-medium uppercase">
                            {item.stitchingDetails.measurementMethod}
                          </p>
                        </div>
                        <div>
                          <p className="text-neutral-400 mb-1">Service</p>
                          <p className="font-medium uppercase">
                            {item.stitchingDetails.serviceType}
                          </p>
                        </div>
                        <div className="col-span-2">
                          <p className="text-neutral-400 mb-1">Instructions</p>
                          <p className="font-light italic">
                            {item.stitchingDetails.instructions}
                          </p>
                        </div>
                        {item.stitchingDetails.measurements &&
                          Object.keys(item.stitchingDetails.measurements)
                            .length > 0 && (
                            <div className="col-span-2 bg-neutral-50 p-3 flex flex-wrap gap-4">
                              {Object.entries(
                                item.stitchingDetails.measurements
                              ).map(([k, v]: any) => (
                                <span
                                  key={k}
                                  className="font-bold uppercase text-[9px]"
                                >
                                  {k}: {v}
                                </span>
                              ))}
                            </div>
                          )}
                        {item.stitchingDetails.imageUrl && (
                          <div className="col-span-2 mt-4">
                            <p className="text-neutral-400 mb-2">
                              Design Reference
                            </p>
                            <div className="relative aspect-video w-48 bg-neutral-100 border border-neutral-200">
                              <img
                                src={item.stitchingDetails.imageUrl}
                                className="object-cover w-full h-full"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}
          {/* Actions Card */}
          <div className="bg-white border border-red-100 p-6 rounded-xl">
            <h3 className="font-bold uppercase text-xs tracking-wider mb-4 text-red-400">
              Danger Zone
            </h3>
            <button
              onClick={async () => {
                if (confirm("Are you sure? This cannot be undone.")) {
                  const res = await deleteOrder(params.id);
                  if (res.success) router.push("/admin/orders");
                }
              }}
              className="w-full py-3 bg-red-50 text-red-600 border border-red-100 font-bold uppercase text-xs tracking-widest hover:bg-red-100 transition-colors rounded-lg flex items-center justify-center gap-2"
            >
              <Trash2 className="w-4 h-4" /> Delete Order
            </button>
          </div>
        </div>

        {/* Chat Sidebar */}
        <div className="lg:col-span-1">
          <ChatBox orderId={params.id} isAdmin={true} />
        </div>
      </div>
    </div>
  );
}
