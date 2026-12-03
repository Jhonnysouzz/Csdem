"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Upload, FileVideo, Film, History } from "lucide-react";

const items = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Início" },
  { href: "/matches", icon: FileVideo, label: "Partidas" },
  { href: "/upload", icon: Upload, label: "Upload" },
  { href: "/clips", icon: Film, label: "Clipes" },
  { href: "/history", icon: History, label: "Histórico" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav style={{
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 40,
      background: "#0f0f1a", borderTop: "1px solid #1e1e35",
      display: "flex",
    }}>
      {items.map(({ href, icon: Icon, label }) => {
        const active = pathname.startsWith(href);
        return (
          <Link key={href} href={href} style={{
            flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
            gap: 2, padding: "8px 4px", textDecoration: "none",
            color: active ? "#39ff14" : "#55556a",
          }}>
            <Icon size={20} />
            <span style={{ fontSize: 9, fontWeight: 500 }}>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
