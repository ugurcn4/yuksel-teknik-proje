import { MessageCircle, Phone } from "lucide-react";

type FloatingContactButtonsProps = {
  whatsappHref: string | null;
  whatsappLabel: string;
  phoneHref: string | null;
  phoneDisplay: string | null;
  phoneLabel: string;
};

export function FloatingContactButtons({
  whatsappHref,
  whatsappLabel,
  phoneHref,
  phoneDisplay,
  phoneLabel,
}: FloatingContactButtonsProps) {
  if (!whatsappHref && !phoneHref) return null;

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-stretch gap-2 sm:right-6 sm:bottom-6">
      {phoneHref && (
        <a
          href={phoneHref}
          aria-label={phoneDisplay ? `${phoneLabel}: ${phoneDisplay}` : phoneLabel}
          className="on-basalt inline-flex min-h-12 items-center gap-2.5 rounded-control border border-ink-2 bg-basalt px-4 py-3 text-small font-semibold text-on-basalt shadow-overlay transition-colors duration-150 hover:bg-ink"
        >
          <Phone aria-hidden size={20} strokeWidth={1.75} className="shrink-0" />
          <span>{phoneLabel}</span>
        </a>
      )}
      {whatsappHref && (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={whatsappLabel}
          className="inline-flex min-h-12 items-center gap-2.5 rounded-control bg-accent px-4 py-3 text-small font-semibold text-paper shadow-overlay transition-colors duration-150 hover:bg-accent-hover"
        >
          <MessageCircle aria-hidden size={20} strokeWidth={1.75} className="shrink-0" />
          <span>{whatsappLabel}</span>
        </a>
      )}
    </div>
  );
}
