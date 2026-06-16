"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { categories } from "@/data/categories"
import { cn } from "@/lib/utils"
import type { IconCategory, AnimationType } from "@/types/icon.types"

const ANIMATION_TYPES: AnimationType[] = ["hover", "loop", "mount", "click", "draw", "scroll"]

interface IconFiltersProps {
  selectedCategories: IconCategory[]
  selectedAnimations: AnimationType[]
  onCategoryChange: (category: IconCategory) => void
  onAnimationChange: (type: AnimationType) => void
}

export function IconFilters({
  selectedCategories,
  selectedAnimations,
  onCategoryChange,
  onAnimationChange,
}: IconFiltersProps) {
  return (
    <aside className="flex flex-col gap-6">
      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">Categories</h3>
        <div className="flex flex-col gap-2">
          {categories.map((cat) => (
            <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
              <Checkbox
                checked={selectedCategories.includes(cat.id)}
                onCheckedChange={() => onCategoryChange(cat.id)}
                id={`cat-${cat.id}`}
              />
              <Label htmlFor={`cat-${cat.id}`} className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors">
                {cat.label}
              </Label>
            </label>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">Animation Type</h3>
        <div className="flex flex-wrap gap-2">
          {ANIMATION_TYPES.map((type) => (
            <Badge
              key={type}
              variant={selectedAnimations.includes(type) ? "default" : "outline"}
              className="cursor-pointer capitalize"
              onClick={() => onAnimationChange(type)}
            >
              {type}
            </Badge>
          ))}
        </div>
      </div>
    </aside>
  )
}
