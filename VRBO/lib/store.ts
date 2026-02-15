import { create } from "zustand"
import type { Recharge, Compatibilite, ImportRow, ImportReport } from "./types"
import { mockRecharges, mockCompatibilites } from "./mock-data"

interface AppState {
  // Current view
  currentView: "dashboard" | "recharges" | "report"
  setCurrentView: (view: "dashboard" | "recharges" | "report") => void

  // Recharges data (simulates database)
  recharges: Recharge[]
  compatibilites: Compatibilite[]

  // Import state
  importReport: ImportReport | null
  isImporting: boolean
  importDialogOpen: boolean
  setImportDialogOpen: (open: boolean) => void

  // Detail dialog
  detailRecharge: Recharge | null
  setDetailRecharge: (r: Recharge | null) => void

  // Toggle visibility for a recharge
  toggleVisibility: (id: string, field: keyof Recharge["visibilite"]) => void

  // Process import
  processImport: (file: File) => Promise<void>

  // Confirm integration
  confirmIntegration: () => void

  // Cancel import
  cancelImport: () => void

  // Modify a report row
  modifyReportRow: (rowId: string, data: Partial<Recharge>) => void

  // Remove a report row
  removeReportRow: (rowId: string) => void
}

export const useAppStore = create<AppState>((set, get) => ({
  currentView: "dashboard",
  setCurrentView: (view) => set({ currentView: view }),

  recharges: mockRecharges,
  compatibilites: mockCompatibilites,

  importReport: null,
  isImporting: false,
  importDialogOpen: false,
  setImportDialogOpen: (open) => set({ importDialogOpen: open }),

  detailRecharge: null,
  setDetailRecharge: (r) => set({ detailRecharge: r }),

  toggleVisibility: (id, field) =>
    set((state) => ({
      recharges: state.recharges.map((r) =>
        r.id === id
          ? { ...r, visibilite: { ...r.visibilite, [field]: !r.visibilite[field] } }
          : r,
      ),
    })),

  processImport: async () => {
    set({ isImporting: true })

    // Simulate parsing delay
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const existing = get().recharges

    // Simulate new data from Excel
    const importedRecharges: Recharge[] = [
      {
        id: "new-1",
        categorie: "Internet",
        libelleRecharge: "Pass Internet 20Go",
        libellePromo: "Promo 2026",
        dateDebut: "2026-05-01",
        dateFin: "2026-12-31",
        tarif: 1800,
        codeSirio: "INT-020",
        visibilite: { enVente: true, cumulable: false, cc: true, posd: true, posi: true, ivr: false },
      },
      {
        ...existing[0],
        tarif: 250,
        libellePromo: "Promo Ete Mise a jour",
      },
      { ...existing[1] },
      {
        id: "new-2",
        categorie: "Voix",
        libelleRecharge: "Pack Nuit Illimité",
        libellePromo: "",
        dateDebut: "2026-06-01",
        dateFin: "2026-09-30",
        tarif: 150,
        codeSirio: "VOX-010",
        visibilite: { enVente: true, cumulable: true, cc: false, posd: false, posi: true, ivr: true },
      },
    ]

    const rows: ImportRow[] = importedRecharges.map((imported, idx) => {
      const existingMatch = existing.find(
        (e) => e.codeSirio === imported.codeSirio,
      )

      let statut: ImportRow["statut"] = "ajouter"
      if (existingMatch) {
        const isDifferent =
          existingMatch.tarif !== imported.tarif ||
          existingMatch.libellePromo !== imported.libellePromo ||
          existingMatch.dateFin !== imported.dateFin
        statut = isDifferent ? "modifier" : "inchangee"
      }

      return {
        id: `row-${idx}`,
        donneeImportee: imported,
        donneeExistante: existingMatch || null,
        statut,
        selected: true,
      }
    })

    const newCompatibilites: Compatibilite[] = [
      { id: "nc1", rechargeId: "new-1", libelleRecharge: "Pass Internet 20Go", forfait: "Forfait Premium", type: "Compatible" },
      { id: "nc2", rechargeId: "new-2", libelleRecharge: "Pack Nuit Illimité", forfait: "Forfait Liberté", type: "Compatible" },
    ]

    const report: ImportReport = {
      recharges: rows,
      compatibilites: [...get().compatibilites, ...newCompatibilites],
      totalAjouter: rows.filter((r) => r.statut === "ajouter").length,
      totalModifier: rows.filter((r) => r.statut === "modifier").length,
      totalInchangee: rows.filter((r) => r.statut === "inchangee").length,
    }

    set({
      importReport: report,
      isImporting: false,
      importDialogOpen: false,
      currentView: "report",
    })
  },

  confirmIntegration: () => {
    const report = get().importReport
    if (!report) return

    const currentRecharges = [...get().recharges]

    for (const row of report.recharges) {
      if (!row.selected) continue
      if (row.statut === "ajouter") {
        currentRecharges.push(row.donneeImportee)
      } else if (row.statut === "modifier") {
        const idx = currentRecharges.findIndex(
          (r) => r.codeSirio === row.donneeImportee.codeSirio,
        )
        if (idx !== -1) {
          currentRecharges[idx] = row.donneeImportee
        }
      }
    }

    set({
      recharges: currentRecharges,
      compatibilites: report.compatibilites,
      importReport: null,
      currentView: "recharges",
    })
  },

  cancelImport: () => {
    set({ importReport: null, currentView: "recharges" })
  },

  modifyReportRow: (rowId, data) =>
    set((state) => ({
      importReport: state.importReport
        ? {
            ...state.importReport,
            recharges: state.importReport.recharges.map((r) =>
              r.id === rowId
                ? { ...r, donneeImportee: { ...r.donneeImportee, ...data } }
                : r,
            ),
          }
        : null,
    })),

  removeReportRow: (rowId) =>
    set((state) => {
      if (!state.importReport) return {}
      const updatedRows = state.importReport.recharges.filter((r) => r.id !== rowId)
      return {
        importReport: {
          ...state.importReport,
          recharges: updatedRows,
          totalAjouter: updatedRows.filter((r) => r.statut === "ajouter").length,
          totalModifier: updatedRows.filter((r) => r.statut === "modifier").length,
          totalInchangee: updatedRows.filter((r) => r.statut === "inchangee").length,
        },
      }
    }),
}))
