import Link from "next/link";
import { ChevronLeftIcon, ChevronRightIcon } from "@/Components/Icons";

function getPageHref(basePath, page) {
  const [path, query = ""] = basePath.split("?");
  const params = new URLSearchParams(query);
  if (page > 1) params.set("page", String(page));
  else params.delete("page");
  const search = params.toString();
  return search ? `${path}?${search}` : path;
}

const square =
  "inline-flex h-9 min-w-9 items-center justify-center rounded-lg px-2 text-label-md tabular-nums transition-colors duration-150";
const idle = "border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low";
const wide =
  "inline-flex items-center gap-gutter-xs rounded-lg border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-sm text-label-lg text-on-surface transition-colors duration-150 hover:bg-surface-container-low";

export default function BlogPagination({ basePath, currentPage, totalPages }) {
  if (totalPages <= 1) return null;

  const firstPage = Math.max(1, currentPage - 1);
  const lastPage = Math.min(totalPages, currentPage + 1);
  const pages = Array.from({ length: lastPage - firstPage + 1 }, (_, index) => firstPage + index);

  return (
    <nav
      aria-label="Article pages"
      className="flex flex-wrap items-center justify-between gap-gutter-md border-t border-outline-variant pt-gutter-md"
    >
      {currentPage > 1 && <link rel="prev" href={getPageHref(basePath, currentPage - 1)} />}
      {currentPage < totalPages && <link rel="next" href={getPageHref(basePath, currentPage + 1)} />}

      <div className="flex flex-wrap items-center gap-gutter-xs">
        {firstPage > 1 && (
          <>
            <Link href={getPageHref(basePath, 1)} className={`${square} ${idle}`}>
              1
            </Link>
            {firstPage > 2 && (
              <span aria-hidden="true" className="px-gutter-xs text-label-md text-on-surface-variant">
                …
              </span>
            )}
          </>
        )}

        {pages.map((page) =>
          page === currentPage ? (
            <span key={page} aria-current="page" className={`${square} bg-on-surface text-surface`}>
              {page}
            </span>
          ) : (
            <Link key={page} href={getPageHref(basePath, page)} className={`${square} ${idle}`}>
              {page}
            </Link>
          )
        )}

        {lastPage < totalPages && (
          <>
            {lastPage < totalPages - 1 && (
              <span aria-hidden="true" className="px-gutter-xs text-label-md text-on-surface-variant">
                …
              </span>
            )}
            <Link href={getPageHref(basePath, totalPages)} className={`${square} ${idle}`}>
              {totalPages}
            </Link>
          </>
        )}
      </div>

      <div className="flex items-center gap-gutter-sm">
        {currentPage > 1 && (
          <Link href={getPageHref(basePath, currentPage - 1)} rel="prev" className={wide}>
            <ChevronLeftIcon className="text-title-md" />
            Previous
          </Link>
        )}
        {currentPage < totalPages && (
          <Link href={getPageHref(basePath, currentPage + 1)} rel="next" className={wide}>
            Next Page
            <ChevronRightIcon className="text-title-md" />
          </Link>
        )}
      </div>
    </nav>
  );
}
