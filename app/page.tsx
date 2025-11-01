"use client"

import { useState, useEffect } from "react"
import SearchBar from "@/components/search-bar"
import FilterBar from "@/components/filter-bar"
import ArtworkGrid from "@/components/artwork-grid"
import ArtworkModal from "@/components/artwork-modal"
import MuseumCard from "@/components/museum-card"
import { Loader2, Sparkles, Heart, ChevronDown } from "lucide-react"
import { useToast } from "@/components/toast-provider"
import { ThemeToggle } from "@/components/theme-provider"

interface Artwork {
  objectID: number
  title: string
  primaryImage: string
  artistDisplayName: string
  objectDate: string
  medium: string
  department: string
}

interface Department {
  name: string
}

export default function MetMuseumPage() {
  const [artworks, setArtworks] = useState<Artwork[]>([])
  const [departments, setDepartments] = useState<Department[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDepartment, setSelectedDepartment] = useState("")
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null)
  const [favorites, setFavorites] = useState<number[]>([])
  const [view, setView] = useState<"home" | "favorites">("home")
  const [favoriteArtworks, setFavoriteArtworks] = useState<Artwork[]>([])
  const [allObjectIds, setAllObjectIds] = useState<number[]>([])
  const [displayedIds, setDisplayedIds] = useState<number[]>([])
  const [loadingMore, setLoadingMore] = useState(false)
  const [hasMore, setHasMore] = useState(false)
  const { addToast } = useToast()

  useEffect(() => {
    const saved = localStorage.getItem("metMuseumFavorites")
    if (saved) {
      setFavorites(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const res = await fetch("https://collectionapi.metmuseum.org/public/collection/v1/departments")
        const data = await res.json()
        setDepartments(data.departments || [])
      } catch (err) {
        console.error("Error fetching departments:", err)
        addToast("Gagal memuat departemen", "error")
      }
    }
    fetchDepartments()
  }, [addToast])

  useEffect(() => {
    const fetchFavoriteDetails = async () => {
      if (favorites.length === 0) {
        setFavoriteArtworks([])
        return
      }

      const details = await Promise.all(
        favorites.map((id) =>
          fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`)
            .then((r) => r.json())
            .catch(() => null),
        ),
      )

      const validFavorites = details
        .filter((artwork) => artwork && artwork.primaryImage)
        .map((artwork) => ({
          objectID: artwork.objectID,
          title: artwork.title || "Untitled",
          primaryImage: artwork.primaryImage,
          artistDisplayName: artwork.artistDisplayName || "Unknown Artist",
          objectDate: artwork.objectDate || "Unknown Date",
          medium: artwork.medium || "Unknown Medium",
          department: artwork.department || "Unknown Department",
        }))

      setFavoriteArtworks(validFavorites)
    }

    fetchFavoriteDetails()
  }, [favorites])

  const fetchArtworks = async () => {
    if (!searchQuery.trim()) {
      setError("Silakan masukkan kata kunci pencarian")
      setArtworks([])
      addToast("Masukkan kata kunci pencarian terlebih dahulu", "warning")
      return
    }

    await handleDebouncedSearch(searchQuery)
  }

  const handleDebouncedSearch = async (query: string) => {
    if (!query.trim()) {
      setArtworks([])
      setAllObjectIds([])
      setDisplayedIds([])
      setError(null)
      return
    }

    setLoading(true)
    setError(null)
    try {
      let url = `https://collectionapi.metmuseum.org/public/collection/v1/search?q=${encodeURIComponent(query)}&hasImages=true`

      if (selectedDepartment) {
        url += `&departmentId=${selectedDepartment}`
      }

      const res = await fetch(url)
      const data = await res.json()

      if (!data.objectIDs || data.objectIDs.length === 0) {
        setError("Tidak ada karya ditemukan")
        setArtworks([])
        setAllObjectIds([])
        setDisplayedIds([])
        return
      }

      setAllObjectIds(data.objectIDs)
      const initialIds = data.objectIDs.slice(0, 20)
      setDisplayedIds(initialIds)
      setHasMore(data.objectIDs.length > 20)

      await loadArtworkDetails(initialIds)
    } catch (err) {
      setError("Gagal memuat data. Silakan coba lagi.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const loadArtworkDetails = async (objectIds: number[], append = false) => {
    try {
      const artworkDetails = await Promise.all(
        objectIds.map((id) =>
          fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`)
            .then((r) => r.json())
            .catch((err) => {
              console.error(`Error fetching artwork ${id}:`, err)
              return null
            }),
        ),
      )

      const validArtworks = artworkDetails
        .filter((artwork) => artwork && artwork.primaryImage)
        .map((artwork) => ({
          objectID: artwork.objectID,
          title: artwork.title || "Untitled",
          primaryImage: artwork.primaryImage,
          artistDisplayName: artwork.artistDisplayName || "Unknown Artist",
          objectDate: artwork.objectDate || "Unknown Date",
          medium: artwork.medium || "Unknown Medium",
          department: artwork.department || "Unknown Department",
        }))

      setArtworks((prev) => (append ? [...prev, ...validArtworks] : validArtworks))
    } catch (err) {
      console.error("Error loading artwork details:", err)
      addToast("Gagal memuat detail karya", "error")
    }
  }

  const handleLoadMore = async () => {
    if (loadingMore || !hasMore) return

    setLoadingMore(true)
    const nextStart = displayedIds.length
    const nextIds = allObjectIds.slice(nextStart, nextStart + 20)

    await loadArtworkDetails(nextIds, true)
    setDisplayedIds((prev) => [...prev, ...nextIds])
    setHasMore(allObjectIds.length > nextStart + 20)

    setLoadingMore(false)
    addToast("Karya tambahan telah dimuat", "success")
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
  }

  const handleDepartmentChange = (dept: string) => {
    setSelectedDepartment(dept)
  }

  const handleFavoriteToggle = (objectID: number) => {
    const newFavorites = favorites.includes(objectID)
      ? favorites.filter((id) => id !== objectID)
      : [...favorites, objectID]
    setFavorites(newFavorites)
    localStorage.setItem("metMuseumFavorites", JSON.stringify(newFavorites))

    const isFavorite = favorites.includes(objectID)
    addToast(isFavorite ? "Dihapus dari favorit" : "Ditambahkan ke favorit", "success")
  }

  if (view === "favorites") {
    return (
      <main className="min-h-screen bg-background">
        <header className="sticky top-0 z-40 bg-background border-b border-border backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <Heart className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="text-xs font-semibold text-muted-foreground tracking-widest uppercase">
                  Koleksi Favorit
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <button
                  onClick={() => setView("home")}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-secondary transition-all duration-200 text-sm font-medium text-foreground"
                >
                  Kembali
                </button>
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-2 tracking-tight">
              Karya Favorit Saya
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              {favoriteArtworks.length} karya telah disimpan dalam koleksi pribadi Anda
            </p>
          </div>
        </header>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          {favoriteArtworks.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center">
                <Heart className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground text-base mb-4">
                Belum ada karya favorit. Mulai tambahkan karya yang Anda sukai!
              </p>
              <button
                onClick={() => setView("home")}
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-200 text-sm font-medium"
              >
                Jelajahi Koleksi
              </button>
            </div>
          ) : (
            <ArtworkGrid
              artworks={favoriteArtworks}
              favorites={favorites}
              onArtworkClick={setSelectedArtwork}
              onFavoriteToggle={handleFavoriteToggle}
            />
          )}
        </section>

        {selectedArtwork && (
          <ArtworkModal
            artwork={selectedArtwork}
            isFavorite={favorites.includes(selectedArtwork.objectID)}
            onClose={() => setSelectedArtwork(null)}
            onFavoriteToggle={() => handleFavoriteToggle(selectedArtwork.objectID)}
          />
        )}
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 bg-background border-b border-border backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="text-xs font-semibold text-muted-foreground tracking-widest uppercase">
                Metropolitan Museum
              </span>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <button
                onClick={() => setView("favorites")}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-secondary transition-all duration-200 text-sm font-medium text-foreground"
              >
                <Heart className="w-4 h-4" />
                Favorit ({favorites.length})
              </button>
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-2 tracking-tight">
            Koleksi Seni
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Jelajahi masterpiece dari koleksi Metropolitan Museum of Art dengan antarmuka yang elegan
          </p>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <MuseumCard />
      </section>

      <section className="bg-secondary border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="space-y-4">
            <SearchBar
              onSearch={handleSearch}
              onSearchSubmit={fetchArtworks}
              onDebouncedSearch={handleDebouncedSearch}
              placeholder="Cari karya seni, seniman, atau gaya..."
              debounceMs={600}
            />

            <div className="flex gap-3 items-end flex-wrap">
              <FilterBar
                departments={departments}
                selectedDepartment={selectedDepartment}
                onDepartmentChange={handleDepartmentChange}
              />
              <button
                onClick={fetchArtworks}
                disabled={loading}
                className="px-6 py-2.5 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 flex items-center gap-2 font-medium transition-all duration-200 text-sm"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Mencari...
                  </>
                ) : (
                  "Cari"
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {error && (
          <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4 text-destructive mb-6 text-sm font-medium">
            {error}
          </div>
        )}

        {loading && (
          <div>
            <ArtworkGrid
              artworks={[]}
              favorites={favorites}
              onArtworkClick={setSelectedArtwork}
              onFavoriteToggle={handleFavoriteToggle}
              isLoading={true}
            />
          </div>
        )}

        {!loading && artworks.length > 0 && (
          <>
            <div className="mb-8 flex items-center gap-2">
              <h2 className="text-lg font-semibold text-foreground">Hasil Pencarian</h2>
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                {artworks.length} karya ditampilkan
              </span>
            </div>
            <ArtworkGrid
              artworks={artworks}
              favorites={favorites}
              onArtworkClick={setSelectedArtwork}
              onFavoriteToggle={handleFavoriteToggle}
            />

            {hasMore && (
              <div className="flex justify-center mt-12">
                <button
                  onClick={handleLoadMore}
                  disabled={loadingMore}
                  className="flex items-center gap-2 px-8 py-3 border border-primary text-primary hover:bg-primary/5 rounded-lg font-medium transition-all duration-200 disabled:opacity-50"
                >
                  {loadingMore ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Memuat...
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-4 h-4" />
                      Muat Lebih Banyak
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        )}

        {!loading && artworks.length === 0 && !error && (
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground text-base">
              Mulai pencarian untuk menemukan karya seni yang menginspirasi
            </p>
          </div>
        )}
      </section>

      {selectedArtwork && (
        <ArtworkModal
          artwork={selectedArtwork}
          isFavorite={favorites.includes(selectedArtwork.objectID)}
          onClose={() => setSelectedArtwork(null)}
          onFavoriteToggle={() => handleFavoriteToggle(selectedArtwork.objectID)}
        />
      )}
    </main>
  )
}
