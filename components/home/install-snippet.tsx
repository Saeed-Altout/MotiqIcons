"use client"

import { InstallTabs } from "@/components/icons/copy-snippet"

const IMPORT_EXAMPLE = `import { BellIcon } from "@motiqicons/react"

export function Notification() {
  return <BellIcon size={24} trigger="hover" />
}`

export function InstallSnippet() {
  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="mx-auto max-w-2xl flex flex-col items-center gap-6 text-center">
        <h2 className="text-2xl font-bold text-foreground">Get started in seconds</h2>
        <InstallTabs />
        <div className="w-full rounded-xl border border-border bg-background overflow-hidden">
          <div className="flex items-center gap-1.5 border-b border-border px-4 py-2 bg-muted/50">
            <div className="h-3 w-3 rounded-full bg-destructive/50" />
            <div className="h-3 w-3 rounded-full bg-muted-foreground/30" />
            <div className="h-3 w-3 rounded-full bg-muted-foreground/30" />
            <span className="ml-2 text-xs text-muted-foreground">notification.tsx</span>
          </div>
          <pre className="p-4 text-sm font-mono text-foreground text-left overflow-x-auto">
            <code>{IMPORT_EXAMPLE}</code>
          </pre>
        </div>
      </div>
    </section>
  )
}
