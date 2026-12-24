import Link from "next/link";

export default function InfoPage({ eyebrow, title, intro, sections }) {
  return (
    <article className="mx-auto w-full max-w-4xl px-gutter-md py-gutter-xl sm:px-gutter-lg lg:px-page-margin">
      <header className="flex flex-col gap-gutter-sm border-b border-outline-variant pb-gutter-lg">
        <p className="eyebrow uppercase text-secondary">{eyebrow}</p>
        <h1 className="text-balance font-headline text-headline-lg-mobile text-on-surface md:text-display-lg">{title}</h1>
        <p className="max-w-prose text-body-lg text-on-surface-variant">{intro}</p>
      </header>

      <div className="divide-y divide-outline-variant">
        {sections.map((section) => (
          <section key={section.title} className="flex max-w-prose flex-col gap-gutter-sm py-gutter-lg">
            <h2 className="font-headline text-headline-sm text-on-surface">{section.title}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="text-body-md text-on-surface">{paragraph}</p>
            ))}
            {section.items && (
              <ul className="flex list-disc flex-col gap-gutter-xs pl-gutter-lg text-body-md text-on-surface">
                {section.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
            {(section.links || (section.link ? [section.link] : [])).length > 0 && (
              <div className="flex flex-wrap gap-x-gutter-lg gap-y-gutter-xs pt-gutter-xs">
                {(section.links || [section.link]).map((link) => (
                  <Link key={link.href} href={link.href} className="text-label-lg text-primary underline underline-offset-4 hover:text-primary-container">
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>

      <nav aria-label="More information" className="flex flex-wrap gap-x-gutter-lg gap-y-gutter-sm border-t border-outline-variant pt-gutter-lg text-label-lg text-secondary">
        <Link href="/about-us" className="hover:underline">About us</Link>
        <Link href="/contact" className="hover:underline">Contact</Link>
        <Link href="/terms" className="hover:underline">Terms</Link>
        <Link href="/privacy-policy" className="hover:underline">Privacy policy</Link>
      </nav>
    </article>
  );
}
