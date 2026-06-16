import type { Metadata } from "next"
import { Separator } from "@/components/ui/separator"
import { Hero } from "@/components/home/hero"
import { IconsPreview } from "@/components/home/icons-preview"
import { InstallSnippet } from "@/components/home/install-snippet"
import { FeaturesGrid } from "@/components/home/features-grid"

export const metadata: Metadata = {
  title: "MotiqIcons — Animated SVG Icons for React",
  description: "Drop-in animated SVG icons for React. Hover-triggered, tree-shakeable, TypeScript-first.",
}

export default function HomePage() {
  return (
    <>
      <Hero />

      <IconsPreview />

      <Separator />

      <InstallSnippet />

      <Separator />

      <FeaturesGrid />

      <Separator />

      <section className="py-16 px-4">
        <div className="mx-auto max-w-3xl">
          <dl className="grid grid-cols-3 gap-8 text-center">
            {[
              { value: "280+", label: "Icons" },
              { value: "6", label: "Animation types" },
              { value: "~1.8KB", label: "Bundle per icon" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <dt className="text-4xl font-bold text-foreground">{stat.value}</dt>
                <dd className="text-sm text-muted-foreground">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
