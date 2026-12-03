import { Settings, User, Bell, Palette, Shield } from "lucide-react";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function SettingsPage() {
  return (
    <div className="max-w-2xl space-y-6 fade-in">
      <div>
        <h1 className="text-2xl font-black text-[#f0f0f0]">Configurações</h1>
        <p className="text-sm text-[#55556a] mt-0.5">Gerencie sua conta e preferências</p>
      </div>

      {/* Profile */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <User size={16} className="text-[#39ff14]" />
            <h2 className="text-sm font-bold text-[#f0f0f0]">Perfil</h2>
          </div>
        </CardHeader>
        <CardBody className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-[rgba(57,255,20,0.15)] flex items-center justify-center text-[#39ff14] text-xl font-black">
              U
            </div>
            <div>
              <p className="font-semibold text-[#f0f0f0]">Usuário</p>
              <p className="text-sm text-[#55556a]">usuario@email.com</p>
            </div>
          </div>
          <div className="grid gap-3">
            <div>
              <label className="text-xs text-[#55556a] block mb-1.5 uppercase tracking-wide">Nome</label>
              <input
                type="text"
                defaultValue="Usuário"
                className="w-full bg-[#0f0f1a] border border-[#1e1e35] rounded-lg px-3 py-2 text-sm text-[#f0f0f0] focus:outline-none focus:border-[#39ff14]/40 transition-colors"
              />
            </div>
            <div>
              <label className="text-xs text-[#55556a] block mb-1.5 uppercase tracking-wide">Email</label>
              <input
                type="email"
                defaultValue="usuario@email.com"
                className="w-full bg-[#0f0f1a] border border-[#1e1e35] rounded-lg px-3 py-2 text-sm text-[#f0f0f0] focus:outline-none focus:border-[#39ff14]/40 transition-colors"
              />
            </div>
          </div>
          <Button size="sm">Salvar alterações</Button>
        </CardBody>
      </Card>

      {/* Clip defaults */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Palette size={16} className="text-[#39ff14]" />
            <h2 className="text-sm font-bold text-[#f0f0f0]">Padrões de clipes</h2>
          </div>
        </CardHeader>
        <CardBody className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-[#55556a] block mb-1.5 uppercase tracking-wide">Segundos antes da kill</label>
              <input
                type="number"
                defaultValue={5}
                min={1}
                max={30}
                className="w-full bg-[#0f0f1a] border border-[#1e1e35] rounded-lg px-3 py-2 text-sm text-[#f0f0f0] focus:outline-none focus:border-[#39ff14]/40 transition-colors"
              />
            </div>
            <div>
              <label className="text-xs text-[#55556a] block mb-1.5 uppercase tracking-wide">Segundos depois da kill</label>
              <input
                type="number"
                defaultValue={3}
                min={1}
                max={30}
                className="w-full bg-[#0f0f1a] border border-[#1e1e35] rounded-lg px-3 py-2 text-sm text-[#f0f0f0] focus:outline-none focus:border-[#39ff14]/40 transition-colors"
              />
            </div>
          </div>
          <div>
            <label className="text-xs text-[#55556a] block mb-1.5 uppercase tracking-wide">Formato padrão</label>
            <div className="flex gap-2">
              {["16:9", "9:16", "1:1"].map((fmt) => (
                <button
                  key={fmt}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium border transition-all ${
                    fmt === "16:9"
                      ? "bg-[rgba(57,255,20,0.1)] text-[#39ff14] border-[rgba(57,255,20,0.3)]"
                      : "bg-[#0f0f1a] text-[#8888aa] border-[#1e1e35] hover:border-[#2a2a45]"
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Plan */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield size={16} className="text-[#39ff14]" />
            <h2 className="text-sm font-bold text-[#f0f0f0]">Plano atual</h2>
          </div>
        </CardHeader>
        <CardBody>
          <div className="flex items-center justify-between p-4 bg-[#0f0f1a] border border-[#1e1e35] rounded-xl">
            <div>
              <p className="font-bold text-[#f0f0f0]">Plano Gratuito</p>
              <p className="text-xs text-[#55556a] mt-0.5">5 demos/mês · 10 clipes/mês · 720p</p>
            </div>
            <Button size="sm" variant="secondary">Fazer upgrade</Button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
