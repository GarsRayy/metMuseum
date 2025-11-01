"use client"

import { Building2, Users, Zap, Globe } from "lucide-react"

export default function MuseumCard() {
  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold text-foreground mb-6">Tentang Metropolitan Museum</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Card */}
        <div className="lg:col-span-2 bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20 rounded-xl p-8 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-3xl -z-0" />

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <Building2 className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-foreground">Metropolitan Museum of Art</h3>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-6">
              Salah satu museum seni terbesar dan paling terkenal di dunia, berlokasi di Fifth Avenue, New York City.
              Dengan koleksi lebih dari 375,000 karya seni, kami menyajikan karya dari berbagai era, budaya, dan medium.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-background/50 rounded-lg p-4 border border-border/50 backdrop-blur-sm">
                <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-1">Didirikan</p>
                <p className="text-lg font-serif font-bold text-foreground">1870</p>
              </div>
              <div className="bg-background/50 rounded-lg p-4 border border-border/50 backdrop-blur-sm">
                <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-1">Lokasi</p>
                <p className="text-lg font-serif font-bold text-foreground">New York</p>
              </div>
            </div>
          </div>
        </div>

        {/* Side Stats */}
        <div className="space-y-4">
          <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-colors duration-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Users className="w-4 h-4 text-primary" />
              </div>
              <span className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">Pengunjung</span>
            </div>
            <p className="text-2xl font-serif font-bold text-foreground">6M+</p>
            <p className="text-xs text-muted-foreground mt-1">Per tahun</p>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-colors duration-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Zap className="w-4 h-4 text-primary" />
              </div>
              <span className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">Koleksi</span>
            </div>
            <p className="text-2xl font-serif font-bold text-foreground">375K+</p>
            <p className="text-xs text-muted-foreground mt-1">Karya seni</p>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-colors duration-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Globe className="w-4 h-4 text-primary" />
              </div>
              <span className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">Akses</span>
            </div>
            <p className="text-2xl font-serif font-bold text-foreground">Online</p>
            <p className="text-xs text-muted-foreground mt-1">API terbuka</p>
          </div>
        </div>
      </div>
    </div>
  )
}
