"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { usePlaygroundStore } from "@/hooks/use-playground-store"
import { icons } from "@/data/icons"
import type { AnimationType } from "@/types/icon.types"

const ANIMATION_TYPES: AnimationType[] = ["hover", "loop", "mount", "click"]
const EASING_OPTIONS = ["ease", "spring", "ease-in-out", "linear"]
const BG_OPTIONS = ["transparent", "white", "dark", "grid"] as const

export function ControlPanel() {
  const store = usePlaygroundStore()

  return (
    <div className="flex flex-col gap-4 p-4 overflow-y-auto h-full">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Icon</CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={store.iconId} onValueChange={store.setIconId}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {icons.map((icon) => (
                <SelectItem key={icon.id} value={icon.id}>
                  {icon.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Animation</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div>
            <Label className="mb-2 block text-xs text-muted-foreground">Trigger</Label>
            <ToggleGroup
              type="single"
              value={store.animationType}
              onValueChange={(v) => v && store.setAnimationType(v as AnimationType)}
              className="flex-wrap justify-start"
            >
              {ANIMATION_TYPES.map((type) => (
                <ToggleGroupItem key={type} value={type} className="capitalize text-xs h-8">
                  {type}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>

          <div>
            <Label className="mb-2 flex justify-between text-xs text-muted-foreground">
              <span>Duration</span>
              <span>{store.duration.toFixed(1)}s</span>
            </Label>
            <Slider
              min={0.1}
              max={3}
              step={0.1}
              value={[store.duration]}
              onValueChange={([v]) => store.setDuration(v)}
            />
          </div>

          <div>
            <Label className="mb-2 block text-xs text-muted-foreground">Easing</Label>
            <Select value={store.easing} onValueChange={store.setEasing}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {EASING_OPTIONS.map((e) => (
                  <SelectItem key={e} value={e}>{e}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Appearance</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div>
            <Label className="mb-2 flex justify-between text-xs text-muted-foreground">
              <span>Size</span>
              <span>{store.size}px</span>
            </Label>
            <Slider
              min={16}
              max={128}
              step={4}
              value={[store.size]}
              onValueChange={([v]) => store.setSize(v)}
            />
          </div>

          <div>
            <Label className="mb-2 block text-xs text-muted-foreground">Color</Label>
            <div className="flex gap-2">
              <input
                type="color"
                value={store.color === "currentColor" ? "#ffffff" : store.color}
                onChange={(e) => store.setColor(e.target.value)}
                className="h-9 w-12 cursor-pointer rounded border border-border bg-transparent p-0.5"
              />
              <Input
                value={store.color}
                onChange={(e) => store.setColor(e.target.value)}
                className="flex-1 font-mono text-sm"
                placeholder="currentColor"
              />
            </div>
          </div>

          <div>
            <Label className="mb-2 flex justify-between text-xs text-muted-foreground">
              <span>Stroke Width</span>
              <span>{store.strokeWidth}</span>
            </Label>
            <Slider
              min={1}
              max={3}
              step={0.25}
              value={[store.strokeWidth]}
              onValueChange={([v]) => store.setStrokeWidth(v)}
            />
          </div>

          <Separator />

          <div>
            <Label className="mb-2 block text-xs text-muted-foreground">Background</Label>
            <ToggleGroup
              type="single"
              value={store.background}
              onValueChange={(v) => v && store.setBackground(v as typeof store.background)}
              className="flex-wrap justify-start"
            >
              {BG_OPTIONS.map((bg) => (
                <ToggleGroupItem key={bg} value={bg} className="capitalize text-xs h-8">
                  {bg}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
