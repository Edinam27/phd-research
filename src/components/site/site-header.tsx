"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import { PRIMARY_NAV } from "@/lib/site";
import { Logo } from "@/components/site/logo";

/**
 * Shared marketing header for the public pages (homepage, per-tab pages,
 * blog, FAQ). Ink chrome bar, paper canvas — the same 60-30-10 palette as
 * the app itself, so a visitor crosses from the site into the studio with no
 * visual jolt.
 *
 * Mobile: the hamburger opens a full-width dropdown panel under the bar with
 * every primary nav item plus Sign in. The panel closes on navigation, on
 * Escape, and on link tap.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the drawer whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Escape closes; lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-ink-line bg-ink text-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Kadi Research Studio home">
          <Logo size="md" />
          <span className="font-serif text-[15px] font-semibold tracking-tight">Kadi Research Studio</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {PRIMARY_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[13.5px] transition-colors ${
                pathname === item.href ? "text-white" : "text-ink-muted hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/login"
            className="hidden text-[13.5px] text-ink-muted transition-colors hover:text-white sm:inline"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="rounded-md bg-accent px-4 py-2 text-[13.5px] font-semibold text-white shadow-sm transition-colors hover:bg-accent-2"
          >
            Start free
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="rounded-md border border-ink-line p-2 text-ink-muted transition-colors hover:text-white md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobile nav panel */}
      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-ink-line bg-ink px-5 pb-6 pt-3 md:hidden"
        >
          <ul className="flex flex-col">
            {PRIMARY_NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block border-b border-ink-line/60 py-3.5 text-[15px] font-medium transition-colors ${
                    pathname === item.href ? "text-white" : "text-ink-muted hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-4">
              <Link
                href="/login"
                className="block rounded-md border border-ink-line px-4 py-3 text-center text-[14px] font-medium text-ink-muted transition-colors hover:text-white"
              >
                Sign in
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
