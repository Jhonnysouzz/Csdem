import Link from "next/link";
import { Crosshair } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ width: "100%", maxWidth: 420 }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "#39ff14", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 16px rgba(57,255,20,0.5)" }}>
              <Crosshair style={{ width: 20, height: 20, color: "#000" }} strokeWidth={2.5} />
            </div>
            <span style={{ fontSize: 28, fontWeight: 900, letterSpacing: "-1px", background: "linear-gradient(135deg, #39ff14, #00cc44)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>CSDEM</span>
          </Link>
          <p style={{ color: "#55556a", fontSize: 13, marginTop: 8 }}>Análise de demos CS2 no navegador</p>
        </div>
        {children}
      </div>
    </div>
  );
}
