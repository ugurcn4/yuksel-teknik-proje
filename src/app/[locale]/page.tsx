import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { photos } from "@/content/media";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { ProjectCategories } from "@/components/sections/ProjectCategories";
import { Capabilities } from "@/components/sections/Capabilities";
import { Experience } from "@/components/sections/Experience";
import { Inquiry } from "@/components/sections/Inquiry";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  const hero = photos.viaductPiers;

  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}`])), "x-default": "/tr" },
    },
    openGraph: {
      type: "website",
      locale: locale === "tr" ? "tr_TR" : "en_GB",
      url: `/${locale}`,
      title: dict.meta.title,
      description: dict.meta.description,
      siteName: dict.brand.wordmark,
      images: [{ url: hero.src.src, width: hero.src.width, height: hero.src.height, alt: hero.alt[locale] }],
    },
    robots: { index: false, follow: false },
  };
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  return (
    <>
      <Hero locale={locale} dict={dict} />
      <Intro locale={locale} dict={dict} />
      <FeaturedProjects locale={locale} dict={dict} />
      <ProjectCategories locale={locale} dict={dict} />
      <Capabilities locale={locale} dict={dict} />
      <Experience dict={dict} />
      <Inquiry locale={locale} dict={dict} />
    </>
  );
}
