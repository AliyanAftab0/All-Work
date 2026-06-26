"use client";

import { forwardRef, TextareaHTMLAttributes, useId } from "react";
import { cn } from "@/lib/utils";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, rows = 4, ...props }, ref) => {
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
        <textarea
          id={uniqueId}
          ref={ref}
          rows={rows}
          className={cn(
            "w-full px-4 py-2.5 border rounded-md text-sm transition-all duration-200 resize-none",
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

Textarea.displayName = "Textarea";

export default Textarea;
