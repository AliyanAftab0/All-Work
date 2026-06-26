"use client";

import { forwardRef, InputHTMLAttributes, useId } from "react";
import { cn } from "@/lib/utils";

interface RadioProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const Radio = forwardRef<HTMLInputElement, RadioProps>(
  ({ className, label, id, ...props }, ref) => {
    const generatedId = useId();
    const uniqueId = id || generatedId;

    return (
      <div className="flex items-center gap-3 group cursor-pointer">
        <div className="relative flex items-center">
          <input
            type="radio"
            id={uniqueId}
            ref={ref}
            className="peer sr-only"
            {...props}
          />
          <div
            className={cn(
              "w-4 h-4 rounded-full border-2 border-neutral-300 transition-all duration-200",
              "peer-checked:border-black peer-hover:border-black",
              "peer-disabled:opacity-50 peer-disabled:cursor-not-allowed",
              className
            )}
          >
            <div className="absolute inset-0 m-auto w-2 h-2 rounded-full bg-black opacity-0 peer-checked:opacity-100 transition-opacity duration-200" />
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
);

Radio.displayName = "Radio";

export default Radio;
