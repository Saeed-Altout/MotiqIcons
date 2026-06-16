"use client"

import { usePlaygroundStore } from "@/hooks/use-playground-store"
import { icons } from "@/data/icons"
import { CopyButton } from "@/components/icons/copy-snippet"
import { Button } from "@/components/ui/button"
import { IconShare2 } from "@tabler/icons-react"
import { useCopy } from "@/hooks/use-copy"
import type { PlaygroundState } from "@/types/playground.types"

function buildSnippet(store: PlaygroundState) {
  const icon = icons.find((i) => i.id === store.iconId) ?? icons[0]
  const componentName = `${icon.name.replace(/ /g, "")}Icon`
  const props = [
    store.size !== 24 ? `size={${store.size}}` : null,
    store.color !== "currentColor" ? `color="${store.color}"` : null,
    store.strokeWidth !== 2 ? `strokeWidth={${store.strokeWidth}}` : null,
    store.duration !== 0.5 ? `duration={${store.duration}}` : null,
    `trigger="${store.animationType}"`,
  ]
    .filter(Boolean)
    .join(" ")

  return `import { ${componentName} } from "@motiqicons/react"\n\nexport function MyComponent() {\n  return <${componentName} ${props} />\n}`
}

export function CodeOutput() {
  const store = usePlaygroundStore()
  const { copy } = useCopy()
  const snippet = buildSnippet(store)

  const handleShare = () => {
    const params = new URLSearchParams({
      icon: store.iconId,
      trigger: store.animationType,
      size: String(store.size),
      duration: String(store.duration),
      strokeWidth: String(store.strokeWidth),
      color: store.color,
      easing: store.easing,
      background: store.background,
    })
    const url = `${window.location.origin}/playground?${params}`
    copy(url, "Share link copied!")
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-foreground">Code</p>
        <div className="flex gap-2">
          <CopyButton code={snippet} />
          <Button variant="outline" size="sm" onClick={handleShare}>
            <IconShare2 className="mr-1.5 h-3.5 w-3.5" />
            Share
          </Button>
        </div>
      </div>
      <div className="rounded-xl border border-border bg-muted/30 p-4 overflow-x-auto">
        <pre className="text-xs font-mono text-foreground whitespace-pre">{snippet}</pre>
      </div>
    </div>
  )
}
