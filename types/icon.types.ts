export type AnimationType =
  | "hover"
  | "loop"
  | "mount"
  | "scroll"
  | "click"
  | "draw"

export type IconCategory =
  | "arrows"
  | "communication"
  | "files"
  | "media"
  | "navigation"
  | "ui"
  | "social"
  | "weather"
  | "ecommerce"
  | "misc"

export interface IconProps {
  size?: number
  color?: string
  strokeWidth?: number
  duration?: number
  trigger?: AnimationType
  className?: string
}

export interface IconDefinition {
  id: string
  name: string
  category: IconCategory
  tags: string[]
  animationTypes: AnimationType[]
  keywords: string[]
  component: React.ComponentType<IconProps>
}
