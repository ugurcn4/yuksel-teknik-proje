import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cx } from "@/lib/cx";

export type BreadcrumbItem = {
  label: string;
  href: string;
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
  label: string;
  className?: string;
};

export function Breadcrumb({ items, label, className }: BreadcrumbProps) {
  return (
    <nav aria-label={label} className={cx("text-small", className)}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;
          return (
            <li key={item.href} className="inline-flex items-center gap-2">
              {index > 0 && <ChevronRight aria-hidden size={14} strokeWidth={1.5} className="shrink-0 text-muted" />}
              <Link
                href={item.href}
                aria-current={isCurrent ? "page" : undefined}
                className={cx(
                  "underline decoration-transparent underline-offset-4 transition-colors duration-150",
                  isCurrent
                    ? "font-semibold text-ink hover:decoration-accent"
                    : "text-muted hover:text-ink hover:decoration-accent",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
