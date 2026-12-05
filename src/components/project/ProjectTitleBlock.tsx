import { cx } from "@/lib/cx";

export type TitleBlockRow = { label: string; value: string };

type ProjectTitleBlockProps = {
  rows: TitleBlockRow[];
  className?: string;
  columns?: 1 | 2;
};

export function ProjectTitleBlock({ rows, className, columns = 1 }: ProjectTitleBlockProps) {
  return (
    <dl className={cx("grid bg-paper-2 tabular-nums", columns === 2 && "sm:grid-cols-2 sm:gap-x-grid", className)}>
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-5 gap-4 border-t border-rule py-3 first:border-t-0 sm:[&:nth-child(2)]:border-t-0">
          <dt className="col-span-2 text-small text-muted">{row.label}</dt>
          <dd className="col-span-3 text-small font-semibold text-ink">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
