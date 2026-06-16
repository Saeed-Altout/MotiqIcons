import { Suspense } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import { IconsPageContent } from "@/components/icons/icons-page-content"

export const metadata = {
  title: "Icons",
  description: "Browse 280+ animated SVG icons for React. Hover-triggered, tree-shakeable, TypeScript-first.",
}

export default function IconsPage() {
  return (
    <Suspense fallback={<IconsPageSkeleton />}>
      <IconsPageContent />
    </Suspense>
  )
}

function IconsPageSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <div className="mb-6 flex flex-col gap-2">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-5 w-32" />
      </div>
      <Skeleton className="h-10 w-full" />
      <div className="mt-6 flex gap-8">
        <div className="hidden w-52 shrink-0 md:flex flex-col gap-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-6 w-full" />
          ))}
        </div>
        <div className="flex-1 grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-3">
          {Array.from({ length: 24 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  )
}
