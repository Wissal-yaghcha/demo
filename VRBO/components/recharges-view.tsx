"use client"

import { useState } from "react"
import { Search, Upload, Eye } from "lucide-react"
import { useAppStore } from "@/lib/store"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card } from "@/components/ui/card"
import { VisibilityToggle } from "./visibility-toggle"
import { ImportDialog } from "./import-dialog"
import { RechargeDetailDialog } from "./recharge-detail-dialog"

export function RechargesView() {
  const [search, setSearch] = useState("")
  const recharges = useAppStore((s) => s.recharges)
  const toggleVisibility = useAppStore((s) => s.toggleVisibility)
  const setImportDialogOpen = useAppStore((s) => s.setImportDialogOpen)
  const setDetailRecharge = useAppStore((s) => s.setDetailRecharge)

  const filtered = recharges.filter(
    (r) =>
      r.libelleRecharge.toLowerCase().includes(search.toLowerCase()) ||
      r.categorie.toLowerCase().includes(search.toLowerCase()) ||
      r.codeSirio.toLowerCase().includes(search.toLowerCase()),
  )

  const visibilityFields = [
    { key: "enVente" as const, label: "En vente" },
    { key: "cumulable" as const, label: "Cumulable" },
    { key: "cc" as const, label: "CC" },
    { key: "posd" as const, label: "POSD" },
    { key: "posi" as const, label: "POSI" },
    { key: "ivr" as const, label: "IVR" },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Vente a Recharge</h1>
        <p className="text-sm text-muted-foreground">
          Donnees importees depuis le fichier Excel. Aucune creation manuelle autorisee.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Rechercher une recharge..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Button onClick={() => setImportDialogOpen(true)} className="gap-2">
          <Upload className="h-4 w-4" />
          Importer un fichier
        </Button>
      </div>

      <Card className="border-none shadow-sm">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold">Categorie</TableHead>
                <TableHead className="font-semibold">Libelle recharge</TableHead>
                <TableHead className="font-semibold">Libelle promo</TableHead>
                <TableHead className="font-semibold">Date debut</TableHead>
                <TableHead className="font-semibold">Date fin</TableHead>
                <TableHead className="font-semibold">Tarif (DA)</TableHead>
                <TableHead className="font-semibold">Code Sirio</TableHead>
                <TableHead className="font-semibold">Visibilite</TableHead>
                <TableHead className="font-semibold">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="py-12 text-center text-muted-foreground">
                    Aucune recharge trouvee
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell>
                      <span className="inline-flex items-center rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                        {r.categorie}
                      </span>
                    </TableCell>
                    <TableCell className="font-medium text-foreground">{r.libelleRecharge}</TableCell>
                    <TableCell className="text-muted-foreground">{r.libellePromo || "—"}</TableCell>
                    <TableCell className="text-muted-foreground">{r.dateDebut}</TableCell>
                    <TableCell className="text-muted-foreground">{r.dateFin}</TableCell>
                    <TableCell className="font-semibold text-foreground">{r.tarif}</TableCell>
                    <TableCell>
                      <code className="rounded bg-muted px-1.5 py-0.5 text-xs text-foreground">{r.codeSirio}</code>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {visibilityFields.map((f) => (
                          <VisibilityToggle
                            key={f.key}
                            label={f.label}
                            active={r.visibilite[f.key]}
                            onClick={() => toggleVisibility(r.id, f.key)}
                          />
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="gap-1.5 text-primary hover:text-primary"
                        onClick={() => setDetailRecharge(r)}
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </Card>

      <ImportDialog />
      <RechargeDetailDialog />
    </div>
  )
}
