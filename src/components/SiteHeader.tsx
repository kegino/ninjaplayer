import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, Copy, Menu, ShieldCheck, X } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { SITE_CODE } from "@/lib/seo";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/planos", label: "Planos" },
  { to: "/beneficios", label: "Benefícios" },
  { to: "/como-funciona", label: "Como Funciona" },
  { to: "/teste", label: "Teste Grátis" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Tactical Top Utility Bar */}
      <div className="border-b border-[#26262E] bg-[#0B0B0F] text-xs">
        <div className="container-page flex h-9 items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-muted-foreground truncate">
            <span className="inline-flex size-2 shrink-0 rounded-full bg-whatsapp animate-pulse" aria-hidden="true" />
            <span className="truncate">
              <strong className="text-foreground font-semibold">NinjaPlayer</strong> · Compatível{" "}
              <span className="text-accent font-medium">Ninja+</span> · Rede H265 Online
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopyCode}
            aria-label={`Copiar código oficial de ativação ${SITE_CODE}`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#26262E] bg-[#14141B] px-2.5 py-1 text-[11px] font-semibold text-foreground transition-colors hover:border-accent/60 hover:text-accent"
          >
            <ShieldCheck className="size-3.5 text-primary" aria-hidden="true" />
            <span className="hidden sm:inline text-muted-foreground">Código Oficial:</span>
            <span className="font-mono tracking-wider text-accent">{SITE_CODE}</span>
            {copied ? (
              <Check className="size-3 text-whatsapp" aria-hidden="true" />
            ) : (
              <Copy className="size-3 text-muted-foreground" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Main Tactical Navigation */}
      <div
        className={cn(
          "border-b transition-all duration-300",
          scrolled
            ? "border-[#26262E] bg-[#070709]/92 backdrop-blur-xl shadow-lg"
            : "border-[#26262E]/60 bg-[#070709]/75 backdrop-blur-md",
        )}
      >
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-2.5 font-display text-xl font-bold"
            aria-label="NinjaPlayer — Início"
          >
            <img
              src="/logo.webp"
              alt="Logo NinjaPlayer"
              width={36}
              height={36}
              className="size-9 rounded-md border border-[#26262E] object-cover transition-transform duration-200 hover:scale-105 drop-shadow-sm"
            />
            <span className="tracking-tight text-foreground">
              Ninja<span className="text-primary">Player</span>
            </span>
          </Link>

          <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-[#111116] hover:text-foreground"
                activeProps={{ className: "bg-[#111116] text-foreground border border-[#26262E]" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            <WhatsAppButton
              keyword="Teste Grátis NinjaPlayer"
              label="Testar"
              variant="whatsapp"
              size="sm"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinatura NinjaPlayer"
              label="Assinar Agora"
              variant="primary"
              size="sm"
            />
          </div>

          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            className="lg:hidden inline-flex size-10 items-center justify-center rounded-md border border-[#26262E] bg-[#111116] text-foreground hover:border-primary/50"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-b border-[#26262E] bg-[#070709]/98 backdrop-blur-xl">
          <nav aria-label="Menu móvel" className="container-page py-4 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-[#111116] hover:text-foreground"
                activeProps={{ className: "text-foreground bg-[#111116] border border-[#26262E]" }}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2 pt-3 border-t border-[#26262E]">
              <WhatsAppButton
                keyword="Teste Grátis NinjaPlayer"
                label="Fazer Teste"
                variant="whatsapp"
                size="sm"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinatura NinjaPlayer"
                label="Assinar Agora"
                variant="primary"
                size="sm"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
