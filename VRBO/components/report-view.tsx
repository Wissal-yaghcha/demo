"use client"

import { useState } from "react"
import {
  PlusCircle,
  Pencil,
  MinusCircle,
  Trash2,
  RotateCcw,
  CheckCircle2,
  XCircle,
  ArrowLeftRight,
} from "lucide-react"
import { useAppStore } from "@/lib/store"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { ImportRow } from "@/lib/types"

function StatusBadge({ statut }: { statut: ImportRow["statut"] }) {
  const config = {
    ajouter: { label: "A ajouter", icon: PlusCircle, className: "bg-emerald-50 text-emerald-700 border-emerald-200" },
    modifier: { label: "A modifier", icon: Pencil, className: "bg-amber-50 text-amber-700 border-amber-200" },
    inchangee: { label: "Inchangee", icon: MinusCircle, className: "bg-muted text-muted-foreground border-border" },
  }

  const c = config[statut]
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${c.className}`}>
      <c.icon className="h-3 w-3" />
      {c.label}
    </span>
  )
}

export function ReportView() {
  const importReport = useAppStore((s) => s.importReport)
  const confirmIntegration = useAppStore((s) => s.confirmIntegration)
  const cancelImport = useAppStore((s) => s.cancelImport)
  const removeReportRow = useAppStore((s) => s.removeReportRow)
  const modifyReportRow = useAppStore((s) => s.modifyReportRow)

  const [editRow, setEditRow] = useState<ImportRow | null>(null)
  const [editTarif, setEditTarif] = useState("")
  const [editPromo, setEditPromo] = useState("")
  const [compareRow, setCompareRow] = useState<ImportRow | null>(null)

  if (!importReport) return null

  const openEdit = (row: ImportRow) => {
    setEditRow(row)
    setEditTarif(String(row.donneeImportee.tarif))
    setEditPromo(row.donneeImportee.libellePromo)
  }

  const saveEdit = () => {
    if (!editRow) return
    modifyReportRow(editRow.id, {
      tarif: Number(editTarif),
      libellePromo: editPromo,
    })
    setEditRow(null)
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Rapport Pre-Integration</h1>
        <p className="text-sm text-muted-foreground">
          Analysez les donnees importees avant la confirmation en base de donnees.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card className="border-none shadow-sm">
          <CardContent className="flex items-center gap-3 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50">
              <PlusCircle className="h-5 w-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">A ajouter</p>
              <p className="text-2xl font-bold text-foreground">{importReport.totalAjouter}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardContent className="flex items-center gap-3 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50">
              <Pencil className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">A modifier</p>
              <p className="text-2xl font-bold text-foreground">{importReport.totalModifier}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardContent className="flex items-center gap-3 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
              <MinusCircle className="h-5 w-5 text-muted-foreground" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Inchangees</p>
              <p className="text-2xl font-bold text-foreground">{importReport.totalInchangee}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Report Table */}
      <Card className="border-none shadow-sm">
        <CardHeader>
          <CardTitle className="text-base text-foreground">Recharges analysees</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="font-semibold">Libelle</TableHead>
                  <TableHead className="font-semibold">Categorie</TableHead>
                  <TableHead className="font-semibold">Tarif</TableHead>
                  <TableHead className="font-semibold">Code Sirio</TableHead>
                  <TableHead className="font-semibold">Statut</TableHead>
                  <TableHead className="font-semibold">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {importReport.recharges.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell className="font-medium text-foreground">{row.donneeImportee.libelleRecharge}</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                        {row.donneeImportee.categorie}
                      </span>
                    </TableCell>
                    <TableCell className="font-semibold text-foreground">{row.donneeImportee.tarif} DA</TableCell>
                    <TableCell>
                      <code className="rounded bg-muted px-1.5 py-0.5 text-xs text-foreground">
                        {row.donneeImportee.codeSirio}
                      </code>
                    </TableCell>
                    <TableCell>
                      <StatusBadge statut={row.statut} />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {row.statut === "modifier" && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="gap-1 text-primary hover:text-primary"
                            onClick={() => setCompareRow(row)}
                          >
                            <ArrowLeftRight className="h-3.5 w-3.5" />
                            Comparer
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="gap-1"
                          onClick={() => openEdit(row)}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Modifier
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="gap-1 text-destructive hover:text-destructive"
                          onClick={() => removeReportRow(row.id)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Compatibilities Section */}
      <Card className="border-none shadow-sm">
        <CardHeader>
          <CardTitle className="text-base text-foreground">Compatibilites importees</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="font-semibold">Recharge</TableHead>
                  <TableHead className="font-semibold">Forfait</TableHead>
                  <TableHead className="font-semibold">Type</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {importReport.compatibilites.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium text-foreground">{c.libelleRecharge}</TableCell>
                    <TableCell className="text-muted-foreground">{c.forfait}</TableCell>
                    <TableCell>
                      <Badge variant={c.type === "Compatible" ? "default" : "secondary"} className="text-xs">
                        {c.type}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-3">
        <Button variant="outline" onClick={cancelImport} className="gap-2 bg-transparent">
          <XCircle className="h-4 w-4" />
          Annuler l{"'"}import
        </Button>
        <Button variant="outline" className="gap-2 bg-transparent">
          <RotateCcw className="h-4 w-4" />
          Re-valider
        </Button>
        <Button onClick={confirmIntegration} className="gap-2">
          <CheckCircle2 className="h-4 w-4" />
          Confirmer l{"'"}integration
        </Button>
      </div>

      {/* Edit Dialog */}
      <Dialog open={!!editRow} onOpenChange={(open) => !open && setEditRow(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-foreground">Modifier la ligne</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="edit-tarif">Tarif (DA)</Label>
              <Input
                id="edit-tarif"
                type="number"
                value={editTarif}
                onChange={(e) => setEditTarif(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="edit-promo">Libelle promo</Label>
              <Input
                id="edit-promo"
                value={editPromo}
                onChange={(e) => setEditPromo(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditRow(null)}>Annuler</Button>
            <Button onClick={saveEdit}>Enregistrer</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Compare Dialog */}
      <Dialog open={!!compareRow} onOpenChange={(open) => !open && setCompareRow(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-foreground">Comparaison : Importe vs Existant</DialogTitle>
          </DialogHeader>
          {compareRow && (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="font-semibold">Champ</TableHead>
                    <TableHead className="font-semibold">Donnee importee</TableHead>
                    <TableHead className="font-semibold">Donnee existante</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(["libelleRecharge", "libellePromo", "tarif", "dateDebut", "dateFin", "codeSirio"] as const).map((field) => {
                    const imported = String(compareRow.donneeImportee[field])
                    const existing = compareRow.donneeExistante ? String(compareRow.donneeExistante[field]) : "—"
                    const isDiff = imported !== existing
                    return (
                      <TableRow key={field}>
                        <TableCell className="font-medium text-foreground">{field}</TableCell>
                        <TableCell className={isDiff ? "font-semibold text-primary" : "text-foreground"}>
                          {imported}
                        </TableCell>
                        <TableCell className={isDiff ? "text-muted-foreground line-through" : "text-foreground"}>
                          {existing}
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
