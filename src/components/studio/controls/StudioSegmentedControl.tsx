"use client";

import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

export type SegmentedOption<T extends string> = {
  value: T;
  label: string;
  icon?: ReactNode;
};

type StudioSegmentedControlProps<T extends string> = {
  ariaLabel: string;
  value: T;
  options: SegmentedOption<T>[];
  onChange: (value: T) => void;
  dark?: boolean;
  size?: "sm" | "md";
  className?: string;
};

export function StudioSegmentedControl<T extends string>({
  ariaLabel,
  value,
  options,
  onChange,
  dark = false,
  size = "md",
  className,
}: StudioSegmentedControlProps<T>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cx(
        "inline-flex flex-wrap gap-1 rounded-control border p-1",
        dark ? "border-on-basalt-muted/30 bg-basalt" : "border-rule bg-paper-2",
        className,
      )}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            className={cx(
              "inline-flex items-center justify-center gap-1.5 rounded-control px-3 font-medium transition-colors duration-150",
              size === "sm" ? "min-h-9 text-caption" : "min-h-11 text-small sm:min-h-10",
              active
                ? dark
                  ? "bg-accent text-paper"
                  : "bg-accent text-paper"
                : dark
                  ? "text-on-basalt-muted hover:bg-on-basalt/10 hover:text-on-basalt"
                  : "text-ink-2 hover:bg-paper hover:text-ink",
            )}
          >
            {opt.icon}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
