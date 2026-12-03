"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, Skull, Users, Film, Target, ChevronDown, ChevronUp, Plus } from "lucide-react";
import { mockPlayers, mockKills } from "@/lib/mock-data";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

function WeaponBadge({ weapon }: { weapon: string }) {
  const colors: Record<string, string> = {
    "AK-47": "neon", "M4A4": "blue", "M4A1-S": "blue",
    "AWP": "yellow", "Desert Eagle": "red", "USP-S": "gray",
    "Glock-18": "gray", "knife": "red",
  };
  return <Badge variant={(colors[weapon] as "neon" | "blue" | "yellow" | "red" | "gray") || "gray"}>{weapon}</Badge>;
}

export default function MatchDetailPage({ params: _params }: { params: Promise<{ id: string }> }) {
  const [selectedPlayer, setSelectedPlayer] = useState(mockPlayers[0].id);
  const [selectedKills, setSelectedKills] = useState<Set<string>>(new Set());
  const [expandedRounds, setExpandedRounds] = useState<Set<number>>(new Set([1, 5, 15]));

  const player = mockPlayers.find(p => p.id === selectedPlayer) || mockPlayers[0];
  const playerKills = mockKills.filter(k => k.killer === "player1");

  // Group kills by round
  const killsByRound = playerKills.reduce((acc, kill) => {
    if (!acc[kill.round]) acc[kill.round] = [];
    acc[kill.round].push(kill);
    return acc;
  }, {} as Record<number, typeof playerKills>);

  const toggleKill = (id: string) => {
    const next = new Set(selectedKills);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedKills(next);
  };

  const toggleRound = (round: number) => {
    const next = new Set(expandedRounds);
    if (next.has(round)) next.delete(round);
    else next.add(round);
    setExpandedRounds(next);
  };

  const selectAll = () => {
    setSelectedKills(new Set(playerKills.map(k => k.id)));
  };

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div>
        <Link href="/matches" className="inline-flex items-center gap-1.5 text-sm text-[#55556a] hover:text-[#39ff14] transition-colors mb-4">
          <ChevronLeft size={16} /> Partidas
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black text-[#f0f0f0]">de_dust2</h1>
            <p className="text-sm text-[#55556a]">30 rounds · 29 Nov 2026 · Vitória</p>
          </div>
          {selectedKills.size > 0 && (
            <Button size="md">
              <Film size={16} />
              Gerar {selectedKills.size} clipe{selectedKills.size > 1 ? "s" : ""}
            </Button>
          )}
        </div>
      </div>

      {/* Scoreboard summary */}
      <Card>
        <CardBody className="py-3">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-[#55556a] uppercase tracking-wide border-b border-[#1e1e35]">
                  <th className="text-left pb-2 pl-2">Jogador</th>
                  <th className="text-center pb-2">Time</th>
                  <th className="text-center pb-2">K</th>
                  <th className="text-center pb-2">D</th>
                  <th className="text-center pb-2">A</th>
                  <th className="text-center pb-2">HS%</th>
                  <th className="text-center pb-2">ADR</th>
                  <th className="text-center pb-2">Rating</th>
                  <th className="text-center pb-2 pr-2">Ver</th>
                </tr>
              </thead>
              <tbody>
                {mockPlayers
                  .sort((a, b) => b.rating - a.rating)
                  .map((p) => (
                  <tr
                    key={p.id}
                    onClick={() => setSelectedPlayer(p.id)}
                    className={cn(
                      "cursor-pointer transition-all",
                      selectedPlayer === p.id
                        ? "bg-[rgba(57,255,20,0.06)]"
                        : "hover:bg-[rgba(255,255,255,0.02)]"
                    )}
                  >
                    <td className="py-2.5 pl-2">
                      <div className="flex items-center gap-2">
                        {selectedPlayer === p.id && (
                          <div className="w-1.5 h-1.5 rounded-full bg-[#39ff14] flex-shrink-0" />
                        )}
                        <span className={cn(
                          "font-medium",
                          selectedPlayer === p.id ? "text-[#39ff14]" : "text-[#f0f0f0]"
                        )}>
                          {p.name}
                        </span>
                      </div>
                    </td>
                    <td className="text-center">
                      <Badge variant={p.team === "CT" ? "blue" : "yellow"}>{p.team}</Badge>
                    </td>
                    <td className="text-center font-bold text-[#f0f0f0]">{p.kills}</td>
                    <td className="text-center text-[#8888aa]">{p.deaths}</td>
                    <td className="text-center text-[#8888aa]">{p.assists}</td>
                    <td className="text-center text-[#8888aa]">{p.hsPct}%</td>
                    <td className="text-center text-[#8888aa]">{p.adr}</td>
                    <td className="text-center">
                      <span className={cn(
                        "font-bold",
                        p.rating >= 1.3 ? "text-[#39ff14]" : p.rating >= 1.0 ? "text-[#f0f0f0]" : "text-red-400"
                      )}>
                        {p.rating}
                      </span>
                    </td>
                    <td className="text-center pr-2">
                      <button
                        onClick={(e) => { e.stopPropagation(); setSelectedPlayer(p.id); }}
                        className="text-xs text-[#39ff14] hover:underline"
                      >
                        Kills
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      {/* Kills by round */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-[#f0f0f0]">
            Kills de <span className="text-[#39ff14]">{player.name}</span>
            <span className="text-[#55556a] font-normal text-sm ml-2">({playerKills.length} kills)</span>
          </h2>
          <div className="flex items-center gap-2">
            {selectedKills.size > 0 && (
              <button onClick={() => setSelectedKills(new Set())} className="text-xs text-[#55556a] hover:text-[#f0f0f0]">
                Limpar
              </button>
            )}
            <Button size="sm" variant="secondary" onClick={selectAll}>
              Selecionar todas
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          {Object.entries(killsByRound)
            .sort(([a], [b]) => Number(a) - Number(b))
            .map(([round, kills]) => {
              const r = Number(round);
              const isExpanded = expandedRounds.has(r);
              const isMultikill = kills.length >= 2;
              const isAce = kills.length >= 5;

              return (
                <div key={round} className="bg-[#12121f] border border-[#1e1e35] rounded-xl overflow-hidden">
                  {/* Round header */}
                  <button
                    onClick={() => toggleRound(r)}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[rgba(255,255,255,0.02)] transition-all"
                  >
                    <div className="w-7 h-7 rounded-lg bg-[#0f0f1a] border border-[#2a2a45] flex items-center justify-center text-xs font-bold text-[#55556a]">
                      {round}
                    </div>
                    <div className="flex items-center gap-2 flex-1">
                      <span className="text-sm font-semibold text-[#f0f0f0]">Round {round}</span>
                      {isAce && <Badge variant="neon">ACE</Badge>}
                      {!isAce && isMultikill && (
                        <Badge variant="yellow">{kills.length}K</Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#55556a]">
                      <Skull size={12} />
                      {kills.length} kill{kills.length > 1 ? "s" : ""}
                    </div>
                    {isExpanded ? (
                      <ChevronUp size={16} className="text-[#55556a]" />
                    ) : (
                      <ChevronDown size={16} className="text-[#55556a]" />
                    )}
                  </button>

                  {/* Kills list */}
                  {isExpanded && (
                    <div className="border-t border-[#1e1e35]">
                      {kills.map((kill) => {
                        const isSelected = selectedKills.has(kill.id);
                        return (
                          <div
                            key={kill.id}
                            onClick={() => toggleKill(kill.id)}
                            className={cn(
                              "flex items-center gap-3 px-4 py-2.5 cursor-pointer transition-all border-b border-[#1a1a2e] last:border-0",
                              isSelected
                                ? "bg-[rgba(57,255,20,0.06)]"
                                : "hover:bg-[rgba(255,255,255,0.02)]"
                            )}
                          >
                            <div className={cn(
                              "w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-all",
                              isSelected
                                ? "bg-[#39ff14] border-[#39ff14]"
                                : "border-[#2a2a45] hover:border-[#39ff14]/50"
                            )}>
                              {isSelected && (
                                <svg className="w-2.5 h-2.5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                              )}
                            </div>

                            <div className="flex-1 flex flex-wrap items-center gap-2 min-w-0">
                              <span className="text-sm text-[#8888aa]">
                                Eliminou <span className="text-[#f0f0f0] font-medium">{kill.victim}</span>
                              </span>
                              <WeaponBadge weapon={kill.weapon} />
                              {kill.headshot && (
                                <Badge variant="red">HS</Badge>
                              )}
                            </div>

                            <div className="text-xs text-[#55556a] flex-shrink-0">
                              {kill.timestamp}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
        </div>

        {/* Generate clips bar */}
        {selectedKills.size > 0 && (
          <div className="fixed bottom-20 lg:bottom-6 left-0 right-0 lg:left-60 flex justify-center px-4 z-30">
            <div className="bg-[#12121f] border border-[#39ff14]/30 rounded-2xl px-5 py-3 shadow-[0_0_30px_rgba(57,255,20,0.2)] flex items-center gap-4 max-w-md w-full">
              <div className="flex-1">
                <p className="text-sm font-bold text-[#f0f0f0]">{selectedKills.size} kill{selectedKills.size > 1 ? "s" : ""} selecionada{selectedKills.size > 1 ? "s" : ""}</p>
                <p className="text-xs text-[#55556a]">Pronto para gerar</p>
              </div>
              <Button size="sm">
                <Film size={14} />
                Gerar clipe
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
