import { Suspense } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import { PlaygroundContent } from "@/components/playground/playground-content"

export const metadata = {
  title: "Playground",
  description: "Customize and preview animated SVG icons in real-time.",
}

export default function PlaygroundPage() {
  return (
    <Suspense fallback={<PlaygroundSkeleton />}>
      <PlaygroundContent />
    </Suspense>
  )
}

function PlaygroundSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <Skeleton className="h-8 w-40 mb-2" />
      <Skeleton className="h-5 w-64 mb-6" />
      <div className="flex gap-6">
        <Skeleton className="h-125 w-72 rounded-xl" />
        <div className="flex-1 flex flex-col gap-4">
          <Skeleton className="h-80 rounded-xl" />
          <Skeleton className="h-40 rounded-xl" />
        </div>
      </div>
    </div>
  )
}
