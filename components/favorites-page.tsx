"use client"

import { Heart } from "lucide-react"
import ArtworkGrid from "./artwork-grid"

interface Artwork {
  objectID: number
  title: string
  primaryImage: string
  artistDisplayName: string
}

interface FavoritesPageProps {
  favoriteArtworks: Artwork[]
  favorites: number[]
  onArtworkClick: (artwork: Artwork) => void
  onFavoriteToggle: (objectID: number) => void
}

export default function FavoritesPage({
  favoriteArtworks,
  favorites,
  onArtworkClick,
  onFavoriteToggle,
}: FavoritesPageProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-8 flex items-center gap-2">
        <Heart className="w-5 h-5 text-primary fill-primary" />
        <h2 className="text-lg font-semibold text-foreground">Koleksi Favorit</h2>
        <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
          {favoriteArtworks.length} karya
        </span>
      </div>

      {favoriteArtworks.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-16 h-16 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center">
            <Heart className="w-8 h-8 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground text-base">Belum ada karya favorit yang disimpan</p>
        </div>
      ) : (
        <ArtworkGrid
          artworks={favoriteArtworks}
          favorites={favorites}
          onArtworkClick={onArtworkClick}
          onFavoriteToggle={onFavoriteToggle}
        />
      )}
    </section>
  )
}
