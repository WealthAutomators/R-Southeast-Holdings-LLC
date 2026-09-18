"use client";

import Image from "next/image";
import Link from "next/link";
import { cityEdit } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function CityEdit() {
  const products = getProductsBySlugs(cityEdit.productSlugs);

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="grid items-stretch gap-0 lg:grid-cols-12">
          <div className="relative min-h-[420px] overflow-hidden bg-muted lg:col-span-7 lg:min-h-[680px]">
            <Image
              src={cityEdit.image}
              alt={cityEdit.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </div>
          <div className="flex flex-col justify-center border border-t-0 border-border bg-ivory px-6 py-10 sm:px-10 lg:col-span-5 lg:border-l-0 lg:border-t lg:px-12">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              {cityEdit.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight md:text-5xl">
              {cityEdit.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">{cityEdit.description}</p>
            <Button asChild size="lg" className="mt-8 w-fit">
              <Link href={cityEdit.ctaLink}>{cityEdit.ctaText}</Link>
            </Button>
            <ul className="mt-10 grid grid-cols-2 gap-4">
              {products.map((product) => (
                <li key={product.id}>
                  <Link href={`/product/${product.slug}`} className="group block">
                    <div className="relative mb-3 aspect-[4/5] overflow-hidden bg-muted">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="180px"
                      />
                    </div>
                    <p className="text-sm font-medium">{product.name}</p>
                    <p className="text-sm text-muted-foreground">{formatPrice(product.salePrice ?? product.price)}</p>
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
