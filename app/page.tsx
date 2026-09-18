import { HeroBanner } from "@/components/homepage/hero-banner";
import { BrandIntroduction } from "@/components/homepage/brand-introduction";
import { ShopCollections } from "@/components/homepage/shop-collections";
import { FeaturedCollection } from "@/components/homepage/featured-collection";
import { CityEdit } from "@/components/homepage/city-edit";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { LifestyleFeature } from "@/components/homepage/lifestyle-feature";
import { BestSellers } from "@/components/homepage/best-sellers";
import { ArchitecturalEditorial } from "@/components/homepage/architectural-editorial";
import { PromotionalBanner } from "@/components/homepage/promotional-banner";
import { BrandPhilosophy } from "@/components/homepage/brand-philosophy";
import { Newsletter } from "@/components/homepage/newsletter";
import { everydayCarry, homeWork } from "@/data/homepage";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <BrandIntroduction />
      <ShopCollections />
      <FeaturedCollection />
      <CityEdit />
      <NewArrivals />
      <LifestyleFeature content={homeWork} />
      <LifestyleFeature content={everydayCarry} reverse />
      <BestSellers />
      <ArchitecturalEditorial />
      <PromotionalBanner />
      <BrandPhilosophy />
      <Newsletter />
    </>
  );
}
