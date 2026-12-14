import { useState } from "react";
import { Check, Copy, Cpu, ShieldCheck, Star, Tv, Zap } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { SITE_CODE } from "@/lib/seo";

const TELEMETRY = [
  {
    icon: Tv,
    value: "35.000+",
    label: "Canais, Filmes & Séries",
    detail: "Grade 4K / FHD / HD / SD",
  },
  {
    icon: Cpu,
    value: "H265 + CDN",
    label: "Zero Travamentos",
    detail: "Rotas dedicadas no Brasil",
  },
  {
    icon: Zap,
    value: "< 2 min",
    label: "Liberação Instantânea",
    detail: `Ativação oficial código ${SITE_CODE}`,
  },
  {
    icon: ShieldCheck,
    value: "4,9 / 5",
    label: "9.100+ Clientes Ativos",
    detail: "Suporte humano diário",
  },
];

export function Hero() {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="relative isolate overflow-hidden pt-24 border-b border-[#26262E]">
      <img
        src={heroBg}
        alt="NinjaPlayer — plataforma de streaming IPTV 4K compatível com Ninja+ e código 98653"
        title="NinjaPlayer — Streaming 4K Sem Travamentos"
        width={1920}
        height={1080}
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-55"
      />

      {/* Dramatic Crimson Diagonal & Obsidian Overlay */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(115deg, rgba(7,7,9,0.97) 0%, rgba(7,7,9,0.88) 48%, rgba(220,38,38,0.22) 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#070709] via-transparent to-[#070709]/80"
        aria-hidden="true"
      />

      <div className="container-page relative py-14 sm:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          {/* Left-Aligned Cinematic AIDA Column */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-md border border-primary/40 bg-primary/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-red-300">
                <span className="size-2 rounded-full bg-whatsapp animate-pulse" aria-hidden="true" />
                Compatível Ninja+
              </span>
              <button
                type="button"
                onClick={copyCode}
                className="inline-flex items-center gap-1.5 rounded-md border border-accent/40 bg-[#111116]/90 px-3 py-1 text-xs font-semibold text-accent transition-colors hover:bg-accent/15"
                title="Copiar código oficial 98653"
              >
                <span>Código Oficial:</span>
                <span className="font-mono font-bold tracking-wider">{SITE_CODE}</span>
                {copied ? <Check className="size-3.5 text-whatsapp" /> : <Copy className="size-3.5" />}
              </button>
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.04] tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-[4rem]">
              NinjaPlayer —{" "}
              <span className="gradient-text">Streaming 4K sem travar</span>
              <span className="mt-1 block text-foreground">com 35.000+ canais na sua tela</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base text-zinc-300 leading-relaxed sm:text-lg">
              Assista futebol ao vivo, lançamentos de filmes, séries dubladas e legendadas, desenhos e conteúdo completo em{" "}
              <strong className="text-foreground">4K, Full HD, HD e SD</strong>. Tecnologia{" "}
              <strong className="text-foreground">H265</strong> compatível com{" "}
              <strong className="text-accent">Ninja+</strong> (código <strong className="font-mono text-accent">{SITE_CODE}</strong>), M3U, MAG, HLS, MPEGTS e RTMP a partir de{" "}
              <strong className="text-foreground">R$35/mês</strong>.
            </p>

            {/* Dual High-Conversion CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <WhatsAppButton
                keyword={`Teste Grátis NinjaPlayer (Código ${SITE_CODE})`}
                label="Fazer Teste"
                variant="whatsapp"
                size="lg"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinatura NinjaPlayer"
                label="Assinar Agora"
                variant="primary"
                size="lg"
              />
            </div>

            {/* Social Proof Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#26262E] pt-6">
              <div className="flex items-center gap-1" aria-label="Avaliação 4,9 de 5 estrelas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4.5 fill-accent text-accent" aria-hidden="true" />
                ))}
                <span className="ml-2 font-display text-sm font-bold text-foreground">4,9/5</span>
              </div>
              <span className="hidden h-4 w-px bg-[#26262E] sm:inline-block" aria-hidden="true" />
              <p className="text-sm text-zinc-300">
                <strong className="text-foreground">Mais de 9.130 acessos ativos em 4K sem travar</strong> conectados via NinjaPlayer &amp; Ninja+
              </p>
            </div>
          </div>

          {/* Right Tactical Spec Card */}
          <div className="lg:col-span-4">
            <div className="rounded-lg border border-[#26262E] bg-[#111116]/92 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-[#26262E] pb-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Painel de Ativação
                </span>
                <span className="rounded bg-whatsapp/15 px-2 py-0.5 text-[11px] font-semibold text-whatsapp">
                  ONLINE
                </span>
              </div>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Plataforma</dt>
                  <dd className="font-semibold text-foreground">NinjaPlayer / Ninja+</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Código Oficial</dt>
                  <dd className="font-mono font-bold text-accent">{SITE_CODE}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Protocolos</dt>
                  <dd className="font-medium text-zinc-200">M3U · MAG · HLS · MPEGTS · RTMP</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Planos a partir de</dt>
                  <dd className="font-display font-bold text-primary text-base">R$35 / mês</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* 4-Metric Performance Telemetry Bar */}
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[#26262E] bg-[#26262E] sm:grid-cols-2 lg:grid-cols-4">
          {TELEMETRY.map(({ icon: Icon, value, label, detail }) => (
            <div key={label} className="flex items-start gap-3.5 bg-[#111116] p-4 sm:p-5">
              <div className="grid size-10 shrink-0 place-items-center rounded-md border border-[#26262E] bg-[#181820] text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-xl font-bold tracking-tight text-foreground tabular-nums">
                  {value}
                </p>
                <p className="text-xs font-semibold text-zinc-200">{label}</p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
