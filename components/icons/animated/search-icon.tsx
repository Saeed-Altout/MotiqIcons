"use client"

import { motion, useReducedMotion } from "framer-motion"
import type { IconProps } from "@/types/icon.types"

export function SearchIcon({
  size = 24,
  color = "currentColor",
  strokeWidth = 2,
  duration = 0.4,
  trigger = "hover",
  className,
}: IconProps) {
  const shouldReduce = useReducedMotion()

  const handleVariants = {
    idle: { x: 0, y: 0 },
    animate: shouldReduce ? { x: 0, y: 0 } : { x: 2, y: 2 },
  }

  const circleVariants = {
    idle: { scale: 1 },
    animate: shouldReduce ? { scale: 1 } : { scale: 1.1 },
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
      <motion.circle
        cx="11" cy="11" r="8"
        initial="idle"
        whileHover={trigger === "hover" ? "animate" : undefined}
        animate={trigger === "loop" ? "animate" : trigger === "mount" ? "animate" : "idle"}
        variants={circleVariants}
        transition={{ duration, ease: "easeInOut", repeat: trigger === "loop" ? Infinity : 0, repeatType: "reverse" }}
      />
      <motion.path
        d="m21 21-4.3-4.3"
        initial="idle"
        whileHover={trigger === "hover" ? "animate" : undefined}
        animate={trigger === "loop" ? "animate" : trigger === "mount" ? "animate" : "idle"}
        variants={handleVariants}
        transition={{ duration, ease: "easeInOut", repeat: trigger === "loop" ? Infinity : 0, repeatType: "reverse" }}
      />
    </svg>
  )
}
