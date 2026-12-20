"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, Copy, Link2, Share2 } from "lucide-react";
import { cx } from "@/lib/cx";

type ShareCopy = {
  shareHeading: string;
  shareNative: string;
  shareLinkedIn: string;
  shareX: string;
  shareWhatsApp: string;
  copyLink: string;
  copied: string;
};

type ShareControlsProps = {
  url: string;
  title: string;
  copy: ShareCopy;
  className?: string;
  compact?: boolean;
};

const noopSubscribe = () => () => {};

export function ShareControls({ url, title, copy, className, compact = false }: ShareControlsProps) {
  const [copied, setCopied] = useState(false);
  const canNativeShare = useSyncExternalStore(
    noopSubscribe,
    () => typeof navigator !== "undefined" && typeof navigator.share === "function",
    () => false,
  );

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const links = [
    {
      key: "linkedin",
      label: copy.shareLinkedIn,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      key: "x",
      label: copy.shareX,
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    },
    {
      key: "whatsapp",
      label: copy.shareWhatsApp,
      href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    },
  ];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleNativeShare = async () => {
    if (!canNativeShare) return;
    try {
      await navigator.share({ title, url });
    } catch {
      // User dismissed share sheet.
    }
  };

  const itemClass =
    "inline-flex min-h-11 items-center gap-2 rounded-control border border-border-strong px-4 text-small text-ink transition-colors duration-150 hover:border-ink";

  return (
    <div className={cx("flex flex-wrap items-center gap-2", className)}>
      {!compact && <span className="mr-2 text-small font-semibold text-ink">{copy.shareHeading}</span>}
      {canNativeShare && (
        <button type="button" onClick={handleNativeShare} className={itemClass}>
          <Share2 aria-hidden size={16} strokeWidth={1.5} />
          {copy.shareNative}
        </button>
      )}
      {links.map((item) => (
        <a key={item.key} href={item.href} target="_blank" rel="noopener noreferrer" className={itemClass}>
          <Link2 aria-hidden size={16} strokeWidth={1.5} />
          {item.label}
        </a>
      ))}
      <button type="button" onClick={handleCopy} className={itemClass} aria-live="polite">
        {copied ? (
          <>
            <Check aria-hidden size={16} strokeWidth={1.5} className="text-accent" />
            {copy.copied}
          </>
        ) : (
          <>
            <Copy aria-hidden size={16} strokeWidth={1.5} />
            {copy.copyLink}
          </>
        )}
      </button>
    </div>
  );
}
