"use client";

import { useEffect, useState } from "react";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    setMounted(true);
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Antes de montar no cliente, renderiza sem margin para evitar flash
  const marginLeft = !mounted ? 0 : isMobile ? 0 : 240;
  const paddingTop = !mounted ? 0 : isMobile ? 64 : 0;
  const paddingBottom = !mounted ? 0 : isMobile ? 72 : 0;

  return (
    <main style={{
      minHeight: "100vh",
      marginLeft,
      paddingTop,
      paddingBottom,
      transition: mounted ? "margin-left 0.2s" : "none",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "24px" }}>
        {children}
      </div>
    </main>
  );
}
