"use client"

import { User } from "lucide-react"

export function Header() {
  return (
    <header className="flex items-center justify-between border-b border-border bg-card px-6 py-3">
      <h2 className="text-sm font-semibold text-foreground">
        Vente Libre - Back Office
      </h2>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 rounded-full bg-accent px-3 py-1.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
          </span>
          <span className="text-xs font-medium text-accent-foreground">
            Base de Donnees - Local DB Connected
          </span>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-border px-3 py-1.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary">
            <User className="h-4 w-4 text-primary-foreground" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">Admin</p>
            <p className="text-xs text-muted-foreground">Administrateur</p>
          </div>
        </div>
      </div>
    </header>
  )
}
