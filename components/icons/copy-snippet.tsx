"use client"

import { useState } from "react"
import { IconCheck, IconCopy } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { useCopy } from "@/hooks/use-copy"
import { cn } from "@/lib/utils"

export function CopyButton({ code, className }: { code: string; className?: string }) {
  const { copied, copy } = useCopy()

  return (
    <button
      onClick={() => copy(code)}
      className={cn(
        "group flex items-center gap-2 rounded-lg border border-border bg-muted px-4 py-2 text-sm font-mono text-muted-foreground hover:border-foreground/30 hover:text-foreground transition-colors",
        className
      )}
    >
      <span>{code}</span>
      {copied ? (
        <IconCheck className="h-3.5 w-3.5 text-primary shrink-0" />
      ) : (
        <IconCopy className="h-3.5 w-3.5 shrink-0 opacity-50 group-hover:opacity-100 transition-opacity" />
      )}
    </button>
  )
}

const PM_TABS = ["npm", "pnpm", "bun"] as const
type PM = typeof PM_TABS[number]

const PM_COMMANDS: Record<PM, string> = {
  npm: "npm install @motiqicons/react",
  pnpm: "pnpm add @motiqicons/react",
  bun: "bun add @motiqicons/react",
}

export function InstallTabs() {
  const [active, setActive] = useState<PM>("npm")
  const { copied, copy } = useCopy()

  return (
    <div className="rounded-xl border border-border overflow-hidden w-full max-w-md">
      <div className="flex border-b border-border bg-muted/50">
        {PM_TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={cn(
              "px-4 py-2 text-sm font-medium transition-colors",
              active === tab
                ? "bg-background text-foreground border-b-2 border-primary -mb-px"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between gap-4 bg-background px-4 py-3">
        <code className="text-sm font-mono text-foreground">{PM_COMMANDS[active]}</code>
        <Button variant="ghost" size="icon" onClick={() => copy(PM_COMMANDS[active])}>
          {copied ? <IconCheck className="h-4 w-4 text-primary" /> : <IconCopy className="h-4 w-4" />}
        </Button>
      </div>
    </div>
  )
}
