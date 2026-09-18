"use client";

import Image from "next/image";
import Link from "next/link";
import { getProductsBySlugs } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface LifestyleContent {
  eyebrow: string;
  title: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  image: string;
  productSlugs: readonly string[];
}

export function LifestyleFeature({ content, reverse = false }: { content: LifestyleContent; reverse?: boolean }) {
  const products = getProductsBySlugs(content.productSlugs);

  return (
    <section className={cn("py-16 md:py-24", reverse && "bg-ivory")}>
      <Container>
        <div className={cn("grid gap-8 lg:grid-cols-2 lg:gap-16", reverse && "lg:[&>*:first-child]:order-2")}>
          <div className="relative min-h-[360px] overflow-hidden bg-muted lg:min-h-[560px]">
            <Image
              src={content.image}
              alt={content.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              {content.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight md:text-5xl">{content.title}</h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">{content.description}</p>
            <Button asChild size="lg" className="mt-8 w-fit">
              <Link href={content.ctaLink}>{content.ctaText}</Link>
            </Button>
            <ul className="mt-10 grid grid-cols-2 gap-5">
              {products.map((product) => (
                <li key={product.id}>
                  <Link href={`/product/${product.slug}`} className="group block">
                    <div className="relative mb-3 aspect-square overflow-hidden bg-muted">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="200px"
                      />
                    </div>
                    <p className="text-sm font-medium leading-snug">{product.name}</p>
                    <p className="mt-0.5 text-sm text-muted-foreground">{formatPrice(product.salePrice ?? product.price)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
