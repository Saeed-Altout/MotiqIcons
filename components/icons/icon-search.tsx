"use client"

import { IconSearch as TablerSearch, IconX } from "@tabler/icons-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface IconSearchProps {
  value: string
  onChange: (value: string) => void
}

export function IconSearch({ value, onChange }: IconSearchProps) {
  return (
    <div className="relative">
      <TablerSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search icons..."
        className="pl-9 pr-9"
      />
      {value && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
          onClick={() => onChange("")}
        >
          <IconX className="h-3.5 w-3.5" />
        </Button>
      )}
    </div>
  )
}
