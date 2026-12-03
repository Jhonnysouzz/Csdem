import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CSDEM — Análise de Demos CS2",
  description: "Transforme suas melhores jogadas em clipes. Upload de demos CS2, análise automática e geração de vídeos.",
  keywords: ["CS2", "Counter-Strike 2", "demo", "análise", "clipes", "highlights"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
