"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cx } from "@/lib/cx";

export type PortfolioProjectItem = {
  id: string;
  slug: string;
  href: string;
  title: string;
  categoryKey: string;
  categoryLabel: string;
  location: string;
  year: number | null;
  yearLabel: string;
  statusKey: string;
  statusLabel: string;
  description: string;
  imageSrc: StaticImageData;
  imageAlt: string;
  imageFocus?: string;
  frame: "wide" | "portrait" | "landscape";
  isPlaceholder: boolean;
};

type FilterOption = { key: string; label: string };

type PortfolioCopy = {
  filters: {
    heading: string;
    category: string;
    year: string;
    status: string;
    allCategories: string;
    allYears: string;
    allStatuses: string;
    reset: string;
    resultCount: string;
    empty: string;
  };
  loadMore: string;
  viewProject: string;
  showingAll: string;
  placeholderTag: string;
};

type ProjectPortfolioProps = {
  items: PortfolioProjectItem[];
  categories: FilterOption[];
  years: number[];
  statuses: FilterOption[];
  copy: PortfolioCopy;
  pageSize?: number;
};

/** Asymmetric editorial placements for the portfolio listing grid. */
const placements = [
  { item: "md:col-span-2 lg:col-span-8", frameClass: "aspect-wide", sizes: "(min-width: 64rem) 62vw, 100vw" },
  { item: "lg:col-span-4", frameClass: "aspect-portrait", sizes: "(min-width: 64rem) 30vw, (min-width: 48rem) 50vw, 100vw" },
  { item: "lg:col-span-5 lg:mt-8", frameClass: "aspect-landscape", sizes: "(min-width: 64rem) 40vw, (min-width: 48rem) 50vw, 100vw" },
  { item: "lg:col-span-7 lg:mt-8", frameClass: "aspect-wide", sizes: "(min-width: 64rem) 55vw, (min-width: 48rem) 50vw, 100vw" },
  { item: "lg:col-span-6 lg:mt-8", frameClass: "aspect-landscape", sizes: "(min-width: 64rem) 46vw, (min-width: 48rem) 50vw, 100vw" },
  { item: "lg:col-span-6 lg:mt-8", frameClass: "aspect-landscape", sizes: "(min-width: 64rem) 46vw, (min-width: 48rem) 50vw, 100vw" },
];

const selectClass =
  "min-h-12 w-full rounded-control border border-border-strong bg-paper-2 px-4 text-small text-ink transition-colors duration-150 hover:border-ink";

