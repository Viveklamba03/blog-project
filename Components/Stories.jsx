import Link from "next/link";
import { ArrowRightIcon } from "@/Components/Icons";
import { articleHref, categoryLabel, categoryTone, formatDate, initials, metaLine, readTimeLabel } from "@/lib/format";

export function Eyebrow({ blog, prefix, tone, className = "" }) {
  const label = [prefix, categoryLabel(blog)].filter(Boolean).join(" · ");
  if (!label) return null;
  return <span className={`eyebrow uppercase ${tone || categoryTone(blog?.category)} ${className}`}>{label}</span>;
}

export function SectionHeader({ title, as: Tag = "h2", action, aside }) {
  return (
    <div className="flex items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-sm">
      <Tag className="font-headline text-headline-md text-on-surface">{title}</Tag>
      {action && (
        <Link href={action.href} className="inline-flex shrink-0 items-center gap-gutter-xs text-label-lg text-primary hover:underline">
          {action.label}
          <ArrowRightIcon className="text-title-md" />
        </Link>
      )}
      {aside && <span className="eyebrow uppercase text-on-surface-variant">{aside}</span>}
    </div>
  );
}

export function RailHeader({ title, dot = "bg-primary", aside, as: Tag = "h2" }) {
  return (
    <div className="flex items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-sm">
      <div className="flex items-center gap-gutter-sm">
        <span className={`h-2 w-2 rounded-full ${dot}`} aria-hidden="true" />
        <Tag className="eyebrow uppercase text-on-surface">{title}</Tag>
      </div>
      {aside && <span className="eyebrow uppercase text-on-surface-variant">{aside}</span>}
    </div>
  );
}

