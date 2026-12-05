import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

export interface CartItem {
  product_id: string
  name: string
  price: number
  quantity: number
  image: string | null
  stock: number
}

interface CartContextValue {
  items: CartItem[]
  addItem: (item: Omit<CartItem, 'quantity'>, qty: number) => void
  updateQty: (product_id: string, qty: number) => void
  removeItem: (product_id: string) => void
  clearCart: () => void
  totalUnits: number
}

const STORAGE_KEY = 'take-ownership-cart'

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw) as CartItem[]
  } catch {
    return []
  }
}

function saveCart(items: CartItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // storage full or unavailable — ignore
  }
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart)

  // Persist every change
  useEffect(() => {
    saveCart(items)
  }, [items])

  function addItem(item: Omit<CartItem, 'quantity'>, qty: number) {
    setItems((prev) => {
      const existing = prev.find((i) => i.product_id === item.product_id)
      if (existing) {
        const newQty = Math.min(existing.quantity + qty, item.stock)
        return prev.map((i) =>
          i.product_id === item.product_id ? { ...i, quantity: newQty } : i
        )
      }
      return [...prev, { ...item, quantity: Math.min(qty, item.stock) }]
    })
  }

  function updateQty(product_id: string, qty: number) {
    if (qty <= 0) {
      removeItem(product_id)
      return
    }
    setItems((prev) =>
      prev.map((i) => {
        if (i.product_id !== product_id) return i
        return { ...i, quantity: Math.min(qty, i.stock) }
      })
    )
  }

  function removeItem(product_id: string) {
    setItems((prev) => prev.filter((i) => i.product_id !== product_id))
  }

  function clearCart() {
    setItems([])
  }

  const totalUnits = items.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <CartContext.Provider value={{ items, addItem, updateQty, removeItem, clearCart, totalUnits }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
