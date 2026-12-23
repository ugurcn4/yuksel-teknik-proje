import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getLocalizedBlogField, getPublishedBlogs } from "@/lib/blog";
import { siteUrl } from "@/lib/site";
import { Container } from "@/components/layout/Container";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Heading } from "@/components/ui/Heading";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const title = locale === "tr" ? "Blog — Mühendislik ve Saha Notları" : "Blog — Engineering & Field Notes";
  const description =
    locale === "tr"
      ? "Mühendislik, yapı tasarımı, zemin etütleri ve şantiye süreçleri hakkında güncel teknik yazılar."
      : "Technical articles on structural engineering, geotechnical studies, and construction processes.";

  return {
    title,
    description,
    alternates: {
      canonical: `${siteUrl}/${locale}/blog`,
      languages: Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}/blog`])),
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/${locale}/blog`,
      type: "website",
    },
  };
}

export default async function BlogListPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);
  const posts = await getPublishedBlogs();

  const pageTitle = locale === "tr" ? "Blog" : "Blog";
  const pageLead =
    locale === "tr"
      ? "Mühendislik yaklaşımımız, saha deneyimlerimiz ve sektörel teknik notlar."
      : "Our engineering approach, field experiences, and technical notes.";
  const emptyText =
    locale === "tr" ? "Henüz yayınlanmış bir blog yazısı bulunmuyor." : "No published blog posts yet.";
  const readMore = locale === "tr" ? "Devamını oku" : "Read more";

  return (
    <main className="py-12 lg:py-16">
      <Container>
        <Breadcrumb
          label={dict.breadcrumb.label}
          items={[
            { label: dict.breadcrumb.home, href: `/${locale}` },
            { label: pageTitle, href: `/${locale}/blog` },
          ]}
        />

        <header className="mt-6 max-w-2xl">
          <Heading level={1} size="h1">
            {pageTitle}
          </Heading>
          <p className="mt-4 text-lead text-ink-muted">{pageLead}</p>
        </header>

        {posts.length === 0 ? (
          <div className="mt-12 border border-hairline bg-paper-2 p-8 text-ink-muted">{emptyText}</div>
        ) : (
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => {
              const title = getLocalizedBlogField(post, "title", locale);
              const excerpt = getLocalizedBlogField(post, "excerpt", locale);
              const dateStr = post.published_at
                ? new Date(post.published_at).toLocaleDateString(locale === "tr" ? "tr-TR" : "en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })
                : "";

              return (
                <article
                  key={post.id}
                  className="group flex flex-col border border-hairline bg-paper-2 transition-colors hover:border-ink-muted"
                >
                  {post.cover_image_url ? (
                    <Link href={`/${locale}/blog/${post.slug}`} className="block aspect-[16/10] overflow-hidden bg-basalt">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={post.cover_image_url}
                        alt={title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </Link>
                  ) : post.video_url ? (
                    <div className="aspect-[16/10] overflow-hidden bg-basalt">
                      <video
                        src={post.video_url}
                        controls
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : null}

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-wider text-ink-muted">
                      <span>{post.category}</span>
                      {dateStr ? <time dateTime={post.published_at ?? undefined}>{dateStr}</time> : null}
                    </div>

                    <h2 className="mt-3 font-display text-h3 font-semibold tracking-display text-ink">
                      <Link href={`/${locale}/blog/${post.slug}`} className="hover:underline">
                        {title}
                      </Link>
                    </h2>

                    {excerpt ? <p className="mt-3 flex-1 text-small text-ink-muted line-clamp-3">{excerpt}</p> : null}

                    <div className="mt-5 pt-4 border-t border-hairline">
                      <Link
                        href={`/${locale}/blog/${post.slug}`}
                        className="text-small font-medium text-ink hover:underline"
                      >
                        {readMore} →
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </Container>
    </main>
  );
}
