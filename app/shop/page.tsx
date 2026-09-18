import { Suspense } from "react";
import { ShopContent } from "@/components/shop/shop-content";

export const metadata = {
  title: "Shop",
  description: "Shop considered goods for contemporary city living from R Southeast Holdings LLC.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="py-16 text-center">Loading...</div>}>
      <ShopContent />
    </Suspense>
  );
}
