import { Film, Download, Play, Clock } from "lucide-react";
import { mockClips } from "@/lib/mock-data";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function ClipsPage() {
  return (
    <div className="space-y-6 fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#f0f0f0]">Clipes</h1>
          <p className="text-sm text-[#55556a] mt-0.5">{mockClips.length} clipes gerados</p>
        </div>
        <Link href="/matches">
          <Button size="md" variant="secondary">
            <Film size={16} />
            Novo clipe
          </Button>
        </Link>
      </div>

      {mockClips.length === 0 ? (
        <div className="text-center py-16 text-[#55556a]">
          <Film className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm">Nenhum clipe gerado ainda.</p>
          <p className="text-xs mt-1">Selecione suas kills em uma partida para começar.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockClips.map((clip) => (
            <div
              key={clip.id}
              className="bg-[#12121f] border border-[#1e1e35] rounded-xl overflow-hidden hover:border-[#39ff14]/20 hover:shadow-[0_0_16px_rgba(57,255,20,0.04)] transition-all group"
            >
              {/* Thumbnail placeholder */}
              <div className="relative h-32 bg-[#0a0a0f] flex items-center justify-center cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-[rgba(57,255,20,0.15)] flex items-center justify-center group-hover:bg-[rgba(57,255,20,0.25)] transition-all">
                  <Play className="w-5 h-5 text-[#39ff14] ml-0.5" />
                </div>

                {/* Duration */}
                {clip.status === "completed" && clip.duration > 0 && (
                  <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-black/70 text-[10px] text-[#f0f0f0] px-1.5 py-0.5 rounded">
                    <Clock size={9} />
                    {clip.duration}s
                  </div>
                )}

                {/* Format badge */}
                <div className="absolute top-2 left-2">
                  <Badge variant="gray">{clip.format}</Badge>
                </div>

                {/* Processing overlay */}
                {clip.status === "processing" && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <Badge variant="yellow">Gerando vídeo...</Badge>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-sm font-bold text-[#f0f0f0]">
                      {clip.kills} kill{clip.kills > 1 ? "s" : ""} · {clip.matchMap.replace("de_", "")}
                    </p>
                    <p className="text-xs text-[#55556a] mt-0.5">{formatDate(clip.createdAt)}</p>
                  </div>
                  <Badge variant={clip.status === "completed" ? "neon" : "yellow"}>
                    {clip.status === "completed" ? "Pronto" : "⌛"}
                  </Badge>
                </div>

                {clip.status === "completed" && (
                  <Button size="sm" variant="secondary" className="w-full justify-center mt-1">
                    <Download size={13} />
                    Download MP4
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
