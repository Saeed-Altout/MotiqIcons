"use client"

import { motion, useReducedMotion } from "framer-motion"
import type { IconProps } from "@/types/icon.types"

export function PlayIcon({
  size = 24,
  color = "currentColor",
  strokeWidth = 2,
  duration = 0.3,
  trigger = "hover",
  className,
}: IconProps) {
  const shouldReduce = useReducedMotion()

  const variants = {
    idle: { scale: 1 },
    animate: shouldReduce ? { scale: 1 } : { scale: 1.2 },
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
      transition={{ duration, ease: "easeOut", repeat: trigger === "loop" ? Infinity : 0, repeatType: "reverse" }}
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="10 8 16 12 10 16 10 8" />
    </motion.svg>
  )
}
