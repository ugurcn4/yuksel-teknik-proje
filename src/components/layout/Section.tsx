import type { ComponentPropsWithoutRef } from "react";
import { cx } from "@/lib/cx";

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  labelledBy: string;
  tone?: "paper" | "paper-2" | "basalt";
};

const tones = {
  paper: "bg-paper text-ink",
  "paper-2": "bg-paper-2 text-ink",
  basalt: "on-basalt bg-basalt text-on-basalt",
};

export function Section({ labelledBy, tone = "paper", className, ...props }: SectionProps) {
  return <section aria-labelledby={labelledBy} className={cx("py-section", tones[tone], className)} {...props} />;
}
