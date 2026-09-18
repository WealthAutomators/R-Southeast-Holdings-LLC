"use client";

import Image from "next/image";
import Link from "next/link";
import { brandPhilosophy } from "@/data/homepage";
import { Container } from "@/components/ui/container";

export function BrandPhilosophy() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              {brandPhilosophy.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight md:text-5xl">
              {brandPhilosophy.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">{brandPhilosophy.description}</p>
            <ul className="mt-8 space-y-3">
              {brandPhilosophy.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm">
                  <span className="mt-2 h-px w-6 shrink-0 bg-brick" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className="mt-8 inline-block text-xs font-medium uppercase tracking-[0.16em] underline-offset-4 hover:underline"
            >
              Read more
            </Link>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden bg-muted md:aspect-[5/4]">
            <Image
              src={brandPhilosophy.image}
              alt={brandPhilosophy.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
