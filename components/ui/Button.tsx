import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

const variants = {
  primary: "bg-[#39ff14] text-black font-bold hover:bg-[#4fff25] shadow-[0_0_16px_rgba(57,255,20,0.4)] hover:shadow-[0_0_24px_rgba(57,255,20,0.6)] transition-all",
  secondary: "bg-[#12121f] text-[#39ff14] border border-[#39ff14]/30 hover:border-[#39ff14]/70 hover:bg-[rgba(57,255,20,0.08)] transition-all",
  ghost: "text-[#8888aa] hover:text-[#f0f0f0] hover:bg-[rgba(255,255,255,0.05)] transition-all",
  danger: "bg-[rgba(255,68,68,0.12)] text-red-400 border border-red-500/30 hover:bg-[rgba(255,68,68,0.2)] transition-all",
};

const sizes = {
  sm: "px-3 py-1.5 text-xs rounded",
  md: "px-4 py-2 text-sm rounded-md",
  lg: "px-6 py-3 text-base rounded-lg",
};

export function Button({ variant = "primary", size = "md", className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
