import Link from "next/link"
import { IconCheck } from "@tabler/icons-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { LibraryCard as LibraryCardType } from "@/data/compare-data"

export function LibraryCard({ name, bestFor, href, isHighlighted }: LibraryCardType) {
  return (
    <Card className={cn(
      "flex flex-col",
      isHighlighted && "border-primary bg-primary/5"
    )}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">{name}</CardTitle>
          {isHighlighted && <Badge variant="default">Recommended</Badge>}
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <ul className="flex flex-col gap-2">
          {bestFor.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
              <IconCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
              {item}
            </li>
          ))}
        </ul>
        <Link
          href={href}
          className={cn(
            "mt-4 inline-flex items-center text-sm font-medium transition-colors",
            isHighlighted ? "text-primary hover:text-foreground" : "text-muted-foreground hover:text-foreground"
          )}
        >
          Learn more →
        </Link>
      </CardContent>
    </Card>
  )
}
