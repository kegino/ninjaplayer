import { createFileRoute } from "@tanstack/react-router";
import { Clock, MessageCircle, Shield } from "lucide-react";
import { pageMeta, SITE_CODE, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL, WHATSAPP_DISPLAY, WHATSAPP_PHONE } from "@/lib/whatsapp";

const TITLE = "Contato NinjaPlayer — Suporte Humano e Ativação via WhatsApp";
const DESCRIPTION =
  "Fale com a equipe NinjaPlayer pelo WhatsApp (+55 62 98265-8713) para solicitar teste grátis, ativar o código 98653, renovar planos ou tirar dúvidas técnicas.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/contato" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${SITE_URL}/contato`,
          mainEntity: {
            "@type": "Organization",
            name: "NinjaPlayer",
            contactPoint: {
              "@type": "ContactPoint",
              telephone: `+${WHATSAPP_PHONE}`,
              contactType: "customer support",
              availableLanguage: ["Portuguese"],
              areaServed: "BR",
            },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Contato", item: `${SITE_URL}/contato` },
          ],
        }),
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Contato" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Atendimento Oficial"
          title={
            <>
              Fale com o suporte <span className="gradient-text">NinjaPlayer</span>
            </>
          }
          description="Atendimento humano todos os dias via WhatsApp para teste grátis, ativação do código 98653, instalação em Smart TV e renovações."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: MessageCircle,
              t: "Teste Grátis e Assinatura",
              d: `Quer validar a estabilidade em 4K ou ativar o código ${SITE_CODE}? Peça seu acesso em minutos.`,
              k: "Assinatura e Teste NinjaPlayer",
            },
            {
              icon: Clock,
              t: "Renovação de Plano",
              d: "Renove seu plano Mensal, Trimestral, Semestral ou Anual mantendo seus favoritos intactos.",
              k: "Renovação NinjaPlayer",
            },
            {
              icon: Shield,
              t: "Suporte Técnico H265",
              d: "Precisa configurar Ninja+, M3U, MAG, HLS, MPEGTS ou RTMP? Nossa equipe orienta passo a passo.",
              k: "Suporte Técnico NinjaPlayer",
            },
          ].map(({ icon: Icon, t, d, k }) => (
            <article
              key={t}
              className="flex flex-col rounded-lg border border-[#26262E] bg-[#111116] p-7"
            >
              <div className="grid size-10 place-items-center rounded-md border border-[#26262E] bg-[#181820] text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold">{t}</h2>
              <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed">{d}</p>
              <div className="mt-5">
                <WhatsAppButton keyword={k} label="Abrir WhatsApp" variant="whatsapp" size="sm" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-lg border border-[#26262E] bg-[#111116] p-8 sm:p-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            Canal Oficial · Atendimento Diário
          </p>
          <p className="mt-2 font-display text-2xl font-bold sm:text-3xl">
            WhatsApp: {WHATSAPP_DISPLAY}
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton keyword="NinjaPlayer" label="Fazer Teste" variant="whatsapp" />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinatura NinjaPlayer"
              label="Assinar Agora"
              variant="primary"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
