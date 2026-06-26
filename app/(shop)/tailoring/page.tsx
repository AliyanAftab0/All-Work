"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function TailoringRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/services");
  }, [router]);

  return (
    <div className="container mx-auto px-6 py-24 md:py-32 min-h-screen flex items-center justify-center">
      <Loader2 className="w-12 h-12 animate-spin text-neutral-400" />
    </div>
  );
}
