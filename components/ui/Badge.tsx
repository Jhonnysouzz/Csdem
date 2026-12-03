import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "neon" | "red" | "yellow" | "gray" | "blue";
  className?: string;
}

const variants = {
  neon: "bg-[rgba(57,255,20,0.12)] text-[#39ff14] border border-[rgba(57,255,20,0.3)]",
  red: "bg-[rgba(255,68,68,0.12)] text-red-400 border border-[rgba(255,68,68,0.3)]",
  yellow: "bg-[rgba(255,204,0,0.12)] text-yellow-400 border border-[rgba(255,204,0,0.3)]",
  gray: "bg-[rgba(136,136,170,0.12)] text-[#8888aa] border border-[rgba(136,136,170,0.2)]",
  blue: "bg-[rgba(100,160,255,0.12)] text-blue-400 border border-[rgba(100,160,255,0.3)]",
};

export function Badge({ children, variant = "gray", className }: BadgeProps) {
  return (
    <span className={cn(
      "inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium",
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
}
