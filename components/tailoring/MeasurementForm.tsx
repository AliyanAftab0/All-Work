"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  ChevronRight,
  Upload,
  Loader2,
  Check,
  Scissors,
  Ruler,
  Truck,
} from "lucide-react";
import { uploadFile } from "@/actions/upload";
import { useCartStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";

interface Service {
  id: string;
  name: string;
  base_price: number;
  description: string;
}

interface MeasurementFormProps {
  service: Service;
}

export default function MeasurementForm({ service }: MeasurementFormProps) {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    measurementMethod: "manual", // manual | pickup
    measurements: {},
    instructions: "",
    fabricType: "Customer-provided",
    imageUrl: null as string | null,
  });

  const [uploading, setUploading] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const router = useRouter();

  const nextStep = () => {
    if (step === 1 && (!formData.name || !formData.phone)) {
      toast.error("Name and phone are required");
      return;
    }
    setStep(step + 1);
  };

  const prevStep = () => setStep(step - 1);

  const handleMeasurementChange = (key: string, value: string) => {
    setFormData({
      ...formData,
      measurements: { ...formData.measurements, [key]: value },
    });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setUploading(true);
      const fd = new FormData();
      fd.append("file", e.target.files[0]);
      const res = await uploadFile(fd);
      if (res.success && res.url) {
        setFormData({ ...formData, imageUrl: res.url });
      }
      setUploading(false);
    }
  };

  const handleAddToCart = () => {
    if (!formData.imageUrl || !formData.instructions || !formData.fabricType) {
      toast.error(
        "Reference image, instructions, and fabric type are required.",
      );
      return;
    }

    const price = parseFloat(service.base_price.toString());

    addItem({
      id: `tailoring-${Date.now()}`,
      name: `${service.name} - Bespoke Service`,
      price: price,
      image: formData.imageUrl || "/hero.png",
    });

    toast.success("Your bespoke order has been added to cart!");
    router.push("/cart");
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress */}
      <div className="mb-12 flex items-center justify-center">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <div
              className={cn(
                "w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold transition-all",
                step >= s
                  ? "bg-black text-white"
                  : "bg-neutral-100 text-neutral-400",
              )}
            >
              {step > s ? <Check className="w-5 h-5" /> : s}
            </div>
            {s < 3 && (
              <div
                className={cn(
                  "w-20 h-[2px] transition-all",
                  step > s ? "bg-black" : "bg-neutral-100",
                )}
              />
            )}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-12 animate-[fadeIn_0.5s_ease-out]">
          <h2 className="text-3xl font-bold uppercase tracking-tighter">
            Your Details
          </h2>

          <div className="bg-neutral-50 border border-neutral-100 p-6">
            <span className="text-[10px] uppercase tracking-widest text-neutral-400 block mb-2">
              Selected Service
            </span>
            <h3 className="text-2xl font-bold uppercase tracking-tight mb-2">
              {service.name}
            </h3>
            <p className="text-sm text-neutral-500 mb-4">
              {service.description}
            </p>
            <p className="text-lg font-bold">
              Base Rate: {formatCurrency(service.base_price)}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="text-[10px] uppercase tracking-widest text-neutral-400 mb-3 block">
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full border border-neutral-200 px-6 py-4 text-sm focus:outline-none focus:border-black transition-all"
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-widest text-neutral-400 mb-3 block">
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="w-full border border-neutral-200 px-6 py-4 text-sm focus:outline-none focus:border-black transition-all"
                placeholder="+92 xxx xxxxxxx"
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-[10px] uppercase tracking-widest text-neutral-400 mb-3 block">
                Address (Optional)
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                className="w-full border border-neutral-200 px-6 py-4 text-sm focus:outline-none focus:border-black transition-all"
                placeholder="Your address for delivery"
              />
            </div>
          </div>

          <button
            onClick={nextStep}
            className="w-full bg-black text-white h-16 uppercase font-bold text-[10px] tracking-[0.3em] flex items-center justify-center gap-2 hover:bg-neutral-800 transition-all"
          >
            Continue to Step 2 <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-12 animate-[fadeIn_0.5s_ease-out]">
          <h2 className="text-3xl font-bold uppercase tracking-tighter">
            The Measurement
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <button
              onClick={() =>
                setFormData({ ...formData, measurementMethod: "manual" })
              }
              className={cn(
                "p-8 border transition-all flex flex-col items-start gap-4",
                formData.measurementMethod === "manual"
                  ? "border-black bg-neutral-50"
                  : "border-neutral-100 hover:border-neutral-300",
              )}
            >
              <Ruler className="w-8 h-8" />
              <h3 className="text-xl font-bold uppercase tracking-tight">
                Provide Manual Measurements
              </h3>
              <p className="text-sm text-neutral-500 font-light">
                Enter your measurements and we'll craft to specification.
              </p>
            </button>

            <button
              onClick={() =>
                setFormData({ ...formData, measurementMethod: "pickup" })
              }
              className={cn(
                "p-8 border transition-all flex flex-col items-start gap-4",
                formData.measurementMethod === "pickup"
                  ? "border-black bg-neutral-50"
                  : "border-neutral-100 hover:border-neutral-300",
              )}
            >
              <Truck className="w-8 h-8" />
              <h3 className="text-xl font-bold uppercase tracking-tight">
                Sample Pickup Service
              </h3>
              <p className="text-sm text-neutral-500 font-light">
                We collect a sample garment and measure on your behalf.
              </p>
            </button>
          </div>

          {formData.measurementMethod === "manual" && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 p-8 bg-neutral-50 border border-neutral-100">
              {[
                "bust",
                "waist",
                "hips",
                "shoulder",
                "sleeveLength",
                "length",
              ].map((key) => (
                <div key={key}>
                  <label className="text-[10px] uppercase tracking-widest text-neutral-400 mb-2 block">
                    {key}
                  </label>
                  <input
                    type="number"
                    onChange={(e) =>
                      handleMeasurementChange(key, e.target.value)
                    }
                    className="w-full border border-neutral-200 px-4 py-3 text-sm focus:outline-none focus:border-black transition-all"
                    placeholder="cm"
                  />
                </div>
              ))}
            </div>
          )}

          <div className="flex gap-4">
            <button
              onClick={prevStep}
              className="border border-black h-16 uppercase font-bold text-[10px] tracking-[0.3em] px-8 hover:bg-neutral-100 transition-all"
            >
              Back
            </button>
            <button
              onClick={nextStep}
              className="flex-1 bg-black text-white h-16 uppercase font-bold text-[10px] tracking-[0.3em] flex items-center justify-center gap-2 hover:bg-neutral-800 transition-all"
            >
              Continue to Step 3 <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-12 animate-[fadeIn_0.5s_ease-out]">
          <h2 className="text-3xl font-bold uppercase tracking-tighter">
            Your Vision
          </h2>

          <div>
            <label className="text-[10px] uppercase tracking-widest text-neutral-400 mb-3 block">
              Reference Image (Required)
            </label>
            <div className="border-2 border-dashed border-neutral-200 p-12 text-center hover:border-black transition-all relative">
              <input
                type="file"
                onChange={handleImageUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                accept="image/*"
              />
              {uploading ? (
                <Loader2 className="w-12 h-12 mx-auto animate-spin text-neutral-400" />
              ) : formData.imageUrl ? (
                <div>
                  <Check className="w-12 h-12 mx-auto text-green-600 mb-4" />
                  <p className="text-sm text-neutral-500">Image uploaded</p>
                </div>
              ) : (
                <div>
                  <Upload className="w-12 h-12 mx-auto text-neutral-300 mb-4" />
                  <p className="text-sm text-neutral-500 mb-2">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-[10px] text-neutral-400 uppercase tracking-widest">
                    PNG, JPG up to 10MB
                  </p>
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="text-[10px] uppercase tracking-widest text-neutral-400 mb-3 block">
              Design Instructions (Required)
            </label>
            <textarea
              value={formData.instructions}
              onChange={(e) =>
                setFormData({ ...formData, instructions: e.target.value })
              }
              rows={6}
              className="w-full border border-neutral-200 px-6 py-4 text-sm focus:outline-none focus:border-black transition-all resize-none"
              placeholder="Describe your vision: colors, embellishments, specific details..."
            />
          </div>

          <div>
            <label className="text-[10px] uppercase tracking-widest text-neutral-400 mb-3 block">
              Fabric Preference (Required)
            </label>
            <select
              value={formData.fabricType}
              onChange={(e) =>
                setFormData({ ...formData, fabricType: e.target.value })
              }
              className="w-full border border-neutral-200 px-6 py-4 text-sm focus:outline-none focus:border-black transition-all"
            >
              <option value="Customer-provided">
                I will provide my own fabric
              </option>
              <option value="Atelier-sourced">
                Please source premium fabric
              </option>
            </select>
          </div>

          <div className="flex gap-4">
            <button
              onClick={prevStep}
              className="border border-black h-16 uppercase font-bold text-[10px] tracking-[0.3em] px-8 hover:bg-neutral-100 transition-all"
            >
              Back
            </button>
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-black text-white h-16 uppercase font-bold text-[10px] tracking-[0.3em] flex items-center justify-center gap-2 hover:bg-neutral-800 transition-all"
            >
              <Scissors className="w-4 h-4" />
              Add to Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
