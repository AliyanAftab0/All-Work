"use client";

import { forwardRef, InputHTMLAttributes, useId } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, type = "text", ...props }, ref) => {
    const generatedId = useId();
    const uniqueId = id || generatedId;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={uniqueId}
            className="block text-[10px] font-bold uppercase tracking-[0.2em] mb-2 text-neutral-700"
          >
            {label}
          </label>
        )}
        <input
          type={type}
          id={uniqueId}
          ref={ref}
          className={cn(
            "w-full px-4 py-2.5 border rounded-md text-sm transition-all duration-200",
            "focus:outline-none focus:ring-1",
            error
              ? "border-red-300 focus:border-red-500 focus:ring-red-500"
              : "border-neutral-200 focus:border-black focus:ring-black",
            "disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-neutral-50",
            "placeholder:text-neutral-400",
            className
          )}
          {...props}
        />
        {error && (
          <p className="mt-1.5 text-xs text-red-600 font-medium">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
