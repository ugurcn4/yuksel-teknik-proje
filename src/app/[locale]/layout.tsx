import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Sofia_Sans, Sofia_Sans_Condensed } from "next/font/google";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { siteUrl } from "@/lib/site";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingContactButtons } from "@/components/layout/WhatsAppButton";
import { contactConfig, getWhatsAppHref } from "@/lib/site";
import "../globals.css";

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
  metadataBase: new URL(siteUrl),
};

export const viewport: Viewport = {
  themeColor: "#F1F1EE",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  return (
    <html lang={locale} className={`${sofiaSans.variable} ${sofiaSansCondensed.variable} overflow-x-clip`}>
      <body className="flex min-h-dvh flex-col overflow-x-clip bg-paper text-ink">
        <a
          href="#main"
          className="fixed top-3 left-3 z-50 -translate-y-24 rounded-control bg-ink px-4 py-3 text-small font-semibold text-paper focus-visible:translate-y-0"
        >
          {dict.skipLink}
        </a>
        <SiteHeader locale={locale} dict={dict} />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <SiteFooter locale={locale} dict={dict} />
        <FloatingContactButtons
          whatsappHref={getWhatsAppHref(dict.contact.whatsappPrefill)}
          whatsappLabel={dict.contact.whatsappCta}
          phoneHref={contactConfig.phoneHref}
          phoneDisplay={contactConfig.phoneDisplay}
          phoneLabel={dict.contact.phoneCta}
        />
      </body>
    </html>
  );
}
