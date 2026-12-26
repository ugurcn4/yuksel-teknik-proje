"use client";

import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type StudioOptionChipProps = {
  label: string;
  active: boolean;
  onClick: () => void;
  swatchHex?: string;
  icon?: ReactNode;
  badge?: string;
  className?: string;
};

export function StudioOptionChip({
  label,
  active,
  onClick,
  swatchHex,
  icon,
  badge,
  className,
}: StudioOptionChipProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cx(
        "inline-flex min-h-11 items-center gap-2 rounded-control border px-3 text-left text-caption font-medium transition-colors duration-150 sm:min-h-10",
        active
          ? "border-accent bg-accent/10 text-ink ring-1 ring-accent"
          : "border-rule bg-paper text-ink-2 hover:border-border-strong hover:text-ink",
        className,
      )}
    >
      {swatchHex && (
        <span
          aria-hidden
          className="h-4 w-4 shrink-0 rounded-full border border-ink/20"
          style={{ backgroundColor: swatchHex }}
        />
      )}
      {icon}
      <span className="truncate">{label}</span>
      {badge && (
        <span className="ml-auto rounded-control bg-paper-2 px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-accent">
          {badge}
        </span>
      )}
    </button>
  );
}
