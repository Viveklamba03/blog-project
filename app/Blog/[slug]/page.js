// app/Blog/[slug]/page.js — Server Component

import { getBlogBySlug, getBlogs } from "@/lib/api";
import Link from "next/link";
import { notFound } from "next/navigation";
import NewsletterCard from "@/Components/NewsletterCard";
import ShareButton from "@/Components/ShareButton";
import ViewTracker from "@/Components/ViewTracker";
import { AuthorAvatar, RailHeader } from "@/Components/Stories";
import { ArrowLeftIcon } from "@/Components/Icons";
import { articleHref, metaLine, readTimeLabel } from "@/lib/format";
import {
  organizationId,
  serializeJsonLd,
  siteName,
  siteUrl,
  toIsoDate,
  websiteId,
} from "@/lib/site";
import { sanitizeArticleHtml } from "@/lib/article-content";

export async function generateMetadata({ params }) {
  try {
    const { slug } = await params;
    const result = await getBlogBySlug(slug);
    if (!result?.data) {
      return {
        title: "Article not found",
        robots: { index: false, follow: false },
      };
    }

    const blog = result.data;
    const canonicalUrl = `${siteUrl}/Blog/${encodeURIComponent(blog.slug || slug)}`;
    const description = blog.seoDescription || blog.excerpt || `Read ${blog.title} on ${siteName}.`;
    const title = blog.seoTitle || blog.title;
    const imageUrl = blog.coverImage || "/opengraph-image";
    const image = [{ url: imageUrl, alt: blog.coverImageAlt || blog.title }];
    const tags = Array.isArray(blog.tags) ? blog.tags : [];

    return {
      title,
      description,
      keywords: [blog.category, blog.subcategory, ...tags].filter(Boolean),
      alternates: { canonical: canonicalUrl },
      robots: blog.noIndex ? { index: false, follow: true } : undefined,
      openGraph: {
        type: "article",
        url: canonicalUrl,
        siteName,
        locale: "en_IN",
        title,
        description,
        publishedTime: blog.createdAt,
        modifiedTime: blog.updatedAt || blog.createdAt,
        authors: blog.author ? [blog.author] : undefined,
        section: [blog.category, blog.subcategory].filter(Boolean).join(" / "),
        tags,
        images: image,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [imageUrl],
      },
    };
  } catch (error) {
    console.error("Failed to generate article metadata:", error.message);
    return {
      title: "Article not found",
      robots: { index: false, follow: false },
    };
  }
}

function renderContent(content) {
  if (/<\/?[a-z][\s\S]*?>/i.test(content)) {
    return sanitizeArticleHtml(content);
  }

  const lines = content.trim().split("\n");
  const html = [];
  let inList = false;
  const escapeHtml = (value) =>
    value.replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[character]);
  for (const raw of lines) {
    const line = raw.trim();
    if (line.startsWith("## ")) {
      if (inList) { html.push("</ul>"); inList = false; }
      html.push(`<h2>${escapeHtml(line.slice(3))}</h2>`);
    } else if (line.startsWith("### ")) {
      if (inList) { html.push("</ul>"); inList = false; }
      html.push(`<h3>${escapeHtml(line.slice(4))}</h3>`);
    } else if (line.startsWith("- ")) {
      if (!inList) { html.push("<ul>"); inList = true; }
      html.push(`<li>${escapeHtml(line.slice(2))}</li>`);
    } else if (line === "") {
      if (inList) { html.push("</ul>"); inList = false; }
      html.push("<br/>");
    } else {
      if (inList) { html.push("</ul>"); inList = false; }
      html.push(`<p>${escapeHtml(line)}</p>`);
    }
  }
  if (inList) html.push("</ul>");
  return html.join("\n");
}

