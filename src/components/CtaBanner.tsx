import { ArrowRight } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import ButtonLink from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { profile } from "@/data/profile";

interface CtaBannerProps {
  title?: string;
  description?: string;
}

export default function CtaBanner({
  title = "Let's talk about platform engineering.",
  description = "Cloud infrastructure, Kubernetes platforms, automation, observability, or the products I am building. I am always glad to compare notes.",
}: CtaBannerProps) {
  return (
    <section className="pb-20 sm:pb-28">
      <Container>
        <div className="gradient-border relative overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 sm:py-20">
          <div aria-hidden="true" className="pattern-dots fade-radial absolute inset-0" />
          <div
            aria-hidden="true"
            className="absolute -top-40 left-1/2 h-72 w-[46rem] max-w-none -translate-x-1/2 rounded-full bg-blue-500/20 blur-3xl"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-balance text-fg dark:text-white sm:text-4xl">{title}</h2>
            <p className="mt-5 text-base leading-relaxed text-pretty text-fg-muted sm:text-lg">{description}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/contact/" size="lg">
                Contact Me
                <ArrowRight
                  className="size-4 transition-transform group-hover/btn:translate-x-0.5"
                  aria-hidden="true"
                />
              </ButtonLink>
              <ButtonLink href={profile.github} external variant="secondary" size="lg">
                <GitHubIcon className="size-[18px]" />
                GitHub
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
