"use client"

import { ShoppingCart } from "lucide-react"
import { useSyncExternalStore } from "react"
import { getCartSnapshot, subscribeCart, getCartCount } from "@/lib/cart-store"
import { Button } from "@/components/ui/button"

interface HeaderProps {
  onToggleCart: () => void
}

export function Header({ onToggleCart }: HeaderProps) {
  const cart = useSyncExternalStore(subscribeCart, getCartSnapshot, () => [])
  const count = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-foreground">
      <div className="flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <OrangeLogo />
          <div className="hidden sm:block">
            <h1 className="text-sm font-semibold text-primary-foreground">
              Portail Vendeur
            </h1>
            <p className="text-xs text-primary-foreground/60">
              Systeme de vente de terminaux
            </p>
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="relative text-primary-foreground hover:bg-primary-foreground/10"
          onClick={onToggleCart}
          aria-label="Ouvrir le panier"
        >
          <ShoppingCart className="h-5 w-5" />
          {count > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
              {count}
            </span>
          )}
        </Button>
      </div>
    </header>
  )
}

function OrangeLogo() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Orange Logo"
    >
      <rect width="40" height="40" rx="8" fill="#FF7900" />
      <text
        x="50%"
        y="55%"
        dominantBaseline="middle"
        textAnchor="middle"
        fill="white"
        fontSize="8"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        orange
      </text>
    </svg>
  )
}
