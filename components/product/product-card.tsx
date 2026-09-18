"use client";

import { memo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import { Product } from "@/types";
import { formatPrice } from "@/lib/format";
import { useWishlist } from "@/context/WishlistContext";
import { StarRating } from "@/components/ui/star-rating";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export const ProductCard = memo(function ProductCard({ product, className }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { toggleWishlist, isInWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);
  const hasDiscount = product.salePrice && product.salePrice < product.price;

  return (
    <motion.div
      className={cn("group relative flex flex-col", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={false}
      whileInView={{ y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div className="relative aspect-[4/5] overflow-hidden border border-border/80 bg-muted">
        <Link href={`/product/${product.slug}`} className="block h-full w-full">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            loading="lazy"
            className={cn(
              "object-cover transition-all duration-700",
              isHovered && product.images[1] ? "opacity-0 scale-105" : "opacity-100"
            )}
            sizes="(max-width: 768px) 50vw, 25vw"
          />
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt={`${product.name} alternate view`}
              fill
              loading="lazy"
              className={cn(
                "object-cover transition-all duration-700",
                isHovered ? "opacity-100 scale-105" : "opacity-0"
              )}
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          )}
        </Link>

        <button
          type="button"
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center bg-background/90 text-foreground transition-opacity hover:bg-background"
          onClick={() => toggleWishlist(product.id)}
          aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className={cn("h-4 w-4", inWishlist && "fill-accent text-accent")} />
        </button>
      </div>

      <div className="mt-4 flex flex-1 flex-col gap-1">
        <Link href={`/product/${product.slug}`}>
          <h3 className="text-sm font-medium leading-snug text-foreground transition-colors hover:text-primary">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-muted-foreground">{product.shortDescription}</p>
        <StarRating rating={product.rating} reviews={product.reviews} />
        <div className="mt-1 flex items-center gap-2">
          {hasDiscount ? (
            <>
              <span className="text-sm font-medium">{formatPrice(product.salePrice!)}</span>
              <span className="text-sm text-muted-foreground line-through">{formatPrice(product.price)}</span>
            </>
          ) : (
            <span className="text-sm font-medium">{formatPrice(product.price)}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
});
