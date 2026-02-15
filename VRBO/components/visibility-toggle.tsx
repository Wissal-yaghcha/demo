"use client"

import { cn } from "@/lib/utils"

interface VisibilityToggleProps {
  label: string
  active: boolean
  onClick?: () => void
  readonly?: boolean
}

export function VisibilityToggle({ label, active, onClick, readonly }: VisibilityToggleProps) {
  return (
    <button
      type="button"
      onClick={readonly ? undefined : onClick}
      disabled={readonly}
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
        active
          ? "bg-primary text-primary-foreground"
          : "bg-muted text-muted-foreground",
        !readonly && "cursor-pointer hover:opacity-80",
        readonly && "cursor-default",
      )}
    >
      {label}
    </button>
  )
}
