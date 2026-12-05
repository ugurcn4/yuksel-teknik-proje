"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { cx } from "@/lib/cx";

export type SectorListItem = {
  key: string;
  name: string;
  work: string;
  src: StaticImageData;
  alt: string;
  focus?: string;
};

type SectorListProps = { items: SectorListItem[]; previewLabel: string };

export function SectorList({ items, previewLabel }: SectorListProps) {
  const [active, setActive] = useState(items[0]?.key);

  return (
    <div className="grid gap-x-grid lg:grid-cols-12">
      <ul className="border-t border-rule lg:col-span-6">
        {items.map((item) => {
          const isActive = item.key === active;
          return (
            <li
              key={item.key}
              onMouseEnter={() => setActive(item.key)}
              className="grid grid-cols-4 items-center gap-x-grid border-b border-rule py-5 lg:block lg:py-0"
            >
              <div className="relative col-span-1 aspect-landscape overflow-hidden bg-paper-2 lg:hidden">
                <Image
                  src={item.src}
                  alt=""
                  fill
                  sizes="25vw"
                  placeholder="blur"
                  className="object-cover"
                  style={{ objectPosition: item.focus }}
                />
              </div>
              <div className="col-span-3">
                <h3 className="font-display text-h3 font-semibold tracking-display text-ink">
                  <span className="lg:hidden">{item.name}</span>
                  <button
                    type="button"
                    onFocus={() => setActive(item.key)}
                    onClick={() => setActive(item.key)}
                    aria-pressed={isActive}
                    className="hidden w-full items-center gap-4 pt-5 text-left lg:flex"
                  >
                    <span
                      aria-hidden
                      className={cx(
                        "block h-0.5 w-6 shrink-0 origin-left bg-accent transition-transform duration-200 ease-out",
                        isActive ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                    <span className={cx("transition-colors duration-200", isActive ? "text-ink" : "text-ink-2")}>
                      {item.name}
                    </span>
                  </button>
                </h3>
                <p className="mt-1 text-small text-muted lg:pb-5 lg:pl-10">{item.work}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="hidden lg:col-span-5 lg:col-start-8 lg:block">
        <figure aria-label={previewLabel} className="sticky top-28 aspect-portrait overflow-hidden bg-paper-2">
          {items.map((item) => (
            <Image
              key={item.key}
              src={item.src}
              alt={item.key === active ? item.alt : ""}
              aria-hidden={item.key !== active}
              fill
              sizes="(min-width: 64rem) 38vw, 0px"
              placeholder="blur"
              className={cx(
                "object-cover transition-opacity duration-200 ease-out",
                item.key === active ? "opacity-100" : "opacity-0",
              )}
              style={{ objectPosition: item.focus }}
            />
          ))}
        </figure>
      </div>
    </div>
  );
}
