"use client"

import { Package, CheckCircle, XCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useAppStore } from "@/lib/store"

export function KpiCards() {
  const recharges = useAppStore((s) => s.recharges)

  const total = recharges.length
  const actives = recharges.filter((r) => r.visibilite.enVente).length
  const expirees = recharges.filter((r) => !r.visibilite.enVente).length

  const cards = [
    {
      label: "Total Recharges",
      value: total,
      icon: Package,
      color: "bg-primary/10 text-primary",
    },
    {
      label: "Recharges Actives",
      value: actives,
      icon: CheckCircle,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Offres Expirees",
      value: expirees,
      icon: XCircle,
      color: "bg-red-50 text-red-500",
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {cards.map((card) => (
        <Card key={card.label} className="border-none shadow-sm">
          <CardContent className="flex items-center gap-4 p-6">
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${card.color}`}>
              <card.icon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{card.label}</p>
              <p className="text-3xl font-bold text-foreground">{card.value}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
