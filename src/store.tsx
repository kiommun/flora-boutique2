import { createContext, useContext, useState, ReactNode } from 'react'
import { Product } from './services/productService'
export interface CartItem { id: string; name: string; price: number; qty: number }
interface Ctx { items: CartItem[]; open: boolean; setOpen(v: boolean): void; add(p: Product): void; change(id: string, d: number): void; clear(): void; total: number; count: number }
const C = createContext<Ctx>(null!)
export const useCart = () => useContext(C)
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]); const [open, setOpen] = useState(false)
  const add = (p: Product) => { setItems(s => s.some(i => i.id === p.id) ? s.map(i => i.id === p.id ? { ...i, qty: i.qty + 1 } : i) : [...s, { id: p.id, name: p.name, price: p.price, qty: 1 }]); setOpen(true) }
  const change = (id: string, d: number) => setItems(s => s.map(i => i.id === id ? { ...i, qty: i.qty + d } : i).filter(i => i.qty > 0))
  const total = items.reduce((a, i) => a + i.price * i.qty, 0), count = items.reduce((a, i) => a + i.qty, 0)
  return <C.Provider value={{ items, open, setOpen, add, change, clear: () => setItems([]), total, count }}>{children}</C.Provider>
}
