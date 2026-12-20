import type { Metadata } from "next";
import Link from "next/link";
import { Sofia_Sans, Sofia_Sans_Condensed } from "next/font/google";
import tr from "@/i18n/dictionaries/tr";
import "./globals.css";

const sofiaSans = Sofia_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600"],
  variable: "--font-sofia-sans",
  display: "swap",
});

const sofiaSansCondensed = Sofia_Sans_Condensed({
  subsets: ["latin", "latin-ext"],
  weight: ["600"],
  variable: "--font-sofia-sans-condensed",
  display: "swap",
});

export const metadata: Metadata = {
  title: tr.notFound.metaTitle,
  description: tr.notFound.body,
};

export default function GlobalNotFound() {
  return (
    <html lang="tr" className={`${sofiaSans.variable} ${sofiaSansCondensed.variable}`}>
      <body className="flex min-h-dvh flex-col bg-paper text-ink">
        <main className="mx-auto flex w-full max-w-page flex-1 flex-col justify-center px-gutter py-section">
          <p className="font-display text-display font-semibold tracking-display text-ink tabular-nums">404</p>
          <h1 className="mt-4 max-w-head-1 font-display text-h1 font-semibold tracking-display text-ink">
            {tr.notFound.title}
          </h1>
          <p className="mt-6 max-w-measure text-lead text-ink-2">{tr.notFound.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/tr"
              className="inline-flex min-h-12 items-center justify-center rounded-control bg-accent px-6 text-small font-semibold text-paper transition-colors duration-150 hover:bg-accent-hover"
            >
              {tr.notFound.homeButton}
            </Link>
            <Link
              href="/tr/projeler"
              className="inline-flex min-h-12 items-center justify-center rounded-control border border-border-strong px-6 text-small font-semibold text-ink transition-colors duration-150 hover:border-ink"
            >
              {tr.notFound.projectsButton}
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
