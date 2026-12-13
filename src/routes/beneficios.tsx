import { createFileRoute } from "@tanstack/react-router";
import {
  Cpu,
  Film,
  Globe,
  Headphones,
  MonitorPlay,
  ShieldCheck,
  Sparkles,
  Trophy,
  Tv,
  Wifi,
  Zap,
} from "lucide-react";
import { pageMeta, SITE_CODE, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Benefícios do NinjaPlayer — 4K Sem Travamentos, H265 e Código 98653";
const DESCRIPTION =
  "Conheça os benefícios do NinjaPlayer (compatível Ninja+): 35.000+ canais, filmes, séries, esportes em 4K H265 sem travar, protocolos M3U/MAG/HLS/MPEGTS/RTMP e suporte humano.";

const BENEFITS = [
  {
    icon: Zap,
    t: "Zero travamentos",
    d: "Servidores com compressão H265 e CDN brasileira de baixa latência para transmissões fluidas em 4K.",
  },
  {
    icon: Tv,
    t: "35.000+ canais ao vivo",
    d: "Grade nacional e internacional completa em 4K, Full HD, HD e SD atualizada diariamente.",
  },
  {
    icon: Film,
    t: "Filmes, Séries & Desenhos",
    d: "Catálogo sob demanda gigante com opções dubladas, legendadas, infantil e Adulto (+18) protegido por senha.",
  },
  {
    icon: Trophy,
    t: "Futebol e Esportes ao vivo",
    d: "Todos os campeonatos nacionais e internacionais, pay-per-view, UFC, F1 e NBA sem quedas.",
  },
  {
    icon: MonitorPlay,
    t: "Compatível com Ninja+ (98653)",
    d: `Ativação simplificada utilizando o código oficial ${SITE_CODE} em Smart TVs, TV Box, Fire Stick e smartphones.`,
  },
  {
    icon: Globe,
    t: "M3U, MAG, HLS, MPEGTS e RTMP",
    d: "Liberdade total para escolher seu protocolo e player preferido em qualquer sistema operacional.",
  },
  {
    icon: Cpu,
    t: "Codec H265 (HEVC)",
    d: "Consome até 45% menos banda de internet mantendo nitidez cinematográfica em telas grandes.",
  },
  {
    icon: Wifi,
    t: "Estabilidade em horários de pico",
    d: "Balanceamento automático de carga preparado para finais de campeonato e grandes estreias.",
  },
  {
    icon: ShieldCheck,
    t: "Pagamento protegido",
    d: "Checkout oficial via Pix, cartão ou boleto com ativação em minutos e sem letras miúdas.",
  },
  {
    icon: Headphones,
    t: "Suporte humano no WhatsApp",
    d: "Atendimento diário com especialistas reais para instalar, configurar e renovar sua conta.",
  },
];

export const Route = createFileRoute("/beneficios")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/beneficios" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Benefícios", item: `${SITE_URL}/beneficios` },
          ],
        }),
      },
    ],
  }),
  component: BeneficiosPage,
});

function BeneficiosPage() {
  return (
    <div className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Benefícios" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Diferenciais NinjaPlayer"
          title={
            <>
              Engenharia feita para <span className="gradient-text">quem não aceita travamentos</span>
            </>
          }
          description="Mais do que números altos: servidores dimensionados, codec H265, compatibilidade Ninja+ e atendimento humano todos os dias."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, t, d }) => (
            <article
              key={t}
              className="rounded-lg border border-[#26262E] bg-[#111116] p-6 transition-all hover:-translate-y-1 hover:border-primary/40"
            >
              <div className="grid size-10 place-items-center rounded-md border border-[#26262E] bg-[#181820] text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold">{t}</h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d}</p>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-lg border border-primary/40 bg-[#111116] p-8 sm:p-12 text-center">
          <Sparkles className="mx-auto size-8 text-accent" aria-hidden="true" />
          <h2 className="mt-4 font-display text-3xl font-bold">
            Comprove o NinjaPlayer na sua própria TV
          </h2>
          <p className="mt-3 text-muted-foreground">
            Teste sem custo com o código oficial {SITE_CODE} ou assine agora com liberação imediata.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis NinjaPlayer"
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
        </div>
      </section>
    </div>
  );
}
