"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { architecturalEditorial } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function ArchitecturalEditorial() {
  return (
    <section className="relative min-h-[70vh] overflow-hidden md:min-h-[80vh]">
      <Image
        src={architecturalEditorial.image}
        alt={architecturalEditorial.title}
        fill
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-foreground/45" />
      <Container className="relative flex min-h-[70vh] items-center py-20 md:min-h-[80vh]">
        <motion.div
          className="max-w-xl text-primary-foreground"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.28em]">{architecturalEditorial.eyebrow}</p>
          <h2 className="mt-4 font-serif text-4xl font-medium leading-tight tracking-tight md:text-6xl">
            {architecturalEditorial.title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-primary-foreground/88 md:text-lg">
            {architecturalEditorial.description}
          </p>
          <Button asChild size="lg" className="mt-8 bg-background text-foreground hover:bg-ivory">
            <Link href={architecturalEditorial.ctaLink}>{architecturalEditorial.ctaText}</Link>
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}
