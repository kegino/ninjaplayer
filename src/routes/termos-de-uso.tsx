import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";

const TITLE = "Termos de Uso — NinjaPlayer";
const DESCRIPTION =
  "Termos de Uso do NinjaPlayer: condições gerais de contratação, suporte técnico, renovação e responsabilidades do usuário.";

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/termos-de-uso" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Termos de Uso", item: `${SITE_URL}/termos-de-uso` },
          ],
        }),
      },
    ],
  }),
  component: TermosPage,
});

function TermosPage() {
  return (
    <div className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Termos de Uso" }]} />
      </div>
      <article className="container-page pb-20 mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">Termos de Uso</h1>
        <p className="mt-4 text-sm text-muted-foreground">Última atualização: 12 de dezembro de 2026</p>

        <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">1. Aceitação dos termos</h2>
            <p className="mt-2">
              Ao solicitar um teste grátis ou contratar qualquer plano do NinjaPlayer, o usuário concorda integralmente com estes Termos de Uso e com nossa Política de Privacidade.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">2. Objeto do serviço</h2>
            <p className="mt-2">
              O NinjaPlayer disponibiliza acesso digital por assinatura temporária (Mensal, Trimestral, Semestral ou Anual) compatível com players e protocolos M3U, MAG, HLS, MPEGTS e RTMP, durante a vigência contratada.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">3. Uso individual das credenciais</h2>
            <p className="mt-2">
              As credenciais fornecidas são pessoais e limitadas ao número de conexões simultâneas contratado. O compartilhamento indevido com terceiros pode causar bloqueio automático de segurança.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">4. Pagamento e renovação</h2>
            <p className="mt-2">
              A liberação ocorre após confirmação do pagamento pelo gateway oficial. A renovação não é cobrada automaticamente sem autorização: o cliente decide livremente quando renovar.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">5. Atendimento e suporte</h2>
            <p className="mt-2">
              O suporte técnico é oferecido diariamente pelo WhatsApp para auxílio em configuração, dúvidas de rede e uso correto do serviço.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">6. Atualizações</h2>
            <p className="mt-2">
              Estes termos podem ser atualizados para refletir melhorias operacionais, passando a vigorar a partir da publicação nesta página.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
