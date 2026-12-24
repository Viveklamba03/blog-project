"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import { CloseIcon, MenuIcon, SearchIcon } from "@/Components/Icons";

const navLinks = [
  { label: "All Stories", href: "/", category: "" },
  { label: "Cricket", href: "/?category=Cricket", category: "cricket" },
  { label: "Football", href: "/?category=Football", category: "football" },
  { label: "Badminton", href: "/?category=Badminton", category: "badminton" },
  { label: "Analysis", href: "/?category=Match%20Analysis", category: "match analysis" },
  { label: "About", href: "/about-us" },
];

const drawerExtras = [
  { label: "Contact us", href: "/contact" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

function useActiveHref() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const category = (searchParams.get("category") || "").toLowerCase().replace(/-/g, " ");

  if (pathname === "/") {
    return navLinks.find((link) => link.category !== undefined && link.category === category)?.href ?? null;
  }
  if (pathname.startsWith("/category/")) {
    const slug = decodeURIComponent(pathname.split("/")[2] || "").replace(/-/g, " ");
    return navLinks.find((link) => link.category && link.category === slug)?.href ?? null;
  }
  return navLinks.find((link) => link.category === undefined && link.href === pathname)?.href ?? null;
}

function PrimaryNav() {
  const activeHref = useActiveHref();
  return (
    <nav aria-label="Primary" className="hidden items-center gap-gutter-lg md:flex">
      {navLinks.map((link) => {
        const active = link.href === activeHref;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={`border-b-2 py-gutter-xs text-label-lg transition-colors duration-150 ease-state-change ${
              active
                ? "border-primary text-primary"
                : "border-transparent text-on-surface-variant hover:text-on-surface"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

function StaticNav() {
  return (
    <nav aria-label="Primary" className="hidden items-center gap-gutter-lg md:flex">
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="border-b-2 border-transparent py-gutter-xs text-label-lg text-on-surface-variant hover:text-on-surface"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-outline-variant bg-surface-container-lowest">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-gutter-lg px-gutter-md sm:px-gutter-lg lg:px-page-margin">
          <Link href="/" className="flex shrink-0 items-center gap-gutter-sm" aria-label="SportsJira home">
            <Image
              src="/Sports%20Blog%20Brand%20Logo%20(4).png"
              alt=""
              width={2000}
              height={2000}
              className="h-8 w-8 object-contain"
              priority
            />
            <span className="font-headline text-headline-sm tracking-tight text-on-surface">
              Sports<span className="text-brand-blue">Jira</span>
            </span>
          </Link>

          <Suspense fallback={<StaticNav />}>
            <PrimaryNav />
          </Suspense>

          <div className="flex shrink-0 items-center gap-gutter-sm">
            <Link
              href="/search"
              aria-label="Search articles"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest text-title-lg text-on-surface-variant transition-colors duration-150 ease-state-change hover:bg-surface-container-low hover:text-on-surface"
            >
              <SearchIcon />
            </Link>
            <Link
              href="/#newsletter"
              className="hidden items-center justify-center rounded-lg bg-primary px-gutter-md py-gutter-sm text-label-lg text-on-primary transition-colors duration-150 ease-state-change hover:bg-primary-container sm:inline-flex"
            >
              Subscribe
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant text-title-lg text-on-surface md:hidden"
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-on-surface/50"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setMenuOpen(false);
          }}
        >
          <nav
            className="flex h-full w-[min(400px,100%)] flex-col overflow-y-auto bg-surface-container-lowest px-gutter-lg py-gutter-lg"
            aria-label="Main navigation"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sj-menu-heading"
          >
            <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-md">
              <p id="sj-menu-heading" className="eyebrow uppercase text-on-surface">
                Explore SportsJira
              </p>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                autoFocus
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant text-title-lg text-on-surface"
              >
                <CloseIcon />
              </button>
            </div>
            <div className="flex flex-col divide-y divide-outline-variant">
              {[...navLinks, ...drawerExtras].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-gutter-md font-headline text-headline-sm text-on-surface hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <Link
              href="/#newsletter"
              onClick={() => setMenuOpen(false)}
              className="mt-gutter-lg inline-flex items-center justify-center rounded-lg bg-primary px-gutter-md py-gutter-sm text-label-lg text-on-primary"
            >
              Subscribe
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
