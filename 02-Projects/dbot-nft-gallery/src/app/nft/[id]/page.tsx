import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { nfts } from "@/data/nfts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice, rarityLabel, rarityColor } from "@/lib/utils";
import { ArrowLeft, Heart, ExternalLink, Tag, Gem, User, Calendar } from "lucide-react";

export function generateStaticParams() {
  return nfts.map((n) => ({ id: n.id }));
}

export default async function NFTDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const nft = nfts.find((n) => n.id === id);
  if (!nft) notFound();

  const isFeatured = nft.rarity >= 95;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
        <ArrowLeft className="h-4 w-4" /> Back to Gallery
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Image */}
        <div className="relative">
          <div className={`aspect-square rounded-2xl overflow-hidden border ${isFeatured ? "border-yellow-500/30" : ""} bg-muted`}>
            <Image
              src={nft.image}
              alt={nft.name}
              width={800}
              height={800}
              className="w-full h-full object-cover"
              priority
            />
          </div>
        </div>

        {/* Details */}
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Badge variant={nft.rarity >= 95 ? "legendary" : nft.rarity >= 85 ? "epic" : "outline"}>
                {rarityLabel(nft.rarity)}
              </Badge>
              <Badge variant="secondary">{nft.collection}</Badge>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{nft.name}</h1>
            <div className="flex items-center gap-2 text-muted-foreground">
              <User className="h-4 w-4" />
              <span>Created by <span className="text-foreground font-medium">{nft.artist}</span></span>
            </div>
          </div>

          <div className="flex items-end gap-3">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Current Price</p>
              <p className="text-3xl font-bold">{formatPrice(nft.price, nft.currency)}</p>
            </div>
            <div className="flex gap-2 ml-auto">
              <Button variant="outline" size="icon" aria-label="Add to favorites">
                <Heart className="h-4 w-4" />
              </Button>
              <Button aria-label="Buy now">
                Buy Now
              </Button>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h2 className="text-lg font-semibold">Description</h2>
            <p className="text-muted-foreground leading-relaxed">{nft.description}</p>
          </div>

          {/* Traits */}
          <div className="space-y-3">
            <h2 className="text-lg font-semibold">Traits</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {nft.traits.map((trait) => (
                <div
                  key={`${trait.trait_type}-${trait.value}`}
                  className="rounded-lg border bg-card/50 p-3 space-y-1"
                >
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    {trait.trait_type}
                  </p>
                  <p className="text-sm font-medium truncate">{trait.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Details table */}
          <div className="space-y-3">
            <h2 className="text-lg font-semibold">Details</h2>
            <div className="rounded-lg border divide-y">
              <div className="flex items-center justify-between px-4 py-3">
                <span className="text-sm text-muted-foreground flex items-center gap-2">
                  <Gem className="h-4 w-4" /> Rarity Score
                </span>
                <span className={`text-sm font-semibold ${rarityColor(nft.rarity)}`}>
                  {nft.rarity}/100
                </span>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <span className="text-sm text-muted-foreground flex items-center gap-2">
                  <Tag className="h-4 w-4" /> Collection
                </span>
                <span className="text-sm font-medium">{nft.collection}</span>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <span className="text-sm text-muted-foreground flex items-center gap-2">
                  <Calendar className="h-4 w-4" /> Listed
                </span>
                <span className="text-sm font-medium">{nft.listedAt}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