function CoverImage({ blog, className = "", eager = false }) {
  if (!blog.coverImage) {
    return (
      <div
        className={`flex items-center justify-center bg-surface-container font-headline text-headline-md text-outline ${className}`}
        aria-hidden="true"
      >
        SJ
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={blog.coverImage}
      alt={blog.coverImageAlt || blog.title}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      className={`object-cover ${className}`}
    />
  );
}

export function AuthorAvatar({ name, size = "h-8 w-8", text = "text-label-md" }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-primary text-on-primary ${size} ${text}`}
    >
      {initials(name)}
    </span>
  );
}

/** 8-column lead story with large image. */
export function LeadStory({ blog }) {
  const href = articleHref(blog);
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest">
      <Link href={href} className="group block aspect-video overflow-hidden bg-surface-container" tabIndex={-1} aria-hidden="true">
        <CoverImage
          blog={blog}
          eager
          className="h-full w-full transition-transform duration-[220ms] ease-surface-enter group-hover:scale-[1.02]"
        />
      </Link>
      <div className="flex flex-col gap-gutter-md p-gutter-lg lg:p-gutter-xl">
        <div className="flex items-center gap-gutter-sm">
          <span className="h-2 w-2 rounded-full bg-secondary" aria-hidden="true" />
          <Eyebrow blog={blog} prefix="TOP STORY" tone="text-secondary" />
        </div>
        <h2 className="text-balance font-headline text-display-lg-mobile text-on-surface lg:text-headline-lg">
          <Link href={href} className="transition-colors duration-150 hover:text-primary">
            {blog.title}
          </Link>
        </h2>
        {blog.excerpt && <p className="max-w-prose text-pretty text-body-md text-on-surface-variant">{blog.excerpt}</p>}
        <div className="flex items-center justify-between gap-gutter-md border-t border-outline-variant pt-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <AuthorAvatar name={blog.author} />
            <div className="flex flex-col">
              <span className="text-label-md text-on-surface">{blog.author}</span>
              <span className="eyebrow text-on-surface-variant">{metaLine(blog)}</span>
            </div>
          </div>
          <Link href={href} className="inline-flex shrink-0 items-center gap-gutter-xs text-label-lg text-primary hover:underline">
            Read Story
            <ArrowRightIcon className="text-title-md" />
          </Link>
        </div>
      </div>
    </article>
  );
}

/** Compact item in the Editor's Picks rail; first item may carry a thumbnail. */
export function PickItem({ blog, withImage = false, withExcerpt = false }) {
  return (
    <Link
      href={articleHref(blog)}
      className="group flex items-start gap-gutter-md p-gutter-md transition-colors duration-150 hover:bg-surface-container-low"
    >
      {withImage && <CoverImage blog={blog} className="h-16 w-24 shrink-0 rounded-lg bg-surface-container" />}
      <div className="flex min-w-0 flex-col gap-gutter-xs">
        <Eyebrow blog={blog} />
        <h3 className="text-balance font-headline text-headline-sm text-on-surface transition-colors duration-150 group-hover:text-primary">
          {blog.title}
        </h3>
        {withExcerpt && blog.excerpt && <p className="line-clamp-2 text-body-sm text-on-surface-variant">{blog.excerpt}</p>}
        {readTimeLabel(blog) && <span className="eyebrow text-on-surface-variant">{readTimeLabel(blog)}</span>}
      </div>
    </Link>
  );
}

/** Equal-height card with 16:9 image used in 3-up grids. */
export function StoryCard({ blog, headingLevel: H = "h3" }) {
  const href = articleHref(blog);
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest">
      <Link href={href} className="group block aspect-video overflow-hidden bg-surface-container" tabIndex={-1} aria-hidden="true">
        <CoverImage blog={blog} className="h-full w-full transition-transform duration-[220ms] ease-surface-enter group-hover:scale-[1.02]" />
      </Link>
      <div className="flex flex-1 flex-col justify-between gap-gutter-md p-gutter-lg">
        <div className="flex flex-col gap-gutter-sm">
          <header className="flex flex-col gap-gutter-xs">
            <Eyebrow blog={blog} />
            <H className="text-balance font-headline text-headline-sm text-on-surface">
              <Link href={href} className="transition-colors duration-150 hover:text-primary">
                {blog.title}
              </Link>
            </H>
          </header>
          {blog.excerpt && <p className="line-clamp-3 text-pretty text-body-md text-on-surface-variant">{blog.excerpt}</p>}
        </div>
        <span className="eyebrow text-on-surface-variant">{metaLine(blog)}</span>
      </div>
    </article>
  );
}

/** Text-led row in the Latest Dispatches feed, with an optional thumbnail. */
export function DispatchItem({ blog, withImage = false }) {
  const href = articleHref(blog);
  return (
    <article className="flex gap-gutter-md py-gutter-lg first:pt-0">
      <div className="flex min-w-0 flex-1 flex-col gap-gutter-xs">
        <div className="flex flex-wrap items-center gap-x-gutter-sm">
          <Eyebrow blog={blog} />
          <span className="eyebrow text-on-surface-variant">· {formatDate(blog.createdAt)}</span>
        </div>
        <h3 className="font-headline text-headline-sm text-on-surface">
          <Link href={href} className="transition-colors duration-150 hover:text-primary">
            {blog.title}
          </Link>
        </h3>
        {blog.excerpt && <p className="line-clamp-2 max-w-prose text-body-md text-on-surface-variant">{blog.excerpt}</p>}
      </div>
      {withImage && blog.coverImage && (
        <Link href={href} tabIndex={-1} aria-hidden="true" className="hidden shrink-0 sm:block">
          <CoverImage blog={blog} className="h-[90px] w-40 rounded-lg bg-surface-container" />
        </Link>
      )}
    </article>
  );
}

export function MostRead({ blogs, title = "MOST READ" }) {
  if (!blogs.length) return null;
  return (
    <section className="flex flex-col gap-gutter-md" aria-labelledby="most-read-title">
      <h2 id="most-read-title" className="eyebrow border-b border-outline-variant pb-gutter-sm uppercase text-on-surface">
        {title}
      </h2>
      <ol className="flex flex-col divide-y divide-outline-variant">
        {blogs.map((blog, index) => (
          <li key={blog._id || blog.slug} className="flex items-center gap-gutter-md py-gutter-md first:pt-0">
            <span className="w-5 shrink-0 font-headline text-headline-md tabular-nums text-outline" aria-hidden="true">
              {index + 1}
            </span>
            <Link href={articleHref(blog)} className="font-headline text-title-lg text-on-surface transition-colors duration-150 hover:text-primary">
              {blog.title}
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function EmptyState({ title = "No articles found", children }) {
  return (
    <div className="flex flex-col items-start gap-gutter-sm rounded-xl border border-dashed border-outline-variant bg-surface-container-lowest p-gutter-xl">
      <p className="font-headline text-headline-sm text-on-surface">{title}</p>
      {children && <div className="text-body-md text-on-surface-variant">{children}</div>}
    </div>
  );
}
