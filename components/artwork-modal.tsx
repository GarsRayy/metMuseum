"use client"

import { X, Heart } from "lucide-react"
import Image from "next/image"
import { useEffect } from "react"

interface Artwork {
  objectID: number
  title: string
  primaryImage: string
  artistDisplayName: string
  objectDate: string
  medium: string
  department: string
}

interface ArtworkModalProps {
  artwork: Artwork
  isFavorite: boolean
  onClose: () => void
  onFavoriteToggle: () => void
}

export default function ArtworkModal({ artwork, isFavorite, onClose, onFavoriteToggle }: ArtworkModalProps) {
  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = "auto"
    }
  }, [])

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-card rounded-lg overflow-hidden max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-border"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 bg-card border border-border rounded-lg hover:bg-secondary transition-all duration-200 z-10"
        >
          <X className="w-5 h-5 text-foreground" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
          <div className="flex items-center justify-center bg-secondary rounded-lg overflow-hidden h-96 md:h-auto border border-border/50">
            <Image
              src={artwork.primaryImage || "/placeholder.svg"}
              alt={artwork.title}
              width={400}
              height={500}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-2 text-balance leading-tight">
                {artwork.title}
              </h2>
              <p className="text-primary text-sm font-medium mb-6">{artwork.artistDisplayName}</p>

              <div className="mb-8">
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">
                  Detail Karya
                </h3>
                <div className="space-y-1 divide-y divide-border/50">
                  <div className="flex justify-between items-start py-3 text-sm">
                    <span className="font-medium text-muted-foreground">Seniman</span>
                    <span className="text-foreground text-right max-w-xs">{artwork.artistDisplayName}</span>
                  </div>
                  <div className="flex justify-between items-start py-3 text-sm">
                    <span className="font-medium text-muted-foreground">Periode</span>
                    <span className="text-foreground text-right max-w-xs">{artwork.objectDate}</span>
                  </div>
                  <div className="flex justify-between items-start py-3 text-sm">
                    <span className="font-medium text-muted-foreground">Medium</span>
                    <span className="text-foreground text-right max-w-xs">{artwork.medium}</span>
                  </div>
                  <div className="flex justify-between items-start py-3 text-sm">
                    <span className="font-medium text-muted-foreground">Departemen</span>
                    <span className="text-foreground text-right max-w-xs">{artwork.department}</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={onFavoriteToggle}
              className={`flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 text-sm ${
                isFavorite
                  ? "bg-primary/10 text-primary border border-primary hover:bg-primary/20"
                  : "bg-primary text-primary-foreground border border-primary hover:bg-primary/90"
              }`}
            >
              <Heart className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`} />
              {isFavorite ? "Hapus dari Favorit" : "Tambah ke Favorit"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
