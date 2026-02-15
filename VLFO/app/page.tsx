"use client"

import { useState, useSyncExternalStore } from "react"
import { Header } from "@/components/header"
import { CartSidebar } from "@/components/cart-sidebar"
import { TerminalCatalog } from "@/components/terminal-catalog"
import { OrderFlow } from "@/components/order-flow"
import { getCartSnapshot, subscribeCart } from "@/lib/cart-store"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function Page() {
  const [cartOpen, setCartOpen] = useState(false)
  const [view, setView] = useState<"catalog" | "order">("catalog")
  const cart = useSyncExternalStore(subscribeCart, getCartSnapshot, () => [])

  return (
    <div className="min-h-screen bg-background">
      <Header onToggleCart={() => setCartOpen(!cartOpen)} />
      <CartSidebar open={cartOpen} onClose={() => setCartOpen(false)} />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {view === "catalog" ? (
          <div className="flex flex-col gap-6">
            <TerminalCatalog onStartOrder={() => setView("order")} />
            {cart.length > 0 && (
              <div className="sticky bottom-4 z-30 flex justify-center">
                <Button
                  size="lg"
                  className="gap-2 shadow-lg"
                  onClick={() => setView("order")}
                >
                  Lancer la commande ({cart.length} article
                  {cart.length > 1 ? "s" : ""})
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        ) : (
          <OrderFlow onBack={() => setView("catalog")} />
        )}
      </main>
    </div>
  )
}
