"use client"

import { motion, useReducedMotion } from "framer-motion"
import type { IconProps } from "@/types/icon.types"

export function ArrowRightIcon({
  size = 24,
  color = "currentColor",
  strokeWidth = 2,
  duration = 0.3,
  trigger = "hover",
  className,
}: IconProps) {
  const shouldReduce = useReducedMotion()

  const variants = {
    idle: { x: 0 },
    animate: shouldReduce ? { x: 0 } : { x: 4 },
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
      transition={{ duration, ease: "easeInOut", repeat: trigger === "loop" ? Infinity : 0, repeatType: "reverse" }}
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </motion.svg>
  )
}
