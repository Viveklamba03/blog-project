import Link from "next/link";
import { getBlogs, getCategories } from "@/lib/api";
import { serializeJsonLd, siteName, siteUrl, websiteId } from "@/lib/site";
import { notFound, redirect } from "next/navigation";
import BlogPagination from "@/Components/BlogPagination";
import NewsletterCard from "@/Components/NewsletterCard";
import { EmptyState, SectionHeader, StoryCard } from "@/Components/Stories";

export const revalidate = 60;

async function resolveCategory(slugs) {
  const result = await getCategories();
  const categories = result.data || [];
  const parent = categories.find((category) => !category.parent && category.slug === slugs[0]);
  if (!parent) return null;
  const children = categories.filter((category) => {
    const parentId = typeof category.parent === "object" ? category.parent?._id : category.parent;
    return parentId === parent._id;
  });

  if (slugs.length === 1) return { category: parent, subcategory: null, children };
  if (slugs.length !== 2) return null;
  const subcategory = categories.find((category) => {
    const parentId = typeof category.parent === "object" ? category.parent?._id : category.parent;
    return parentId === parent._id && category.slug === slugs[1];
  });
  return subcategory ? { category: parent, subcategory, children } : null;
}

export async function generateMetadata({ params, searchParams }) {
  try {
    const [{ slugs }, query] = await Promise.all([params, searchParams]);
    const resolved = await resolveCategory(slugs);
    if (!resolved) return { title: "Category not found", robots: { index: false, follow: false } };

    const { category, subcategory } = resolved;
    const current = subcategory || category;
    const requestedPage = Number.parseInt(query?.page, 10) || 1;
    const page = Math.max(1, requestedPage);
    const canonical = `${siteUrl}/category/${category.slug}${subcategory ? `/${subcategory.slug}` : ""}${page > 1 ? `?page=${page}` : ""}`;
    const baseTitle = current.seoTitle || `${current.name} Cricket News & Analysis`;
    const title = page > 1 ? `${baseTitle} – Page ${page}` : baseTitle;
    const description =
      current.seoDescription ||
      current.description ||
      `Read the latest ${current.name.toLowerCase()} cricket articles, news, and expert analysis on ${siteName}.`;
    return {
      title,
      description,
      alternates: { canonical },
      openGraph: {
        type: "website",
        title,
        description,
        url: canonical,
        siteName,
        locale: "en_IN",
        images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${current.name} on SportsJira` }],
      },
      twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
    };
  } catch (error) {
    console.error("Failed to generate category metadata:", error.message);
    return {
      title: `${siteName} categories`,
      robots: { index: false, follow: false },
    };
  }
}

export default async function CategoryPage({ params, searchParams }) {
  const [{ slugs }, query] = await Promise.all([params, searchParams]);
  const resolved = await resolveCategory(slugs);
  if (!resolved) notFound();
  const requestedPage = Number.parseInt(query?.page, 10) || 1;
  const page = Math.max(1, requestedPage);
  const basePath = `/category/${resolved.category.slug}${resolved.subcategory ? `/${resolved.subcategory.slug}` : ""}`;
  if (requestedPage < 1) redirect(basePath);
  let result;
  let articleLoadFailed = false;
  try {
    result = await getBlogs({
      category: resolved.category.slug,
      subcategory: resolved.subcategory?.slug || "",
      page,
      limit: 15,
    });
  } catch (error) {
    articleLoadFailed = true;
    console.error("Failed to load category archive:", error.message);
    result = { data: [], total: 0, totalPages: 1 };
  }

  const { category, subcategory, children } = resolved;
  const current = subcategory || category;
  const articles = result.data || [];
  const totalPages = Math.max(1, Number(result.totalPages) || 1);
  if (!articleLoadFailed && page > totalPages) {
    if (result.total > 0) {
      redirect(`${basePath}${totalPages > 1 ? `?page=${totalPages}` : ""}`);
    }
    notFound();
  }
  const categoryUrl = `${siteUrl}${basePath}${page > 1 ? `?page=${page}` : ""}`;
  const breadcrumbs = [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    ...(
      subcategory
        ? [
            { "@type": "ListItem", position: 2, name: category.name, item: `${siteUrl}/category/${category.slug}` },
            { "@type": "ListItem", position: 3, name: subcategory.name, item: categoryUrl },
          ]
        : [{ "@type": "ListItem", position: 2, name: category.name, item: categoryUrl }]
    ),
  ];
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${categoryUrl}#webpage`,
      name: current.seoTitle || `${current.name} Cricket News & Analysis`,
      description: current.seoDescription || current.description,
      url: categoryUrl,
      isPartOf: { "@id": websiteId },
      breadcrumb: { "@id": `${categoryUrl}#breadcrumb` },
      mainEntity: {
        "@type": "ItemList",
        "@id": `${categoryUrl}#articles`,
        itemListOrder: "https://schema.org/ItemListOrderDescending",
        numberOfItems: Number(result.total) || articles.length,
        itemListElement: articles.map((article, index) => ({
          "@type": "ListItem",
          position: (page - 1) * 15 + index + 1,
          item: {
            "@type": "BlogPosting",
            "@id": `${siteUrl}/Blog/${encodeURIComponent(article.slug)}#article`,
            url: `${siteUrl}/Blog/${encodeURIComponent(article.slug)}`,
            name: article.title,
          },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${categoryUrl}#breadcrumb`,
      itemListElement: breadcrumbs,
    },
  ];

  const chip =
    "inline-flex items-center rounded-full border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-xs text-label-md text-on-surface-variant transition-colors duration-150 hover:bg-surface-container-low hover:text-on-surface";

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-section px-gutter-md py-gutter-xl sm:px-gutter-lg lg:px-page-margin">
      {structuredData.map((data) => (
        <script
          key={data["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
        />
      ))}

      <section className="flex flex-col gap-gutter-md border-b border-outline-variant pb-gutter-lg">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-gutter-sm text-body-sm text-on-surface-variant">
          <Link href="/" className="hover:text-on-surface">Home</Link>
          <span aria-hidden="true">›</span>
          {subcategory && (
            <>
              <Link href={`/category/${category.slug}`} className="hover:text-on-surface">{category.name}</Link>
              <span aria-hidden="true">›</span>
            </>
          )}
          <span aria-current="page" className="text-on-surface">{current.name}</span>
        </nav>
        <div className="flex flex-col justify-between gap-gutter-md md:flex-row md:items-end">
          <div className="flex flex-col gap-gutter-xs">
            <span className="eyebrow uppercase text-secondary">{subcategory ? category.name.toUpperCase() : "SPORTSJIRA COVERAGE"}</span>
            <h1 className="text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">{current.name}</h1>
          </div>
          <p className="max-w-sm text-body-sm text-on-surface-variant">
            {current.description || `The latest ${current.name.toLowerCase()} stories and expert analysis.`}
          </p>
        </div>
        {subcategory ? (
          <Link href={`/category/${category.slug}`} className="text-label-lg text-secondary hover:underline">
            ← All {category.name}
          </Link>
        ) : (
          children.length > 0 && (
            <nav aria-label={`${category.name} subcategories`} className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
              {children.map((child) => (
                <Link key={child._id} href={`/category/${category.slug}/${child.slug}`} className={chip}>{child.name}</Link>
              ))}
            </nav>
          )
        )}
      </section>

      <section className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
        <div className="flex flex-col gap-gutter-lg lg:col-span-8">
          <SectionHeader title="Latest Stories" aside={`PAGE ${page} OF ${totalPages}`} />
          {articles.length === 0 ? (
            <EmptyState title="No published articles in this category yet" />
          ) : (
            <div className="grid grid-cols-1 items-stretch gap-gutter-lg sm:grid-cols-2">
              {articles.map((article) => (
                <StoryCard key={article._id} blog={article} headingLevel="h2" />
              ))}
            </div>
          )}
          <BlogPagination basePath={basePath} currentPage={page} totalPages={totalPages} />
        </div>
        <aside className="lg:sticky lg:top-24 lg:col-span-4">
          <NewsletterCard id="newsletter" source="category" />
        </aside>
      </section>
    </div>
  );
}
