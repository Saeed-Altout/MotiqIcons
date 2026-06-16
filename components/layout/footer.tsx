import Link from "next/link"
import { useCopy } from "@/hooks/use-copy"
import { CopyButton } from "@/components/icons/copy-snippet"

const links = [
  { href: "/icons", label: "Icons" },
  { href: "/playground", label: "Playground" },
  { href: "/compare", label: "Compare" },
  { href: "/docs", label: "Docs" },
  { href: "/github", label: "GitHub" },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="flex flex-col items-center gap-8">
          <Link href="/" className="flex items-center gap-2 font-semibold text-foreground">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
              <rect x="13" y="3" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
              <rect x="3" y="13" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
              <rect x="13" y="13" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span>MotiqIcons</span>
          </Link>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <CopyButton code="npm install @motiqicons/react" />

          <p className="text-xs text-muted-foreground text-center">
            MIT License · Made with ♥ · © 2025 MotiqIcons
          </p>
        </div>
      </div>
    </footer>
  )
}
