import type { ComponentPropsWithoutRef } from "react";
import { cx } from "@/lib/cx";

type Level = 1 | 2 | 3;
type Size = "display" | "h1" | "h2" | "h3";

type HeadingProps = ComponentPropsWithoutRef<"h2"> & {
  level: Level;
  size?: Size;
};

const sizes: Record<Size, string> = {
  display: "text-display max-w-head-display",
  h1: "text-h1 max-w-head-1",
  h2: "text-h2 max-w-head-2",
  h3: "text-h3 max-w-head-3",
};

export function Heading({ level, size, className, ...props }: HeadingProps) {
  const Tag = `h${level}` as const;
  const resolved = size ?? (`h${level}` as Size);
  return <Tag className={cx("font-display font-semibold tracking-display text-current", sizes[resolved], className)} {...props} />;
}
