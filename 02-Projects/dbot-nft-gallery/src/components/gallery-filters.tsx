"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { collections, type NFT } from "@/data/nfts";

export type SortOption = "price-asc" | "price-desc" | "rarity-desc" | "recent";

interface Filters {
  search: string;
  collection: string;
  minPrice: string;
  maxPrice: string;
  minRarity: number;
  sort: SortOption;
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "recent", label: "Recently Listed" },
  { value: "price-asc", label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
  { value: "rarity-desc", label: "Rarity" },
];

const rarityThresholds = [
  { value: 0, label: "All" },
  { value: 50, label: "Uncommon+" },
  { value: 70, label: "Rare+" },
  { value: 85, label: "Epic+" },
  { value: 95, label: "Legendary" },
];

export function useFilters(initial?: Partial<Filters>) {
  const [filters, setFilters] = useState<Filters>({
    search: "",
    collection: "",
    minPrice: "",
    maxPrice: "",
    minRarity: 0,
    sort: "recent",
    ...initial,
  });

  const update = (partial: Partial<Filters>) =>
    setFilters((prev) => ({ ...prev, ...partial }));

  const reset = () =>
    setFilters({ search: "", collection: "", minPrice: "", maxPrice: "", minRarity: 0, sort: "recent" });

  const filterNfts = (nfts: NFT[]): NFT[] => {
    let result = [...nfts];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (n) => n.name.toLowerCase().includes(q) || n.artist.toLowerCase().includes(q)
      );
    }
    if (filters.collection) {
      result = result.filter((n) => n.collection === filters.collection);
    }
    if (filters.minPrice) {
      result = result.filter((n) => n.price >= Number(filters.minPrice));
    }
    if (filters.maxPrice) {
      result = result.filter((n) => n.price <= Number(filters.maxPrice));
    }
    if (filters.minRarity > 0) {
      result = result.filter((n) => n.rarity >= filters.minRarity);
    }

    switch (filters.sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rarity-desc":
        result.sort((a, b) => b.rarity - a.rarity);
        break;
      case "recent":
        result.sort((a, b) => new Date(b.listedAt).getTime() - new Date(a.listedAt).getTime());
        break;
    }

    return result;
  };

  return { filters, update, reset, filterNfts };
}

export function GalleryFilters({
  filters,
  onUpdate,
  onReset,
  resultCount,
}: {
  filters: Filters;
  onUpdate: (p: Partial<Filters>) => void;
  onReset: () => void;
  resultCount: number;
}) {
  const [showFilters, setShowFilters] = useState(false);
  const hasActiveFilters = filters.collection || filters.minPrice || filters.maxPrice || filters.minRarity > 0;

  return (
    <div className="space-y-4">
      {/* Search + Sort Row */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or artist..."
            value={filters.search}
            onChange={(e) => onUpdate({ search: e.target.value })}
            className="pl-10"
            aria-label="Search NFTs"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={filters.sort}
            onChange={(e) => onUpdate({ sort: e.target.value as SortOption })}
            className="h-10 rounded-lg border border-input bg-background/50 px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Sort by"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <Button
            variant={showFilters ? "default" : "outline"}
            size="icon"
            onClick={() => setShowFilters(!showFilters)}
            aria-label="Toggle filters"
            aria-expanded={showFilters}
          >
            <SlidersHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Expandable Filters */}
      {showFilters && (
        <div className="rounded-lg border bg-card/50 p-4 space-y-4 animate-in slide-in-from-top-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Filters</span>
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={onReset} className="h-7 text-xs">
                <X className="h-3 w-3 mr-1" /> Clear
              </Button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Collection</label>
              <select
                value={filters.collection}
                onChange={(e) => onUpdate({ collection: e.target.value })}
                className="w-full h-9 rounded-md border border-input bg-background/50 px-3 text-sm"
                aria-label="Filter by collection"
              >
                <option value="">All Collections</option>
                {collections.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Min Price (ETH)</label>
              <Input
                type="number"
                placeholder="0"
                value={filters.minPrice}
                onChange={(e) => onUpdate({ minPrice: e.target.value })}
                min={0}
                step={0.1}
                aria-label="Minimum price"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Max Price (ETH)</label>
              <Input
                type="number"
                placeholder="∞"
                value={filters.maxPrice}
                onChange={(e) => onUpdate({ maxPrice: e.target.value })}
                min={0}
                step={0.1}
                aria-label="Maximum price"
              />
            </div>
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Minimum Rarity</label>
            <div className="flex flex-wrap gap-2">
              {rarityThresholds.map((t) => (
                <Button
                  key={t.value}
                  variant={filters.minRarity === t.value ? "default" : "outline"}
                  size="sm"
                  className="h-7 text-xs"
                  onClick={() => onUpdate({ minRarity: t.value })}
                >
                  {t.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}

      <p className="text-sm text-muted-foreground" aria-live="polite">
        {resultCount} {resultCount === 1 ? "item" : "items"} found
      </p>
    </div>
  );
}
