"use client"

import { motion, useReducedMotion } from "framer-motion"
import type { IconProps } from "@/types/icon.types"

export function BellIcon({
  size = 24,
  color = "currentColor",
  strokeWidth = 2,
  duration = 0.5,
  trigger = "hover",
  className,
}: IconProps) {
  const shouldReduce = useReducedMotion()

  const variants = {
    idle: { rotate: 0 },
    animate: shouldReduce ? { rotate: 0 } : { rotate: [0, -15, 15, -10, 10, 0] },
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
      transition={{ duration, ease: "easeInOut", repeat: trigger === "loop" ? Infinity : 0, repeatDelay: 1 }}
      style={{ transformOrigin: "top center" }}
    >
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </motion.svg>
  )
}
