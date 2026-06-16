"use client"

import { motion, useReducedMotion } from "framer-motion"
import type { IconProps } from "@/types/icon.types"

export function RefreshIcon({
  size = 24,
  color = "currentColor",
  strokeWidth = 2,
  duration = 0.7,
  trigger = "hover",
  className,
}: IconProps) {
  const shouldReduce = useReducedMotion()

  const variants = {
    idle: { rotate: 0 },
    animate: shouldReduce ? { rotate: 0 } : { rotate: 360 },
  }

  return (
    <motion.svg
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
      initial="idle"
      whileHover={trigger === "hover" ? "animate" : undefined}
      animate={trigger === "loop" ? "animate" : trigger === "mount" ? "animate" : "idle"}
      variants={variants}
      transition={{ duration, ease: "easeInOut", repeat: trigger === "loop" ? Infinity : 0 }}
    >
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M8 16H3v5" />
    </motion.svg>
  )
}
