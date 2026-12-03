"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Crosshair, LayoutDashboard, Upload, FileVideo, Film, History, Settings, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/upload", icon: Upload, label: "Enviar Demo" },
  { href: "/matches", icon: FileVideo, label: "Partidas" },
  { href: "/clips", icon: Film, label: "Clipes" },
  { href: "/history", icon: History, label: "Histórico" },
  { href: "/settings", icon: Settings, label: "Configurações" },
];

export function MobileNav({ user }: { user: User | null }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    setOpen(false);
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
    <>
      {/* Top bar — só aparece no mobile via CSS do AppShell */}
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        background: "#0f0f1a", borderBottom: "1px solid #1e1e35",
        padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <Link href="/dashboard" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: "#39ff14", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 12px rgba(57,255,20,0.5)" }}>
            <Crosshair style={{ width: 16, height: 16, color: "#000" }} strokeWidth={2.5} />
          </div>
          <span style={{ fontSize: 18, fontWeight: 900, letterSpacing: "-0.5px", background: "linear-gradient(135deg, #39ff14, #00cc44)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>CSDEM</span>
        </Link>
        <button onClick={() => setOpen(!open)} style={{ background: "none", border: "none", color: "#8888aa", cursor: "pointer", padding: 8, display: "flex" }}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Overlay */}
      {open && (
        <div onClick={() => setOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 40, background: "rgba(0,0,0,0.6)" }} />
      )}

      {/* Drawer */}
      <div style={{
        position: "fixed", top: 0, left: 0, bottom: 0, zIndex: 50, width: 256,
        background: "#0f0f1a", borderRight: "1px solid #1e1e35",
        display: "flex", flexDirection: "column",
        transform: open ? "translateX(0)" : "translateX(-100%)",
        transition: "transform 0.3s ease",
      }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid #1e1e35", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: "#39ff14", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Crosshair style={{ width: 16, height: 16, color: "#000" }} strokeWidth={2.5} />
            </div>
            <span style={{ fontSize: 18, fontWeight: 900, background: "linear-gradient(135deg, #39ff14, #00cc44)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>CSDEM</span>
          </div>
          <button onClick={() => setOpen(false)} style={{ background: "none", border: "none", color: "#55556a", cursor: "pointer", display: "flex" }}>
            <X size={18} />
          </button>
        </div>

        <nav style={{ flex: 1, padding: "12px", display: "flex", flexDirection: "column", gap: 2, overflowY: "auto" }}>
          {navItems.map(({ href, icon: Icon, label }) => {
            const active = pathname.startsWith(href);
            return (
              <Link key={href} href={href} onClick={() => setOpen(false)} style={{
                display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 10,
                fontSize: 14, fontWeight: 500, textDecoration: "none",
                background: active ? "rgba(57,255,20,0.1)" : "transparent",
                border: active ? "1px solid rgba(57,255,20,0.2)" : "1px solid transparent",
                color: active ? "#39ff14" : "#8888aa",
              }}>
                <Icon size={17} style={{ color: active ? "#39ff14" : "#55556a" }} />
                {label}
              </Link>
            );
          })}
        </nav>

        <div style={{ padding: "12px", borderTop: "1px solid #1e1e35" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10, background: "#12121f", border: "1px solid #1e1e35" }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: "rgba(57,255,20,0.2)", display: "flex", alignItems: "center", justifyContent: "center", color: "#39ff14", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>
              {initials}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: "#f0f0f0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", margin: 0 }}>{displayName}</p>
              <p style={{ fontSize: 10, color: "#55556a", margin: 0 }}>Plano Gratuito</p>
            </div>
            <button onClick={handleLogout} style={{ background: "none", border: "none", color: "#55556a", cursor: "pointer", display: "flex" }}>
              <LogOut size={14} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
