import { mockMatches } from "@/lib/mock-data";
import { formatDate, formatDuration } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { MapPin, Skull, Film } from "lucide-react";
import Link from "next/link";

export default function HistoryPage() {
  return (
    <div className="space-y-6 fade-in">
      <div>
        <h1 className="text-2xl font-black text-[#f0f0f0]">Histórico</h1>
        <p className="text-sm text-[#55556a] mt-0.5">Todas as demos enviadas</p>
      </div>

      <div className="bg-[#12121f] border border-[#1e1e35] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1e1e35] text-xs text-[#55556a] uppercase tracking-wide">
                <th className="text-left px-5 py-3">Mapa</th>
                <th className="text-center px-4 py-3">Resultado</th>
                <th className="text-center px-4 py-3">Rounds</th>
                <th className="text-center px-4 py-3">Duração</th>
                <th className="text-center px-4 py-3">Kills</th>
                <th className="text-center px-4 py-3">Clipes</th>
                <th className="text-left px-4 py-3">Data</th>
                <th className="text-center px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockMatches.map((match) => {
                const mapName = match.map.replace("de_", "");
                const name = mapName.charAt(0).toUpperCase() + mapName.slice(1);
                return (
                  <tr key={match.id} className="border-b border-[#1a1a2e] last:border-0 hover:bg-[rgba(57,255,20,0.02)] transition-all">
                    <td className="px-5 py-3">
                      <Link href={`/matches/${match.id}`} className="font-semibold text-[#f0f0f0] hover:text-[#39ff14] transition-colors">
                        {name}
                      </Link>
                      <p className="text-xs text-[#55556a]">{match.map}</p>
                    </td>
                    <td className="text-center px-4 py-3">
                      {match.result ? (
                        <Badge variant={match.result === "win" ? "neon" : "red"}>
                          {match.result === "win" ? "Vitória" : "Derrota"}
                        </Badge>
                      ) : <span className="text-[#2a2a45]">—</span>}
                    </td>
                    <td className="text-center px-4 py-3 text-[#8888aa]">{match.rounds}</td>
                    <td className="text-center px-4 py-3 text-[#8888aa]">
                      {match.duration > 0 ? formatDuration(match.duration) : "—"}
                    </td>
                    <td className="text-center px-4 py-3">
                      {match.myKills > 0 ? (
                        <span className="font-bold text-[#f0f0f0]">{match.myKills}</span>
                      ) : <span className="text-[#2a2a45]">—</span>}
                    </td>
                    <td className="text-center px-4 py-3">
                      {match.highlights > 0 ? (
                        <span className="text-[#39ff14] font-semibold">{match.highlights}</span>
                      ) : <span className="text-[#2a2a45]">0</span>}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#55556a]">
                      {formatDate(match.date)}
                    </td>
                    <td className="text-center px-4 py-3">
                      <Badge variant={
                        match.status === "completed" ? "neon" :
                        match.status === "processing" ? "yellow" : "red"
                      }>
                        {match.status === "completed" ? "Concluído" :
                         match.status === "processing" ? "Processando" : "Erro"}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
