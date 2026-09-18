import { Category } from "@/types";
import { products } from "./products";

export const categories: Category[] = [
  {
    id: "1",
    slug: "home",
    name: "Home",
    image: "/categories/home.jpg",
    description: "Lighting, textiles, and objects for contemporary rooms.",
    productCount: 0,
  },
  {
    id: "2",
    slug: "kitchen-dining",
    name: "Kitchen & Dining",
    image: "/categories/kitchen-dining.jpg",
    description: "Tableware and tools for everyday cooking and hosting.",
    productCount: 0,
  },
  {
    id: "3",
    slug: "workspace",
    name: "Workspace",
    image: "/categories/workspace.jpg",
    description: "Desk tools and lighting for a calmer workday.",
    productCount: 0,
  },
  {
    id: "4",
    slug: "travel",
    name: "Travel",
    image: "/categories/travel.jpg",
    description: "Bags and compact kit for commuting and short trips.",
    productCount: 0,
  },
  {
    id: "5",
    slug: "apparel",
    name: "Apparel",
    image: "/categories/apparel.jpg",
    description: "Straightforward layers for city weather and workdays.",
    productCount: 0,
  },
  {
    id: "6",
    slug: "personal",
    name: "Personal",
    image: "/categories/personal.jpg",
    description: "Wallets, watches, and small daily accessories.",
    productCount: 0,
  },
  {
    id: "7",
    slug: "wellness",
    name: "Wellness",
    image: "/categories/wellness.jpg",
    description: "Compact fitness and recovery pieces for apartment living.",
    productCount: 0,
  },
  {
    id: "8",
    slug: "outdoor",
    name: "Outdoor",
    image: "/categories/outdoor.jpg",
    description: "Balcony, stoop, and small outdoor living essentials.",
    productCount: 0,
  },
  {
    id: "9",
    slug: "gifts",
    name: "Gifts",
    image: "/categories/gifts.jpg",
    description: "Considered objects that travel well as presents.",
    productCount: 0,
  },
].map((category) => ({
  ...category,
  productCount: products.filter((p) => p.categorySlug === category.slug).length,
}));

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
