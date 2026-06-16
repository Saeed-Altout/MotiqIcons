"use client"

import { motion, useReducedMotion } from "framer-motion"
import type { IconProps } from "@/types/icon.types"

export function DownloadIcon({
  size = 24,
  color = "currentColor",
  strokeWidth = 2,
  duration = 0.5,
  trigger = "hover",
  className,
}: IconProps) {
  const shouldReduce = useReducedMotion()

  const arrowVariants = {
    idle: { y: 0 },
    animate: shouldReduce ? { y: 0 } : { y: 3 },
  }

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
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <motion.polyline
        points="7 10 12 15 17 10"
        initial="idle"
        whileHover={trigger === "hover" ? "animate" : undefined}
        animate={trigger === "loop" ? "animate" : trigger === "mount" ? "animate" : "idle"}
        variants={arrowVariants}
        transition={{ duration, ease: "easeInOut", repeat: trigger === "loop" ? Infinity : 0, repeatType: "reverse" }}
      />
      <motion.line
        x1="12" y1="15" x2="12" y2="3"
        initial="idle"
        whileHover={trigger === "hover" ? "animate" : undefined}
        animate={trigger === "loop" ? "animate" : trigger === "mount" ? "animate" : "idle"}
        variants={arrowVariants}
        transition={{ duration, ease: "easeInOut", repeat: trigger === "loop" ? Infinity : 0, repeatType: "reverse" }}
      />
    </svg>
  )
}
