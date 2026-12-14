import { Link } from "@tanstack/react-router";
import { WhatsAppButton } from "./WhatsAppButton";
import { SITE_CODE } from "@/lib/seo";
import { CHECKOUT_URL, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-[#26262E] bg-[#050507]">
      <div className="container-page py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5 font-display text-xl font-bold">
            <img
              src="/logo.webp"
              alt="NinjaPlayer"
              width={36}
              height={36}
              loading="lazy"
              decoding="async"
              className="size-9 rounded-md border border-[#26262E] object-cover transition-transform duration-200 hover:scale-105 drop-shadow-sm"
            />
            <span>
              Ninja<span className="text-primary">Player</span>
            </span>
            <span className="ml-2 rounded border border-accent/40 bg-[#111116] px-2 py-0.5 font-mono text-xs text-accent">
              #{SITE_CODE}
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm text-muted-foreground leading-relaxed">
            NinjaPlayer entrega mais de 35.000 canais, filmes, séries e esportes em 4K com tecnologia H265 sem travamentos, compatibilidade total com Ninja+ (código oficial {SITE_CODE}) e suporte humano diário no WhatsApp ({WHATSAPP_DISPLAY}).
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppButton keyword="NinjaPlayer" label="Fazer Teste" variant="whatsapp" size="sm" />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinatura NinjaPlayer"
              label="Assinar Agora"
              variant="primary"
              size="sm"
            />
          </div>
        </div>

        <div>
          <h2 className="font-display text-xs font-bold tracking-[0.18em] text-foreground uppercase">
            Plataforma
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li><Link to="/planos" className="hover:text-foreground transition-colors">Planos NinjaPlayer</Link></li>
            <li><Link to="/beneficios" className="hover:text-foreground transition-colors">Benefícios &amp; H265</Link></li>
            <li><Link to="/como-funciona" className="hover:text-foreground transition-colors">Como Funciona ({SITE_CODE})</Link></li>
            <li><Link to="/teste" className="hover:text-foreground transition-colors">Teste Grátis</Link></li>
            <li><Link to="/blog" className="hover:text-foreground transition-colors">Blog Técnico</Link></li>
            <li><Link to="/faq" className="hover:text-foreground transition-colors">Perguntas Frequentes</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-xs font-bold tracking-[0.18em] text-foreground uppercase">
            Institucional
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li><Link to="/contato" className="hover:text-foreground transition-colors">Contato &amp; Suporte</Link></li>
            <li><Link to="/politica-de-privacidade" className="hover:text-foreground transition-colors">Política de Privacidade</Link></li>
            <li><Link to="/termos-de-uso" className="hover:text-foreground transition-colors">Termos de Uso</Link></li>
            <li><a href="/rss.xml" className="hover:text-foreground transition-colors">Feed RSS</a></li>
            <li><a href="/sitemap.xml" className="hover:text-foreground transition-colors">Sitemap XML</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#26262E] bg-[#070709]">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-foreground sm:flex-row">
          <span>© {year} NinjaPlayer. Todos os direitos reservados.</span>
          <span>Compatível Ninja+ · Código Oficial {SITE_CODE} · Protocolos M3U, MAG, HLS, MPEGTS, RTMP</span>
        </div>
      </div>
    </footer>
  );
}
