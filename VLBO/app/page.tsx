"use client"

import { useState, useMemo } from "react"
import { toast } from "sonner"
import { SidebarNav } from "@/components/dashboard/sidebar-nav"
import { Header } from "@/components/dashboard/header"
import { DashboardOverview } from "@/components/dashboard/dashboard-overview"
import {
  StepCatalogue,
  INITIAL_TERMINALS,
} from "@/components/dashboard/step-catalogue"
import type { Terminal } from "@/components/dashboard/step-catalogue"

export default function DashboardPage() {
  const [activeView, setActiveView] = useState("dashboard")
  const [terminals, setTerminals] = useState<Terminal[]>(INITIAL_TERMINALS)

  // Dynamic counters derived from terminal state
  const terminalCount = terminals.length
  const promoCount = useMemo(
    () => terminals.filter((t) => t.discountValue > 0).length,
    [terminals]
  )
  const activeCount = useMemo(
    () => terminals.filter((t) => t.active).length,
    [terminals]
  )

  const handleTerminalsChange = (updated: Terminal[]) => {
    const prevPromoCount = terminals.filter((t) => t.discountValue > 0).length
    const newPromoCount = updated.filter((t) => t.discountValue > 0).length
    const promoIncreased = newPromoCount > prevPromoCount

    setTerminals(updated)

    if (promoIncreased) {
      toast.success("Catalogue & Promotion mis a jour", {
        description: `Catalogue: ${updated.length} terminaux. Promotions en cours: ${newPromoCount}.`,
        duration: 5000,
      })
    } else {
      toast.success("Catalogue mis a jour", {
        description: `Le catalogue contient maintenant ${updated.length} terminaux.`,
        duration: 4000,
      })
    }
  }

  const navigateToCatalogue = () => {
    setActiveView("catalogue")
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <SidebarNav activeView={activeView} onViewChange={setActiveView} />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-6xl">
            {activeView === "dashboard" && (
              <DashboardOverview
                terminalCount={terminalCount}
                promoCount={promoCount}
                activeCount={activeCount}
                onNavigateCatalogue={navigateToCatalogue}
              />
            )}
            {activeView === "catalogue" && (
              <StepCatalogue
                terminals={terminals}
                onTerminalsChange={handleTerminalsChange}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
