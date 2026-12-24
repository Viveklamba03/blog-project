// app/page.js

import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getBlogs } from "@/lib/api";
import BlogPagination from "@/Components/BlogPagination";
import NewsletterCard from "@/Components/NewsletterCard";
import {
  DispatchItem,
  EmptyState,
  LeadStory,
  MostRead,
  PickItem,
  RailHeader,
  SectionHeader,
  StoryCard,
} from "@/Components/Stories";
import { formatEditionDate } from "@/lib/format";
import { serializeJsonLd, siteUrl, websiteId } from "@/lib/site";

const PAGE_SIZE = 15;
const ANALYSIS_CATEGORY = "Match Analysis";
const homepageCategories = ["Cricket", "Football", "Badminton"];

function listingTitle(category, page) {
  const base = category ? `${category} News & Analysis` : "Latest Sports News & Match Analysis";
  return page > 1 ? `${base} – Page ${page}` : base;
}

const description =
  "Stay up to date with sports news, cricket coverage, match analysis, series previews and player insights from SportsJira.";

export async function generateMetadata({ searchParams }) {
  const params = await searchParams;
  const page = Math.max(1, Number.parseInt(params?.page, 10) || 1);
  const category = params?.category?.trim();
  const query = new URLSearchParams();
  if (category) query.set("category", category);
  if (page > 1) query.set("page", String(page));
  const canonical = `${siteUrl}/${query.size ? `?${query}` : ""}`;
  const title = listingTitle(category, page);

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      siteName: "SportsJira",
      locale: "en_IN",
      title,
      description,
      url: canonical,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SportsJira sports news" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}

async function safeBlogs(options) {
  try {
    const result = await getBlogs(options);
    return result.data || [];
  } catch (error) {
    console.error("Failed to fetch supporting blogs:", error.message);
    return [];
  }
}

export default async function HomePage({ searchParams }) {
  const params = await searchParams;
  const category = params?.category?.trim() || "";
  const requestedPage = Number.parseInt(params?.page, 10) || 1;
  const page = Math.max(1, requestedPage);
  if (requestedPage < 1) redirect("/");

  const isFrontPage = page === 1 && !category;

  const feedRequest = getBlogs({ category, page, limit: PAGE_SIZE });
  const popularRequest = safeBlogs({ category, sort: "popular", limit: 3 });
  const analysisRequest = isFrontPage ? safeBlogs({ category: ANALYSIS_CATEGORY, limit: 6 }) : Promise.resolve([]);

  let blogs = [];
  let totalPages = 1;
  let total = 0;
  let blogLoadFailed = false;

  try {
    const result = await feedRequest;
    blogs = result.data || [];
    totalPages = Math.max(1, Number(result.totalPages) || 1);
    total = result.total || 0;
  } catch (err) {
    blogLoadFailed = true;
    console.error("Failed to fetch blogs:", err.message);
  }

  if (!blogLoadFailed && page > totalPages) {
    if (total > 0) {
      const query = new URLSearchParams();
      if (category) query.set("category", category);
      if (totalPages > 1) query.set("page", String(totalPages));
      redirect(`/${query.size ? `?${query}` : ""}`);
    }
    notFound();
  }

  const [popular, analysisPool] = await Promise.all([popularRequest, analysisRequest]);

  // Front page slots: lead story, four editor's picks, an analysis grid, then the dispatch feed.
  let lead = null;
  let picks = [];
  let gridStories = [];
  let dispatches = blogs;
  let gridIsAnalysis = false;

  if (isFrontPage && blogs.length) {
    lead = blogs[0];
    picks = blogs.slice(1, 5);
    dispatches = blogs.slice(5);
    const shown = new Set(blogs.map((blog) => blog.slug));
    gridStories = analysisPool.filter((blog) => !shown.has(blog.slug)).slice(0, 3);
    gridIsAnalysis = gridStories.length > 0;
    if (!gridIsAnalysis) {
      gridStories = dispatches.slice(0, 3);
      dispatches = dispatches.slice(3);
    }
  }

  const listingQuery = new URLSearchParams();
  if (category) listingQuery.set("category", category);
  if (page > 1) listingQuery.set("page", String(page));
  const listingUrl = `${siteUrl}/${listingQuery.size ? `?${listingQuery}` : ""}`;
  const listingStructuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${listingUrl}#webpage`,
    url: listingUrl,
    name: listingTitle(category, page),
    description,
    isPartOf: { "@id": websiteId },
    mainEntity: {
      "@type": "ItemList",
      "@id": `${listingUrl}#articles`,
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      numberOfItems: total,
      itemListElement: blogs.map((blog, index) => {
        const url = `${siteUrl}/Blog/${encodeURIComponent(blog.slug)}`;
        return {
          "@type": "ListItem",
          position: (page - 1) * PAGE_SIZE + index + 1,
          item: { "@type": "BlogPosting", "@id": `${url}#article`, url, name: blog.title },
        };
      }),
    },
  };

  const activeCategory = category.toLowerCase();
  const chipBase =
    "inline-flex items-center rounded-full px-gutter-md py-gutter-xs text-label-md transition-colors duration-150 ease-state-change";
  const chipIdle =
    "border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface";
  const chipActive = "border border-on-surface bg-on-surface text-surface";

  const basePath = category ? `/?category=${encodeURIComponent(category)}` : "/";

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(listingStructuredData) }} />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-section px-gutter-md py-gutter-xl sm:px-gutter-lg lg:px-page-margin">
        {/* Masthead & category filter */}
        <section className="flex flex-col gap-gutter-md border-b border-outline-variant pb-gutter-lg">
          <div className="flex flex-col justify-between gap-gutter-md md:flex-row md:items-end">
            <div className="flex flex-col gap-gutter-xs">
              <span className="eyebrow uppercase text-secondary">
                {formatEditionDate()} · {category ? category.toUpperCase() : "EDITORIAL EDITION"}
              </span>
              <h1 className="text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
                {category ? `${category} News & Analysis` : "Latest Sports News & Cricket Analysis"}
              </h1>
            </div>
            <p className="max-w-sm text-body-sm text-on-surface-variant">
              In-depth match reports, IPL auction intelligence, and European football coverage from the SportsJira desk.
            </p>
          </div>

          <nav aria-label="Filter stories by sport" className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
            <Link href="/" aria-current={!category ? "page" : undefined} className={`${chipBase} ${!category ? chipActive : chipIdle}`}>
              All stories
            </Link>
            {homepageCategories.map((name) => {
              const active = activeCategory === name.toLowerCase();
              return (
                <Link
                  key={name}
                  href={`/?category=${encodeURIComponent(name)}`}
                  aria-current={active ? "page" : undefined}
                  className={`${chipBase} ${active ? chipActive : chipIdle}`}
                >
                  {name}
                </Link>
              );
            })}
          </nav>
        </section>

        {blogs.length === 0 ? (
          <EmptyState title={blogLoadFailed ? "Stories are unavailable right now" : "No articles found"}>
            {blogLoadFailed ? "Please refresh in a moment." : <Link href="/" className="text-primary hover:underline">See all stories</Link>}
          </EmptyState>
        ) : (
          <>
            {/* Lead story + Editor's picks */}
            {lead && (
              <section aria-label="Featured coverage" className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <LeadStory blog={lead} />
                </div>
                {picks.length > 0 && (
                  <aside className="flex flex-col gap-gutter-lg lg:col-span-4">
                    <RailHeader title="EDITOR'S PICKS" aside="UPDATED TODAY" />
                    <div className="flex flex-col divide-y divide-outline-variant overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest">
                      {picks.map((blog, index) => (
                        <PickItem key={blog._id || blog.slug} blog={blog} withImage={index === 0} withExcerpt={index === 1} />
                      ))}
                    </div>
                  </aside>
                )}
              </section>
            )}

            {/* Analysis grid */}
            {gridStories.length > 0 && (
              <section aria-label="In-depth analysis" className="flex flex-col gap-gutter-lg">
                <SectionHeader
                  title={gridIsAnalysis ? "In-Depth Match Analysis" : "More Top Stories"}
                  action={gridIsAnalysis ? { href: `/?category=${encodeURIComponent(ANALYSIS_CATEGORY)}`, label: "All Analysis" } : undefined}
                />
                <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-3">
                  {gridStories.map((blog) => (
                    <StoryCard key={blog._id || blog.slug} blog={blog} />
                  ))}
                </div>
              </section>
            )}

            {/* Latest dispatches + sidebar */}
            <section aria-label="Latest dispatches" className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
              <div className="flex flex-col gap-gutter-lg lg:col-span-8">
                <SectionHeader
                  title={isFrontPage ? "Latest Dispatches" : category ? `${category} Stories` : "Latest Dispatches"}
                  aside={`PAGE ${page} OF ${totalPages}`}
                />
                {dispatches.length > 0 ? (
                  <div className="flex flex-col divide-y divide-outline-variant">
                    {dispatches.map((blog) => (
                      <DispatchItem key={blog._id || blog.slug} blog={blog} withImage={!isFrontPage} />
                    ))}
                  </div>
                ) : (
                  <p className="text-body-md text-on-surface-variant">More stories are on the next page.</p>
                )}
                <BlogPagination basePath={basePath} currentPage={page} totalPages={totalPages} />
              </div>

              <aside className="flex flex-col gap-gutter-xl lg:sticky lg:top-24 lg:col-span-4">
                <NewsletterCard id="newsletter" source="homepage" />
                <MostRead blogs={popular} title={category ? `MOST READ IN ${category.toUpperCase()}` : "MOST READ"} />
              </aside>
            </section>
          </>
        )}
      </div>
    </>
  );
}
