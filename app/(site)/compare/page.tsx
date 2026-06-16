import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ComparisonTable } from "@/components/compare/comparison-table"
import { CodeDiff } from "@/components/compare/code-diff"
import { LibraryCard } from "@/components/compare/library-card"
import { Separator } from "@/components/ui/separator"
import { libraryCards } from "@/data/compare-data"
import { LiveDemoStrip } from "@/components/compare/live-demo-strip"

export const metadata: Metadata = {
  title: "Compare",
  description: "See how MotiqIcons compares to Lucide, Heroicons, Phosphor, and React Icons.",
}

export default function ComparePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 flex flex-col gap-16">
      <section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">
          How MotiqIcons compares
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          The only React icon library with built-in animations
        </p>
      </section>

      <section>
        <h2 className="mb-6 text-xl font-semibold text-foreground text-center">See the difference</h2>
        <LiveDemoStrip />
      </section>

      <section>
        <h2 className="mb-6 text-xl font-semibold text-foreground">Feature comparison</h2>
        <ComparisonTable />
      </section>

      <section>
        <h2 className="mb-6 text-xl font-semibold text-foreground">Code comparison</h2>
        <CodeDiff />
      </section>

      <Separator />

      <section>
        <h2 className="mb-6 text-xl font-semibold text-foreground">When to choose</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {libraryCards.map((card) => (
            <LibraryCard key={card.name} {...card} />
          ))}
        </div>
      </section>

      <section className="text-center flex flex-col items-center gap-4">
        <Button size="lg" asChild>
          <Link href="/icons">Browse Icons →</Link>
        </Button>
        <Button size="lg" variant="outline" asChild>
          <Link href="/docs">Read the docs →</Link>
        </Button>
      </section>
    </div>
  )
}
