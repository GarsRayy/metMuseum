"use client"

import { Heart } from "lucide-react"
import Image from "next/image"

interface Artwork {
  objectID: number
  title: string
  primaryImage: string
  artistDisplayName: string
}

interface ArtworkGridProps {
  artworks: Artwork[]
  favorites: number[]
  onArtworkClick: (artwork: Artwork) => void
  onFavoriteToggle: (objectID: number) => void
  isLoading?: boolean
}

export default function ArtworkGrid({
  artworks,
  favorites,
  onArtworkClick,
  onFavoriteToggle,
  isLoading = false,
}: ArtworkGridProps) {
  if (isLoading) {
    const SkeletonCard = require("./skeleton-card").default
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {artworks.map((artwork) => (
        <div
          key={artwork.objectID}
          className="group bg-card rounded-lg overflow-hidden border border-border hover:border-primary/40 transition-all duration-300 cursor-pointer"
        >
          <div onClick={() => onArtworkClick(artwork)} className="relative w-full h-64 bg-secondary overflow-hidden">
            <Image
              src={artwork.primaryImage || "/placeholder.svg"}
              alt={artwork.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
          </div>

          <div className="p-5">
            <h3
              onClick={() => onArtworkClick(artwork)}
              className="font-serif font-semibold text-foreground line-clamp-2 hover:text-primary mb-2 text-balance text-sm leading-snug transition-colors"
            >
              {artwork.title}
            </h3>
            <p className="text-xs text-muted-foreground mb-4 font-medium">{artwork.artistDisplayName}</p>

            <button
              onClick={(e) => {
                e.stopPropagation()
                onFavoriteToggle(artwork.objectID)
              }}
              className={`w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border transition-all duration-200 text-xs font-medium ${
                favorites.includes(artwork.objectID)
                  ? "bg-primary/10 border-primary text-primary"
                  : "border-border bg-card text-foreground hover:bg-secondary"
              }`}
            >
              <Heart className={`w-4 h-4 ${favorites.includes(artwork.objectID) ? "fill-primary" : ""}`} />
              {favorites.includes(artwork.objectID) ? "Disukai" : "Sukai"}
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
