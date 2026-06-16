"use client"

import { useMemo } from "react"
import Fuse from "fuse.js"
import type { IconDefinition, IconCategory, AnimationType } from "@/types/icon.types"

const fuseOptions = {
  keys: ["name", "tags", "keywords"],
  threshold: 0.3,
  includeScore: true,
}

export function useIconSearch(
  icons: IconDefinition[],
  query: string,
  categories: IconCategory[],
  animationTypes: AnimationType[]
) {
  const fuse = useMemo(() => new Fuse(icons, fuseOptions), [icons])

  return useMemo(() => {
    let results = query.trim()
      ? fuse.search(query).map((r) => r.item)
      : icons

    if (categories.length > 0) {
      results = results.filter((icon) => categories.includes(icon.category))
    }

    if (animationTypes.length > 0) {
      results = results.filter((icon) =>
        animationTypes.some((t) => icon.animationTypes.includes(t))
      )
    }

    return results
  }, [fuse, icons, query, categories, animationTypes])
}
