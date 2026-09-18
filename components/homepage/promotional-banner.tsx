import Link from "next/link";
import { promotionalBanner } from "@/data/homepage";
import { Container } from "@/components/ui/container";

export function PromotionalBanner() {
  return (
    <section className="bg-primary text-primary-foreground">
      <Container className="flex flex-col items-start justify-between gap-6 py-12 md:flex-row md:items-center md:py-16">
        <div>
          <h2 className="font-serif text-3xl font-medium tracking-tight md:text-4xl">
            {promotionalBanner.title}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-primary-foreground/80 md:text-base">
            {promotionalBanner.description}
          </p>
        </div>
        <Link
          href={promotionalBanner.buttonLink}
          className="border border-primary-foreground/70 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] transition-colors hover:bg-primary-foreground hover:text-foreground"
        >
          {promotionalBanner.buttonText}
        </Link>
      </Container>
    </section>
  );
}
