import { EditorialCollection, Feature, HeroSlide, PromoBanner } from "@/types";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";
import { formatPrice } from "@/lib/format";

export const utilityBarMessage = `Complimentary shipping on orders ${formatPrice(FREE_SHIPPING_THRESHOLD)}+  ·  Walnut Street, Philadelphia`;

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    eyebrow: "R Southeast Holdings LLC",
    headline: "City living, well considered.",
    description:
      "Thoughtfully selected goods for home, work, and the walk between — assembled for contemporary rooms and everyday city life.",
    ctaText: "Shop the collection",
    ctaLink: "/shop",
    secondaryCtaText: "New arrivals",
    secondaryCtaLink: "/new-arrivals",
  },
];

export const brandIntroduction = {
  eyebrow: "R Southeast Holdings LLC",
  title: "A shop for the way a city is actually lived in.",
  description:
    "We select objects that earn a place in an apartment: lamps that work after dark, bags that take a commute, tableware for weeknights as much as guests. Quiet utility, considered design, nothing ceremonial.",
};

export const shopCollections: EditorialCollection[] = [
  {
    slug: "at-home",
    name: "At Home",
    description: "Light, textile, and storage for rooms in daily use.",
    image: "/lifestyle/at-home.jpg",
    href: "/categories/home",
  },
  {
    slug: "work",
    name: "Work",
    description: "Desk tools and lighting for a calmer workday.",
    image: "/lifestyle/work.jpg",
    href: "/categories/workspace",
  },
  {
    slug: "everyday",
    name: "Everyday",
    description: "Apparel and personal pieces for the week as it runs.",
    image: "/lifestyle/everyday.jpg",
    href: "/categories/apparel",
  },
  {
    slug: "travel",
    name: "Travel",
    description: "Bags and compact kit for commuting and short trips.",
    image: "/lifestyle/travel.jpg",
    href: "/categories/travel",
  },
  {
    slug: "personal",
    name: "Personal",
    description: "Wallets, watches, and the small objects you carry.",
    image: "/lifestyle/personal.jpg",
    href: "/categories/personal",
  },
  {
    slug: "entertain",
    name: "Entertain",
    description: "Tableware for dinners that start after work.",
    image: "/lifestyle/entertain.jpg",
    href: "/categories/kitchen-dining",
  },
  {
    slug: "outdoor",
    name: "Outdoor",
    description: "Stoop, balcony, and small outdoor living.",
    image: "/lifestyle/outdoor.jpg",
    href: "/categories/outdoor",
  },
];

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Free shipping over $75",
    description: "Standard delivery in 3–5 business days.",
  },
  {
    id: "2",
    icon: "rotate",
    title: "30-day returns",
    description: "Unused items, original packaging.",
  },
  {
    id: "3",
    icon: "star",
    title: "Chosen for daily use",
    description: "A considered catalog, not a marketplace of everything.",
  },
];

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageDealsSlugs = [
  "meridian-knit-throw",
  "electric-kettle",
  "bath-towel-set",
] as const;

export const homepageFeaturedSlugs = [
  "arc-floor-lamp",
  "minimalist-daypack",
  "civic-table-lamp",
  "walnut-cutting-board",
  "utility-overshirt",
  "round-entry-mirror",
  "canvas-weekender",
  "stoneware-dinner-plate",
] as const;

export const homepageNewArrivalSlugs = [
  "grid-wall-clock",
  "study-line-print",
  "matte-flatware-set",
  "hardcover-notebook",
  "weekly-desk-planner",
  "leather-luggage-tag",
  "merino-crew-sweater",
  "wool-city-scarf",
] as const;

export const homepageBestsellerSlugs = [
  "everyday-ceramic-mug",
  "minimalist-daypack",
  "bath-towel-set",
  "yoga-mat",
  "commute-travel-tumbler",
  "leather-wallet",
  "city-umbrella",
  "scented-room-candle",
] as const;

