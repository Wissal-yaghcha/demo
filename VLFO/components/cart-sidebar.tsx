"use client"

import { X, Minus, Plus, Trash2 } from "lucide-react"
import { useSyncExternalStore } from "react"
import {
  getCartSnapshot,
  subscribeCart,
  removeFromCart,
  updateQuantity,
} from "@/lib/cart-store"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { TerminalIcon } from "@/components/terminal-icon"

interface CartSidebarProps {
  open: boolean
  onClose: () => void
}

export function CartSidebar({ open, onClose }: CartSidebarProps) {
  const cart = useSyncExternalStore(subscribeCart, getCartSnapshot, () => [])

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-foreground/40"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-full w-80 flex-col border-r border-border bg-background transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Panier"
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-4">
          <h2 className="text-lg font-semibold text-foreground">
            Panier ({cart.reduce((s, i) => s + i.quantity, 0)})
          </h2>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Fermer le panier">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <ScrollArea className="flex-1 px-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <p className="text-sm text-muted-foreground">Votre panier est vide</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4 py-4">
              {cart.map((item) => (
                <div
                  key={item.terminal.id}
                  className="flex gap-3 rounded-lg border border-border p-3"
                >
                  <TerminalIcon category={item.terminal.category} size="sm" />
                  <div className="flex flex-1 flex-col gap-1">
                    <p className="text-sm font-medium text-foreground leading-tight">
                      {item.terminal.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {item.terminal.price.toLocaleString("fr-MA")} MAD
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-6 w-6 bg-transparent"
                        onClick={() =>
                          updateQuantity(item.terminal.id, item.quantity - 1)
                        }
                        aria-label="Diminuer la quantite"
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="min-w-[20px] text-center text-sm font-medium text-foreground">
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-6 w-6 bg-transparent"
                        onClick={() =>
                          updateQuantity(item.terminal.id, item.quantity + 1)
                        }
                        aria-label="Augmenter la quantite"
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="ml-auto h-6 w-6 text-destructive hover:text-destructive"
                        onClick={() => removeFromCart(item.terminal.id)}
                        aria-label="Supprimer du panier"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>

        {cart.length > 0 && (
          <div className="border-t border-border p-4">
            <Separator className="mb-3" />
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">Total</span>
              <span className="text-base font-bold text-foreground">
                {cart
                  .reduce((s, i) => s + i.terminal.price * i.quantity, 0)
                  .toLocaleString("fr-MA")}{" "}
                MAD
              </span>
            </div>
          </div>
        )}
      </aside>
    </>
  )
}
