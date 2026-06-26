"use client";

import { useEffect, useState } from "react";
import {
  getServices,
  createService,
  updateServicePrice,
} from "@/actions/website";
import { Plus, Trash2, Edit2, Check, X } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";

export default function AdminServicesPage() {
  const [services, setServices] = useState<any[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState("");
  const [newService, setNewService] = useState({
    name: "",
    description: "",
    base_price: "",
  });

  useEffect(() => {
    getServices().then(setServices);
  }, []);

  const handleUpdatePrice = async (id: string) => {
    const res = await updateServicePrice(id, parseFloat(editPrice));
    if (res.success) {
      toast.success("Price updated successfully");
      setEditingId(null);
      getServices().then(setServices);
    } else {
      toast.error(res.message || "Failed to update price");
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    await createService({
      name: newService.name,
      description: newService.description,
      base_price: parseFloat(newService.base_price),
    });
    setShowAdd(false);
    getServices().then(setServices);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold uppercase tracking-tight">
          Services
        </h1>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="bg-black text-white px-6 py-3 uppercase font-bold text-xs tracking-widest flex items-center gap-2 hover:bg-neutral-800 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Service
        </button>
      </div>

      {showAdd && (
        <form
          onSubmit={handleAdd}
          className="mb-12 bg-white border border-neutral-200 p-8 rounded-xl shadow-sm space-y-4 max-w-xl"
        >
          <input
            placeholder="Service Name (e.g. Bridal Suite)"
            className="w-full border-b border-neutral-100 py-3 text-sm focus:border-black outline-none"
            value={newService.name}
            onChange={(e) =>
              setNewService({ ...newService, name: e.target.value })
            }
            required
          />
          <textarea
            placeholder="Detailed description..."
            className="w-full border-b border-neutral-100 py-3 text-sm focus:border-black outline-none min-h-[100px]"
            value={newService.description}
            onChange={(e) =>
              setNewService({ ...newService, description: e.target.value })
            }
            required
          />
          <input
            type="number"
            placeholder="Base Price"
            className="w-full border-b border-neutral-100 py-3 text-sm focus:border-black outline-none"
            value={newService.base_price}
            onChange={(e) =>
              setNewService({ ...newService, base_price: e.target.value })
            }
            required
          />
          <button className="w-full bg-black text-white h-12 uppercase font-bold text-xs tracking-widest mt-4">
            Save Service
          </button>
        </form>
      )}

      <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-neutral-50 border-b border-neutral-100 uppercase tracking-wider text-xs font-bold text-neutral-500">
            <tr>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Base Price</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {services.map((service) => (
              <tr
                key={service.id}
                className="hover:bg-neutral-50 transition-colors"
              >
                <td className="px-6 py-4">
                  <span className="w-2 h-2 rounded-full bg-green-500 inline-block mr-2" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                    Active
                  </span>
                </td>
                <td className="px-6 py-4 font-medium uppercase tracking-tight">
                  {service.name}
                </td>
                <td className="px-6 py-4">
                  {editingId === service.id ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        className="w-24 border-b border-black py-1 text-sm outline-none"
                        value={editPrice}
                        onChange={(e) => setEditPrice(e.target.value)}
                        autoFocus
                      />
                    </div>
                  ) : (
                    formatCurrency(service.base_price)
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-3">
                    {editingId === service.id ? (
                      <>
                        <button
                          onClick={() => handleUpdatePrice(service.id)}
                          className="text-green-600 hover:text-green-700 transition-colors"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="text-neutral-400 hover:text-black transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => {
                            setEditingId(service.id);
                            setEditPrice(service.base_price.toString());
                          }}
                          className="text-neutral-400 hover:text-black transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button className="text-neutral-300 hover:text-red-500 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
