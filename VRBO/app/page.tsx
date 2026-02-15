"use client"

import { useAppStore } from "@/lib/store"
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { DashboardView } from "@/components/dashboard-view"
import { RechargesView } from "@/components/recharges-view"
import { ReportView } from "@/components/report-view"
import { Separator } from "@/components/ui/separator"

export default function Page() {
  const currentView = useAppStore((s) => s.currentView)

  const viewTitle =
    currentView === "report"
      ? "Rapport Pre-Integration"
      : currentView === "recharges"
        ? "Vente a Recharge"
        : "Dashboard"

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-14 items-center gap-2 border-b border-border bg-card px-4">
          <SidebarTrigger />
          <Separator orientation="vertical" className="h-5" />
          <span className="text-sm font-medium text-foreground">
            {viewTitle}
          </span>
        </header>
        <main className="flex-1 overflow-auto p-6">
          {currentView === "dashboard" && <DashboardView />}
          {currentView === "recharges" && <RechargesView />}
          {currentView === "report" && <ReportView />}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
