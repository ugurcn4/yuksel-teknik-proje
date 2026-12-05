import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cx } from "@/lib/cx";

export function TextLink({ className, ...props }: ComponentPropsWithoutRef<typeof Link>) {
  return (
    <Link
      className={cx(
        "underline decoration-accent decoration-1 underline-offset-4 transition-[text-decoration-thickness] duration-150 hover:decoration-2",
        className,
      )}
      {...props}
    />
  );
}
