import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_CODE, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Como Funciona o NinjaPlayer — Ativação com Código 98653 em Minutos";
const DESCRIPTION =
  "Aprenda como funciona o NinjaPlayer e a compatibilidade com Ninja+: escolha seu plano, use o código oficial 98653 ou lista M3U e assista em 4K.";

const STEPS = [
  {
    n: "01",
    t: "Escolha seu plano ou peça um teste",
    d: "Selecione Mensal (R$35), Trimestral (R$100), Semestral (R$170) ou Anual (R$300), ou solicite o teste grátis pelo WhatsApp.",
  },
  {
    n: "02",
    t: "Receba suas credenciais oficiais",
    d: `Nossa equipe envia seu usuário, senha, link M3U/HLS e as instruções com o código oficial ${SITE_CODE}.`,
  },
  {
    n: "03",
    t: "Instale o aplicativo compatível",
    d: "Baixe o Ninja+ ou player indicado na loja da sua Smart TV, TV Box, Fire Stick, celular Android/iOS ou PC.",
  },
  {
    n: "04",
    t: `Insira o código ${SITE_CODE} ou lista M3U`,
    d: "Digite o código de ativação ou cole a URL da sua lista. Todos os protocolos (M3U, MAG, HLS, MPEGTS, RTMP) são aceitos.",
  },
  {
    n: "05",
    t: "Carregamento automático do catálogo",
    d: "Em segundos você terá acesso a 35.000+ canais, filmes, séries, esportes, desenhos e guia EPG completo.",
  },
  {
    n: "06",
    t: "Suporte contínuo no WhatsApp",
    d: "Precisou trocar de aparelho, ajustar qualidade H265 ou renovar? Nosso time atende todos os dias.",
  },
];

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/como-funciona" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: `Como ativar o NinjaPlayer com o código ${SITE_CODE}`,
          step: STEPS.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.t,
            text: s.d,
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
            { "@type": "ListItem", position: 2, name: "Como Funciona", item: `${SITE_URL}/como-funciona` },
          ],
        }),
      },
    ],
  }),
  component: ComoFunciona,
});

function ComoFunciona() {
  return (
    <div className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Como Funciona" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow={`Guia de Ativação · Código ${SITE_CODE}`}
          title={
            <>
              Configuração rápida em <span className="gradient-text">6 etapas simples</span>
            </>
          }
          description="Compatível com Ninja+, Smart TVs, Fire Stick, TV Box, celulares e receptores MAG."
        />
        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="rounded-lg border border-[#26262E] bg-[#111116] p-6">
              <span className="font-mono text-3xl font-bold text-primary">{s.n}</span>
              <h2 className="mt-3 font-display text-lg font-bold">{s.t}</h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
          <WhatsAppButton
            keyword={`Ativação NinjaPlayer (${SITE_CODE})`}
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
      </section>
    </div>
  );
}
