"use client"

export default function SkeletonCard() {
  return (
    <div className="group bg-card rounded-lg overflow-hidden border border-border animate-pulse">
      <div className="relative w-full h-64 bg-secondary" />

      <div className="p-5 space-y-3">
        <div className="h-5 bg-secondary rounded-md w-3/4" />
        <div className="h-4 bg-secondary rounded-md w-1/2" />
        <div className="h-10 bg-secondary rounded-lg w-full" />
      </div>
    </div>
  )
}
