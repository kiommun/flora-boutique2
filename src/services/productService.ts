export type Category = 'Авторские букеты' | 'Монобукеты' | 'В коробках' | 'Свадебные'
export const categories: Category[] = ['Авторские букеты', 'Монобукеты', 'В коробках', 'Свадебные']
export interface Product {
  id: string; name: string; price: number; oldPrice?: number
  description: string; composition: string; category: Category; image: string
}
const KEY = 'flora_products_v1'
const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=70`
export const demoProducts: Product[] = [
  { id: '1', name: 'Пудровое утро', price: 5900, oldPrice: 6800, category: 'Авторские букеты', description: 'Нежный букет в крафтовой упаковке.', composition: 'Пионовидная роза, эустома, эвкалипт', image: u('photo-1487530811176-3780de880c2d') },
  { id: '2', name: 'Пятьдесят одна роза', price: 9800, category: 'Монобукеты', description: 'Классика, собранная вручную.', composition: 'Роза кенийская 50 см ×51', image: u('photo-1455659817273-f96807779a8a') },
  { id: '3', name: 'Пионы в шляпной коробке', price: 7400, category: 'В коробках', description: 'Готовая композиция, не требует вазы.', composition: 'Пионы ×15, зелень', image: u('photo-1561181286-d3fee7d55364') },
  { id: '4', name: 'Белая вуаль', price: 12500, category: 'Свадебные', description: 'Букет невесты в молочно-розовой гамме.', composition: 'Роза, гортензия, фрезия', image: u('photo-1490750967868-88aa4486c946') },
  { id: '5', name: 'Садовая пастель', price: 4800, category: 'Авторские букеты', description: 'Лёгкий букет с садовыми цветами.', composition: 'Кустовая роза, скабиоза, лагурус', image: u('photo-1518895949257-7621c3c786d7') },
  { id: '6', name: 'Розовый рассвет', price: 6200, oldPrice: 7000, category: 'Монобукеты', description: 'Моно-композиция из розовых роз.', composition: 'Роза Пинк Охара ×25', image: u('photo-1508610048659-a06b669e3321') },
]
// Замените тело функций на запросы к Supabase / REST API — сигнатуры менять не нужно.
export function getProducts(): Product[] {
  try { const raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw) } catch {}
  localStorage.setItem(KEY, JSON.stringify(demoProducts)); return demoProducts
}
function save(list: Product[]) { localStorage.setItem(KEY, JSON.stringify(list)); window.dispatchEvent(new Event('products-changed')) }
export function upsertProduct(p: Product) {
  const list = getProducts(); const i = list.findIndex(x => x.id === p.id)
  i >= 0 ? (list[i] = p) : list.push(p); save(list)
}
export function deleteProduct(id: string) { save(getProducts().filter(p => p.id !== id)) }
export function resetProducts() { save(demoProducts) }
