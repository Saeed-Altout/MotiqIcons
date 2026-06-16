import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const features = [
  {
    icon: "🎯",
    title: "Precision animations",
    description: "Hand-crafted animations for each icon — not generic transforms applied uniformly.",
  },
  {
    icon: "⚡",
    title: "Tree-shakeable ESM",
    description: "Import only the icons you use. Zero dead code in your bundle.",
  },
  {
    icon: "🔷",
    title: "TypeScript-first",
    description: "Fully typed props with autocomplete for triggers, sizes, and colors.",
  },
  {
    icon: "⚙️",
    title: "RSC-ready",
    description: "Works in React Server Components — animations activate on the client automatically.",
  },
]

export function FeaturesGrid() {
  return (
    <section className="py-16 px-4">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-8 text-center text-2xl font-bold text-foreground">Why developers choose MotiqIcons</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  <span>{feature.icon}</span>
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
