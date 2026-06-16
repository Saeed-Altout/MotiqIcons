"use client"

import { AnimatePresence, motion } from "framer-motion"
import { usePlaygroundStore } from "@/hooks/use-playground-store"
import { icons } from "@/data/icons"
import { cn } from "@/lib/utils"

export function PreviewPane() {
  const store = usePlaygroundStore()
  const iconDef = icons.find((i) => i.id === store.iconId) ?? icons[0]
  const Icon = iconDef.component

  const bgClass = {
    transparent: "bg-transparent",
    white: "bg-white",
    dark: "bg-black",
    grid: "bg-[length:20px_20px] bg-[image:linear-gradient(to_right,oklch(0.5_0_0/0.1)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.5_0_0/0.1)_1px,transparent_1px)]",
  }[store.background]

  return (
    <div className={cn("flex h-full min-h-64 items-center justify-center rounded-xl border border-border", bgClass)}>
      <AnimatePresence mode="wait">
        <motion.div
          key={store.iconId}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.15 }}
        >
          <Icon
            size={store.size}
            color={store.color}
            strokeWidth={store.strokeWidth}
            duration={store.duration}
            trigger={store.animationType}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
