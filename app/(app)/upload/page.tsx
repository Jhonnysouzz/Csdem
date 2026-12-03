"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  Upload,
  FileVideo,
  CheckCircle,
  AlertCircle,
  X,
  CloudUpload,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type UploadState = "idle" | "uploading" | "processing" | "done" | "error";

export default function UploadPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [state, setState] = useState<UploadState>("idle");
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [uploadedId, setUploadedId] = useState<string | null>(null);

  function validateFile(f: File): string | null {
    if (!f.name.endsWith(".dem")) {
      return "Arquivo inválido. Apenas arquivos .dem são aceitos.";
    }
    const maxSize = 500 * 1024 * 1024; // 500MB
    if (f.size > maxSize) {
      return "Arquivo muito grande. Tamanho máximo: 500MB.";
    }
    return null;
  }

  function handleFileSelect(f: File) {
    const err = validateFile(f);
    if (err) {
      setError(err);
      return;
    }
    setFile(f);
    setError(null);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFileSelect(f);
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f) handleFileSelect(f);
  }

  const handleUpload = useCallback(async () => {
    if (!file) return;

    setState("uploading");
    setProgress(0);
    setError(null);

    try {
      const supabase = createClient();

      // Verifica se usuário está autenticado
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login");
        return;
      }

      // Nome único para o arquivo
      const timestamp = Date.now();
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const storagePath = `${user.id}/${timestamp}_${safeName}`;

      // Gera URL assinada para upload direto (contorna limite do SDK)
      const { data: signedData, error: signedError } = await supabase.storage
        .from("demos")
        .createSignedUploadUrl(storagePath);

      if (signedError || !signedData) {
        throw signedError || new Error("Não foi possível gerar URL de upload");
      }

      // Upload via XHR com progresso real
      await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();

        xhr.upload.addEventListener("progress", (e) => {
          if (e.lengthComputable) {
            setProgress(Math.round((e.loaded / e.total) * 90));
          }
        });

        xhr.addEventListener("load", async () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            setProgress(90);

            // Insere registro na tabela demos
            const { data: demo, error: dbError } = await supabase
              .from("demos")
              .insert({
                user_id: user.id,
                filename: file.name,
                file_size: file.size,
                storage_path: storagePath,
                status: "pending",
              })
              .select()
              .single();

            if (dbError) {
              reject(dbError);
              return;
            }

            setProgress(100);
            setUploadedId(demo.id);
            resolve();
          } else {
            reject(new Error(`Upload falhou: ${xhr.status} ${xhr.responseText}`));
          }
        });

        xhr.addEventListener("error", () => reject(new Error("Erro de rede durante o upload")));

        xhr.open("PUT", signedData.signedUrl);
        xhr.setRequestHeader("Content-Type", "application/octet-stream");
        xhr.send(file);
      });

      setState("done");
    } catch (err: unknown) {
      console.error("Upload error:", err);
      const message = err instanceof Error ? err.message : "Erro desconhecido";

      if (message.includes("Bucket not found") || message.includes("bucket")) {
        setError(
          'Bucket "demos" não encontrado no Supabase. Execute o SQL de configuração primeiro.'
        );
      } else if (message.includes("not_authorized") || message.includes("policy")) {
        setError(
          "Sem permissão para upload. Verifique as políticas RLS no Supabase."
        );
      } else {
        setError(`Erro no upload: ${message}`);
      }
      setState("error");
    }
  }, [file, router]);

  function reset() {
    setState("idle");
    setFile(null);
    setProgress(0);
    setError(null);
    setUploadedId(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  const formatSize = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div style={{ maxWidth: 672, margin: "0 auto" }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "#f0f0f0", margin: "0 0 4px 0" }}>Enviar Demo</h1>
        <p style={{ color: "#55556a", fontSize: 14, margin: 0 }}>
          Faça upload do seu arquivo .dem do CS2 para análise automática
        </p>
      </div>

      {/* Estado: Idle / Arquivo selecionado */}
      {(state === "idle" || (state === "error" && !file)) && (
        <>
          {/* Drop Zone */}
          <div
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            className={cn(
              "relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-200",
              dragOver
                ? "border-[var(--neon)] bg-[rgba(57,255,20,0.05)] scale-[1.01]"
                : "border-[rgba(255,255,255,0.1)] hover:border-[rgba(57,255,20,0.4)] hover:bg-[rgba(57,255,20,0.02)]"
            )}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".dem"
              className="hidden"
              onChange={handleInputChange}
            />

            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style={{ background: "rgba(57,255,20,0.1)" }}
            >
              <CloudUpload
                size={32}
                className={dragOver ? "text-[var(--neon)]" : "text-[#55556a]"}
              />
            </div>

            <h3 className="text-lg font-semibold text-white mb-2">
              {dragOver
                ? "Solte o arquivo aqui"
                : "Arraste seu arquivo .dem aqui"}
            </h3>
            <p className="text-[var(--text-muted)] text-sm mb-4">
              ou clique para selecionar um arquivo
            </p>
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium"
              style={{
                background: "rgba(255,255,255,0.05)",
                color: "var(--text-muted)",
              }}
            >
              <FileVideo size={14} />
              Apenas arquivos .dem — máximo 500MB
            </div>
          </div>

          {/* Error */}
          {error && (
            <div
              className="flex items-start gap-2 p-4 rounded-xl mt-4 text-sm"
              style={{
                background: "rgba(239,68,68,0.1)",
                border: "1px solid rgba(239,68,68,0.3)",
                color: "#f87171",
              }}
            >
              <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium mb-1">Erro</p>
                <p>{error}</p>
              </div>
            </div>
          )}
        </>
      )}

      {/* Arquivo selecionado — pronto para upload */}
      {file && state === "idle" && (
        <div
          className="rounded-2xl p-6 mt-4"
          style={{
            background: "var(--card)",
            border: "1px solid rgba(57,255,20,0.2)",
          }}
        >
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(57,255,20,0.1)" }}
            >
              <FileVideo size={24} className="text-[var(--neon)]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-white truncate">{file.name}</p>
              <p className="text-sm text-[var(--text-muted)]">
                {formatSize(file.size)}
              </p>
            </div>
            <button
              onClick={reset}
              className="text-[var(--text-muted)] hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          <div className="mt-6 flex gap-3">
            <Button
              variant="primary"
              className="flex-1"
              onClick={handleUpload}
            >
              <Upload size={16} />
              Enviar Demo
            </Button>
            <Button variant="secondary" onClick={reset}>
              Cancelar
            </Button>
          </div>
        </div>
      )}

      {/* Uploading */}
      {state === "uploading" && (
        <div
          className="rounded-2xl p-8 mt-4"
          style={{
            background: "var(--card)",
            border: "1px solid rgba(57,255,20,0.2)",
          }}
        >
          <div className="text-center mb-6">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style={{ background: "rgba(57,255,20,0.1)" }}
            >
              <Upload size={28} className="text-[var(--neon)] animate-bounce" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-1">
              Enviando demo...
            </h3>
            <p className="text-sm text-[var(--text-muted)]">{file?.name}</p>
          </div>

          {/* Progress bar */}
          <div
            className="rounded-full h-2 overflow-hidden mb-3"
            style={{ background: "rgba(255,255,255,0.08)" }}
          >
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${progress}%`,
                background:
                  "linear-gradient(90deg, #39ff14, rgba(57,255,20,0.6))",
                boxShadow: "0 0 10px rgba(57,255,20,0.4)",
              }}
            />
          </div>
          <p className="text-right text-xs text-[var(--text-muted)]">
            {Math.round(progress)}%
          </p>
        </div>
      )}

      {/* Done */}
      {state === "done" && (
        <div
          className="rounded-2xl p-8 mt-4 text-center"
          style={{
            background: "var(--card)",
            border: "1px solid rgba(57,255,20,0.3)",
          }}
        >
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{ background: "rgba(57,255,20,0.15)" }}
          >
            <CheckCircle size={32} className="text-[var(--neon)]" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">
            Demo enviada com sucesso!
          </h3>
          <p className="text-sm text-[var(--text-muted)] mb-6">
            Seu arquivo foi armazenado. Em breve implementaremos o processamento
            automático.
          </p>
          <div className="flex gap-3 justify-center">
            <Button variant="primary" onClick={() => router.push("/matches")}>
              Ver Partidas
            </Button>
            <Button variant="secondary" onClick={reset}>
              Enviar outra
            </Button>
          </div>
        </div>
      )}

      {/* Error durante upload */}
      {state === "error" && error && (
        <div
          className="rounded-2xl p-6 mt-4"
          style={{
            background: "rgba(239,68,68,0.08)",
            border: "1px solid rgba(239,68,68,0.3)",
          }}
        >
          <div className="flex items-start gap-3">
            <AlertCircle
              size={20}
              className="text-[#f87171] mt-0.5 flex-shrink-0"
            />
            <div className="flex-1">
              <p className="font-semibold text-[#f87171] mb-1">
                Erro no upload
              </p>
              <p className="text-sm text-[#f87171]/80 mb-4">{error}</p>
              <div className="flex gap-3">
                <Button variant="primary" onClick={() => { setState("idle"); }}>
                  Tentar novamente
                </Button>
                <Button variant="ghost" onClick={reset}>
                  Cancelar
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Info box */}
      {state === "idle" && (
        <div
          className="rounded-xl p-4 mt-6"
          style={{
            background: "rgba(57,255,20,0.04)",
            border: "1px solid rgba(57,255,20,0.1)",
          }}
        >
          <h4 className="text-sm font-semibold text-[var(--neon)] mb-2">
            💡 Onde encontrar seu arquivo .dem?
          </h4>
          <ul className="text-xs text-[var(--text-muted)] space-y-1">
            <li>
              • Steam:{" "}
              <code className="text-[var(--text-secondary)]">
                Steam/userdata/[ID]/730/remote/
              </code>
            </li>
            <li>
              • Windows:{" "}
              <code className="text-[var(--text-secondary)]">
                C:\Program Files (x86)\Steam\userdata\
              </code>
            </li>
            <li>• Demos de matchmaking ficam na pasta acima automaticamente</li>
          </ul>
        </div>
      )}
    </div>
  );
}
