"use client";

import { useEffect, useRef, useState } from "react";

type FieldHelpProps = {
  title: string;
  description: string;
  example?: string;
};

export function FieldHelp({ title, description, example }: FieldHelpProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [open]);

  return (
    <div ref={containerRef} className="relative inline-block align-middle">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={`${title} hakkında bilgi`}
        aria-expanded={open}
        className="ml-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full border border-ink-muted/50 text-[10px] font-bold text-ink-muted transition-colors hover:border-ink hover:bg-basalt hover:text-on-basalt"
      >
        ?
      </button>

      {open ? (
        <div
          role="dialog"
          aria-label={title}
          className="absolute left-0 top-6 z-50 w-72 border border-hairline bg-paper p-3.5 text-left shadow-lg sm:w-80"
        >
          <div className="flex items-start justify-between gap-2">
            <p className="text-xs font-semibold text-ink">{title}</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-xs text-ink-muted hover:text-ink"
              aria-label="Kapat"
            >
              ✕
            </button>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{description}</p>
          {example ? (
            <p className="mt-2 border-t border-hairline pt-2 text-[11px] text-ink">
              <span className="font-semibold">Örnek:</span> {example}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
