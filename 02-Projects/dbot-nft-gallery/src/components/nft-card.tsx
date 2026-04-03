import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { type NFT } from "@/data/nfts";
import { formatPrice, rarityLabel, rarityColor } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function NFTCard({ nft }: { nft: NFT }) {
  const isFeatured = nft.rarity >= 95;

  return (
    <Link
      href={`/nft/${nft.id}`}
      className={cn(
        "group relative block overflow-hidden rounded-xl border bg-card transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isFeatured && "border-yellow-500/30 shadow-yellow-500/10 shadow-lg"
      )}
      aria-label={`View ${nft.name} by ${nft.artist}`}
    >
      {isFeatured && (
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-yellow-500/20 via-transparent to-purple-500/20 pointer-events-none z-10" />
      )}
      <div className="aspect-square relative overflow-hidden bg-muted">
        <Image
          src={nft.image}
          alt={nft.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-4 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-sm leading-tight truncate">{nft.name}</h3>
          <Badge variant={nft.rarity >= 95 ? "legendary" : nft.rarity >= 85 ? "epic" : "outline"} className="shrink-0">
            {rarityLabel(nft.rarity)}
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground">{nft.artist}</p>
        <div className="flex items-center justify-between pt-1">
          <span className="text-sm font-bold">{formatPrice(nft.price, nft.currency)}</span>
          <span className="text-xs text-muted-foreground">{nft.collection}</span>
        </div>
      </div>
    </Link>
  );
}

export function NFTCardSkeleton() {
  return (
    <div className="rounded-xl border bg-card overflow-hidden animate-pulse">
      <div className="aspect-square bg-muted" />
      <div className="p-4 space-y-2">
        <div className="h-4 bg-muted rounded w-3/4" />
        <div className="h-3 bg-muted rounded w-1/2" />
        <div className="h-4 bg-muted rounded w-1/3" />
      </div>
    </div>
  );
}
