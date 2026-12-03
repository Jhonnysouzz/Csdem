import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
}

export function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function getStatusColor(status: string) {
  switch (status) {
    case "completed": return "text-green-400";
    case "processing": return "text-yellow-400";
    case "failed": return "text-red-400";
    default: return "text-gray-400";
  }
}

export function getStatusLabel(status: string) {
  switch (status) {
    case "completed": return "Concluído";
    case "processing": return "Processando";
    case "queued": return "Na fila";
    case "failed": return "Erro";
    default: return "Desconhecido";
  }
}
