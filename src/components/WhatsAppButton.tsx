import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";
import { rewriteAttendantUrl, useAttendant } from "@/lib/attendant";
import { cn } from "@/lib/utils";

interface Props {
  href?: string;
  keyword?: string;
  label: string;
  variant?: "primary" | "secondary" | "whatsapp" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-200 will-change-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants = {
  primary:
    "bg-primary text-primary-foreground border border-red-500/40 shadow-[0_10px_30px_-10px_rgba(220,38,38,0.6)] hover:bg-red-500",
  secondary:
    "bg-secondary text-secondary-foreground border border-[#26262E] hover:border-accent/50 hover:bg-[#1e1e28]",
  whatsapp:
    "bg-whatsapp text-whatsapp-foreground border border-emerald-400/40 shadow-[0_10px_30px_-10px_rgba(34,197,94,0.45)] hover:brightness-110",
  ghost:
    "text-foreground border border-[#26262E] bg-[#111116]/60 hover:border-primary/50 hover:bg-[#181820]",
};

const sizes = {
  sm: "px-3.5 py-2 text-xs sm:text-sm",
  md: "px-5 py-2.5 text-sm sm:text-base",
  lg: "px-6 py-3.5 text-sm sm:text-base",
};

export function WhatsAppButton({
  href,
  keyword = "NinjaPlayer",
  label,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
}: Props) {
  const attendant = useAttendant();
  const resolvedHref = rewriteAttendantUrl(href ?? whatsappUrl(keyword), attendant, undefined, keyword);
  return (
    <a
      href={resolvedHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? `${label} via WhatsApp`}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      <WhatsAppIcon className="size-4.5 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
