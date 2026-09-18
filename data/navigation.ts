import { NavLink } from "@/types";

export const navigationLinks: NavLink[] = [
  { label: "Shop", href: "/shop" },
  {
    label: "Collections",
    href: "/categories",
    children: [
      { label: "Home", href: "/categories/home" },
      { label: "Kitchen & Dining", href: "/categories/kitchen-dining" },
      { label: "Workspace", href: "/categories/workspace" },
      { label: "Travel", href: "/categories/travel" },
      { label: "Apparel", href: "/categories/apparel" },
      { label: "Personal", href: "/categories/personal" },
      { label: "Wellness", href: "/categories/wellness" },
      { label: "Outdoor", href: "/categories/outdoor" },
      { label: "Gifts", href: "/categories/gifts" },
    ],
  },
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Home", href: "/categories/home" },
  { label: "Everyday", href: "/categories/personal" },
  { label: "Work", href: "/categories/workspace" },
  { label: "Travel", href: "/categories/travel" },
  { label: "Personal", href: "/categories/personal" },
];

export const footerLinks = {
  shop: [
    { label: "All Products", href: "/shop" },
    { label: "New Arrivals", href: "/new-arrivals" },
    { label: "Best Sellers", href: "/best-sellers" },
    { label: "Collections", href: "/categories" },
  ],
  collections: [
    { label: "Home", href: "/categories/home" },
    { label: "Kitchen & Dining", href: "/categories/kitchen-dining" },
    { label: "Workspace", href: "/categories/workspace" },
    { label: "Travel", href: "/categories/travel" },
    { label: "Apparel", href: "/categories/apparel" },
    { label: "Personal", href: "/categories/personal" },
  ],
  customer: [
    { label: "Account", href: "/profile" },
    { label: "Wishlist", href: "/wishlist" },
    { label: "Track Order", href: "/track-order" },
    { label: "Shipping", href: "/shipping" },
    { label: "Returns", href: "/returns" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "About", href: "/about" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Refund Policy", href: "/refund" },
  ],
};

export const paymentMethods = [
  { name: "Visa", icon: "/payments/visa.svg" },
  { name: "Mastercard", icon: "/payments/mastercard.svg" },
  { name: "Amex", icon: "/payments/amex.svg" },
  { name: "PayPal", icon: "/payments/paypal.svg" },
  { name: "Apple Pay", icon: "/payments/apple-pay.svg" },
];
