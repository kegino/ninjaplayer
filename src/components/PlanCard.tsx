import { Check, Flame } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  monthlyEq: string;
  keyword: string;
  featured?: boolean;
  badge?: string;
}

export const PLAN_FEATURES = [
  "35.000+ Canais ao vivo",
  "Filmes e Séries sob demanda",
  "Qualidade 4K, Full HD, HD e SD",
  "2 telas simultâneas",
  "Futebol, Pay-Per-View e Esportes",
  "Desenhos e programação Kids",
  "Categoria Adulto (+18) com senha",
  "Conteúdos Legendados e Dublados",
  "Servidores H265 Sem Travamentos",
  "M3U, MAG, HLS, MPEGTS e RTMP",
  "Compatível Ninja+ (Código 98653)",
];

export const PLANS: Plan[] = [
  {
    id: "mensal",
    name: "Mensal",
    price: "R$35",
    period: "1 Mês de acesso completo",
    monthlyEq: "R$35,00 / mês",
    keyword: "Plano Mensal NinjaPlayer",
  },
  {
    id: "trimestral",
    name: "Trimestral",
    price: "R$100",
    period: "3 Meses de acesso completo",
    monthlyEq: "Equivale a R$30,00 / mês",
    keyword: "Plano Trimestral NinjaPlayer",
  },
  {
    id: "semestral",
    name: "Semestral",
    price: "R$170",
    period: "6 Meses de acesso completo",
    monthlyEq: "Equivale a R$28,33 / mês",
    keyword: "Plano Semestral NinjaPlayer",
  },
  {
    id: "anual",
    name: "Anual",
    price: "R$300",
    period: "1 Ano (12 Meses) completo",
    monthlyEq: "Equivale a R$25,00 / mês",
    keyword: "Plano Anual NinjaPlayer",
    featured: true,
    badge: "Melhor Custo-Benefício",
  },
];

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-lg border p-6 transition-all duration-200 hover:-translate-y-1",
        plan.featured
          ? "border-primary bg-gradient-to-b from-[#1B1014] via-[#111116] to-[#111116] shadow-[0_20px_50px_-20px_rgba(220,38,38,0.45)]"
          : "border-[#26262E] bg-[#111116] hover:border-zinc-600",
      )}
    >
      {plan.badge && (
        <span className="absolute -top-3 left-5 inline-flex items-center gap-1 rounded-md bg-accent px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#070709]">
          <Flame className="size-3.5 fill-current" aria-hidden="true" /> {plan.badge}
        </span>
      )}

      <header className="border-b border-[#26262E] pb-5">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-foreground">{plan.name}</h3>
          <span className="rounded border border-[#26262E] bg-[#181820] px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
            98653
          </span>
        </div>
        <div className="mt-4 flex items-baseline gap-1.5">
          <span className="font-display text-4xl font-bold tracking-tight text-foreground tabular-nums sm:text-5xl">
            {plan.price}
          </span>
        </div>
        <p className="mt-1.5 text-sm font-medium text-zinc-300">{plan.period}</p>
        <p className="mt-0.5 text-xs text-accent font-medium">{plan.monthlyEq}</p>
      </header>

      <ul className="mt-5 flex-1 space-y-2.5 text-sm">
        {PLAN_FEATURES.map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            <Check
              className={cn(
                "mt-0.5 size-4 shrink-0",
                plan.featured ? "text-accent" : "text-primary",
              )}
              aria-hidden="true"
            />
            <span className="text-zinc-300">{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col gap-2.5 pt-4 border-t border-[#26262E]">
        <WhatsAppButton
          href={CHECKOUT_URL}
          keyword={plan.keyword}
          label="Assinar Agora"
          variant={plan.featured ? "primary" : "secondary"}
        />
        <WhatsAppButton
          keyword={`Teste ${plan.name} NinjaPlayer`}
          label="Fazer Teste"
          variant="whatsapp"
          size="sm"
        />
      </div>
    </article>
  );
}
