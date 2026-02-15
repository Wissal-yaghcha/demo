"use client"

export interface Terminal {
  id: string
  name: string
  brand: string
  price: number
  image: string
  category: string
  color: string
  storage: string
  ram: string
  screen: string
  battery: string
  os: string
  inStock: boolean
  stockCount: number
  sap: string
}

export interface CartItem {
  terminal: Terminal
  quantity: number
}

const CART_STORAGE_KEY = "orange-seller-cart"

function getStoredCart(): CartItem[] {
  if (typeof window === "undefined") return []
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

function saveCart(items: CartItem[]) {
  if (typeof window === "undefined") return
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
}

type Listener = () => void
let listeners: Listener[] = []
let cartItems: CartItem[] | null = null

function getCart(): CartItem[] {
  if (cartItems === null) {
    cartItems = getStoredCart()
  }
  return cartItems
}

function notify() {
  saveCart(getCart())
  listeners.forEach((l) => l())
}

export function subscribeCart(listener: Listener) {
  listeners.push(listener)
  return () => {
    listeners = listeners.filter((l) => l !== listener)
  }
}

export function getCartSnapshot(): CartItem[] {
  return getCart()
}

export function addToCart(terminal: Terminal, quantity: number = 1) {
  const cart = getCart()
  const existing = cart.find((item) => item.terminal.id === terminal.id)
  if (existing) {
    existing.quantity += quantity
  } else {
    cart.push({ terminal, quantity })
  }
  cartItems = [...cart]
  notify()
}

export function removeFromCart(terminalId: string) {
  cartItems = getCart().filter((item) => item.terminal.id !== terminalId)
  notify()
}

export function updateQuantity(terminalId: string, quantity: number) {
  const cart = getCart()
  const item = cart.find((i) => i.terminal.id === terminalId)
  if (item) {
    if (quantity <= 0) {
      cartItems = cart.filter((i) => i.terminal.id !== terminalId)
    } else {
      item.quantity = quantity
      cartItems = [...cart]
    }
    notify()
  }
}

export function clearCart() {
  cartItems = []
  notify()
}

export function getCartTotal(): number {
  return getCart().reduce((sum, item) => sum + item.terminal.price * item.quantity, 0)
}

export function getCartCount(): number {
  return getCart().reduce((sum, item) => sum + item.quantity, 0)
}
