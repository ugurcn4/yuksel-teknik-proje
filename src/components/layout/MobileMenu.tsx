"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, MessageCircle, X } from "lucide-react";
import type { NavItem } from "./nav";

type MobileMenuProps = {
  items: NavItem[];
  navLabel: string;
  openLabel: string;
  closeLabel: string;
  ctaLabel?: string;
  ctaHref?: string;
  whatsappHref?: string | null;
  whatsappLabel?: string;
  footer?: ReactNode;
};

const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const noopSubscribe = () => () => {};

export function MobileMenu({
  items,
  navLabel,
  openLabel,
  closeLabel,
  ctaLabel,
  ctaHref,
  whatsappHref,
  whatsappLabel,
  footer,
}: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel?.querySelector<HTMLElement>(focusableSelector)?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const focusable = Array.from(panel.querySelectorAll<HTMLElement>(focusableSelector));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 64rem)");
    const onChange = () => media.matches && setOpen(false);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={openLabel}
        className="inline-flex size-11 items-center justify-center rounded-control text-ink transition-colors duration-150 hover:bg-paper-2 lg:hidden"
      >
        <Menu aria-hidden size={22} strokeWidth={1.5} />
      </button>
      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                ref={panelRef}
                role="dialog"
                aria-modal="true"
                aria-label={navLabel}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
                animate={{ opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.25, ease: [0.23, 1, 0.32, 1] } }}
                exit={{ opacity: 0, transition: { duration: reduceMotion ? 0 : 0.18, ease: [0.23, 1, 0.32, 1] } }}
                className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-paper px-gutter lg:hidden"
              >
                <div className="flex h-header shrink-0 items-center justify-end">
                  <button
                    type="button"
                    onClick={close}
                    aria-label={closeLabel}
                    className="inline-flex size-11 items-center justify-center rounded-control text-ink transition-colors duration-150 hover:bg-paper-2"
                  >
                    <X aria-hidden size={22} strokeWidth={1.5} />
                  </button>
                </div>
                <nav aria-label={navLabel} className="flex-1 pt-6">
                  <ul className="border-t border-rule">
                    {items.map((item) => (
                      <li key={item.href} className="border-b border-rule">
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="flex min-h-16 items-center font-display text-h2 font-semibold tracking-display text-ink"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {(ctaHref && ctaLabel) || (whatsappHref && whatsappLabel) ? (
                    <div className="mt-8 flex flex-col gap-3">
                      {ctaHref && ctaLabel && (
                        <Link
                          href={ctaHref}
                          onClick={() => setOpen(false)}
                          className="inline-flex min-h-12 items-center justify-center rounded-control bg-accent px-6 text-small font-semibold text-paper transition-colors duration-150 hover:bg-accent-hover"
                        >
                          {ctaLabel}
                        </Link>
                      )}
                      {whatsappHref && whatsappLabel && (
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-control border border-border-strong px-6 text-small font-semibold text-ink transition-colors duration-150 hover:border-ink"
                        >
                          <MessageCircle aria-hidden size={18} strokeWidth={1.5} />
                          {whatsappLabel}
                        </a>
                      )}
                    </div>
                  ) : null}
                </nav>
                {footer && <div className="py-8">{footer}</div>}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
