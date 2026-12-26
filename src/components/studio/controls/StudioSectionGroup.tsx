import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type StudioSectionGroupProps = {
  title: string;
  children: ReactNode;
  className?: string;
};

export function StudioSectionGroup({ title, children, className }: StudioSectionGroupProps) {
  return (
    <div className={cx("flex flex-col gap-3 border-t border-rule pt-4 first:border-t-0 first:pt-0", className)}>
      <h3 className="font-sans text-caption font-semibold uppercase tracking-wider text-muted">{title}</h3>
      {children}
    </div>
  );
}
