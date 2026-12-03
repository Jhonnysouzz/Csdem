import Link from "next/link";
import { Upload, Skull, Film, FileVideo, Plus, TrendingUp } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { MatchRow } from "@/components/dashboard/MatchRow";
import { mockStats, mockMatches, mockClips } from "@/lib/mock-data";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

export default function DashboardPage() {
  const recentMatches = mockMatches.slice(0, 5);
  const recentClips = mockClips.slice(0, 3);

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#f0f0f0]">Dashboard</h1>
          <p className="text-sm text-[#55556a] mt-0.5">Bem-vindo de volta. Aqui está seu resumo.</p>
        </div>
        <Link href="/upload">
          <Button size="md">
            <Upload size={16} />
            Enviar demo
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <StatCard
          label="Demos enviadas"
          value={mockStats.totalDemos}
          icon={FileVideo}
          trend={{ value: 25, label: "esse mês" }}
          accent="neon"
        />
        <StatCard
          label="Kills analisadas"
          value={mockStats.totalKills.toLocaleString("pt-BR")}
          icon={Skull}
          trend={{ value: 12, label: "vs anterior" }}
          accent="blue"
        />
        <StatCard
          label="Clipes gerados"
          value={mockStats.totalClips}
          icon={Film}
          trend={{ value: 8, label: "esse mês" }}
          accent="yellow"
        />
        <StatCard
          label="Taxa de vitória"
          value="67%"
          icon={TrendingUp}
          trend={{ value: 5, label: "vs anterior" }}
          accent="neon"
        />
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-5 gap-4">
        {/* Matches list */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-[#f0f0f0]">Partidas recentes</h2>
                <Link href="/matches" className="text-xs text-[#39ff14] hover:text-[#4fff25] transition-colors font-medium">
                  Ver todas →
                </Link>
              </div>
            </CardHeader>
            <div>
              {recentMatches.map((match) => (
                <MatchRow key={match.id} match={match} />
              ))}
            </div>
          </Card>
        </div>

        {/* Right column */}
        <div className="lg:col-span-2 space-y-4">
          {/* Quick upload */}
          <Card>
            <CardBody className="text-center py-8">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[rgba(57,255,20,0.08)] border border-[rgba(57,255,20,0.2)] flex items-center justify-center">
                <Upload className="w-6 h-6 text-[#39ff14]" />
              </div>
              <h3 className="text-sm font-bold mb-1.5">Enviar nova demo</h3>
              <p className="text-xs text-[#55556a] mb-4 leading-relaxed">
                Arraste um arquivo .dem ou clique para selecionar
              </p>
              <Link href="/upload">
                <Button size="sm" className="w-full justify-center">
                  <Plus size={14} />
                  Selecionar arquivo
                </Button>
              </Link>
            </CardBody>
          </Card>

          {/* Recent clips */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-[#f0f0f0]">Clipes recentes</h2>
                <Link href="/clips" className="text-xs text-[#39ff14] hover:text-[#4fff25] transition-colors font-medium">
                  Ver todos →
                </Link>
              </div>
            </CardHeader>
            <CardBody className="space-y-2.5 pt-3">
              {recentClips.map((clip) => (
                <div
                  key={clip.id}
                  className="flex items-center gap-3 p-2.5 rounded-lg bg-[#0f0f1a] border border-[#1a1a2e] hover:border-[#2a2a45] transition-all group cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-lg bg-[rgba(57,255,20,0.08)] flex items-center justify-center flex-shrink-0">
                    <Film className="w-4 h-4 text-[#39ff14]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-[#f0f0f0] truncate">
                      {clip.kills}K · {clip.matchMap.replace("de_", "")}
                    </p>
                    <p className="text-[10px] text-[#55556a]">{formatDate(clip.createdAt)}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Badge variant={clip.status === "completed" ? "neon" : "yellow"}>
                      {clip.status === "completed" ? clip.format : "⌛"}
                    </Badge>
                  </div>
                </div>
              ))}

              {recentClips.length === 0 && (
                <p className="text-xs text-[#55556a] text-center py-4">
                  Nenhum clipe gerado ainda
                </p>
              )}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
