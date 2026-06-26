"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      loading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center gap-2 font-bold cursor-pointer uppercase tracking-[0.2em] transition-all duration-200 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
      primary: "bg-black text-white hover:bg-neutral-800 focus:ring-black cursor-pointer",
      secondary:
        "bg-white text-black border border-neutral-200 hover:bg-neutral-50 focus:ring-neutral-400 cursor-pointer",
      danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-600 cursor-pointer",
      ghost:
        "bg-transparent text-neutral-600 hover:bg-neutral-100 focus:ring-neutral-400 cursor-pointer",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-[9px]",
      md: "px-6 py-2.5 text-[10px]",
      lg: "px-8 py-3.5 text-xs",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {loading && <Loader2 className="w-4 h-4 animate-spin" />}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
