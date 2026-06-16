"use client"

import { icons } from "@/data/icons"

const PREVIEW_ICONS = icons.slice(0, 12)

export function IconsPreview() {
  return (
    <section className="py-12 px-4">
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-12 gap-4">
          {PREVIEW_ICONS.map((icon) => {
            const Icon = icon.component
            return (
              <div
                key={icon.id}
                className="flex flex-col items-center gap-1.5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-card hover:border-foreground/30 hover:bg-accent transition-colors">
                  <Icon size={24} trigger="hover" />
                </div>
                <span className="text-xs text-muted-foreground truncate max-w-full">{icon.name}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