export default async function BlogDetailPage({ params }) {
  let blog = null;
  let related = [];

  try {
     const { slug } = await params;
    const result = await getBlogBySlug(slug);
    blog = result?.data;
  } catch (err) { console.error(err.message); }

  if (!blog) notFound();

  const articleUrl = `${siteUrl}/Blog/${encodeURIComponent(blog.slug)}`;
  const categorySlug = blog.categorySlug || String(blog.category || "").toLowerCase().trim().replace(/\s+/g, "-");
  const subcategorySlug = blog.subcategorySlug || String(blog.subcategory || "").toLowerCase().trim().replace(/\s+/g, "-");
  const categoryPath = categorySlug ? `/category/${encodeURIComponent(categorySlug)}` : null;
  const subcategoryPath = categoryPath && subcategorySlug
    ? `${categoryPath}/${encodeURIComponent(subcategorySlug)}`
    : null;
  const publishedDate = toIsoDate(blog.createdAt);
  const modifiedDate = toIsoDate(blog.updatedAt || blog.createdAt);
  const articleStructuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${articleUrl}#article`,
    url: articleUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    headline: blog.title,
    description: blog.excerpt || `Read ${blog.title} on ${siteName}.`,
    image: blog.coverImage ? [blog.coverImage] : undefined,
    ...(publishedDate ? { datePublished: publishedDate } : {}),
    ...(modifiedDate ? { dateModified: modifiedDate } : {}),
    author: blog.author
      ? { "@type": "Person", name: blog.author }
      : { "@id": organizationId },
    publisher: { "@id": organizationId },
    isPartOf: { "@id": websiteId },
    ...(blog.category ? { articleSection: blog.category } : {}),
    keywords: [blog.category, blog.subcategory, ...(Array.isArray(blog.tags) ? blog.tags : [])].filter(Boolean),
    inLanguage: "en-IN",
  };

  const breadcrumbItems = [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
  ];
  if (blog.category && categoryPath) {
    breadcrumbItems.push({
      "@type": "ListItem",
      position: breadcrumbItems.length + 1,
      name: blog.category,
      item: `${siteUrl}${categoryPath}`,
    });
  }
  if (blog.subcategory && subcategoryPath) {
    breadcrumbItems.push({
      "@type": "ListItem",
      position: breadcrumbItems.length + 1,
      name: blog.subcategory,
      item: `${siteUrl}${subcategoryPath}`,
    });
  }
  breadcrumbItems.push({
    "@type": "ListItem",
    position: breadcrumbItems.length + 1,
    name: blog.title,
    item: articleUrl,
  });
  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems,
  };

  try {
    const result = await getBlogs({ category: blog.categorySlug || blog.category, limit: 4 });
    related = (result.data || []).filter((b) => b.slug !== blog.slug).slice(0, 3);
  } catch {}

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(articleStructuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbStructuredData),
        }}
      />
      <ViewTracker slug={blog.slug} />
      <div className="mx-auto w-full max-w-7xl px-gutter-md py-gutter-xl sm:px-gutter-lg lg:px-page-margin">
        {/* Breadcrumb & back navigation */}
        <div className="mb-gutter-xl flex flex-wrap items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-lg">
          <nav aria-label="Breadcrumb" className="flex min-w-0 flex-wrap items-center gap-gutter-sm text-body-sm text-on-surface-variant">
            <Link href="/" className="hover:text-on-surface">Home</Link>
            {blog.category && categoryPath && (
              <>
                <span aria-hidden="true">›</span>
                <Link href={categoryPath} className="hover:text-on-surface">{blog.category}</Link>
              </>
            )}
            {blog.subcategory && (
              <>
                <span aria-hidden="true">›</span>
                <Link href={subcategoryPath || categoryPath} className="hover:text-on-surface">{blog.subcategory}</Link>
              </>
            )}
            <span aria-hidden="true">›</span>
            <span aria-current="page" className="line-clamp-1 max-w-[40ch] text-on-surface">{blog.title}</span>
          </nav>
          <Link href="/" className="inline-flex items-center gap-gutter-xs text-label-lg text-secondary hover:underline">
            <ArrowLeftIcon className="text-title-md" />
            Back to all articles
          </Link>
        </div>

        <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
          <article className="flex min-w-0 flex-col gap-gutter-xl lg:col-span-8">
            <header className="flex flex-col gap-gutter-md">
              {(blog.category || blog.subcategory) && (
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  {blog.category && (
                    <Link
                      href={categoryPath || "/"}
                      className="inline-flex items-center rounded-full bg-secondary-container px-gutter-md py-gutter-xs text-label-md uppercase text-on-secondary-container"
                    >
                      {blog.category}
                    </Link>
                  )}
                  {blog.subcategory && (
                    <span className="eyebrow uppercase text-on-surface-variant">{blog.subcategory}</span>
                  )}
                </div>
              )}

              <h1 className="text-balance font-headline text-display-lg-mobile text-on-surface lg:text-display-lg">
                {blog.title}
              </h1>

              {blog.excerpt && (
                <p className="max-w-prose text-pretty text-body-lg text-on-surface-variant">{blog.excerpt}</p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-gutter-md border-t border-outline-variant pt-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <AuthorAvatar name={blog.author} size="h-10 w-10" text="text-label-lg" />
                  <div className="flex flex-col">
                    <span className="text-label-lg text-on-surface">{blog.author}</span>
                    <span className="eyebrow text-on-surface-variant">
                      {publishedDate ? <time dateTime={publishedDate}>{metaLine(blog)}</time> : metaLine(blog)}
                    </span>
                  </div>
                </div>
                <ShareButton title={blog.title} url={articleUrl} />
              </div>
            </header>

            {blog.coverImage && (
              <figure className="aspect-video overflow-hidden rounded-xl border border-outline-variant bg-surface-container">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={blog.coverImage}
                  alt={blog.coverImageAlt || blog.title}
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              </figure>
            )}

            <div className="article-body max-w-prose" dangerouslySetInnerHTML={{ __html: renderContent(blog.content) }} />

            {blog.tags?.length > 0 && (
              <div className="flex flex-wrap items-center gap-gutter-sm border-t border-outline-variant pt-gutter-lg">
                <span className="eyebrow mr-gutter-xs uppercase text-on-surface-variant">Topics:</span>
                {blog.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/search?q=${encodeURIComponent(tag)}`}
                    className="inline-flex items-center rounded-full border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-xs text-label-md text-on-surface-variant transition-colors duration-150 hover:bg-surface-container-low hover:text-on-surface"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            )}

            {blog.author && (
              <div className="flex flex-col items-start gap-gutter-md rounded-xl border border-outline-variant bg-surface-container-low p-gutter-lg sm:flex-row sm:items-center">
                <AuthorAvatar name={blog.author} size="h-14 w-14" text="text-title-lg" />
                <div className="flex flex-col gap-gutter-xs">
                  <span className="text-title-md text-on-surface">{blog.author}</span>
                  <p className="text-body-sm text-on-surface-variant">
                    Writes for the SportsJira desk{blog.category ? ` on ${blog.category.toLowerCase()}` : ""}.
                  </p>
                </div>
              </div>
            )}
          </article>

          <aside className="flex flex-col gap-gutter-xl lg:sticky lg:top-24 lg:col-span-4">
            {related.length > 0 && (
              <section className="flex flex-col gap-gutter-md rounded-xl border border-outline-variant bg-surface-container-lowest p-gutter-lg">
                <RailHeader title="RELATED ARTICLES" dot="bg-secondary" />
                <div className="flex flex-col divide-y divide-outline-variant">
                  {related.map((b) => (
                    <Link key={b._id || b.slug} href={articleHref(b)} className="group flex items-start gap-gutter-md py-gutter-md first:pt-0 last:pb-0">
                      {b.coverImage ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={b.coverImage}
                          alt=""
                          loading="lazy"
                          className="h-14 w-20 shrink-0 rounded-lg bg-surface-container object-cover"
                        />
                      ) : (
                        <span className="h-14 w-20 shrink-0 rounded-lg bg-surface-container" aria-hidden="true" />
                      )}
                      <div className="flex min-w-0 flex-col gap-gutter-xs">
                        <h3 className="line-clamp-3 font-headline text-title-md text-on-surface transition-colors duration-150 group-hover:text-primary">
                          {b.title}
                        </h3>
                        {readTimeLabel(b) && <span className="eyebrow text-on-surface-variant">{readTimeLabel(b)}</span>}
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <NewsletterCard
              eyebrow="SPORTSJIRA BRIEFING"
              eyebrowClass="text-primary"
              title="Never Miss a Transfer or Match Report"
              description="Daily football, cricket, and badminton dispatches straight to your inbox."
              source="article"
            />
          </aside>
        </div>
      </div>
    </>
  );
}