import { company } from "@/data/company";
import { testimonials } from "@/data/testimonials";
import { PageHero, PageSection } from "@/components/ui/page-layout";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "About",
  description: company.description,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={company.name}
        description="A Philadelphia shop for thoughtfully selected products — home, work, travel, and everyday objects made for contemporary city life."
        breadcrumbs={[{ label: "About" }]}
      />

      <Container className="pb-16">
        <div className="grid items-center gap-10 py-12 md:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden bg-muted md:aspect-[4/3]">
            <Image src="/banners/about.jpg" alt={`About ${company.name}`} fill className="object-cover" sizes="50vw" />
          </div>
          <PageSection title="The shop">
            <p>
              {company.name} is a curated retailer of useful, well-designed goods. We look for objects
              that belong in an apartment, on a commute, and at a weeknight table — not a catalog of everything,
              and not a financial-services brand wearing a storefront.
            </p>
            <p className="mt-4">
              The shop is based at {company.address.street}, {company.address.city}, {company.address.state} {company.address.zip}.
              From lighting and tableware to bags, layers, and small personal pieces, the catalog is assembled
              for contemporary everyday life.
            </p>
          </PageSection>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Thoughtful selection", desc: "Fewer products, chosen because they earn a place in a cupboard, a bag, or a weekday routine." },
            { title: "Modern utility", desc: "Compact where an apartment requires it, practical where a city asks more of daily objects." },
            { title: "Design, quietly", desc: "Premium-looking without costume luxury. Contemporary without becoming technical." },
          ].map(({ title, desc }) => (
            <div key={title} className="border border-border bg-card p-6">
              <h3 className="font-serif text-xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        <PageSection title="From the shop" className="mt-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.id} className="border border-border bg-card p-6">
                <StarRating rating={t.rating} showCount={false} size="md" />
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-4 text-sm font-medium">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.location}</p>
              </div>
            ))}
          </div>
        </PageSection>

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/shop">Shop the collection</Link>
          </Button>
        </div>
      </Container>
    </>
  );
}
