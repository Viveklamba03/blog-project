"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const menuLinks = [
  { label: "Home", href: "/" },
  { label: "Cricket", href: "/?category=Cricket" },
  { label: "About us", href: "/about-us" },
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy-policy" },
  { label: "Contact us", href: "/contact" },
];

const Header = () => {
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
      <style>{`
        .sb-header {
          font-family: Arial, sans-serif;
          background: #ffffff;
          border-bottom: 1px solid #e5e7eb;
          position: sticky;
          top: 0;
          z-index: 100;
          box-shadow: 0 1px 8px rgba(0,0,0,0.06);
        }

        .sb-main-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 32px;
          max-width: 1200px;
          margin: 0 auto;
          height: 68px;
        }

        .sb-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
        }

        .sb-logo-image {
          width: 44px;
          height: 44px;
          object-fit: contain;
          flex-shrink: 0;
        }

        .sb-logo-name {
          font-size: 20px;
          font-weight: 700;
          color: #111827;
        }

        .sb-logo-name span { color: #1d4ed8; }

        .sb-menu-button {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          color: #111827;
          background: transparent;
          border: 1px solid #d1d5db;
          border-radius: 999px;
          font: inherit;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
        }

        .sb-menu-button:hover,
        .sb-menu-button:focus-visible { border-color: #166534; color: #166534; }

        .sb-menu-icon { display: grid; gap: 4px; }
        .sb-menu-icon span { display: block; width: 18px; height: 2px; background: currentColor; }

        .sb-menu-overlay {
          position: fixed;
          inset: 0;
          z-index: 110;
          display: flex;
          justify-content: flex-end;
          background: rgba(15, 23, 42, .58);
          backdrop-filter: blur(3px);
        }

        .sb-menu-panel {
          box-sizing: border-box;
          width: min(460px, 100%);
          height: 100%;
          padding: 30px clamp(24px, 6vw, 56px);
          overflow-y: auto;
          background: #fff;
          box-shadow: -18px 0 48px rgba(15, 23, 42, .16);
          animation: sb-menu-in .2s ease-out;
        }

        @keyframes sb-menu-in {
          from { transform: translateX(24px); opacity: .7; }
          to { transform: translateX(0); opacity: 1; }
        }

        .sb-menu-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 28px;
          border-bottom: 1px solid #e5e7eb;
        }

        .sb-menu-heading { margin: 0; color: #111827; font-size: 13px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; }
        .sb-menu-close {
          width: 42px;
          height: 42px;
          border: 1px solid #d1d5db;
          border-radius: 50%;
          background: #fff;
          color: #111827;
          font-size: 24px;
          line-height: 1;
          cursor: pointer;
        }

        .sb-menu-links { display: grid; padding-top: 16px; }
        .sb-menu-links a {
          padding: 15px 0;
          border-bottom: 1px solid #f1f5f9;
          color: #1f2937;
          font-size: clamp(20px, 5vw, 27px);
          font-weight: 600;
          text-decoration: none;
          transition: color .15s, padding-left .15s;
        }
        .sb-menu-links a:hover,
        .sb-menu-links a:focus-visible { padding-left: 6px; color: #166534; }

        .sb-menu-caption { margin: 28px 0 0; color: #64748b; font-size: 13px; line-height: 1.6; }

        @media (max-width: 600px) {
          .sb-main-row { height: 62px; padding: 0 16px; }
          .sb-logo-image { width: 38px; height: 38px; }
          .sb-logo-name { font-size: 18px; }
          .sb-menu-panel { padding-top: 22px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .sb-menu-panel { animation: none; }
          .sb-menu-links a { transition: none; }
        }
      `}</style>

      <header className="sb-header">
        <div className="sb-main-row">
          <Link href="/" className="sb-logo" aria-label="SportsJira home">
            <Image
              src="/Sports%20Blog%20Brand%20Logo%20(4).png"
              alt=""
              width={2000}
              height={2000}
              className="sb-logo-image"
              priority
            />
            <span className="sb-logo-name">
              Sports<span>Jira</span>
            </span>
          </Link>

          <button
            className="sb-menu-button"
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
          >
            <span className="sb-menu-icon" aria-hidden="true"><span /><span /><span /></span>
            Menu
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          className="sb-menu-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setMenuOpen(false);
          }}
        >
          <nav className="sb-menu-panel" aria-label="Main navigation" role="dialog" aria-modal="true" aria-labelledby="sb-menu-heading">
            <div className="sb-menu-top">
              <p className="sb-menu-heading" id="sb-menu-heading">Explore SportsJira</p>
              <button
                type="button"
                className="sb-menu-close"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                autoFocus
              >
                ×
              </button>
            </div>
            <div className="sb-menu-links">
              {menuLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </Link>
              ))}
            </div>
            <p className="sb-menu-caption">Sports news, cricket coverage, and match analysis from SportsJira.</p>
          </nav>
        </div>
      )}
    </>
  );
};

export default Header;
