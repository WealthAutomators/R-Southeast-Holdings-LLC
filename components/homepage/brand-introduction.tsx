"use client";

import { motion } from "framer-motion";
import { brandIntroduction } from "@/data/homepage";
import { Container } from "@/components/ui/container";

export function BrandIntroduction() {
  return (
    <section className="border-b border-border bg-ivory py-20 md:py-28">
      <Container>
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted-foreground">
            {brandIntroduction.eyebrow}
          </p>
          <h2 className="mt-5 font-serif text-4xl font-medium leading-tight tracking-tight md:text-5xl lg:text-6xl">
            {brandIntroduction.title}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {brandIntroduction.description}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
