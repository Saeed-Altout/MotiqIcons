import { cn } from "@/lib/utils"

const OTHER_CODE = `import { Bell } from "lucide-react"
import { motion } from "framer-motion"

function BellIcon() {
  return (
    <motion.div
      whileHover={{ rotate: [0, -15, 15, 0] }}
      transition={{ duration: 0.5 }}
    >
      <Bell size={24} />
    </motion.div>
  )
}`

const MOTIQ_CODE = `import { BellIcon } from "@motiqicons/react"

function MyComponent() {
  return <BellIcon size={24} trigger="hover" />
}`

interface CodeBlockProps {
  title: string
  code: string
  variant?: "default" | "highlight"
}

function CodeBlock({ title, code, variant = "default" }: CodeBlockProps) {
  return (
    <div className={cn(
      "rounded-xl border overflow-hidden",
      variant === "highlight" ? "border-primary" : "border-border"
    )}>
      <div className={cn(
        "px-4 py-2 text-sm font-medium border-b",
        variant === "highlight"
          ? "bg-primary/10 text-foreground border-primary"
          : "bg-muted/50 text-muted-foreground border-border"
      )}>
        {title}
      </div>
      <div className="bg-muted/20 p-4 overflow-x-auto">
        <pre className="text-xs font-mono text-foreground whitespace-pre">{code}</pre>
      </div>
    </div>
  )
}

export function CodeDiff() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <CodeBlock title="Other libraries" code={OTHER_CODE} />
      <CodeBlock title="MotiqIcons" code={MOTIQ_CODE} variant="highlight" />
    </div>
  )
}
