import { getBlogs } from "@/lib/api";
import BlogPagination from "@/Components/BlogPagination";
import { DispatchItem, EmptyState, SectionHeader } from "@/Components/Stories";
import { SearchIcon } from "@/Components/Icons";

const PAGE_SIZE = 15;

export async function generateMetadata({ searchParams }) {
  const { q = "" } = await searchParams;
  const query = String(q).trim();
  return {
    title: query ? `Search results for “${query}”` : "Search",
    description: "Search SportsJira sports news, cricket coverage and match analysis.",
    robots: { index: false, follow: true },
  };
}

export default async function SearchPage({ searchParams }) {
  const params = await searchParams;
  const query = String(params?.q || "").trim().slice(0, 100);
  const page = Math.max(1, Number.parseInt(params?.page, 10) || 1);

  let results = [];
  let total = 0;
  let totalPages = 1;
  let failed = false;

  if (query) {
    try {
      const response = await getBlogs({ q: query, page, limit: PAGE_SIZE });
      results = response.data || [];
      total = Number(response.total) || 0;
      totalPages = Math.max(1, Number(response.totalPages) || 1);
    } catch (error) {
      failed = true;
      console.error("Search failed:", error.message);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-section px-gutter-md py-gutter-xl sm:px-gutter-lg lg:px-page-margin">
      <section className="flex flex-col gap-gutter-md border-b border-outline-variant pb-gutter-lg">
        <span className="eyebrow uppercase text-secondary">SEARCH THE DESK</span>
        <h1 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">Search SportsJira</h1>
        <form action="/search" role="search" className="flex gap-gutter-sm">
          <label htmlFor="search-q" className="sr-only">
            Search articles
          </label>
          <div className="relative flex-1">
            <SearchIcon className="pointer-events-none absolute left-gutter-md top-1/2 -translate-y-1/2 text-title-lg text-on-surface-variant" />
            <input
              id="search-q"
              name="q"
              type="search"
              defaultValue={query}
              autoFocus={!query}
              maxLength={100}
              placeholder="Teams, players, tournaments…"
              className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest py-gutter-sm pl-11 pr-gutter-md text-body-md text-on-surface outline-none placeholder:text-on-surface-variant focus:border-primary"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-gutter-lg py-gutter-sm text-label-lg text-on-primary transition-colors duration-150 hover:bg-primary-container"
          >
            Search
          </button>
        </form>
      </section>

      {query && (
        <section className="flex flex-col gap-gutter-lg" aria-label="Search results">
          <SectionHeader
            title={`Results for “${query}”`}
            aside={failed ? undefined : `${total} ${total === 1 ? "STORY" : "STORIES"}`}
          />
          {failed ? (
            <EmptyState title="Search is unavailable right now">Please try again in a moment.</EmptyState>
          ) : results.length === 0 ? (
            <EmptyState title="No matching stories">Try a shorter phrase or a team or player name.</EmptyState>
          ) : (
            <div className="flex flex-col divide-y divide-outline-variant">
              {results.map((blog) => (
                <DispatchItem key={blog._id || blog.slug} blog={blog} withImage />
              ))}
            </div>
          )}
          <BlogPagination basePath={`/search?q=${encodeURIComponent(query)}`} currentPage={page} totalPages={totalPages} />
        </section>
      )}
    </div>
  );
}
