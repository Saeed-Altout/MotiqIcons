export interface LibraryFeature {
  name: string
  motiqicons: string | boolean
  lucide: string | boolean
  heroicons: string | boolean
  phosphor: string | boolean
  reactIcons: string | boolean
}

export const comparisonRows: LibraryFeature[] = [
  { name: "Built-in animations", motiqicons: true, lucide: false, heroicons: false, phosphor: false, reactIcons: false },
  { name: "Animation types", motiqicons: "6", lucide: false, heroicons: false, phosphor: false, reactIcons: false },
  { name: "Trigger modes", motiqicons: "4", lucide: false, heroicons: false, phosphor: false, reactIcons: false },
  { name: "Icon count", motiqicons: "280+", lucide: "1400+", heroicons: "300+", phosphor: "1200+", reactIcons: "1000+" },
  { name: "Bundle (1 icon)", motiqicons: "~1.8KB", lucide: "~1KB", heroicons: "~0.5KB", phosphor: "~1.2KB", reactIcons: "~0.8KB" },
  { name: "TypeScript", motiqicons: true, lucide: true, heroicons: true, phosphor: true, reactIcons: true },
  { name: "Tree-shakeable", motiqicons: true, lucide: true, heroicons: true, phosphor: true, reactIcons: true },
  { name: "RSC-ready", motiqicons: true, lucide: true, heroicons: true, phosphor: true, reactIcons: true },
  { name: "Figma plugin", motiqicons: "🔜", lucide: true, heroicons: true, phosphor: true, reactIcons: false },
]

export interface LibraryCard {
  name: string
  bestFor: string[]
  href: string
  isHighlighted?: boolean
}

export const libraryCards: LibraryCard[] = [
  {
    name: "MotiqIcons",
    bestFor: [
      "Interactive UIs needing visual feedback",
      "Marketing sites with high animation needs",
      "Apps where micro-interactions matter",
      "Dashboards with real-time data",
    ],
    href: "/icons",
    isHighlighted: true,
  },
  {
    name: "Lucide",
    bestFor: [
      "Large icon variety (1400+ icons)",
      "Minimal bundle overhead",
      "Simple static iconography",
      "General-purpose React apps",
    ],
    href: "https://lucide.dev",
  },
  {
    name: "Heroicons",
    bestFor: [
      "Tailwind-first projects",
      "Smallest bundle size",
      "Clean, minimal aesthetic",
      "Tailwind UI integrations",
    ],
    href: "https://heroicons.com",
  },
  {
    name: "Phosphor",
    bestFor: [
      "Style variety (6 variants)",
      "Large icon set",
      "Multi-framework support",
      "Design-focused projects",
    ],
    href: "https://phosphoricons.com",
  },
]
