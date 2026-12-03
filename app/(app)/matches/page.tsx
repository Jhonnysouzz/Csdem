import Link from "next/link";
import { FileVideo, Plus, ChevronRight, Loader2, MapPin, Skull } from "lucide-react";
import { mockMatches } from "@/lib/mock-data";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatDate, formatDuration } from "@/lib/utils";

function MapThumb({ map }: { map: string }) {
  const colors: Record<string, string> = {
    de_dust2: "#c8a46e", de_mirage: "#d4a853", de_inferno: "#e07820",
    de_nuke: "#6888aa", de_ancient: "#7a6e55", de_anubis: "#c4a85a", de_vertigo: "#889aaa",
  };
  return (
    <div
      className="w-16 h-16 rounded-xl flex items-center justify-center text-sm font-black text-black flex-shrink-0"
      style={{ backgroundColor: colors[map] || "#39ff14" }}
    >
      {map.replace("de_", "").slice(0, 2).toUpperCase()}
    </div>
  );
}

export default function MatchesPage() {
  return (
    <div className="space-y-6 fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#f0f0f0]">Partidas</h1>
          <p className="text-sm text-[#55556a] mt-0.5">{mockMatches.length} demos processadas</p>
        </div>
        <Link href="/upload">
          <Button size="md">
            <Plus size={16} />
            Enviar demo
          </Button>
        </Link>
      </div>

      <div className="space-y-3">
        {mockMatches.map((match) => {
          const isProcessing = match.status === "processing";
          const mapName = match.map.replace("de_", "");
          const displayName = mapName.charAt(0).toUpperCase() + mapName.slice(1);

          return (
            <Link
              key={match.id}
              href={`/matches/${match.id}`}
              className="flex items-center gap-4 p-4 bg-[#12121f] border border-[#1e1e35] rounded-xl hover:border-[#39ff14]/20 hover:shadow-[0_0_16px_rgba(57,255,20,0.04)] transition-all group"
            >
              <MapThumb map={match.map} />

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="text-base font-bold text-[#f0f0f0]">{displayName}</h3>
                  {match.result && (
                    <Badge variant={match.result === "win" ? "neon" : "red"}>
                      {match.result === "win" ? "Vitória" : "Derrota"}
                    </Badge>
                  )}
                  {isProcessing && (
                    <Badge variant="yellow">
                      <Loader2 className="w-3 h-3 animate-spin" />
                      Processando
                    </Badge>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#55556a]">
                  <span className="flex items-center gap-1">
                    <MapPin size={11} /> {match.rounds} rounds
                  </span>
                  {match.duration > 0 && (
                    <span>{formatDuration(match.duration)}</span>
                  )}
                  <span>{formatDate(match.date)}</span>
                </div>
              </div>

              {!isProcessing && (
                <div className="hidden sm:flex items-center gap-6 mr-2">
                  <div className="text-center">
                    <p className="text-lg font-black text-[#f0f0f0]">{match.myKills}</p>
                    <p className="text-[10px] text-[#55556a] uppercase tracking-wide">Kills</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-black text-[#39ff14]">{match.highlights}</p>
                    <p className="text-[10px] text-[#55556a] uppercase tracking-wide">Clipes</p>
                  </div>
                </div>
              )}

              <ChevronRight size={18} className="text-[#2a2a45] group-hover:text-[#39ff14] transition-colors flex-shrink-0" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
