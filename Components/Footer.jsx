import Link from "next/link";

const coverage = [
  { label: "All Stories", href: "/" },
  { label: "Cricket", href: "/?category=Cricket" },
  { label: "Football", href: "/?category=Football" },
  { label: "Badminton", href: "/?category=Badminton" },
];

const publication = [
  { label: "About us", href: "/about-us" },
  { label: "Contact us", href: "/contact" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

function FooterColumn({ title, links, className }) {
  return (
    <div className={`flex flex-col gap-gutter-sm ${className}`}>
      <h2 className="eyebrow uppercase text-on-surface">{title}</h2>
      <ul className="flex flex-col gap-gutter-xs text-body-sm text-on-surface-variant">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="hover:text-on-surface">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="mt-section border-t border-outline-variant bg-surface-container-low">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-gutter-xl px-gutter-md py-gutter-xl sm:px-gutter-lg md:grid-cols-12 lg:px-page-margin">
        <div className="flex flex-col gap-gutter-sm md:col-span-5">
          <span className="font-headline text-headline-sm text-on-surface">
            Sports<span className="text-brand-blue">Jira</span>
          </span>
          <p className="max-w-sm text-body-md text-on-surface-variant">
            Stories. Analysis. Cricket. Independent sports journalism covering Indian cricket, European
            football, and badminton.
          </p>
        </div>
        <FooterColumn title="Coverage" links={coverage} className="md:col-span-3" />
        <FooterColumn title="Publication" links={publication} className="md:col-span-4" />
      </div>
      <div className="border-t border-outline-variant py-gutter-md">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-gutter-sm px-gutter-md sm:flex-row sm:px-gutter-lg lg:px-page-margin">
          <span className="text-body-sm text-on-surface-variant">
            © {new Date().getFullYear()} SportsJira. All rights reserved.
          </span>
          <span className="eyebrow uppercase text-on-surface-variant">Independent sports desk</span>
        </div>
      </div>
    </footer>
  );
}
