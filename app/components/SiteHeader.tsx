"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks } from "../site";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header className="nh-header">
        <nav className="nh-nav">
          <Link href="/" className="nh-brand">
            <Image
              src="/assets/logo.png"
              alt="Dr Nader Hemine"
              width={184}
              height={46}
              priority
              className="nh-logo"
            />
          </Link>

          <div className="nh-nav-links">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                className={`nh-navlink${isActive(link.href) ? " is-active" : ""}`}
                aria-current={isActive(link.href) ? "page" : undefined}
                href={link.href}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <Link className="nh-cta nh-cta--gold nh-nav-cta" href="/contato">
            Agendar consulta
          </Link>

          <button
            type="button"
            className={`nh-nav-toggle${menuOpen ? " is-open" : ""}`}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="nh-mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="nh-burger" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </nav>
      </header>

      <div
        className={`nh-menu-scrim${menuOpen ? " is-open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      <div
        id="nh-mobile-menu"
        className={`nh-menu${menuOpen ? " is-open" : ""}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="nh-menu-head">
          <Image
            src="/assets/logo.png"
            alt="Dr Nader Hemine"
            width={168}
            height={42}
            className="nh-logo nh-logo--menu"
          />
          <button
            type="button"
            aria-label="Fechar menu"
            onClick={() => setMenuOpen(false)}
            className="nh-menu-close"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="nh-menu-links">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nh-menu-link${isActive(link.href) ? " is-active" : ""}`}
              aria-current={isActive(link.href) ? "page" : undefined}
              style={{ transitionDelay: `${menuOpen ? 120 + i * 55 : 0}ms` }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          <Link
            className="nh-menu-cta"
            href="/contato"
            style={{
              transitionDelay: `${menuOpen ? 120 + navLinks.length * 55 : 0}ms`,
            }}
            onClick={() => setMenuOpen(false)}
          >
            <span>Agendar consulta</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h13M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </>
  );
}
