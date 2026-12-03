import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: { value: number; label: string };
  accent?: "neon" | "blue" | "yellow" | "red";
}

const accents = {
  neon: {
    icon: "text-[#39ff14]",
    iconBg: "bg-[rgba(57,255,20,0.1)]",
    glow: "hover:shadow-[0_0_20px_rgba(57,255,20,0.08)]",
  },
  blue: {
    icon: "text-blue-400",
    iconBg: "bg-[rgba(100,160,255,0.1)]",
    glow: "hover:shadow-[0_0_20px_rgba(100,160,255,0.08)]",
  },
  yellow: {
    icon: "text-yellow-400",
    iconBg: "bg-[rgba(255,204,0,0.1)]",
    glow: "hover:shadow-[0_0_20px_rgba(255,204,0,0.08)]",
  },
  red: {
    icon: "text-red-400",
    iconBg: "bg-[rgba(255,68,68,0.1)]",
    glow: "hover:shadow-[0_0_20px_rgba(255,68,68,0.08)]",
  },
};

export function StatCard({ label, value, icon: Icon, trend, accent = "neon" }: StatCardProps) {
  const a = accents[accent];

  return (
    <div className={cn(
      "bg-[#12121f] border border-[#1e1e35] rounded-xl p-5 transition-all duration-200",
      "hover:border-[#2a2a45]",
      a.glow,
      "fade-in"
    )}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-[#55556a] uppercase tracking-wider font-medium mb-2">{label}</p>
          <p className="text-3xl font-black text-[#f0f0f0]">{value}</p>
          {trend && (
            <p className={cn(
              "text-xs mt-1.5 font-medium",
              trend.value >= 0 ? "text-[#39ff14]" : "text-red-400"
            )}>
              {trend.value >= 0 ? "▲" : "▼"} {Math.abs(trend.value)}% {trend.label}
            </p>
          )}
        </div>
        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", a.iconBg)}>
          <Icon className={cn("w-5 h-5", a.icon)} />
        </div>
      </div>
    </div>
  );
}
