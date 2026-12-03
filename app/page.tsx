import Link from "next/link";
import { Crosshair, Upload, BarChart2, Film, ChevronRight, Zap, Shield, Globe } from "lucide-react";

export default function LandingPage() {
  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", color: "#f0f0f0", fontFamily: "'Inter', -apple-system, sans-serif" }}>

      {/* Header */}
      <header style={{ borderBottom: "1px solid #1e1e35", padding: "16px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: "#39ff14", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 12px rgba(57,255,20,0.5)" }}>
              <Crosshair style={{ width: 18, height: 18, color: "#000" }} strokeWidth={2.5} />
            </div>
            <span style={{ fontSize: 20, fontWeight: 900, letterSpacing: "-0.5px", background: "linear-gradient(135deg, #39ff14, #00cc44)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>CSDEM</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Link href="/login" style={{ fontSize: 14, color: "#8888aa", textDecoration: "none" }}>Entrar</Link>
            <Link href="/signup" style={{ background: "#39ff14", color: "#000", fontSize: 14, fontWeight: 700, padding: "8px 16px", borderRadius: 8, textDecoration: "none", boxShadow: "0 0 16px rgba(57,255,20,0.4)" }}>
              Começar grátis
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section style={{ padding: "80px 24px 64px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
          <div style={{ width: 400, height: 400, background: "#39ff14", borderRadius: "50%", opacity: 0.03, filter: "blur(80px)" }} />
        </div>
        <div style={{ maxWidth: 800, margin: "0 auto", position: "relative" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(57,255,20,0.1)", border: "1px solid rgba(57,255,20,0.2)", borderRadius: 999, padding: "6px 16px", fontSize: 13, color: "#39ff14", fontWeight: 500, marginBottom: 24 }}>
            <Zap size={13} />
            Análise de demos CS2 no navegador
          </div>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 56px)", fontWeight: 900, letterSpacing: "-1px", lineHeight: 1.15, marginBottom: 24 }}>
            Suas melhores jogadas{" "}
            <span style={{ color: "#39ff14", textShadow: "0 0 20px rgba(57,255,20,0.5)" }}>em segundos</span>
          </h1>
          <p style={{ fontSize: 18, color: "#8888aa", maxWidth: 560, margin: "0 auto 40px", lineHeight: 1.7 }}>
            Envie sua demo do CS2, selecione suas kills e gere clipes em vídeo MP4 — sem instalar nada, sem abrir o jogo.
          </p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
            <Link href="/signup" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#39ff14", color: "#000", fontWeight: 700, padding: "12px 24px", borderRadius: 12, fontSize: 15, textDecoration: "none", boxShadow: "0 0 20px rgba(57,255,20,0.4)" }}>
              <Upload size={18} />
              Enviar demo grátis
              <ChevronRight size={18} />
            </Link>
            <Link href="/login" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14, color: "#8888aa", border: "1px solid #1e1e35", padding: "12px 24px", borderRadius: 12, textDecoration: "none" }}>
              Ver demo
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: "0 24px 80px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 900, marginBottom: 12 }}>
            Tudo que você precisa,{" "}
            <span style={{ color: "#39ff14", textShadow: "0 0 20px rgba(57,255,20,0.5)" }}>zero instalação</span>
          </h2>
          <p style={{ color: "#8888aa", fontSize: 15 }}>Funciona direto no navegador. No celular, no computador do trabalho, em qualquer lugar.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
          {[
            { icon: Upload, title: "Upload de demos", desc: "Envie seu arquivo .dem. O sistema analisa automaticamente todos os jogadores, rounds, kills e momentos especiais." },
            { icon: BarChart2, title: "Análise completa", desc: "Visualize kills, headshots, clutches, aces e multikills organizados por round e por jogador." },
            { icon: Film, title: "Geração de clipes", desc: "Selecione suas jogadas e exporte em MP4 — 16:9, 9:16 ou 1:1. Perfeito para TikTok, Instagram e YouTube." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} style={{ background: "#12121f", border: "1px solid #1e1e35", borderRadius: 16, padding: 24 }}>
              <div style={{ width: 40, height: 40, background: "rgba(57,255,20,0.1)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                <Icon style={{ width: 20, height: 20, color: "#39ff14" }} />
              </div>
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>{title}</h3>
              <p style={{ fontSize: 14, color: "#8888aa", lineHeight: 1.6 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section style={{ padding: "0 24px 80px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
          {[
            { icon: Shield, label: "Sem instalação", desc: "100% no navegador" },
            { icon: Globe, label: "Qualquer dispositivo", desc: "PC, celular, tablet" },
            { icon: Zap, label: "Rápido e simples", desc: "Upload → Análise → Clipe" },
          ].map(({ icon: Icon, label, desc }) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 12, padding: 16, background: "#0f0f1a", border: "1px solid #1e1e35", borderRadius: 16 }}>
              <div style={{ width: 36, height: 36, background: "rgba(57,255,20,0.08)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={18} style={{ color: "#39ff14" }} />
              </div>
              <div>
                <p style={{ fontSize: 14, fontWeight: 600, color: "#f0f0f0" }}>{label}</p>
                <p style={{ fontSize: 12, color: "#55556a" }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "0 24px 96px", textAlign: "center" }}>
        <div style={{ maxWidth: 600, margin: "0 auto", background: "#12121f", border: "1px solid rgba(57,255,20,0.2)", borderRadius: 24, padding: "60px 40px", boxShadow: "0 0 40px rgba(57,255,20,0.06)" }}>
          <h2 style={{ fontSize: "clamp(22px, 3vw, 30px)", fontWeight: 900, marginBottom: 12 }}>
            Pronto para transformar suas demos?
          </h2>
          <p style={{ color: "#8888aa", marginBottom: 28, fontSize: 15 }}>Comece grátis. Sem cartão de crédito.</p>
          <Link href="/signup" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#39ff14", color: "#000", fontWeight: 700, padding: "14px 32px", borderRadius: 12, fontSize: 15, textDecoration: "none", boxShadow: "0 0 20px rgba(57,255,20,0.4)" }}>
            Começar agora
            <ChevronRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid #1e1e35", padding: "24px", textAlign: "center" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 8 }}>
          <div style={{ width: 20, height: 20, borderRadius: 4, background: "#39ff14", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Crosshair style={{ width: 12, height: 12, color: "#000" }} strokeWidth={2.5} />
          </div>
          <span style={{ fontSize: 13, fontWeight: 900, background: "linear-gradient(135deg, #39ff14, #00cc44)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>CSDEM</span>
        </div>
        <p style={{ fontSize: 11, color: "#2a2a45" }}>
          Não afiliado à Valve Corporation. Counter-Strike é marca registrada da Valve.
        </p>
      </footer>
    </div>
  );
}
