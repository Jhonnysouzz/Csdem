"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Upload, FileVideo, Film, History, Settings, Crosshair, ChevronRight, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/upload", icon: Upload, label: "Enviar Demo" },
  { href: "/matches", icon: FileVideo, label: "Partidas" },
  { href: "/clips", icon: Film, label: "Clipes" },
  { href: "/history", icon: History, label: "Histórico" },
];

const bottomItems = [
  { href: "/settings", icon: Settings, label: "Configurações" },
];

export function Sidebar({ user }: { user: User | null }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  const displayName =
    user?.user_metadata?.display_name ||
    user?.user_metadata?.username ||
    user?.email?.split("@")[0] ||
    "Usuário";
  const initials = displayName.slice(0, 2).toUpperCase();

  return (
    <aside style={{
      display: "flex",
      flexDirection: "column",
      width: 240,
      minHeight: "100vh",
      background: "#0f0f1a",
      borderRight: "1px solid #1e1e35",
      position: "fixed",
      left: 0,
      top: 0,
      zIndex: 40,
    }}>
      {/* Logo */}
      <div style={{ padding: "20px", borderBottom: "1px solid #1e1e35" }}>
        <Link href="/dashboard" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "#39ff14", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 12px rgba(57,255,20,0.5)", flexShrink: 0 }}>
            <Crosshair style={{ width: 18, height: 18, color: "#000" }} strokeWidth={2.5} />
          </div>
          <span style={{ fontSize: 20, fontWeight: 900, letterSpacing: "-0.5px", background: "linear-gradient(135deg, #39ff14, #00cc44)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>CSDEM</span>
        </Link>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 8px", display: "flex", flexDirection: "column", gap: 2 }}>
        {navItems.map(({ href, icon: Icon, label }) => {
          const active = pathname.startsWith(href);
          return (
            <Link key={href} href={href} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 10,
              fontSize: 14, fontWeight: 500, textDecoration: "none", transition: "all 0.15s",
              background: active ? "rgba(57,255,20,0.08)" : "transparent",
              border: active ? "1px solid rgba(57,255,20,0.2)" : "1px solid transparent",
              color: active ? "#39ff14" : "#8888aa",
            }}>
              <Icon size={17} style={{ color: active ? "#39ff14" : "#55556a", flexShrink: 0 }} />
              <span style={{ flex: 1 }}>{label}</span>
              {active && <ChevronRight size={13} style={{ color: "rgba(57,255,20,0.5)" }} />}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div style={{ padding: "8px 8px 12px", borderTop: "1px solid #1e1e35", display: "flex", flexDirection: "column", gap: 2 }}>
        {bottomItems.map(({ href, icon: Icon, label }) => (
          <Link key={href} href={href} style={{
            display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 10,
            fontSize: 14, fontWeight: 500, textDecoration: "none", color: "#8888aa",
            border: "1px solid transparent",
          }}>
            <Icon size={17} style={{ color: "#55556a" }} />
            {label}
          </Link>
        ))}

        {/* User */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", marginTop: 4, borderRadius: 10, background: "#12121f", border: "1px solid #1e1e35" }}>
          <div style={{ width: 28, height: 28, borderRadius: "50%", background: "rgba(57,255,20,0.2)", display: "flex", alignItems: "center", justifyContent: "center", color: "#39ff14", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>
            {initials}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 12, fontWeight: 600, color: "#f0f0f0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{displayName}</p>
            <p style={{ fontSize: 10, color: "#55556a" }}>Plano Gratuito</p>
          </div>
          <button onClick={handleLogout} title="Sair" style={{ background: "none", border: "none", color: "#55556a", cursor: "pointer", padding: 0, display: "flex" }}>
            <LogOut size={14} />
          </button>
        </div>
      </div>
    </aside>
  );
}
