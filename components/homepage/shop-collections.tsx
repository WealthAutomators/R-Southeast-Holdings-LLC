"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { shopCollections } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function ShopCollections() {
  const featured = shopCollections.slice(0, 3);
  const rest = shopCollections.slice(3);

  return (
    <section className="py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Shop by lifestyle"
          title="How the city is lived."
          subtitle="Collections organized around rooms, commutes, and the days between — not a wall of category icons."
        />
        <div className="grid gap-4 md:grid-cols-12">
          {featured.map((collection, index) => (
            <motion.div
              key={collection.slug}
              className={index === 0 ? "md:col-span-6" : "md:col-span-3"}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <Link href={collection.href} className="group block">
                <div className={`relative overflow-hidden bg-muted ${index === 0 ? "aspect-[4/5] md:aspect-[4/5]" : "aspect-[3/4]"}`}>
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes={index === 0 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 25vw"}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-primary-foreground md:p-6">
                    <h3 className="font-serif text-2xl md:text-3xl">{collection.name}</h3>
                    <p className="mt-1 max-w-sm text-sm text-primary-foreground/85">{collection.description}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((collection, index) => (
            <motion.div
              key={collection.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
            >
              <Link href={collection.href} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/65 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-primary-foreground">
                    <h3 className="font-serif text-xl">{collection.name}</h3>
                    <p className="mt-1 text-sm text-primary-foreground/80">{collection.description}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
