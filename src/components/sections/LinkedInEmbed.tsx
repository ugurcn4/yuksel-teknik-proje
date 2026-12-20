"use client";

import Script from "next/script";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/config";

type LinkedInEmbedProps = {
  locale: Locale;
  name: string;
  title: string;
  vanity: string;
  profileUrl: string;
  note: string;
  openLabel: string;
};

/**
 * Official LinkedIn Profile Badge embed paired with a permanent editorial fallback card.
 * If ad-blockers, CSP, or LinkedIn itself blocks the badge script, visitors still get
 * a crisp, accessible link to the verified LinkedIn profile.
 */
export function LinkedInEmbed({
  locale,
  name,
  title,
  vanity,
  profileUrl,
  note,
  openLabel,
}: LinkedInEmbedProps) {
  const dataLocale = locale === "tr" ? "tr_TR" : "en_US";

  return (
    <div className="space-y-6 bg-paper-2 p-6 sm:p-8">
      <Script src="https://platform.linkedin.com/badges/js/profile.js" strategy="lazyOnload" />

      <div
        className="badge-base LI-profile-badge min-h-40"
        data-locale={dataLocale}
        data-size="large"
        data-theme="light"
        data-type="HORIZONTAL"
        data-vanity={vanity}
        data-version="v1"
      >
        <div className="border-b border-rule pb-5">
          <p className="font-display text-h3 font-semibold tracking-display text-ink">{name}</p>
          <p className="mt-1 text-small text-ink-2">{title}</p>
          <p className="mt-4 max-w-measure text-small text-muted">{note}</p>
        </div>
      </div>

      <a
        href={profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 items-center gap-2 rounded-control bg-accent px-6 text-small font-semibold text-paper transition-colors duration-150 hover:bg-accent-hover"
      >
        {openLabel}
        <ArrowUpRight aria-hidden size={18} strokeWidth={1.5} />
      </a>
    </div>
  );
}
