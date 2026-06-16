"use client"

import { useState } from "react"
import Link from "next/link"
import { IconExternalLink } from "@tabler/icons-react"
import {
  Sheet,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { CopyButton } from "@/components/icons/copy-snippet"
import type { IconDefinition, AnimationType } from "@/types/icon.types"

interface IconDrawerProps {
  icon: IconDefinition | null
  open: boolean
  onClose: () => void
}

export function IconDrawer({ icon, open, onClose }: IconDrawerProps) {
  const [previewTrigger, setPreviewTrigger] = useState<AnimationType>("hover")

  if (!icon) return null

  const Icon = icon.component

  const reactSnippet = `import { ${icon.name.replace(/ /g, "")}Icon } from "@motiqicons/react"

export function MyComponent() {
  return <${icon.name.replace(/ /g, "")}Icon size={24} trigger="hover" />
}`

  const installSnippet = `npm install @motiqicons/react`

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto">
        <SheetTitle className="sr-only">{icon.name}</SheetTitle>

        <div className="flex flex-col gap-6 pt-6">
          <div className="flex h-32 items-center justify-center rounded-xl border border-border bg-muted/30">
            <Icon size={64} trigger={previewTrigger} />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-foreground">{icon.name}</h2>
              <Badge variant="secondary" className="mt-1 capitalize">{icon.category}</Badge>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href={`/playground?icon=${icon.id}`}>
                Open in Playground
                <IconExternalLink className="ml-1.5 h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium text-foreground">Animation preview</p>
            <div className="flex flex-wrap gap-2">
              {icon.animationTypes.map((type) => (
                <Badge
                  key={type}
                  variant={previewTrigger === type ? "default" : "outline"}
                  className="cursor-pointer capitalize"
                  onClick={() => setPreviewTrigger(type)}
                >
                  {type}
                </Badge>
              ))}
            </div>
          </div>

          <Separator />

          <Tabs defaultValue="react">
            <TabsList className="w-full">
              <TabsTrigger value="react" className="flex-1">React</TabsTrigger>
              <TabsTrigger value="install" className="flex-1">Install</TabsTrigger>
            </TabsList>
            <TabsContent value="react" className="mt-3">
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <pre className="text-xs text-foreground overflow-x-auto whitespace-pre-wrap break-all">
                  <code>{reactSnippet}</code>
                </pre>
              </div>
              <CopyButton code={reactSnippet} className="mt-2 w-full justify-center" />
            </TabsContent>
            <TabsContent value="install" className="mt-3">
              <CopyButton code={installSnippet} className="w-full justify-center" />
            </TabsContent>
          </Tabs>

          <Separator />

          <div>
            <p className="mb-3 text-sm font-medium text-foreground">Props</p>
            <div className="rounded-lg border border-border overflow-hidden">
              <table className="w-full text-xs">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="px-3 py-2 text-left font-medium text-muted-foreground">Prop</th>
                    <th className="px-3 py-2 text-left font-medium text-muted-foreground">Default</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {[
                    ["size", "24"],
                    ["color", "currentColor"],
                    ["strokeWidth", "2"],
                    ["duration", "0.5"],
                    ["trigger", "hover"],
                  ].map(([prop, def]) => (
                    <tr key={prop}>
                      <td className="px-3 py-2 font-mono text-foreground">{prop}</td>
                      <td className="px-3 py-2 font-mono text-muted-foreground">{def}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
