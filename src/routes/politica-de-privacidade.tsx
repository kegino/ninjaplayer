import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const TITLE = "Política de Privacidade — NinjaPlayer";
const DESCRIPTION =
  "Política de Privacidade do NinjaPlayer: transparência no tratamento de dados pessoais em conformidade com a LGPD.";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/politica-de-privacidade" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Política de Privacidade",
              item: `${SITE_URL}/politica-de-privacidade`,
            },
          ],
        }),
      },
    ],
  }),
  component: PoliticaPage,
});

function PoliticaPage() {
  return (
    <div className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Política de Privacidade" }]} />
      </div>
      <article className="container-page pb-20 mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">Política de Privacidade</h1>
        <p className="mt-4 text-sm text-muted-foreground">Última atualização: 12 de dezembro de 2026</p>

        <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">1. Dados coletados</h2>
            <p className="mt-2">
              Coletamos apenas os dados estritamente necessários para a entrega e suporte do NinjaPlayer: nome de identificação, número de WhatsApp para atendimento, e-mail quando informado no checkout e comprovante de transação emitido pelo gateway de pagamento. Dados financeiros como número de cartão não são armazenados em nossos servidores.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">2. Finalidade do uso</h2>
            <p className="mt-2">
              As informações são utilizadas exclusivamente para liberar seu acesso, enviar orientações sobre o aplicativo compatível (Ninja+ / código 98653), prestar suporte técnico e gerenciar renovações solicitadas por você. Nunca vendemos ou compartilhamos seus dados com terceiros para fins publicitários.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">3. Cookies e métricas</h2>
            <p className="mt-2">
              Utilizamos cookies essenciais para navegação e estatísticas agregadas e anônimas de desempenho e audiência do site.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">4. Seus direitos conforme a LGPD</h2>
            <p className="mt-2">
              Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode solicitar confirmação, correção ou exclusão de seus registros de atendimento a qualquer momento pelo nosso canal oficial.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">5. Contato</h2>
            <p className="mt-2">
              Dúvidas relacionadas à privacidade podem ser enviadas diretamente pelo WhatsApp {WHATSAPP_DISPLAY}.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
