"use client";

import { useEffect, useState } from "react";
import { getOrders, updateOrderStatus, deleteOrder } from "@/actions/order";
import { formatCurrency } from "@/lib/utils";
import {
  Package,
  Clock,
  CheckCircle,
  XCircle,
  MoreHorizontal,
  Trash2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Select, Dialog } from "@/components/ui";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteDialog, setDeleteDialog] = useState<{
    isOpen: boolean;
    orderId: string | null;
  }>({ isOpen: false, orderId: null });

  useEffect(() => {
    loadOrders();
    // Auto-refresh every 5 seconds for realtime updates
    const interval = setInterval(loadOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  async function loadOrders() {
    setLoading(true);
    const data = await getOrders();
    setOrders(data);
    setLoading(false);
  }

  async function handleStatusChange(orderId: string, newStatus: string) {
    const oldOrders = [...orders];
    // Optimistic update
    setOrders(
      orders.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );

    const res = await updateOrderStatus(orderId, newStatus);
    if (res.success) {
      toast.success(`Order marked as ${newStatus}`);
    } else {
      toast.error("Failed to update status");
      setOrders(oldOrders); // Revert
    }
  }

  async function handleDelete(orderId: string) {
    const res = await deleteOrder(orderId);
    if (res.success) {
      toast.success("Order deleted");
      setOrders(orders.filter((o) => o.id !== orderId));
    } else {
      toast.error("Failed to delete order");
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "COMPLETED":
      case "DELIVERED":
        return "bg-green-100 text-green-700 border-green-200";
      case "CANCELLED":
        return "bg-red-50 text-red-600 border-red-100";
      case "PENDING":
      case "PLACED":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-neutral-100 text-neutral-600 border-neutral-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "COMPLETED":
      case "DELIVERED":
        return <CheckCircle className="w-3 h-3" />;
      case "CANCELLED":
        return <XCircle className="w-3 h-3" />;
      default:
        return <Clock className="w-3 h-3" />;
    }
  };

  if (loading && orders.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-6 h-6 animate-spin text-neutral-300" />
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold uppercase tracking-tight mb-8">
        Orders
      </h1>

      <div className="overflow-x-auto">
        <div className="bg-white border border-neutral-200 rounded-xl shadow-sm min-w-full">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-neutral-50 border-b border-neutral-100 uppercase tracking-wider text-xs font-bold text-neutral-500">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Items</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Total</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {orders.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-12 text-center text-neutral-400"
                  >
                    No orders received yet.
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-neutral-50 transition-colors group"
                  >
                    <td className="px-6 py-4 font-mono text-xs text-neutral-500">
                      <a
                        href={`/admin/orders/${order.id}`}
                        className="hover:text-black hover:underline underline-offset-4"
                      >
                        {order.id.slice(0, 8)}...
                      </a>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold">{order.customer_name}</div>
                      <div className="text-xs text-neutral-500">
                        {order.contact_phone}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs text-neutral-500">
                      {order.items?.length || 0} items
                    </td>
                    <td className="px-6 py-4 text-neutral-500 text-xs">
                      {new Date(order.created_at).toLocaleDateString(
                        undefined,
                        {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        }
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                          getStatusColor(order.status)
                        )}
                      >
                        {getStatusIcon(order.status)}
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-medium font-mono">
                      {formatCurrency(Number(order.total_amount || 0))}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <Select
                          options={[
                            { label: "Placed", value: "PLACED" },
                            { label: "Pending", value: "PENDING" },
                            { label: "In Progress", value: "IN_PROGRESS" },
                            { label: "Completed", value: "COMPLETED" },
                            { label: "Delivered", value: "DELIVERED" },
                            { label: "Cancelled", value: "CANCELLED" },
                          ]}
                          value={order.status}
                          onChange={(value) =>
                            handleStatusChange(order.id, value)
                          }
                          className="h-8 min-w-[140px]"
                        />

                        <button
                          onClick={() =>
                            setDeleteDialog({ isOpen: true, orderId: order.id })
                          }
                          className="p-1.5 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-all opacity-0 group-hover:opacity-100"
                          title="Delete Order"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog
        isOpen={deleteDialog.isOpen}
        onClose={() => setDeleteDialog({ isOpen: false, orderId: null })}
        onConfirm={() => {
          if (deleteDialog.orderId) {
            handleDelete(deleteDialog.orderId);
          }
        }}
        title="Delete Order"
        description="Are you sure you want to delete this order? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
}
