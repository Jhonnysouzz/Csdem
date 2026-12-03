"use client";

import { useEffect, useState } from "react";
import { Sidebar } from "./Sidebar";
import { MobileNav } from "./MobileNav";
import { BottomNav } from "./BottomNav";
import type { User } from "@supabase/supabase-js";

export function ResponsiveNav({ user }: { user: User | null }) {
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    setMounted(true);
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Antes de montar, não renderiza nada para evitar flash de conteúdo errado
  if (!mounted) return null;

  if (isMobile) {
    return (
      <>
        <MobileNav user={user} />
        <BottomNav />
      </>
    );
  }

  return <Sidebar user={user} />;
}
