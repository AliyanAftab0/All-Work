"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getServices } from "@/actions/website";
import MeasurementForm from "@/components/tailoring/MeasurementForm";
import { Loader2 } from "lucide-react";

export default function ServiceBookingPage() {
  const params = useParams();
  const [service, setService] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadService() {
      const services = await getServices();
      const found = services.find((s: any) => s.id === params.serviceId);
      setService(found || null);
      setLoading(false);
    }
    loadService();
  }, [params.serviceId]);

  if (loading) {
    return (
      <div className="container mx-auto px-6 py-24 md:py-32 min-h-screen flex items-center justify-center">
        <Loader2 className="w-12 h-12 animate-spin text-neutral-400" />
      </div>
    );
  }

  if (!service) {
    return (
      <div className="container mx-auto px-6 py-24 md:py-32 min-h-screen">
        <div className="text-center">
          <h1 className="text-4xl font-bold uppercase tracking-tighter mb-4">
            Service Not Found
          </h1>
          <p className="text-neutral-500">
            The service you're looking for doesn't exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-24 md:py-32 min-h-screen bg-neutral-50/50">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-4">
          Bespoke {service.name}
        </h1>
        <p className="text-neutral-500 max-w-lg mx-auto">
          Experience the luxury of a perfect fit. Provide your measurements or
          request a personal consultation.
        </p>
      </div>

      <MeasurementForm service={service} />
    </div>
  );
}
