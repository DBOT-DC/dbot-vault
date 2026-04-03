"use client";

import { useState } from "react";
import { nfts } from "@/data/nfts";
import { NFTCard, NFTCardSkeleton } from "@/components/nft-card";
import { useFilters, GalleryFilters } from "@/components/gallery-filters";

export default function GalleryPage() {
  const [loading, setLoading] = useState(true);
  const { filters, update, reset, filterNfts } = useFilters();

  // Simulate initial load
  useState(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  });

  const filtered = filterNfts(nfts);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          Explore NFTs
        </h1>
        <p className="text-muted-foreground">
          Discover unique digital collectibles from top collections
        </p>
      </div>

      <GalleryFilters filters={filters} onUpdate={update} onReset={reset} resultCount={filtered.length} />

      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
        role="list"
        aria-label="NFT gallery"
      >
        {loading
          ? Array.from({ length: 8 }).map((_, i) => <NFTCardSkeleton key={i} />)
          : filtered.map((nft) => (
              <div key={nft.id} role="listitem">
                <NFTCard nft={nft} />
              </div>
            ))}
      </div>

      {!loading && filtered.length === 0 && (
        <div className="text-center py-16 space-y-2">
          <p className="text-lg text-muted-foreground">No NFTs match your filters</p>
          <button
            onClick={reset}
            className="text-primary hover:underline text-sm"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
