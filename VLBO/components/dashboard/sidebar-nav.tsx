"use client"

import { cn } from "@/lib/utils"
import { LayoutDashboard, PackageSearch, Smartphone } from "lucide-react"

const navItems = [
  { label: "Tableau de Bord", icon: LayoutDashboard, id: "dashboard" },
  { label: "Gestion Catalogue", icon: PackageSearch, id: "catalogue" },
]

interface SidebarNavProps {
  activeView: string
  onViewChange: (view: string) => void
}

export function SidebarNav({ activeView, onViewChange }: SidebarNavProps) {
  return (
    <aside className="flex w-64 flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex items-center gap-3 border-b border-sidebar-border px-6 py-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
          <Smartphone className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-sidebar-primary-foreground">
            Vente Libre
          </h1>
          <p className="text-xs text-sidebar-foreground/60">Back Office</p>
        </div>
      </div>

      <nav className="mt-4 flex flex-1 flex-col gap-1 px-3">
        {navItems.map((item) => {
          const isActive = activeView === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onViewChange(item.id)}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {item.label}
            </button>
          )
        })}
      </nav>

      <div className="border-t border-sidebar-border p-4">
        <div className="rounded-lg bg-sidebar-accent px-3 py-2.5">
          <p className="text-xs font-medium text-sidebar-foreground/60">
            Version
          </p>
          <p className="text-sm font-semibold text-sidebar-primary-foreground">
            v1.2.0 - Production
          </p>
        </div>
      </div>
    </aside>
  )
}
