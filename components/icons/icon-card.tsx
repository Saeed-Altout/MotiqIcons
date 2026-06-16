"use client"

import { cn } from "@/lib/utils"
import type { IconDefinition } from "@/types/icon.types"

interface IconCardProps {
  icon: IconDefinition
  onClick: (icon: IconDefinition) => void
}

export function IconCard({ icon, onClick }: IconCardProps) {
  const Icon = icon.component

  return (
    <button
      onClick={() => onClick(icon)}
      className={cn(
        "group flex flex-col items-center justify-center gap-2 rounded-xl border border-border bg-card p-4",
        "hover:border-foreground/30 hover:bg-accent transition-colors cursor-pointer"
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center text-foreground">
        <Icon size={32} trigger="hover" />
      </div>
      <span className="w-full truncate text-center text-xs text-muted-foreground group-hover:text-foreground transition-colors">
        {icon.name}
      </span>
    </button>
  )
}
