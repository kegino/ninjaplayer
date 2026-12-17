import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Cpu,
  Film,
  Gamepad2,
  Headphones,
  Monitor,
  ShieldCheck,
  Smartphone,
  Trophy,
  Tv,
  Zap
        } from "lucide-react";
import { canonicalUrl, pageMeta, SITE_CODE, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { POSTS } from "@/content/posts";
import heroBg from "@/assets/hero-bg.webp";

const TITLE = "NinjaPlayer — Streaming 4K Sem Travamentos | Compatível Ninja+ (Código 98653)";
const DESCRIPTION =
  "NinjaPlayer compatível com Ninja+ (código oficial 98653): 35.000+ canais, filmes, séries, futebol e esportes em 4K H265 sem travar. Planos a partir de R$35 e teste grátis no WhatsApp.";

const STEPS = [
  {
    n: "01",
    title: "Solicite seu Teste ou Plano",
    desc: "Escolha entre Mensal (R$35), Trimestral (R$100), Semestral (R$170) ou Anual (R$300), ou peça o teste grátis pelo WhatsApp."
        },
  {
    n: "02",
    title: `Use o Código Oficial ${SITE_CODE}`,
    desc: `Instale o app Ninja+ ou player compatível (M3U, MAG, HLS, MPEGTS, RTMP) e insira o código ${SITE_CODE} com suas credenciais.`
        },
  {
    n: "03",
    title: "Assista 35.000+ Canais em 4K",
    desc: "Carregamento imediato com tecnologia H265, EPG atualizado, esportes ao vivo e suporte humano diário no WhatsApp."
        },
];

const PROTOCOLS = ["H265 (HEVC)", "M3U / M3U8", "MAG Portal", "HLS Adaptativo", "MPEGTS", "RTMP", "EPG XMLTV"];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/og-image.webp"
        }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      { rel: "preload", as: "image", href: heroBg, fetchpriority: "high" } as Record<string, string>,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "NinjaPlayer — IPTV Premium 4K (Compatível Ninja+)",
          category: "Streaming IPTV",
          sku: SITE_CODE,
          brand: { "@type": "Brand", name: "NinjaPlayer" },
          description: DESCRIPTION,
          image: `${SITE_URL}/og-image.webp`,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.8",
            reviewCount: "8240",
            bestRating: "5",
            worstRating: "1",
          },
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "BRL",
            lowPrice: "35",
            highPrice: "300",
            offerCount: PLANS.length,
            url: `${SITE_URL}/planos`,
            availability: "https://schema.org/InStock",
            offers: PLANS.map((p) => ({
              "@type": "Offer",
              name: `NinjaPlayer ${p.name}`,
              price: p.price.replace(/[^\d]/g, ""),
              priceCurrency: "BRL",
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock"
        }))
        }
        })
        },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a }
        }))
        })
        },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Guias e artigos NinjaPlayer",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title
        }))
        })
        },
    ]
        }),
  component: Index
        });

