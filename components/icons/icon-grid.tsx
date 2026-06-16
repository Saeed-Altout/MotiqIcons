"use client"

import { IconCard } from "@/components/icons/icon-card"
import { Skeleton } from "@/components/ui/skeleton"
import type { IconDefinition } from "@/types/icon.types"

interface IconGridProps {
  icons: IconDefinition[]
  onIconClick: (icon: IconDefinition) => void
  loading?: boolean
}

export function IconGrid({ icons, onIconClick, loading }: IconGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-3">
        {Array.from({ length: 24 }).map((_, i) => (
          <Skeleton key={i} className="h-24 rounded-xl" />
        ))}
      </div>
    )
  }

  if (icons.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-3">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted-foreground">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <p className="text-muted-foreground">No icons found</p>
        <p className="text-sm text-muted-foreground">Try a different search term or clear your filters</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-3">
      {icons.map((icon) => (
        <IconCard key={icon.id} icon={icon} onClick={onIconClick} />
      ))}
    </div>
  )
}
