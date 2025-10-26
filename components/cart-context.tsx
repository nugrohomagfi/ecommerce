"use client"

import { createContext, useContext, useEffect, useMemo, useState } from "react"
import type { Product } from "@/lib/products"

export type CartItem = {
  product: Product
  qty: number
}

type CartContextType = {
  items: CartItem[]
  subtotal: number
  add: (product: Product, qty?: number) => void
  remove: (productId: string) => void
  update: (productId: string, qty: number) => void
  clear: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

const STORAGE_KEY = "ecommerce-id:cart:v1"

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  // Load from localStorage
  useEffect(() => {
    if (typeof window === "undefined") return
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      try {
        setItems(JSON.parse(raw))
      } catch {}
    }
  }, [])

  // Persist to localStorage
  useEffect(() => {
    if (typeof window === "undefined") return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const add = (product: Product, qty = 1) => {
    setItems((prev) => {
      const next = [...prev]
      const idx = next.findIndex((i) => i.product.id === product.id)
      if (idx >= 0) next[idx] = { ...next[idx], qty: next[idx].qty + qty }
      else next.push({ product, qty })
      return next
    })
  }

  const remove = (productId: string) => setItems((prev) => prev.filter((i) => i.product.id !== productId))

  const update = (productId: string, qty: number) => {
    setItems((prev) => prev.map((i) => (i.product.id === productId ? { ...i, qty } : i)))
  }

  const clear = () => setItems([])

  const subtotal = useMemo(() => items.reduce((a, b) => a + b.product.harga * b.qty, 0), [items])

  const value: CartContextType = { items, subtotal, add, remove, update, clear }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart harus dipakai di dalam CartProvider")
  return ctx
}
