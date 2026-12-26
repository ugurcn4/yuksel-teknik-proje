"use client";

import { useId } from "react";
import { cx } from "@/lib/cx";

type StudioRangeFieldProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  formatValue?: (value: number) => string;
  onChange: (value: number) => void;
  className?: string;
  dark?: boolean;
};

export function StudioRangeField({
  label,
  value,
  min,
  max,
  step,
  unit = "",
  formatValue,
  onChange,
  className,
  dark = false,
}: StudioRangeFieldProps) {
  const id = useId();
  const display = formatValue ? formatValue(value) : `${value}${unit ? ` ${unit}` : ""}`;

  return (
    <div className={cx("flex flex-col gap-1", className)}>
      <div className="flex items-baseline justify-between gap-2">
        <label
          htmlFor={id}
          className={cx("text-caption font-medium", dark ? "text-on-basalt" : "text-ink")}
        >
          {label}
        </label>
        <output
          htmlFor={id}
          className={cx(
            "text-caption font-semibold tabular-nums",
            dark ? "text-accent-on-dark" : "text-accent",
          )}
        >
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ accentColor: dark ? "#7FB89A" : "#2B6449" }}
        className="h-9 w-full cursor-pointer touch-manipulation bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      />
    </div>
  );
}
