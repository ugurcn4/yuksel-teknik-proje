import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { photos } from "@/content/media";
import { buildAlternates, getRobotsMeta } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { ProjectCategories } from "@/components/sections/ProjectCategories";
import { Capabilities } from "@/components/sections/Capabilities";
import { Principles } from "@/components/sections/Principles";
import { Experience } from "@/components/sections/Experience";
import { ReferencesAndDocs } from "@/components/sections/ReferencesAndDocs";
import { Inquiry } from "@/components/sections/Inquiry";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  const hero = photos.atakoy4;

  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: buildAlternates(locale),
    openGraph: {
      type: "website",
      locale: locale === "tr" ? "tr_TR" : "en_GB",
      url: `/${locale}`,
      title: dict.meta.title,
      description: dict.meta.description,
      siteName: dict.brand.wordmark,
      images: [{ url: hero.src.src, width: hero.src.width, height: hero.src.height, alt: hero.alt[locale] }],
    },
    robots: getRobotsMeta(),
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
      <Principles locale={locale} dict={dict} />
      <Experience dict={dict} />
      <ReferencesAndDocs locale={locale} dict={dict} />
      <Inquiry locale={locale} dict={dict} />
    </>
  );
}
