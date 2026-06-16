"use client"

import { useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { ControlPanel } from "@/components/playground/control-panel"
import { PreviewPane } from "@/components/playground/preview-pane"
import { CodeOutput } from "@/components/playground/code-output"
import { usePlaygroundStore } from "@/hooks/use-playground-store"
import type { AnimationType } from "@/types/icon.types"

export function PlaygroundContent() {
  const searchParams = useSearchParams()
  const hydrate = usePlaygroundStore((s) => s.hydrate)

  useEffect(() => {
    const icon = searchParams.get("icon")
    const trigger = searchParams.get("trigger") as AnimationType | null
    const size = searchParams.get("size")
    const duration = searchParams.get("duration")
    const strokeWidth = searchParams.get("strokeWidth")
    const color = searchParams.get("color")
    const easing = searchParams.get("easing")
    const background = searchParams.get("background")

    hydrate({
      ...(icon && { iconId: icon }),
      ...(trigger && { animationType: trigger }),
      ...(size && { size: Number(size) }),
      ...(duration && { duration: Number(duration) }),
      ...(strokeWidth && { strokeWidth: Number(strokeWidth) }),
      ...(color && { color }),
      ...(easing && { easing }),
      ...(background && { background: background as "transparent" | "white" | "dark" | "grid" }),
    })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Playground</h1>
        <p className="mt-1 text-muted-foreground">Customize and preview icons in real-time</p>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <div className="w-full lg:w-72 shrink-0 rounded-xl border border-border bg-card overflow-hidden max-h-[calc(100vh-12rem)]">
          <ControlPanel />
        </div>

        <div className="flex-1 flex flex-col gap-4 min-w-0">
          <div className="rounded-xl border border-border bg-card p-4 min-h-80">
            <PreviewPane />
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <CodeOutput />
          </div>
        </div>
      </div>
    </div>
  )
}
