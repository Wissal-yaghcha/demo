"use client"

import React from "react"
import { useState } from "react"
import { Search, Plus, Pencil, X, Package } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

export interface Terminal {
  id: string
  codeSap: string
  produit: string
  type: string
  prixHT: number
  prixTTC: number
  canal: "posi" | "posd"
  discountType: "percent" | "fixed"
  discountValue: number
  promoStart: string
  promoEnd: string
  active: boolean
}

export const INITIAL_TERMINALS: Terminal[] = [
  {
    id: "1",
    codeSap: "SAP-001",
    produit: "Samsung Galaxy S24 Ultra",
    type: "Smartphone",
    prixHT: 8500,
    prixTTC: 10200,
    canal: "posd",
    discountType: "percent",
    discountValue: 0,
    promoStart: "",
    promoEnd: "",
    active: true,
  },
  {
    id: "2",
    codeSap: "SAP-002",
    produit: "Apple iPhone 15 Pro Max",
    type: "Smartphone",
    prixHT: 12000,
    prixTTC: 14400,
    canal: "posd",
    discountType: "percent",
    discountValue: 0,
    promoStart: "",
    promoEnd: "",
    active: true,
  },
  {
    id: "3",
    codeSap: "SAP-003",
    produit: "Xiaomi 14 Ultra",
    type: "Smartphone",
    prixHT: 5500,
    prixTTC: 6600,
    canal: "posi",
    discountType: "fixed",
    discountValue: 200,
    promoStart: "2026-01-01",
    promoEnd: "2026-03-31",
    active: true,
  },
  {
    id: "4",
    codeSap: "SAP-004",
    produit: "Huawei MatePad Pro",
    type: "Tablette",
    prixHT: 4200,
    prixTTC: 5040,
    canal: "posd",
    discountType: "percent",
    discountValue: 10,
    promoStart: "2026-02-01",
    promoEnd: "2026-04-30",
    active: false,
  },
]

interface StepCatalogueProps {
  terminals: Terminal[]
  onTerminalsChange: (terminals: Terminal[]) => void
}

const EMPTY_FORM: Omit<Terminal, "id"> = {
  codeSap: "",
  produit: "",
  type: "",
  prixHT: 0,
  prixTTC: 0,
  canal: "posd",
  discountType: "percent",
  discountValue: 0,
  promoStart: "",
  promoEnd: "",
  active: true,
}

