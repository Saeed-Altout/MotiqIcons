"use client"

import { motion, useReducedMotion } from "framer-motion"
import type { IconProps } from "@/types/icon.types"

export function MailIcon({
  size = 24,
  color = "currentColor",
  strokeWidth = 2,
  duration = 0.4,
  trigger = "hover",
  className,
}: IconProps) {
  const shouldReduce = useReducedMotion()

  const lidVariants = {
    idle: { scaleY: 1, y: 0 },
    animate: shouldReduce ? { scaleY: 1, y: 0 } : { scaleY: -1, y: -2 },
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
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <motion.path
        d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"
        initial="idle"
        whileHover={trigger === "hover" ? "animate" : undefined}
        animate={trigger === "loop" ? "animate" : trigger === "mount" ? "animate" : "idle"}
        variants={lidVariants}
        transition={{ duration, ease: "easeInOut", repeat: trigger === "loop" ? Infinity : 0, repeatType: "reverse" }}
        style={{ transformOrigin: "center" }}
      />
    </svg>
  )
}
