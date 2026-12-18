import Link from "next/link";

export default function InfoPage({ eyebrow, title, intro, sections }) {
  return (
    <article className="mx-auto min-h-[60vh] max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
      <header className="border-b border-slate-200 pb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{intro}</p>
      </header>

      <div className="divide-y divide-slate-200">
        {sections.map((section) => (
          <section key={section.title} className="py-7">
            <h2 className="text-xl font-bold text-slate-900">{section.title}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-7 text-slate-700">{paragraph}</p>
            ))}
            {section.items && (
              <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-slate-700">
                {section.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
            {(section.links || (section.link ? [section.link] : [])).map((link) => (
              <Link key={link.href} href={link.href} className="mt-4 mr-5 inline-flex font-semibold text-emerald-800 underline underline-offset-4 hover:text-emerald-950">
                {link.label}
              </Link>
            ))}
          </section>
        ))}
      </div>

      <nav aria-label="More information" className="mt-6 flex flex-wrap gap-x-5 gap-y-3 border-t border-slate-200 pt-6 text-sm font-semibold text-emerald-800">
        <Link href="/about-us" className="hover:underline">About us</Link>
        <Link href="/contact" className="hover:underline">Contact</Link>
        <Link href="/terms" className="hover:underline">Terms</Link>
        <Link href="/privacy-policy" className="hover:underline">Privacy policy</Link>
      </nav>
    </article>
  );
}
