"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const NAV = [
  {
    title: "Getting Started",
    items: [
      { href: "/docs/introduction", label: "Introduction" },
      { href: "/docs/installation", label: "Installation" },
      { href: "/docs/quick-start", label: "Quick Start" },
    ],
  },
  {
    title: "API Reference",
    items: [
      { href: "/docs/props", label: "Icon Props" },
      { href: "/docs/animation-types", label: "Animation Types" },
    ],
  },
  {
    title: "Guides",
    items: [
      { href: "/docs/typescript", label: "TypeScript Usage" },
      { href: "/docs/nextjs", label: "Next.js App Router" },
    ],
  },
  {
    title: "Project",
    items: [
      { href: "/docs/changelog", label: "Changelog" },
    ],
  },
]

export function DocSidebar() {
  const pathname = usePathname()

  return (
    <aside className="sticky top-20 flex flex-col gap-6 w-56">
      {NAV.map((section) => (
        <div key={section.title}>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {section.title}
          </p>
          <ul className="flex flex-col gap-1">
            {section.items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "block rounded px-2 py-1.5 text-sm transition-colors",
                    pathname === item.href
                      ? "text-primary font-medium bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </aside>
  )
}
