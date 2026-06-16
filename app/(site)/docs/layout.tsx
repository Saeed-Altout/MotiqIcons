import { DocSidebar } from "@/components/docs/doc-sidebar"

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <div className="flex gap-12">
        <DocSidebar />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  )
}
