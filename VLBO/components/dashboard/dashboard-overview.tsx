"use client"

import { Package, Tag, Activity, ArrowRight } from "lucide-react"

interface DashboardOverviewProps {
  terminalCount: number
  promoCount: number
  activeCount: number
  onNavigateCatalogue: () => void
}

const cards = [
  {
    id: "terminals",
    label: "Terminaux en catalogue VLR",
    description: "Nombre total de terminaux dans le catalogue",
    icon: Package,
    key: "terminalCount" as const,
  },
  {
    id: "promos",
    label: "Promotions en cours",
    description: "Terminaux avec une remise active (valeur > 0)",
    icon: Tag,
    key: "promoCount" as const,
  },
  {
    id: "active",
    label: "Terminaux Actifs",
    description: "Terminaux actuellement actifs dans le catalogue",
    icon: Activity,
    key: "activeCount" as const,
  },
]

export function DashboardOverview({
  terminalCount,
  promoCount,
  activeCount,
  onNavigateCatalogue,
}: DashboardOverviewProps) {
  const counts: Record<string, number> = {
    terminalCount,
    promoCount,
    activeCount,
  }

  return (
    <section>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground">Tableau de Bord</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {"Vue d'ensemble de votre activite Vente Libre."}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {cards.map((card) => (
          <button
            key={card.id}
            type="button"
            onClick={onNavigateCatalogue}
            className="group rounded-2xl border-2 border-border bg-card p-6 text-left transition-all hover:border-primary hover:shadow-lg"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
                <card.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted transition-colors group-hover:bg-primary">
                <ArrowRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary-foreground" />
              </div>
            </div>

            <p className="mt-5 text-4xl font-bold text-foreground">
              {counts[card.key]}
            </p>
            <p className="mt-1 text-sm font-semibold text-foreground">
              {card.label}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {card.description}
            </p>
          </button>
        ))}
      </div>
    </section>
  )
}
