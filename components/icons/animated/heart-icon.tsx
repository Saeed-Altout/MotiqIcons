"use client"

import { motion, useReducedMotion } from "framer-motion"
import type { IconProps } from "@/types/icon.types"

export function HeartIcon({
  size = 24,
  color = "currentColor",
  strokeWidth = 2,
  duration = 0.4,
  trigger = "hover",
  className,
}: IconProps) {
  const shouldReduce = useReducedMotion()

  const variants = {
    idle: { scale: 1 },
    animate: shouldReduce ? { scale: 1 } : { scale: [1, 1.3, 1, 1.15, 1] },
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
      transition={{ duration, ease: "easeInOut", repeat: trigger === "loop" ? Infinity : 0, repeatDelay: 0.5 }}
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </motion.svg>
  )
}
