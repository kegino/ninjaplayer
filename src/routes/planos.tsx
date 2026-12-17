import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_CODE, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Planos NinjaPlayer — Mensal R$35, Trimestral R$100, Semestral R$170 e Anual R$300";
const DESCRIPTION =
  "Confira os planos oficiais do NinjaPlayer (compatível Ninja+ código 98653): Mensal R$35, Trimestral R$100, Semestral R$170 e Anual R$300. 35.000+ canais em 4K H265.";

export const Route = createFileRoute("/planos")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/planos" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: "Planos NinjaPlayer",
          url: `${SITE_URL}/planos`,
          itemListElement: PLANS.map((p, i) => ({
            "@type": "Offer",
            position: i + 1,
            name: `NinjaPlayer ${p.name}`,
            price: p.price.replace(/[^\d]/g, ""),
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/planos`,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Planos", item: `${SITE_URL}/planos` },
          ],
        }),
      },
    ],
  }),
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Planos" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow={`Planos NinjaPlayer · Código ${SITE_CODE}`}
          title={
            <>
              Escolha seu plano e <span className="gradient-text">ative em minutos</span>
            </>
          }
          description="Todos os planos incluem os mesmos 35.000+ canais, filmes, séries, esportes em 4K, H265 e suporte a M3U, MAG, HLS, MPEGTS e RTMP."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>

        <div className="mt-14 rounded-lg border border-[#26262E] bg-[#111116] p-8 sm:p-10 text-center">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Ainda em dúvida sobre qual plano escolher?
          </h2>
          <p className="mt-3 text-muted-foreground">
            Peça um teste grátis no WhatsApp, valide a estabilidade com o código {SITE_CODE} e assine depois com segurança.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton keyword="Teste Grátis NinjaPlayer" label="Fazer Teste" variant="whatsapp" />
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
