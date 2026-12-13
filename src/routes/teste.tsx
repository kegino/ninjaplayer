import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { pageMeta, SITE_CODE, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Teste Grátis NinjaPlayer — Liberação Imediata no WhatsApp (Código 98653)";
const DESCRIPTION =
  "Solicite seu teste grátis do NinjaPlayer pelo WhatsApp e avalie 35.000+ canais, filmes, séries e futebol em 4K H265 com compatibilidade Ninja+ (código 98653).";

const INCLUDES = [
  "Liberação rápida direto pelo WhatsApp",
  `Compatível com Ninja+ usando o código oficial ${SITE_CODE}`,
  "35.000+ canais ao vivo em 4K, Full HD, HD e SD",
  "Filmes e séries dublados, legendados e atualizados",
  "Futebol, esportes ao vivo, desenhos e Adulto (+18)",
  "Protocolos M3U, MAG, HLS, MPEGTS e RTMP com H265",
];

export const Route = createFileRoute("/teste")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/teste" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Teste Grátis", item: `${SITE_URL}/teste` },
          ],
        }),
      },
    ],
  }),
  component: TestePage,
});

function TestePage() {
  return (
    <div className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Teste Grátis" }]} />
      </div>
      <section className="container-page pb-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Teste Grátis NinjaPlayer"
              title={
                <>
                  Avalie o <span className="gradient-text">NinjaPlayer em 4K</span> antes de pagar
                </>
              }
              description="Não exigimos cartão de crédito para testar. Valide a qualidade da imagem, a rapidez da troca de canais e a estabilidade na sua internet."
              center={false}
            />
            <ul className="mt-8 space-y-3">
              {INCLUDES.map((i) => (
                <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-zinc-200">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                keyword={`Teste Grátis NinjaPlayer (${SITE_CODE})`}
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

          <aside className="lg:col-span-5 rounded-lg border border-accent/40 bg-[#111116] p-7 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Roteiro de Liberação
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold">
              3 passos até a sua tela 4K
            </h2>
            <ol className="mt-6 space-y-4 text-sm text-muted-foreground leading-relaxed">
              <li className="rounded-md border border-[#26262E] bg-[#181820] p-4">
                <strong className="text-foreground">1. Chame no WhatsApp:</strong> clique em &quot;Fazer Teste&quot; e envie a mensagem pronta informando seu aparelho.
              </li>
              <li className="rounded-md border border-[#26262E] bg-[#181820] p-4">
                <strong className="text-foreground">2. Receba os dados:</strong> enviamos o passo a passo com o código oficial <span className="font-mono text-accent font-bold">{SITE_CODE}</span> ou lista M3U.
              </li>
              <li className="rounded-md border border-[#26262E] bg-[#181820] p-4">
                <strong className="text-foreground">3. Assista e aprove:</strong> teste canais 4K, futebol e filmes sem compromisso.
              </li>
            </ol>
          </aside>
        </div>
      </section>
    </div>
  );
}
