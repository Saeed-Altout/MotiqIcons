"use client"

import { motion, useReducedMotion } from "framer-motion"
import type { IconProps } from "@/types/icon.types"

export function TrashIcon({
  size = 24,
  color = "currentColor",
  strokeWidth = 2,
  duration = 0.4,
  trigger = "hover",
  className,
}: IconProps) {
  const shouldReduce = useReducedMotion()

  const lidVariants = {
    idle: { rotate: 0, y: 0 },
    animate: shouldReduce ? { rotate: 0, y: 0 } : { rotate: -20, y: -2 },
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
      <motion.path
        d="M3 6h18"
        initial="idle"
        whileHover={trigger === "hover" ? "animate" : undefined}
        animate={trigger === "loop" ? "animate" : trigger === "mount" ? "animate" : "idle"}
        variants={lidVariants}
        transition={{ duration, ease: "easeInOut", repeat: trigger === "loop" ? Infinity : 0, repeatType: "reverse" }}
        style={{ transformOrigin: "center" }}
      />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <line x1="10" x2="10" y1="11" y2="17" />
      <line x1="14" x2="14" y1="11" y2="17" />
    </svg>
  )
}
