"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Eye, EyeOff, Mail, Lock, User, AlertCircle, CheckCircle } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    if (password.length < 6) {
      setError("A senha deve ter pelo menos 6 caracteres");
      setLoading(false);
      return;
    }
    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { username, display_name: username },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) {
      setError(error.message.includes("already registered") ? "Este email já está cadastrado. Tente fazer login." : error.message);
      setLoading(false);
    } else {
      setSuccess(true);
    }
  }

  const inputStyle = {
    width: "100%",
    padding: "12px 12px 12px 40px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 12,
    color: "#f0f0f0",
    fontSize: 14,
    outline: "none",
    boxSizing: "border-box" as const,
  };

  if (success) {
    return (
      <div style={{ background: "#12121f", border: "1px solid rgba(57,255,20,0.3)", borderRadius: 20, padding: 32, textAlign: "center" }}>
        <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(57,255,20,0.15)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
          <CheckCircle size={32} style={{ color: "#39ff14" }} />
        </div>
        <h2 style={{ fontSize: 22, fontWeight: 800, color: "#f0f0f0", marginBottom: 8 }}>Verifique seu email!</h2>
        <p style={{ fontSize: 14, color: "#55556a", marginBottom: 24 }}>
          Enviamos um link de confirmação para <strong style={{ color: "#f0f0f0" }}>{email}</strong>. Clique no link para ativar sua conta.
        </p>
        <Link href="/login" style={{ display: "block", width: "100%", padding: "13px 20px", background: "rgba(57,255,20,0.1)", border: "1px solid rgba(57,255,20,0.3)", borderRadius: 12, color: "#39ff14", fontSize: 15, fontWeight: 600, textDecoration: "none", textAlign: "center" }}>
          Voltar para o Login
        </Link>
      </div>
    );
  }

  return (
    <div style={{ background: "#12121f", border: "1px solid rgba(57,255,20,0.15)", borderRadius: 20, padding: 32 }}>
      <h1 style={{ fontSize: 24, fontWeight: 800, color: "#f0f0f0", marginBottom: 6 }}>Criar conta</h1>
      <p style={{ fontSize: 14, color: "#55556a", marginBottom: 24 }}>
        Já tem conta?{" "}
        <Link href="/login" style={{ color: "#39ff14", textDecoration: "none", fontWeight: 600 }}>Entrar</Link>
      </p>

      {error && (
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 10, color: "#f87171", fontSize: 14, marginBottom: 16 }}>
          <AlertCircle size={15} />
          {error}
        </div>
      )}

      <form onSubmit={handleSignup}>
        {/* Username */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "#8888aa", marginBottom: 6 }}>Usuário / Nickname</label>
          <div style={{ position: "relative" }}>
            <User size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#55556a" }} />
            <input type="text" required value={username} onChange={e => setUsername(e.target.value)} placeholder="xXProPlayerXx" maxLength={30} style={inputStyle}
              onFocus={e => e.target.style.border = "1px solid rgba(57,255,20,0.5)"}
              onBlur={e => e.target.style.border = "1px solid rgba(255,255,255,0.1)"} />
          </div>
        </div>

        {/* Email */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "#8888aa", marginBottom: 6 }}>Email</label>
          <div style={{ position: "relative" }}>
            <Mail size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#55556a" }} />
            <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@email.com" style={inputStyle}
              onFocus={e => e.target.style.border = "1px solid rgba(57,255,20,0.5)"}
              onBlur={e => e.target.style.border = "1px solid rgba(255,255,255,0.1)"} />
          </div>
        </div>

        {/* Password */}
        <div style={{ marginBottom: 24 }}>
          <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "#8888aa", marginBottom: 6 }}>Senha</label>
          <div style={{ position: "relative" }}>
            <Lock size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#55556a" }} />
            <input type={showPassword ? "text" : "password"} required value={password} onChange={e => setPassword(e.target.value)} placeholder="Mínimo 6 caracteres"
              style={{ ...inputStyle, paddingRight: 40 }}
              onFocus={e => e.target.style.border = "1px solid rgba(57,255,20,0.5)"}
              onBlur={e => e.target.style.border = "1px solid rgba(255,255,255,0.1)"} />
            <button type="button" onClick={() => setShowPassword(!showPassword)}
              style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#55556a", cursor: "pointer", padding: 0 }}>
              {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
          {password && (
            <div style={{ display: "flex", gap: 4, marginTop: 8 }}>
              {[...Array(4)].map((_, i) => (
                <div key={i} style={{ height: 4, flex: 1, borderRadius: 2, background: password.length >= (i + 1) * 3 ? (password.length < 6 ? "#ef4444" : password.length < 10 ? "#f59e0b" : "#39ff14") : "rgba(255,255,255,0.1)" }} />
              ))}
            </div>
          )}
        </div>

        <button type="submit" disabled={loading}
          style={{ width: "100%", padding: "13px 20px", background: "#39ff14", border: "none", borderRadius: 12, color: "#000", fontSize: 15, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.7 : 1, boxShadow: "0 0 20px rgba(57,255,20,0.4)", marginBottom: 12 }}>
          {loading ? "Criando conta..." : "Criar conta grátis"}
        </button>

        <p style={{ fontSize: 11, textAlign: "center", color: "#55556a" }}>
          Ao criar sua conta, você concorda com nossos <span style={{ color: "#39ff14" }}>Termos de Uso</span>
        </p>
      </form>
    </div>
  );
}