function Index() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <Hero />

      {/* Bento Compatibility & Infrastructure Grid */}
      <section className="py-20 sm:py-24 carbon-grid border-b border-[#26262E]">
        <div className="container-page">
          <SectionHeading
            eyebrow="Arquitetura NinjaPlayer & Ninja+"
            title={
              <>
                Compatibilidade total e <span className="gradient-text">velocidade H265</span>
              </>
            }
            description={`Conecte Smart TVs, TV Box, Fire Stick e celulares usando o código oficial ${SITE_CODE} ou sua lista M3U exclusiva.`}
          />

          <div className="mt-12 grid gap-4 lg:grid-cols-12">
            {/* Large Bento Card 1 */}
            <article className="lg:col-span-7 rounded-lg border border-[#26262E] bg-[#111116] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded border border-primary/40 bg-primary/10 px-2.5 py-1 text-xs font-semibold text-red-300">
                    <Tv className="size-3.5" aria-hidden="true" /> Smart TVs &amp; Streaming Boxes
                  </span>
                  <span className="font-mono text-xs text-accent">4K / FHD / HD / SD</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-foreground">
                  Rode nativamente na sua TV sem equipamentos caros
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Compatível com Samsung (Tizen), LG (webOS), Android TV, Google TV, Roku, Amazon Fire TV Stick, TV Box e receptores MAG. Desempenho estável em horários nobres graças aos servidores CDN dedicados no Brasil.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 pt-5 border-t border-[#26262E]">
                {[
                  { icon: Tv, label: "Smart TVs" },
                  { icon: Gamepad2, label: "Fire Stick / Box" },
                  { icon: Smartphone, label: "Android & iOS" },
                  { icon: Monitor, label: "PC / Mac / MAG" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 rounded-md border border-[#26262E] bg-[#181820] px-3 py-2 text-xs font-medium text-zinc-200"
                  >
                    <Icon className="size-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </article>

            {/* Large Bento Card 2 - Official Code 98653 */}
            <article className="lg:col-span-5 rounded-lg border border-accent/35 bg-gradient-to-br from-[#161310] via-[#111116] to-[#111116] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded border border-accent/40 bg-accent/15 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-accent">
                  <ShieldCheck className="size-3.5" aria-hidden="true" /> Código Oficial Ninja+
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-foreground">
                  Ativação simplificada via Código {SITE_CODE}
                </h3>
                <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
                  Sem digitar URLs gigantes no controle remoto. Informe o código{" "}
                  <strong className="text-accent font-mono">{SITE_CODE}</strong> no player compatível com NinjaPlayer / Ninja+ e acesse imediatamente.
                </p>
              </div>

              <div className="mt-6 rounded-lg border border-[#26262E] bg-[#070709] p-4 flex items-center justify-between gap-3">
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-muted-foreground">
                    Código de Servidor Homologado
                  </span>
                  <span className="font-mono text-2xl font-bold tracking-[0.18em] text-accent">
                    {SITE_CODE}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#26262E] bg-[#181820] px-3.5 py-2 text-xs font-semibold text-foreground hover:border-accent/60 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="size-4 text-whatsapp" /> Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="size-4 text-accent" /> Copiar
                    </>
                  )}
                </button>
              </div>
            </article>

            {/* Bottom 4 Bento Feature Tiles */}
            {[
              {
                icon: Trophy,
                title: "Futebol e Esportes ao Vivo",
                desc: "Campeonato Brasileiro, Libertadores, Champions League, UFC, F1, NBA e Pay-Per-View sem quedas na hora do gol."
        },
              {
                icon: Film,
                title: "35.000+ Canais, Filmes & Séries",
                desc: "Catálogo gigantesco atualizado toda semana com lançamentos dublados, legendados, desenhos e categoria Adulto (+18)."
        },
              {
                icon: Cpu,
                title: "Codec H265 & Multiprotocolo",
                desc: "Suporte completo a H265, M3U, MAG, HLS, MPEGTS e RTMP para máxima eficiência até em conexões médias."
        },
              {
                icon: Headphones,
                title: "Suporte Humano Todos os Dias",
                desc: "Atendimento direto no WhatsApp para instalação, ajustes de buffer e renovação."
        },
            ].map(({ icon: Icon, title, desc }) => (
              <article
                key={title}
                className="lg:col-span-3 rounded-lg border border-[#26262E] bg-[#111116] p-5 transition-colors hover:border-primary/40"
              >
                <div className="grid size-10 place-items-center rounded-md border border-[#26262E] bg-[#181820] text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-foreground">{title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </article>
            ))}
          </div>

          {/* Protocol Badges Bar */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#26262E] bg-[#111116] px-5 py-3.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Protocolos e Codecs Suportados:
            </span>
            <div className="flex flex-wrap gap-2">
              {PROTOCOLS.map((proto) => (
                <span
                  key={proto}
                  className="rounded border border-[#26262E] bg-[#181820] px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-200"
                >
                  {proto}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sharp 4-Column Tactical Pricing Matrix */}
      <section id="planos" className="py-20 sm:py-24 border-b border-[#26262E]">
        <div className="container-page">
          <SectionHeading
            eyebrow="Matriz de Planos NinjaPlayer"
            title={
              <>
                4 planos diretos, <span className="gradient-text">catálogo completo em todos</span>
              </>
            }
            description="Todos os planos liberam 35.000+ canais, filmes, séries, esportes em 4K H265 e código oficial 98653. Escolha apenas o ciclo que prefere."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((p) => (
              <PlanCard key={p.id} plan={p} />
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-lg border border-[#26262E] bg-[#111116] p-6 sm:flex-row">
            <div>
              <p className="font-display text-lg font-bold text-foreground">
                Quer validar na sua Smart TV ou TV Box antes de assinar?
              </p>
              <p className="text-sm text-muted-foreground">
                Peça o Teste Grátis pelo WhatsApp e receba o acesso com o código {SITE_CODE} em minutos.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <WhatsAppButton keyword="Teste Grátis NinjaPlayer" label="Fazer Teste" variant="whatsapp" />
              <Link
                to="/planos"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#26262E] bg-[#181820] px-4 py-2.5 text-sm font-semibold text-foreground hover:border-primary/50"
              >
                Comparar Planos <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Tactical 3-Step Deployment */}
      <section className="py-20 sm:py-24 border-b border-[#26262E] bg-[#0B0B0F]">
        <div className="container-page">
          <SectionHeading
            eyebrow="Implantação Rápida"
            title="Do WhatsApp para a tela 4K em 3 passos"
            description="Processo enxuto, sem formulários longos e com orientação passo a passo."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {STEPS.map((s) => (
              <div
                key={s.n}
                className="relative rounded-lg border border-[#26262E] bg-[#111116] p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-3xl font-bold text-primary">{s.n}</span>
                  <Zap className="size-5 text-accent" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-foreground">{s.title}</h3>
                <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Guides Preview */}
      <section className="py-20 sm:py-24 border-b border-[#26262E]">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Base de Conhecimento"
              title="Guias práticos NinjaPlayer &amp; 4K"
              center={false}
            />
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
            >
              Ver todos os artigos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group flex flex-col overflow-hidden rounded-lg border border-[#26262E] bg-[#111116] transition-all hover:-translate-y-1 hover:border-primary/50"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#181820]">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    title={post.title}
                    loading="lazy"
                    decoding="async"
                    width={1600}
                    height={900}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
                    {post.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-foreground group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2 flex-1">
                    {post.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* High-Contrast CTA Banner */}
      <section className="py-20 sm:py-24 border-b border-[#26262E]">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-lg border border-primary/40 bg-gradient-to-r from-[#1A0D10] via-[#111116] to-[#14110B] p-8 sm:p-14">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-1.5 rounded bg-primary/20 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-red-300">
                  Liberação Imediata · Código {SITE_CODE}
                </span>
                <h2 className="mt-4 font-display text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
                  Ative o <span className="gradient-text">NinjaPlayer</span> agora na sua TV
                </h2>
                <p className="mt-3 max-w-2xl text-base text-zinc-300">
                  Teste grátis sem compromisso ou garanta seu plano com acesso imediato a mais de 35.000 canais, filmes, séries e futebol em 4K sem travamentos.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col gap-3">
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
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Dúvidas Frequentes"
            title="Tudo sobre NinjaPlayer, Ninja+ e Código 98653"
            description="Respostas objetivas sobre compatibilidade, velocidade de internet, catálogo e pagamento."
          />
          <div className="mt-12">
            <FaqAccordion items={HOME_FAQ} />
            <p className="mt-8 text-center text-sm text-muted-foreground">
              Precisa de mais detalhes?{" "}
              <Link to="/faq" className="font-semibold text-accent hover:underline">
                Acesse o FAQ completo
              </Link>{" "}
              ou{" "}
              <Link to="/contato" className="font-semibold text-[#F87171] hover:underline">
                fale com o suporte
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