export function StepCatalogue({
  terminals,
  onTerminalsChange,
}: StepCatalogueProps) {
  const [sapQuery, setSapQuery] = useState("")
  const [searched, setSearched] = useState(false)
  const [editingTerminal, setEditingTerminal] = useState<Terminal | null>(null)
  const [isAdding, setIsAdding] = useState(false)
  const [form, setForm] = useState<Omit<Terminal, "id">>(EMPTY_FORM)

  const filteredTerminals = searched
    ? terminals.filter((t) =>
        t.codeSap.toLowerCase().includes(sapQuery.toLowerCase())
      )
    : terminals

  const noResults = searched && filteredTerminals.length === 0

  const handleSearch = () => {
    if (sapQuery.trim()) {
      setSearched(true)
    } else {
      setSearched(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch()
  }

  const startEdit = (terminal: Terminal) => {
    setEditingTerminal(terminal)
    setIsAdding(false)
    setForm({
      codeSap: terminal.codeSap,
      produit: terminal.produit,
      type: terminal.type,
      prixHT: terminal.prixHT,
      prixTTC: terminal.prixTTC,
      canal: terminal.canal,
      discountType: terminal.discountType,
      discountValue: terminal.discountValue,
      promoStart: terminal.promoStart,
      promoEnd: terminal.promoEnd,
      active: terminal.active,
    })
  }

  const startAdd = () => {
    setIsAdding(true)
    setEditingTerminal(null)
    setForm({
      ...EMPTY_FORM,
      codeSap: sapQuery.trim() ? sapQuery.trim() : "",
    })
  }

  const cancelForm = () => {
    setEditingTerminal(null)
    setIsAdding(false)
    setForm(EMPTY_FORM)
  }

  const handleValidate = () => {
    if (editingTerminal) {
      onTerminalsChange(
        terminals.map((t) =>
          t.id === editingTerminal.id ? { ...form, id: t.id } : t
        )
      )
    } else if (isAdding) {
      onTerminalsChange([
        ...terminals,
        { ...form, id: Date.now().toString() },
      ])
    }
    cancelForm()
    setSapQuery("")
    setSearched(false)
  }

  const getPromoLabel = (t: Terminal) => {
    if (t.discountValue > 0) {
      return t.discountType === "percent"
        ? `${t.discountValue}%`
        : `${t.discountValue} MAD`
    }
    return "Aucune"
  }

  const showForm = isAdding || editingTerminal !== null

  return (
    <section>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground">
          Gestion du Catalogue
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Recherchez un terminal par Code SAP, modifiez ou ajoutez de nouveaux
          terminaux.
        </p>
      </div>

      {/* Search bar */}
      <div className="mb-6 flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Rechercher par Code SAP..."
            value={sapQuery}
            onChange={(e) => {
              setSapQuery(e.target.value)
              if (!e.target.value.trim()) setSearched(false)
            }}
            onKeyDown={handleKeyDown}
            className="pl-10"
          />
        </div>
        <Button onClick={handleSearch}>
          <Search className="mr-2 h-4 w-4" />
          Rechercher
        </Button>
      </div>

      {/* Data table */}
      {!showForm && (
        <>
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-4 py-3 font-semibold text-muted-foreground">
                    Code SAP
                  </th>
                  <th className="px-4 py-3 font-semibold text-muted-foreground">
                    Produit
                  </th>
                  <th className="px-4 py-3 font-semibold text-muted-foreground">
                    Type
                  </th>
                  <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                    Prix HT
                  </th>
                  <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                    Prix TTC
                  </th>
                  <th className="px-4 py-3 text-center font-semibold text-muted-foreground">
                    Statut Promo
                  </th>
                  <th className="px-4 py-3 text-center font-semibold text-muted-foreground">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredTerminals.map((t) => {
                  const hasPromo = t.discountValue > 0
                  return (
                    <tr
                      key={t.id}
                      className="border-b border-border last:border-0 transition-colors hover:bg-accent/40"
                    >
                      <td className="px-4 py-3 font-mono font-medium text-foreground">
                        {t.codeSap}
                      </td>
                      <td className="px-4 py-3 text-foreground">
                        {t.produit}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {t.type}
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-foreground">
                        {t.prixHT.toLocaleString("fr-MA")} MAD
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-foreground">
                        {t.prixTTC.toLocaleString("fr-MA")} MAD
                      </td>
                      <td className="px-4 py-3 text-center">
                        {hasPromo ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                            {getPromoLabel(t)}
                          </span>
                        ) : (
                          <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                            Aucune
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => startEdit(t)}
                        >
                          <Pencil className="mr-1 h-3.5 w-3.5" />
                          Modifier
                        </Button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* No results */}
          {noResults && (
            <div className="mt-6 rounded-xl border border-border bg-card p-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent">
                <Package className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground">
                Terminal non repertorie
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                {"Aucun terminal avec le Code SAP \""}{sapQuery}
                {"\" n'a ete trouve."}
              </p>
              <Button className="mt-6" size="lg" onClick={startAdd}>
                <Plus className="mr-2 h-4 w-4" />
                {"+ Ajouter ce terminal"}
              </Button>
            </div>
          )}

          {/* Add button when results are showing */}
          {!noResults && (
            <div className="mt-4 flex justify-end">
              <Button variant="outline" onClick={startAdd}>
                <Plus className="mr-2 h-4 w-4" />
                Ajouter un terminal
              </Button>
            </div>
          )}
        </>
      )}

      {/* Inline Add / Edit Form */}
      {showForm && (
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-lg font-bold text-foreground">
              {editingTerminal
                ? "Modifier le terminal"
                : "Fiche Produit - Nouveau terminal"}
            </h3>
            <Button variant="ghost" size="sm" onClick={cancelForm}>
              <X className="mr-1 h-4 w-4" />
              Annuler
            </Button>
          </div>

          {/* Basic fields */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label htmlFor="codeSap">Code SAP</Label>
              <Input
                id="codeSap"
                value={form.codeSap}
                onChange={(e) =>
                  setForm({ ...form, codeSap: e.target.value })
                }
                className="mt-1.5"
                placeholder="Ex: SAP-005"
              />
            </div>
            <div>
              <Label htmlFor="produit">Nom du produit</Label>
              <Input
                id="produit"
                value={form.produit}
                onChange={(e) =>
                  setForm({ ...form, produit: e.target.value })
                }
                className="mt-1.5"
                placeholder="Ex: Samsung Galaxy S25"
              />
            </div>
            <div>
              <Label htmlFor="type">Type</Label>
              <Input
                id="type"
                value={form.type}
                onChange={(e) =>
                  setForm({ ...form, type: e.target.value })
                }
                className="mt-1.5"
                placeholder="Ex: Smartphone, Tablette"
              />
            </div>
          </div>

          {/* Active toggle */}
          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setForm({ ...form, active: !form.active })}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                form.active ? "bg-primary" : "bg-muted"
              }`}
              role="switch"
              aria-checked={form.active}
              aria-label="Terminal actif"
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-card shadow-lg ring-0 transition-transform ${
                  form.active ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
            <Label className="cursor-pointer" onClick={() => setForm({ ...form, active: !form.active })}>
              Terminal actif
            </Label>
          </div>

          {/* Tarification & Canal */}
          <div className="mt-6 border-t border-border pt-6">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-muted-foreground">
              Tarification & Canal
            </h4>
            <div className="flex gap-3 mb-4">
              <button
                type="button"
                onClick={() => setForm({ ...form, canal: "posi" })}
                className={`flex-1 rounded-lg border-2 px-4 py-3 text-center text-sm font-semibold transition-all ${
                  form.canal === "posi"
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40"
                }`}
              >
                Canal POSI
                <span className="mt-0.5 block text-xs font-normal">
                  Saisie manuelle du prix
                </span>
              </button>
              <button
                type="button"
                onClick={() => setForm({ ...form, canal: "posd" })}
                className={`flex-1 rounded-lg border-2 px-4 py-3 text-center text-sm font-semibold transition-all ${
                  form.canal === "posd"
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40"
                }`}
              >
                Canal POSD
                <span className="mt-0.5 block text-xs font-normal">
                  Prix client standard
                </span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="prixHT">Prix HT (MAD)</Label>
                <Input
                  id="prixHT"
                  type="number"
                  value={form.prixHT || ""}
                  onChange={(e) =>
                    setForm({ ...form, prixHT: Number(e.target.value) })
                  }
                  className="mt-1.5"
                  placeholder="0"
                  disabled={form.canal === "posd"}
                />
              </div>
              <div>
                <Label htmlFor="prixTTC">Prix TTC (MAD)</Label>
                <Input
                  id="prixTTC"
                  type="number"
                  value={form.prixTTC || ""}
                  onChange={(e) =>
                    setForm({ ...form, prixTTC: Number(e.target.value) })
                  }
                  className="mt-1.5"
                  placeholder="0"
                  disabled={form.canal === "posd"}
                />
              </div>
            </div>
            {form.canal === "posd" && (
              <p className="mt-2 text-xs text-muted-foreground">
                Les prix sont fixes par le tarif client standard et ne peuvent
                pas etre modifies manuellement.
              </p>
            )}
          </div>

          {/* Promotions */}
          <div className="mt-6 border-t border-border pt-6">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-muted-foreground">
              Promotion
            </h4>

            <div className="flex gap-3 mb-4">
              <button
                type="button"
                onClick={() =>
                  setForm({ ...form, discountType: "percent" })
                }
                className={`flex-1 rounded-lg border-2 px-4 py-3 text-center text-sm font-semibold transition-all ${
                  form.discountType === "percent"
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40"
                }`}
              >
                Pourcentage (%)
              </button>
              <button
                type="button"
                onClick={() =>
                  setForm({ ...form, discountType: "fixed" })
                }
                className={`flex-1 rounded-lg border-2 px-4 py-3 text-center text-sm font-semibold transition-all ${
                  form.discountType === "fixed"
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40"
                }`}
              >
                Remise fixe (DHM)
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="discountValue">Valeur de la remise</Label>
                <Input
                  id="discountValue"
                  type="number"
                  value={form.discountValue || ""}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      discountValue: Number(e.target.value),
                    })
                  }
                  className="mt-1.5"
                  placeholder={
                    form.discountType === "percent" ? "Ex: 10" : "Ex: 200"
                  }
                />
              </div>
              <div>
                <Label htmlFor="promoStart">Date de debut</Label>
                <Input
                  id="promoStart"
                  type="date"
                  value={form.promoStart}
                  onChange={(e) =>
                    setForm({ ...form, promoStart: e.target.value })
                  }
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="promoEnd">Date de fin</Label>
                <Input
                  id="promoEnd"
                  type="date"
                  value={form.promoEnd}
                  onChange={(e) =>
                    setForm({ ...form, promoEnd: e.target.value })
                  }
                  className="mt-1.5"
                />
              </div>
            </div>
          </div>

          {/* Validate button */}
          <div className="mt-8 border-t border-border pt-6">
            <Button
              size="lg"
              className="w-full py-6 text-base font-bold uppercase tracking-widest"
              onClick={handleValidate}
              disabled={!form.codeSap.trim() || !form.produit.trim()}
            >
              VALIDER
            </Button>
          </div>
        </div>
      )}
    </section>
  )
}
