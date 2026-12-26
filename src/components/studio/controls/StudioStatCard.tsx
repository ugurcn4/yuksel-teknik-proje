import { cx } from "@/lib/cx";

type StudioStatCardProps = {
  label: string;
  value: string;
  hint?: string;
  highlight?: boolean;
  className?: string;
};

export function StudioStatCard({ label, value, hint, highlight = false, className }: StudioStatCardProps) {
  return (
    <div
      className={cx(
        "flex flex-col justify-between gap-1 rounded-control border px-4 py-3",
        highlight ? "border-accent bg-paper-2" : "border-rule bg-paper",
        className,
      )}
    >
      <span className="text-caption font-medium text-muted">{label}</span>
      <span className="font-display text-h3 font-semibold leading-none tabular-nums text-ink">{value}</span>
      {hint && <span className="text-caption text-ink-2">{hint}</span>}
    </div>
  );
}
