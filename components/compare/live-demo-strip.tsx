"use client"

import { BellIcon } from "@/components/icons/animated/bell-icon"
import { HeartIcon } from "@/components/icons/animated/heart-icon"
import { StarIcon } from "@/components/icons/animated/star-icon"
import { cn } from "@/lib/utils"

const pairs = [
  { label: "Bell", Icon: BellIcon },
  { label: "Heart", Icon: HeartIcon },
  { label: "Star", Icon: StarIcon },
]

export function LiveDemoStrip() {
  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <div className="grid grid-cols-2 divide-x divide-border">
        <div className="p-6">
          <p className="mb-4 text-sm font-medium text-muted-foreground text-center">Other libraries · Static</p>
          <div className="flex justify-center gap-8">
            {pairs.map(({ label, Icon }) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-border">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground">
                    {label === "Bell" && <>
                      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                    </>}
                    {label === "Heart" && <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />}
                    {label === "Star" && <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />}
                  </svg>
                </div>
                <span className="text-xs text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 bg-primary/5">
          <p className="mb-4 text-sm font-medium text-foreground text-center">MotiqIcons · Hover me</p>
          <div className="flex justify-center gap-8">
            {pairs.map(({ label, Icon }) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-primary/30 bg-background">
                  <Icon size={24} trigger="hover" />
                </div>
                <span className="text-xs text-foreground">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-border bg-muted/30 px-4 py-2 text-center text-xs text-muted-foreground">
        Hover the right side icons to see the difference
      </div>
    </div>
  )
}
