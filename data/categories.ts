import type { IconCategory } from "@/types/icon.types"

export interface CategoryDefinition {
  id: IconCategory
  label: string
  description: string
}

export const categories: CategoryDefinition[] = [
  { id: "arrows", label: "Arrows", description: "Directional and navigation arrows" },
  { id: "communication", label: "Communication", description: "Messaging and notification icons" },
  { id: "files", label: "Files", description: "File and document management" },
  { id: "media", label: "Media", description: "Audio, video and media controls" },
  { id: "navigation", label: "Navigation", description: "Navigation and routing icons" },
  { id: "ui", label: "UI", description: "General user interface elements" },
  { id: "social", label: "Social", description: "Social media and sharing" },
  { id: "weather", label: "Weather", description: "Weather and environment" },
  { id: "ecommerce", label: "Ecommerce", description: "Shopping and commerce" },
  { id: "misc", label: "Misc", description: "Miscellaneous icons" },
]
