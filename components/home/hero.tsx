import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center gap-8 py-24 px-4 text-center overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, oklch(0.5 0 0 / 0.15) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="relative flex flex-col items-center gap-6">
        <h1 className="max-w-3xl text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Every icon.{" "}
          <span className="text-primary">Always moving.</span>
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          Drop-in animated SVG icons for React. Hover-triggered, tree-shakeable, TypeScript-first.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" asChild>
            <Link href="/icons">Browse Icons</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="https://github.com/your-org/motiqicons" target="_blank" rel="noopener noreferrer">
              View on GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
