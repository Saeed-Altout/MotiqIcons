"use client"

import { motion, useReducedMotion } from "framer-motion"
import type { IconProps } from "@/types/icon.types"

export function CheckIcon({
  size = 24,
  color = "currentColor",
  strokeWidth = 2,
  duration = 0.4,
  trigger = "hover",
  className,
}: IconProps) {
  const shouldReduce = useReducedMotion()

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <motion.polyline
        points="20 6 9 17 4 12"
        initial={{ pathLength: trigger === "mount" ? 0 : 1 }}
        animate={trigger === "mount" ? { pathLength: 1 } : trigger === "loop" ? { pathLength: [0, 1] } : undefined}
        whileHover={trigger === "hover" ? { pathLength: [0, 1] } : undefined}
        transition={{
          duration: shouldReduce ? 0 : duration,
          ease: "easeInOut",
          repeat: trigger === "loop" ? Infinity : 0,
          repeatDelay: 0.5,
        }}
      />
    </svg>
  )
}
