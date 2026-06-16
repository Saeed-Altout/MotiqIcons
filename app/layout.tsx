import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/providers/theme-provider"
import { Toaster } from "@/components/ui/sonner"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" })

export const metadata: Metadata = {
  title: {
    default: "MotiqIcons — Animated SVG Icons for React",
    template: "%s — MotiqIcons",
  },
  description: "Drop-in animated SVG icons for React. Hover-triggered, tree-shakeable, TypeScript-first.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://motiqicons.com"),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
