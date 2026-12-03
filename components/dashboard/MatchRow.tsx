import Link from "next/link";
import { MapPin, Skull, Film, ChevronRight, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

interface Match {
  id: string;
  map: string;
  date: string;
  rounds: number;
  status: string;
  myKills: number;
  result: string | null;
  highlights: number;
}

function MapThumb({ map }: { map: string }) {
  const colors: Record<string, string> = {
    de_dust2: "#c8a46e",
    de_mirage: "#d4a853",
    de_inferno: "#e07820",
    de_nuke: "#6888aa",
    de_ancient: "#7a6e55",
    de_anubis: "#c4a85a",
    de_vertigo: "#889aaa",
  };
  const color = colors[map] || "#39ff14";
  const name = map.replace("de_", "").toUpperCase();

  return (
    <div
      className="w-12 h-12 rounded-lg flex items-center justify-center text-xs font-black text-black flex-shrink-0"
      style={{ backgroundColor: color }}
    >
      {name.slice(0, 2)}
    </div>
  );
}

export function MatchRow({ match }: { match: Match }) {
  const isProcessing = match.status === "processing";

  return (
    <Link
      href={`/matches/${match.id}`}
      className="flex items-center gap-3 px-4 py-3 hover:bg-[rgba(57,255,20,0.03)] transition-all border-b border-[#1e1e35] last:border-0 group"
    >
      <MapThumb map={match.map} />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-sm font-semibold text-[#f0f0f0] truncate">
            {match.map.replace("de_", "").charAt(0).toUpperCase() + match.map.replace("de_", "").slice(1)}
          </span>
          {match.result && (
            <Badge variant={match.result === "win" ? "neon" : "red"}>
              {match.result === "win" ? "Vitória" : "Derrota"}
            </Badge>
          )}
          {isProcessing && (
            <Badge variant="yellow">
              <Loader2 className="w-2.5 h-2.5 animate-spin" />
              Processando
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-3 text-xs text-[#55556a]">
          <span className="flex items-center gap-1">
            <MapPin size={10} />
            {match.rounds} rounds
          </span>
          <span>{formatDate(match.date)}</span>
        </div>
      </div>

      {!isProcessing && (
        <div className="flex items-center gap-4 text-xs mr-2">
          <div className="text-center">
            <div className="flex items-center gap-1 text-[#f0f0f0] font-semibold">
              <Skull size={12} className="text-[#55556a]" />
              {match.myKills}K
            </div>
          </div>
          {match.highlights > 0 && (
            <div className="flex items-center gap-1 text-[#39ff14]">
              <Film size={12} />
              {match.highlights}
            </div>
          )}
        </div>
      )}

      <ChevronRight size={16} className="text-[#2a2a45] group-hover:text-[#39ff14] transition-colors flex-shrink-0" />
    </Link>
  );
}
