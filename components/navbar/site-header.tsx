"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/navbar/navbar";
import { SearchOverlay } from "@/components/navbar/search-bar";
import { utilityBarMessage } from "@/data/homepage";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [compact, setCompact] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "sticky top-0 z-50 border-b border-border backdrop-blur-sm transition-colors duration-300",
        compact ? "bg-background/95 shadow-[0_1px_0_rgba(28,28,28,0.06)]" : "bg-background/90"
      )}
    >
      <div className="bg-graphite text-primary-foreground">
        <p className="px-4 py-1.5 text-center text-[11px] font-medium uppercase tracking-[0.2em]">
          {utilityBarMessage}
        </p>
      </div>
      <Navbar compact={compact} onSearchOpen={() => setSearchOpen(true)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
