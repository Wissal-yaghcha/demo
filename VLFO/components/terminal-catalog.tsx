"use client"

import { useState } from "react"
import { Search, Filter, Plus, Minus, ShoppingCart, Info } from "lucide-react"
import { terminals, brands, categories } from "@/lib/terminals-data"
import { addToCart } from "@/lib/cart-store"
import type { Terminal } from "@/lib/cart-store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { TerminalIcon } from "@/components/terminal-icon"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface TerminalCatalogProps {
  onStartOrder: () => void
}

export function TerminalCatalog({ onStartOrder }: TerminalCatalogProps) {
  const [search, setSearch] = useState("")
  const [brandFilter, setBrandFilter] = useState<string>("all")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [showFilters, setShowFilters] = useState(false)
  const [quantities, setQuantities] = useState<Record<string, number>>({})
  const [detailTerminal, setDetailTerminal] = useState<Terminal | null>(null)

  const filtered = terminals.filter((t) => {
    const q = search.toLowerCase()
    const matchesSearch =
      t.name.toLowerCase().includes(q) ||
      t.brand.toLowerCase().includes(q) ||
      t.sap.toLowerCase().includes(q)
    const matchesBrand = brandFilter === "all" || t.brand === brandFilter
    const matchesCategory = categoryFilter === "all" || t.category === categoryFilter
    return matchesSearch && matchesBrand && matchesCategory
  })

  function getQuantity(id: string) {
    return quantities[id] || 1
  }

  function setQuantity(id: string, val: number) {
    if (val < 1) val = 1
    setQuantities((prev) => ({ ...prev, [id]: val }))
  }

  function handleAddToCart(terminal: Terminal) {
    addToCart(terminal, getQuantity(terminal.id))
    setQuantities((prev) => ({ ...prev, [terminal.id]: 1 }))
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Catalogue des Terminaux</h2>
          <p className="text-sm text-muted-foreground">
            {filtered.length} terminal{filtered.length > 1 ? "s" : ""} disponible
            {filtered.length > 1 ? "s" : ""}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Rechercher par marque, modele ou SAP..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          className="gap-2 bg-transparent"
        >
          <Filter className="h-4 w-4" />
          Filtres
        </Button>
      </div>

      {showFilters && (
        <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 sm:flex-row">
          <div className="flex-1">
            <label className="mb-1 block text-xs font-medium text-muted-foreground">
              Marque
            </label>
            <Select value={brandFilter} onValueChange={setBrandFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Toutes les marques" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les marques</SelectItem>
                {brands.map((brand) => (
                  <SelectItem key={brand} value={brand}>
                    {brand}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1">
            <label className="mb-1 block text-xs font-medium text-muted-foreground">
              Categorie
            </label>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Toutes les categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les categories</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-end">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setBrandFilter("all")
                setCategoryFilter("all")
              }}
            >
              Reinitialiser
            </Button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((terminal) => (
          <div
            key={terminal.id}
            className={`group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-shadow ${
              terminal.inStock ? "hover:shadow-md" : "pointer-events-none opacity-40"
            }`}
          >
            {/* Top bar: Details + Qty controls */}
            <div className="flex items-center justify-between border-b border-border bg-muted/30 px-3 py-1.5">
              <Button
                variant="ghost"
                size="sm"
                className="h-7 gap-1 px-2 text-xs text-muted-foreground hover:text-foreground"
                onClick={() => setDetailTerminal(terminal)}
              >
                <Info className="h-3 w-3" />
                Details
              </Button>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={() => setQuantity(terminal.id, getQuantity(terminal.id) - 1)}
                  disabled={getQuantity(terminal.id) <= 1}
                  aria-label="Diminuer"
                >
                  <Minus className="h-3 w-3" />
                </Button>
                <span className="min-w-[20px] text-center text-xs font-semibold text-foreground">
                  {getQuantity(terminal.id)}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={() => setQuantity(terminal.id, getQuantity(terminal.id) + 1)}
                  aria-label="Augmenter"
                >
                  <Plus className="h-3 w-3" />
                </Button>
              </div>
            </div>

            {/* Compact body */}
            <div className="flex items-center gap-3 p-3">
              <TerminalIcon
                category={terminal.category}
                size="sm"
                className={terminal.inStock ? "" : "grayscale"}
              />
              <div className="flex flex-1 flex-col gap-0.5 overflow-hidden">
                <p className="truncate text-sm font-semibold leading-tight text-foreground">
                  {terminal.name}
                </p>
                <p className="truncate text-[11px] text-muted-foreground">
                  {terminal.brand} &middot; {terminal.storage}
                </p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <p className="whitespace-nowrap text-sm font-bold text-primary">
                  {terminal.price.toLocaleString("fr-MA")} MAD
                </p>
                <Button
                  size="sm"
                  className="h-7 gap-1 px-2 text-xs"
                  disabled={!terminal.inStock}
                  onClick={() => handleAddToCart(terminal)}
                >
                  <ShoppingCart className="h-3 w-3" />
                  Ajouter
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16">
          <p className="text-muted-foreground">Aucun terminal trouve</p>
          <Button
            variant="ghost"
            className="mt-2"
            onClick={() => {
              setSearch("")
              setBrandFilter("all")
              setCategoryFilter("all")
            }}
          >
            Reinitialiser les filtres
          </Button>
        </div>
      )}

      <Dialog open={!!detailTerminal} onOpenChange={() => setDetailTerminal(null)}>
        {detailTerminal && (
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{detailTerminal.name}</DialogTitle>
            </DialogHeader>
            <div className="flex flex-col gap-4">
              <div className="flex justify-center">
                <TerminalIcon category={detailTerminal.category} size="xl" />
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="text-muted-foreground">Marque</div>
                <div className="font-medium text-foreground">{detailTerminal.brand}</div>
                <div className="text-muted-foreground">Categorie</div>
                <div className="font-medium text-foreground">{detailTerminal.category}</div>
                <div className="text-muted-foreground">Couleur</div>
                <div className="font-medium text-foreground">{detailTerminal.color}</div>
                <div className="text-muted-foreground">Stockage</div>
                <div className="font-medium text-foreground">{detailTerminal.storage}</div>
                <div className="text-muted-foreground">RAM</div>
                <div className="font-medium text-foreground">{detailTerminal.ram}</div>
                <div className="text-muted-foreground">Ecran</div>
                <div className="font-medium text-foreground">{detailTerminal.screen}</div>
                <div className="text-muted-foreground">Batterie</div>
                <div className="font-medium text-foreground">{detailTerminal.battery}</div>
                <div className="text-muted-foreground">Systeme</div>
                <div className="font-medium text-foreground">{detailTerminal.os}</div>
                <div className="text-muted-foreground">SAP</div>
                <div className="font-medium text-foreground">{detailTerminal.sap}</div>
                <div className="text-muted-foreground">Prix</div>
                <div className="text-lg font-bold text-primary">
                  {detailTerminal.price.toLocaleString("fr-MA")} MAD
                </div>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  )
}
