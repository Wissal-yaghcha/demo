import { Smartphone, Tablet, Phone } from "lucide-react"

interface TerminalIconProps {
  category: string
  className?: string
  size?: "sm" | "md" | "lg" | "xl"
}

const sizeMap = {
  sm: "h-5 w-5",
  md: "h-8 w-8",
  lg: "h-12 w-12",
  xl: "h-16 w-16",
}

const containerMap = {
  sm: "h-8 w-8",
  md: "h-14 w-14",
  lg: "h-20 w-20",
  xl: "h-28 w-28",
}

export function TerminalIcon({ category, className = "", size = "md" }: TerminalIconProps) {
  const iconClass = `${sizeMap[size]} text-primary`
  const containerClass = `${containerMap[size]} flex items-center justify-center rounded-xl bg-accent ${className}`

  if (category === "Tablette") {
    return (
      <div className={containerClass}>
        <Tablet className={iconClass} />
      </div>
    )
  }
  if (category === "Feature Phone") {
    return (
      <div className={containerClass}>
        <Phone className={iconClass} />
      </div>
    )
  }
  return (
    <div className={containerClass}>
      <Smartphone className={iconClass} />
    </div>
  )
}
