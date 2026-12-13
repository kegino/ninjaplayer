import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_CODE, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FULL_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "FAQ NinjaPlayer — Dúvidas sobre Ninja+, Código 98653, 4K e Planos";
const DESCRIPTION =
  "Respostas completas sobre NinjaPlayer: compatibilidade com Ninja+, código oficial 98653, internet recomendada para 4K H265, dispositivos, teste grátis e planos.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/faq" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FULL_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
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
            { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE_URL}/faq` },
          ],
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <div className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "FAQ" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow={`Central de Ajuda · Código ${SITE_CODE}`}
          title={
            <>
              Perguntas <span className="gradient-text">frequentes</span>
            </>
          }
          description="Esclareça todas as dúvidas sobre ativação, planos, protocolos e compatibilidade do NinjaPlayer."
        />
        <div className="mt-12">
          <FaqAccordion items={FULL_FAQ} />
        </div>
        <div className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
          <WhatsAppButton
            keyword="Dúvidas NinjaPlayer"
            label="Falar com Atendente"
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
      </section>
    </div>
  );
}