export function ProjectPortfolio({ items, categories, years, statuses, copy, pageSize = 4 }: ProjectPortfolioProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedYear, setSelectedYear] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [visibleCount, setVisibleCount] = useState(pageSize);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      if (selectedCategory !== "all" && item.categoryKey !== selectedCategory) return false;
      if (selectedYear !== "all" && String(item.year ?? "") !== selectedYear) return false;
      if (selectedStatus !== "all" && item.statusKey !== selectedStatus) return false;
      return true;
    });
  }, [items, selectedCategory, selectedYear, selectedStatus]);

  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = filtered.length > visibleCount;
  const hasActiveFilters = selectedCategory !== "all" || selectedYear !== "all" || selectedStatus !== "all";

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedYear("all");
    setSelectedStatus("all");
    setVisibleCount(pageSize);
  };

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value);
    setVisibleCount(pageSize);
  };

  return (
    <div>
      <search aria-label={copy.filters.heading} className="border-y border-rule py-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label={copy.filters.category}>
            <button
              type="button"
              onClick={() => handleCategoryChange("all")}
              aria-pressed={selectedCategory === "all"}
              className={cx(
                "inline-flex min-h-11 items-center rounded-control border px-4 text-small transition-colors duration-150",
                selectedCategory === "all"
                  ? "border-accent bg-accent font-semibold text-paper"
                  : "border-border-strong bg-transparent text-ink hover:border-ink",
              )}
            >
              {copy.filters.allCategories}
            </button>
            {categories.map((category) => {
              const active = selectedCategory === category.key;
              return (
                <button
                  key={category.key}
                  type="button"
                  onClick={() => handleCategoryChange(category.key)}
                  aria-pressed={active}
                  className={cx(
                    "inline-flex min-h-11 items-center rounded-control border px-4 text-small transition-colors duration-150",
                    active
                      ? "border-accent bg-accent font-semibold text-paper"
                      : "border-border-strong bg-transparent text-ink hover:border-ink",
                  )}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:flex lg:items-end">
            <label className="grid gap-1.5 lg:min-w-40">
              <span className="text-caption font-semibold text-ink">{copy.filters.year}</span>
              <select
                value={selectedYear}
                onChange={(event) => {
                  setSelectedYear(event.target.value);
                  setVisibleCount(pageSize);
                }}
                className={selectClass}
              >
                <option value="all">{copy.filters.allYears}</option>
                {years.map((year) => (
                  <option key={year} value={String(year)}>
                    {year}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-1.5 lg:min-w-44">
              <span className="text-caption font-semibold text-ink">{copy.filters.status}</span>
              <select
                value={selectedStatus}
                onChange={(event) => {
                  setSelectedStatus(event.target.value);
                  setVisibleCount(pageSize);
                }}
                className={selectClass}
              >
                <option value="all">{copy.filters.allStatuses}</option>
                {statuses.map((status) => (
                  <option key={status.key} value={status.key}>
                    {status.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-small text-muted">
          <p aria-live="polite" className="tabular-nums">
            {filtered.length} {copy.filters.resultCount}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="min-h-11 text-small font-semibold text-ink underline decoration-accent underline-offset-4 transition-colors duration-150 hover:text-accent"
            >
              {copy.filters.reset}
            </button>
          )}
        </div>
      </search>

      {filtered.length === 0 ? (
        <div className="mt-12 bg-paper-2 p-8 text-center">
          <p className="text-lead text-ink">{copy.filters.empty}</p>
          <div className="mt-6">
            <Button variant="secondary" onClick={resetFilters}>
              {copy.filters.reset}
            </Button>
          </div>
        </div>
      ) : (
        <>
          <ul className="mt-12 grid items-start gap-x-grid gap-y-14 md:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-y-16">
            {visibleItems.map((project, index) => {
              const placement = placements[index % placements.length];
              return (
                <li key={project.id} className={placement.item}>
                  <article aria-labelledby={`portfolio-${project.id}`} className="group flex h-full flex-col">
                    <Link href={project.href} className="block overflow-hidden bg-paper-2">
                      <div className={cx("relative overflow-hidden", placement.frameClass)}>
                        <Image
                          src={project.imageSrc}
                          alt={project.imageAlt}
                          fill
                          sizes={placement.sizes}
                          placeholder="blur"
                          loading={index < 2 ? "eager" : "lazy"}
                          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                          style={{ objectPosition: project.imageFocus }}
                        />
                      </div>
                    </Link>

                    <div className="mt-5 flex flex-1 flex-col">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-caption text-muted">
                        <span>{project.categoryLabel}</span>
                        <span className="tabular-nums">{project.yearLabel}</span>
                      </div>

                      <h2
                        id={`portfolio-${project.id}`}
                        className="mt-2 font-display text-h3 font-semibold tracking-display text-ink"
                      >
                        <Link
                          href={project.href}
                          className="underline decoration-transparent underline-offset-4 transition-colors duration-150 hover:decoration-accent"
                        >
                          {project.title}
                        </Link>
                      </h2>

                      <p className="mt-1 text-small text-muted">{project.location}</p>
                      <p className="mt-3 max-w-measure text-body text-ink-2">{project.description}</p>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-4">
                        <span className="text-caption text-muted">
                          {project.isPlaceholder ? copy.placeholderTag : project.statusLabel}
                        </span>
                        <Link
                          href={project.href}
                          className="inline-flex min-h-11 items-center gap-1.5 text-small font-semibold text-ink underline decoration-accent underline-offset-4 transition-colors duration-150 hover:text-accent"
                        >
                          {copy.viewProject}
                          <ArrowUpRight aria-hidden size={16} strokeWidth={1.5} />
                        </Link>
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>

          <div className="mt-14 flex flex-col items-start gap-4 border-t border-rule pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-small text-muted tabular-nums">
              {visibleItems.length} / {filtered.length} {copy.filters.resultCount}
            </p>
            {hasMore ? (
              <Button variant="secondary" onClick={() => setVisibleCount((count) => count + pageSize)}>
                {copy.loadMore}
              </Button>
            ) : (
              <p className="text-small text-muted">{copy.showingAll}</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
