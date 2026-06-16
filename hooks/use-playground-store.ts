"use client"

import { create } from "zustand"
import type { PlaygroundState } from "@/types/playground.types"

interface PlaygroundStore extends PlaygroundState {
  setIconId: (id: string) => void
  setAnimationType: (type: PlaygroundState["animationType"]) => void
  setDuration: (duration: number) => void
  setEasing: (easing: string) => void
  setSize: (size: number) => void
  setColor: (color: string) => void
  setStrokeWidth: (strokeWidth: number) => void
  setBackground: (background: PlaygroundState["background"]) => void
  hydrate: (state: Partial<PlaygroundState>) => void
}

export const usePlaygroundStore = create<PlaygroundStore>((set) => ({
  iconId: "bell",
  animationType: "hover",
  duration: 0.5,
  easing: "ease",
  size: 64,
  color: "currentColor",
  strokeWidth: 2,
  background: "transparent",
  setIconId: (iconId) => set({ iconId }),
  setAnimationType: (animationType) => set({ animationType }),
  setDuration: (duration) => set({ duration }),
  setEasing: (easing) => set({ easing }),
  setSize: (size) => set({ size }),
  setColor: (color) => set({ color }),
  setStrokeWidth: (strokeWidth) => set({ strokeWidth }),
  setBackground: (background) => set({ background }),
  hydrate: (state) => set(state),
}))
