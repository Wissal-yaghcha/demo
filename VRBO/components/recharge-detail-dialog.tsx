"use client"

import { useAppStore } from "@/lib/store"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { VisibilityToggle } from "./visibility-toggle"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function RechargeDetailDialog() {
  const detailRecharge = useAppStore((s) => s.detailRecharge)
  const setDetailRecharge = useAppStore((s) => s.setDetailRecharge)
  const compatibilites = useAppStore((s) => s.compatibilites)

  if (!detailRecharge) return null

  const rechargeCompats = compatibilites.filter((c) => c.rechargeId === detailRecharge.id)

  const visibilityFields = [
    { key: "enVente" as const, label: "En vente" },
    { key: "cumulable" as const, label: "Cumulable" },
    { key: "cc" as const, label: "CC" },
    { key: "posd" as const, label: "POSD" },
    { key: "posi" as const, label: "POSI" },
    { key: "ivr" as const, label: "IVR" },
  ]

  return (
    <Dialog open={!!detailRecharge} onOpenChange={(open) => !open && setDetailRecharge(null)}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-foreground">{detailRecharge.libelleRecharge}</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs text-muted-foreground">Categorie</p>
              <Badge className="mt-1">{detailRecharge.categorie}</Badge>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Code Sirio</p>
              <code className="mt-1 inline-block rounded bg-muted px-1.5 py-0.5 text-sm text-foreground">
                {detailRecharge.codeSirio}
              </code>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Tarif</p>
              <p className="text-sm font-semibold text-foreground">{detailRecharge.tarif} DA</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Promo</p>
              <p className="text-sm text-foreground">{detailRecharge.libellePromo || "—"}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Date debut</p>
              <p className="text-sm text-foreground">{detailRecharge.dateDebut}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Date fin</p>
              <p className="text-sm text-foreground">{detailRecharge.dateFin}</p>
            </div>
          </div>

          <Separator />

          <div>
            <p className="mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Visibilite</p>
            <div className="flex flex-wrap gap-2">
              {visibilityFields.map((f) => (
                <VisibilityToggle
                  key={f.key}
                  label={f.label}
                  active={detailRecharge.visibilite[f.key]}
                  readonly
                />
              ))}
            </div>
          </div>

          <Separator />

          <div>
            <p className="mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Compatibilites ({rechargeCompats.length})
            </p>
            {rechargeCompats.length === 0 ? (
              <p className="text-sm text-muted-foreground">Aucune compatibilite enregistree</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="text-xs">Forfait</TableHead>
                    <TableHead className="text-xs">Type</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rechargeCompats.map((c) => (
                    <TableRow key={c.id}>
                      <TableCell className="text-sm text-foreground">{c.forfait}</TableCell>
                      <TableCell>
                        <Badge variant={c.type === "Compatible" ? "default" : "secondary"} className="text-xs">
                          {c.type}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