export const cityEdit = {
  eyebrow: "The City Edit",
  title: "Made for the rooms between work and home.",
  description:
    "A daypack, a lamp that works after six, a mug that survives a commute. These are the pieces that make apartment living easier to organize and more pleasant to occupy.",
  ctaText: "Shop the edit",
  ctaLink: "/shop",
  image: "/banners/city-edit.jpg",
  productSlugs: [
    "minimalist-daypack",
    "civic-table-lamp",
    "commute-travel-tumbler",
    "entry-coat-hooks",
  ] as const,
};

export const homeWork = {
  eyebrow: "Home + Work",
  title: "A desk that doesn't look like an office.",
  description:
    "Lighting, organization, and the small tools that keep a kitchen table from becoming a permanent workstation. For professionals, students, and anyone working from a city apartment.",
  ctaText: "Shop workspace",
  ctaLink: "/categories/workspace",
  image: "/banners/home-work.jpg",
  productSlugs: [
    "standing-desk-lamp",
    "aluminum-laptop-stand",
    "hardcover-notebook",
    "ceramic-pen-cup",
  ] as const,
};

export const everydayCarry = {
  eyebrow: "Everyday carry",
  title: "Packed for the commute, not the expedition.",
  description:
    "Bags, umbrellas, and personal kit for moving through the city — to the office, the station, or a couple of nights away.",
  ctaText: "Shop travel",
  ctaLink: "/categories/travel",
  image: "/banners/travel.jpg",
  productSlugs: [
    "canvas-weekender",
    "compact-crossbody",
    "city-umbrella",
    "leather-wallet",
  ] as const,
};

export const architecturalEditorial = {
  eyebrow: "Material & form",
  title: "Built like the street it sits on.",
  description:
    "Brick, stone, and quiet interiors. A campaign for objects that belong in contemporary rooms — not souvenirs of a city, but the goods that make living here work.",
  ctaText: "Explore home",
  ctaLink: "/categories/home",
  image: "/banners/architecture.jpg",
};

export const brandPhilosophy = {
  eyebrow: "Approach",
  title: "Thoughtful selection. Modern utility.",
  description:
    "R Southeast Holdings LLC is not a holding company in the financial sense. It is a shop: a curated set of well-designed, practical goods for contemporary everyday life. We look for quality you can feel, compact where an apartment requires it, and design that stays out of the way.",
  points: [
    "Selected for use, not for display",
    "Home, work, travel, and personal in one catalog",
    "Premium-looking without the costume of luxury",
    "Quality that holds up to daily city living",
  ],
  image: "/banners/philosophy.jpg",
};

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: `Free shipping on orders ${formatPrice(FREE_SHIPPING_THRESHOLD)}+`,
  description: "Standard delivery in 3–5 business days, on us when you spend seventy-five or more.",
  buttonText: "Shop all",
  buttonLink: "/shop",
  image: "/banners/architecture.jpg",
};

export const aboutSection = {
  title: "A considered catalog.",
  description:
    "R Southeast Holdings LLC gathers useful, well-designed objects for contemporary city living — from Walnut Street in Philadelphia, for rooms, commutes, and the days in between.",
  checklist: [
    "A focused catalog across home, work, travel, and personal",
    "Pieces chosen for everyday utility",
    "Design that is modern without becoming technical",
    "Quality you can live with, not just look at",
  ],
  buttonText: "Our approach",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};

export const featuredCollection = {
  title: "Featured",
  description: "A few pieces we keep returning to — lighting, bags, tableware, and layers.",
  bannerImage: "/banners/philosophy.jpg",
  categorySlug: "home",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Home", slug: "home" },
  { label: "Kitchen", slug: "kitchen-dining" },
  { label: "Travel", slug: "travel" },
  { label: "Apparel", slug: "apparel" },
];

export const newsletter = {
  title: "Notes from the shop.",
  description: "New pieces and a short letter, sent only when there is something worth saying.",
  placeholder: "Your email",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];
