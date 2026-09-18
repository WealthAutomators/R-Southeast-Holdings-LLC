import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact R Southeast Holdings LLC at 1401 Walnut St, Philadelphia, PA 19102.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
