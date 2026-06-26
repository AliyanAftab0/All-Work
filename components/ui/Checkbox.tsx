"use client";

import { useId } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export default function Checkbox({
  className,
  label,
  id,
  ...props
}: CheckboxProps) {
  const generatedId = useId();
  const uniqueId = id || generatedId;

  return (
    <div className="flex items-center gap-3 group cursor-pointer">
      <div className="relative flex items-center">
        <input
          type="checkbox"
          id={uniqueId}
          className="peer sr-only"
          {...props}
        />
        <div
          className={cn(
            "w-4 h-4 border border-neutral-300 rounded-sm bg-white transition-all duration-300 peer-checked:bg-black peer-checked:border-black peer-hover:border-black",
            className
          )}
        >
          <Check className="w-3 h-3 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 peer-checked:opacity-100 transition-opacity duration-200" />
        </div>
      </div>
      {label && (
        <label
          htmlFor={uniqueId}
          className="text-sm cursor-pointer select-none text-neutral-600 group-hover:text-black transition-colors"
        >
          {label}
        </label>
      )}
    </div>
  );
}
