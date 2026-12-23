import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getLocalizedBlogField, getPublishedBlogBySlug } from "@/lib/blog";
import { siteUrl } from "@/lib/site";
import { Container } from "@/components/layout/Container";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Heading } from "@/components/ui/Heading";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const post = await getPublishedBlogBySlug(slug);
  if (!post) return {};

  const title = getLocalizedBlogField(post, "seo_title", locale) || getLocalizedBlogField(post, "title", locale);
  const description =
    getLocalizedBlogField(post, "seo_description", locale) || getLocalizedBlogField(post, "excerpt", locale);

  return {
    title,
    description,
    alternates: {
      canonical: `${siteUrl}/${locale}/blog/${post.slug}`,
      languages: Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}/blog/${post.slug}`])),
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/${locale}/blog/${post.slug}`,
      type: "article",
      publishedTime: post.published_at ?? undefined,
      modifiedTime: post.updated_at,
      authors: [post.author_name],
      images: post.cover_image_url ? [{ url: post.cover_image_url, alt: title }] : undefined,
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const post = await getPublishedBlogBySlug(slug);
  if (!post) notFound();

  const dict = await getDictionary(locale);
  const title = getLocalizedBlogField(post, "title", locale);
  const excerpt = getLocalizedBlogField(post, "excerpt", locale);
  const content = getLocalizedBlogField(post, "content", locale);
  const dateStr = post.published_at
    ? new Date(post.published_at).toLocaleDateString(locale === "tr" ? "tr-TR" : "en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: excerpt,
    image: post.cover_image_url ? [post.cover_image_url] : undefined,
    datePublished: post.published_at ?? post.created_at,
    dateModified: post.updated_at,
    author: {
      "@type": "Person",
      name: post.author_name,
    },
    mainEntityOfPage: `${siteUrl}/${locale}/blog/${post.slug}`,
  };

  return (
    <main className="py-12 lg:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Container>
        <Breadcrumb
          label={dict.breadcrumb.label}
          items={[
            { label: dict.breadcrumb.home, href: `/${locale}` },
            { label: "Blog", href: `/${locale}/blog` },
            { label: title, href: `/${locale}/blog/${post.slug}` },
          ]}
        />

        <article className="mx-auto mt-8 max-w-3xl">
          <header>
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-wider text-ink-muted">
              <span>{post.category}</span>
              {dateStr ? (
                <>
                  <span>•</span>
                  <time dateTime={post.published_at ?? undefined}>{dateStr}</time>
                </>
              ) : null}
              <span>•</span>
              <span>{post.author_name}</span>
            </div>

            <Heading level={1} size="h1" className="mt-4">
              {title}
            </Heading>

            {excerpt ? <p className="mt-4 text-lead text-ink-muted">{excerpt}</p> : null}
          </header>

          {post.cover_image_url ? (
            <div className="mt-8 overflow-hidden border border-hairline bg-basalt">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={post.cover_image_url} alt={title} className="max-h-[32rem] w-full object-cover" />
            </div>
          ) : null}

          {post.video_url ? (
            <div className="mt-8 overflow-hidden border border-hairline bg-basalt">
              <video src={post.video_url} controls playsInline preload="metadata" className="w-full" />
            </div>
          ) : null}

          <div className="mt-10 space-y-5 text-body leading-relaxed text-ink">
            {content
              .split(/\n{2,}/)
              .map((paragraph) => paragraph.trim())
              .filter(Boolean)
              .map((paragraph, idx) => (
                <p key={idx} className="whitespace-pre-line">
                  {paragraph}
                </p>
              ))}
          </div>

          <footer className="mt-12 border-t border-hairline pt-6">
            <Link href={`/${locale}/blog`} className="text-small font-medium text-ink hover:underline">
              ← {locale === "tr" ? "Tüm blog yazılarına dön" : "Back to all blog posts"}
            </Link>
          </footer>
        </article>
      </Container>
    </main>
  );
}
