"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import LogoMark from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { buttonClass } from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { profile } from "@/data/profile";
import { contactNavItem, navigation } from "@/data/site";
import { cn } from "@/lib/cn";

// Matches the `xl` breakpoint, where the full navigation replaces the menu button.
const desktopQuery = "(min-width: 80rem)";

function withTrailingSlash(path: string) {
  return path.endsWith("/") ? path : `${path}/`;
}

export default function Navbar() {
  const pathname = usePathname();
  const current = withTrailingSlash(pathname);

  // The menu is open "on" a path, so navigating to another page closes it without an effect.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  useEffect(() => {
    if (!open) return;

    const close = () => setOpenOn(null);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const desktop = window.matchMedia(desktopQuery);
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", close);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  const isActive = (href: string) => current.startsWith(href);

  return (
    <header className="sticky top-0 z-50">
      {/* The blur sits on its own layer so the header does not become a containing block for the menu. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 border-b border-black/[0.06] bg-canvas/85 backdrop-blur-xl dark:border-white/[0.07] dark:bg-canvas/75"
      />

      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          onClick={() => setOpenOn(null)}
          className="flex items-center gap-3 rounded-lg"
          aria-label={`${profile.name}, home`}
        >
          <LogoMark />
          <span className="text-[15px] font-semibold tracking-tight text-fg dark:text-white">{profile.name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      active ? "bg-white/[0.08] text-white" : "text-fg-muted hover:bg-white/[0.05] hover:text-white",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle className="hidden sm:grid" />
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
            className="hidden size-9 place-items-center rounded-lg text-fg-muted transition-colors hover:bg-black/[0.06] hover:text-fg dark:hover:bg-white/[0.06] dark:hover:text-white sm:grid"
          >
            <GitHubIcon className="size-[18px]" />
          </a>
          {/* Wrapper, not a class on the link: the button already sets its own display value. */}
          <div className="hidden sm:block">
            <Link
              href={contactNavItem.href}
              aria-current={isActive(contactNavItem.href) ? "page" : undefined}
              className={buttonClass("primary", "sm")}
            >
              {contactNavItem.label}
              <ArrowRight
                className="size-4 transition-transform group-hover/btn:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpenOn(open ? null : pathname)}
            className="grid size-10 place-items-center rounded-lg border border-line-strong bg-black/[0.03] text-fg transition-colors hover:bg-black/[0.06] dark:bg-white/[0.04] dark:hover:bg-white/[0.08] xl:hidden"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {open ? (
        <div
          id="mobile-navigation"
          className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] animate-fade-in overflow-y-auto border-t border-black/[0.06] bg-canvas/[0.97] backdrop-blur-xl dark:border-white/[0.07] xl:hidden"
        >
          <Container className="py-6">
            <nav aria-label="Primary">
              <ul className="grid gap-1 sm:grid-cols-2 sm:gap-2">
                {navigation.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setOpenOn(null)}
                        className={cn(
                          "flex items-center justify-between rounded-xl border px-4 py-3.5 text-base font-medium transition-colors",
                          active
                            ? "border-accent/40 bg-accent/10 text-white"
                            : "border-transparent text-fg-muted hover:bg-white/[0.05] hover:text-white",
                        )}
                      >
                        {item.label}
                        <ArrowRight className="size-4 opacity-60" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Phones only: from sm up the header itself shows the Contact and GitHub buttons. */}
            <div className="mt-6 grid gap-3 border-t border-white/[0.07] pt-6 sm:hidden">
              <Link
                href={contactNavItem.href}
                onClick={() => setOpenOn(null)}
                className={buttonClass("primary", "lg", "w-full")}
              >
                {contactNavItem.label}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass("secondary", "lg", "w-full")}
              >
                <GitHubIcon className="size-[18px]" />
                GitHub
              </a>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
