"use client"

import { useState, useCallback, useTransition } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { icons } from "@/data/icons"
import { IconGrid } from "@/components/icons/icon-grid"
import { IconSearch } from "@/components/icons/icon-search"
import { IconFilters } from "@/components/icons/icon-filters"
import { IconDrawer } from "@/components/icons/icon-drawer"
import { useIconSearch } from "@/hooks/use-icon-search"
import { useDebouncedCallback } from "@/hooks/use-debounced-callback"
import type { IconCategory, AnimationType, IconDefinition } from "@/types/icon.types"

export function IconsPageContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [, startTransition] = useTransition()

  const [query, setQuery] = useState(searchParams.get("q") ?? "")
  const [selectedCategories, setSelectedCategories] = useState<IconCategory[]>(() => {
    const cat = searchParams.get("category")
    return cat ? (cat.split(",") as IconCategory[]) : []
  })
  const [selectedAnimations, setSelectedAnimations] = useState<AnimationType[]>(() => {
    const anim = searchParams.get("type")
    return anim ? (anim.split(",") as AnimationType[]) : []
  })
  const [selectedIcon, setSelectedIcon] = useState<IconDefinition | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const results = useIconSearch(icons, query, selectedCategories, selectedAnimations)

  const updateUrl = useDebouncedCallback((q: string, cats: IconCategory[], anims: AnimationType[]) => {
    const params = new URLSearchParams()
    if (q) params.set("q", q)
    if (cats.length) params.set("category", cats.join(","))
    if (anims.length) params.set("type", anims.join(","))
    startTransition(() => {
      router.replace(`/icons?${params.toString()}`, { scroll: false })
    })
  }, 150)

  const handleQueryChange = (value: string) => {
    setQuery(value)
    updateUrl(value, selectedCategories, selectedAnimations)
  }

  const handleCategoryChange = (cat: IconCategory) => {
    const next = selectedCategories.includes(cat)
      ? selectedCategories.filter((c) => c !== cat)
      : [...selectedCategories, cat]
    setSelectedCategories(next)
    updateUrl(query, next, selectedAnimations)
  }

  const handleAnimationChange = (type: AnimationType) => {
    const next = selectedAnimations.includes(type)
      ? selectedAnimations.filter((t) => t !== type)
      : [...selectedAnimations, type]
    setSelectedAnimations(next)
    updateUrl(query, selectedCategories, next)
  }

  const handleIconClick = useCallback((icon: IconDefinition) => {
    setSelectedIcon(icon)
    setDrawerOpen(true)
  }, [])

  return (
    <>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Icon Library</h1>
          <p className="mt-1 text-muted-foreground">
            {results.length} icon{results.length !== 1 ? "s" : ""} · hover to animate
          </p>
        </div>

        <IconSearch value={query} onChange={handleQueryChange} />

        <div className="mt-6 flex gap-8">
          <div className="hidden w-52 shrink-0 md:block">
            <IconFilters
              selectedCategories={selectedCategories}
              selectedAnimations={selectedAnimations}
              onCategoryChange={handleCategoryChange}
              onAnimationChange={handleAnimationChange}
            />
          </div>

          <div className="min-w-0 flex-1">
            <IconGrid icons={results} onIconClick={handleIconClick} />
          </div>
        </div>
      </div>

      <IconDrawer
        icon={selectedIcon}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </>
  )
}
