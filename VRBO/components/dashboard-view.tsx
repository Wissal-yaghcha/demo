"use client"

import { KpiCards } from "./kpi-cards"
import { DashboardCharts } from "./dashboard-charts"

export function DashboardView() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Vue d{"'"}ensemble de la gestion des recharges</p>
      </div>
      <KpiCards />
      <DashboardCharts />
    </div>
  )
}
