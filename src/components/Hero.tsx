import Image from "next/image";
import { ArrowDown, ArrowRight, Mail } from "lucide-react";
import { FloatingOrbs } from "@/components/AnimatedBackground";
import ProfileManifest from "@/components/ProfileManifest";
import ResumeButton from "@/components/ResumeButton";
import ButtonLink from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="pattern-grid fade-radial absolute inset-0 -z-10" />
      <FloatingOrbs />

      <Container className="grid items-center gap-14 pb-14 pt-12 sm:pt-16 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-10 lg:pb-20 lg:pt-24">
        <div className="animate-fade-up">
          {/* Profile picture - mobile */}
          <div className="mb-8 flex justify-center lg:hidden">
            <div className="relative">
              <div className="profile-glow absolute inset-0 rounded-full" />
              <Image
                src="/profile.jpg"
                alt={profile.name}
                width={160}
                height={160}
                className="relative size-40 rounded-full border-4 border-surface-2 object-cover shadow-2xl ring-2 ring-accent/20"
                priority
              />
              <div className="absolute -bottom-1 -right-1 flex size-10 items-center justify-center rounded-full border-2 border-surface bg-accent text-white shadow-lg">
                <Icon name="cloud" className="size-5" />
              </div>
            </div>
          </div>

          <Eyebrow>{profile.name}</Eyebrow>

          <h1 className="mt-6 text-[2.7rem] font-semibold leading-[1.04] tracking-tight text-slate-800 dark:text-white sm:text-6xl lg:text-[4.1rem]">
            {profile.headline.lead}
            <span className="block bg-linear-to-r from-blue-600 via-blue-500 to-cyan-500 bg-clip-text pb-2 text-transparent dark:from-blue-400 dark:via-sky-300 dark:to-cyan-300">
              {profile.headline.accent}
            </span>
          </h1>

          <p className="mt-5 text-lg font-medium text-fg sm:text-xl">{profile.subheadline}</p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {profile.titles.map((title) => (
              <li
                key={title}
                className="rounded-full border border-line-strong bg-black/[0.03] px-3.5 py-1.5 font-mono text-xs text-fg-muted dark:bg-white/[0.04]"
              >
                {title}
              </li>
            ))}
          </ul>

          <div className="mt-7 max-w-xl space-y-4 text-base leading-relaxed text-fg-muted">
            {profile.introduction.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/#explore" size="lg">
              Explore My Work
              <ArrowDown
                className="size-4 transition-transform group-hover/btn:translate-y-0.5"
                aria-hidden="true"
              />
            </ButtonLink>
            <ButtonLink href="/projects/" variant="secondary" size="lg">
              View Engineering Projects
              <ArrowRight
                className="size-4 transition-transform group-hover/btn:translate-x-0.5"
                aria-hidden="true"
              />
            </ButtonLink>
            <ResumeButton size="lg" />
            <ButtonLink href="/contact/" variant="ghost" size="lg">
              <Mail className="size-4" aria-hidden="true" />
              Contact Me
            </ButtonLink>
          </div>
        </div>

        <ProfileManifest />
      </Container>

      <Container className="pb-20 sm:pb-24">
        <h2 className="sr-only">Career highlights</h2>
        <ul className="grid animate-fade-up grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line [animation-delay:220ms] md:grid-cols-3 xl:grid-cols-6">
          {profile.highlights.map((highlight) => (
            <li key={highlight.label} className="flex min-h-36 flex-col justify-between gap-6 bg-surface p-5 sm:p-6">
              <Icon name={highlight.icon} className="size-5 text-accent" />
              {highlight.value ? (
                <p>
                  <span className="block text-3xl font-semibold tracking-tight text-fg dark:text-white sm:text-4xl">
                    {highlight.value}
                  </span>
                  <span className="mt-1 block text-sm text-fg-muted">{highlight.label}</span>
                </p>
              ) : (
                <p className="text-[15px] font-medium leading-snug text-fg">{highlight.label}</p>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
