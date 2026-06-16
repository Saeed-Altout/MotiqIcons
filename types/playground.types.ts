import type { AnimationType } from "./icon.types"

export interface PlaygroundState {
  iconId: string
  animationType: AnimationType
  duration: number
  easing: string
  size: number
  color: string
  strokeWidth: number
  background: "transparent" | "white" | "dark" | "grid"
}
