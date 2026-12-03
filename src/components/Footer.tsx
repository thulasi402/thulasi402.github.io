import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import LogoMark from "@/components/Logo";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import Container from "@/components/ui/Container";
import { profile } from "@/data/profile";
import { buildYear, contactNavItem, navigation, site, type NavItem } from "@/data/site";

const byHref = (href: string) => navigation.find((item) => item.href === href);

function pick(hrefs: string[]): NavItem[] {
  return hrefs.map(byHref).filter((item): item is NavItem => Boolean(item));
}

const columns: { title: string; items: NavItem[] }[] = [
  { title: "Profile", items: pick(["/about/", "/experience/", "/expertise/", "/certifications/"]) },
  { title: "Work", items: pick(["/projects/", "/architecture/", "/products/", "/open-source/"]) },
];

const socialClass =
  "grid size-10 place-items-center rounded-xl border border-line bg-white/[0.03] text-fg-muted transition-colors hover:border-accent/50 hover:text-fg dark:text-white";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-surface/50">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3 rounded-lg" aria-label={`${profile.name}, home`}>
              <LogoMark />
              <span className="text-[15px] font-semibold tracking-tight text-fg dark:text-white">{profile.name}</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-fg-muted">
              {profile.role} working on cloud infrastructure, Kubernetes platforms, and infrastructure automation.
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm text-fg-subtle">
              <MapPin className="size-4" aria-hidden="true" />
              {profile.location}
            </p>
            <ul className="mt-6 flex gap-2">
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile (opens in a new tab)"
                  className={socialClass}
                >
                  <GitHubIcon className="size-[18px]" />
                </a>
              </li>
              {profile.linkedIn ? (
                <li>
                  <a
                    href={profile.linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile (opens in a new tab)"
                    className={socialClass}
                  >
                    <LinkedInIcon className="size-[17px]" />
                  </a>
                </li>
              ) : null}
              {profile.email ? (
                <li>
                  <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.name}`} className={socialClass}>
                    <Mail className="size-[18px]" aria-hidden="true" />
                  </a>
                </li>
              ) : null}
            </ul>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-fg-subtle">
                  {column.title}
                </h2>
                <ul className="mt-5 space-y-3">
                  {column.items.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="text-sm text-fg-muted transition-colors hover:text-fg dark:text-white">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h2 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-fg-subtle">Connect</h2>
              <ul className="mt-5 space-y-3">
                <li>
                  <Link
                    href={contactNavItem.href}
                    className="text-sm text-fg-muted transition-colors hover:text-fg dark:text-white"
                  >
                    {contactNavItem.label}
                  </Link>
                </li>
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-fg-muted transition-colors hover:text-fg dark:text-white"
                  >
                    GitHub
                  </a>
                </li>
                {profile.linkedIn ? (
                  <li>
                    <a
                      href={profile.linkedIn}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-fg-muted transition-colors hover:text-fg dark:text-white"
                    >
                      LinkedIn
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/[0.07] pt-6 text-xs text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {buildYear} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono">{site.url.replace("https://", "")}</p>
        </div>
      </Container>
    </footer>
  );
}
