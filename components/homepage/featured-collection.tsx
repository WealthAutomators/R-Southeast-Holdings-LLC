"use client";

import Link from "next/link";
import Image from "next/image";
import { featuredCollection, homepageFeaturedSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/product/product-card";

export function FeaturedCollection() {
  const products = getProductsBySlugs(homepageFeaturedSlugs);
  const lead = products[0];
  const rest = products.slice(1);

  return (
    <section className="border-y border-border bg-card py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Featured"
          title={featuredCollection.title}
          subtitle={featuredCollection.description}
          viewMoreLink="/shop"
        />
        <div className="grid gap-6 lg:grid-cols-12">
          {lead && (
            <Link href={`/product/${lead.slug}`} className="group lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                <Image
                  src={lead.images[0]}
                  alt={lead.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
              <div className="mt-4">
                <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{lead.category}</p>
                <h3 className="mt-1 font-serif text-2xl">{lead.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{lead.shortDescription}</p>
                <p className="mt-2 text-sm font-medium">{formatPrice(lead.salePrice ?? lead.price)}</p>
              </div>
            </Link>
          )}
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:col-span-7">
            {rest.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
