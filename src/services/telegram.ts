import { CartItem } from '../store'
export interface Order {
  name: string; phone: string; delivery: boolean; address: string; date: string; slot: string
  incognito: boolean; card: string; items: CartItem[]; subtotal: number; deliveryCost: number; total: number
}
const esc = (s: string) => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]!))
export function formatOrder(o: Order): string {
  const lines = o.items.map(i => `• ${esc(i.name)} ×${i.qty} — ${i.price * i.qty} ₽`).join('\n')
  return [`🌸 <b>Новый заказ</b>`, ``, `👤 ${esc(o.name)}`, `📞 ${esc(o.phone)}`, ``, lines, ``,
    o.delivery ? `🚚 <b>Доставка:</b> ${esc(o.address)}\n🗓 ${esc(o.date)}, ${esc(o.slot)}${o.incognito ? '\n🤫 Инкогнито' : ''}` : `🏠 <b>Самовывоз</b>`,
    o.card ? `💌 Открытка: «${esc(o.card)}»` : '', ``, `Товары: ${o.subtotal} ₽ · Доставка: ${o.deliveryCost} ₽`, `<b>Итого: ${o.total} ₽</b>`].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n')
}
export const telegramConfigured = () => !!(import.meta.env.VITE_TELEGRAM_BOT_TOKEN && import.meta.env.VITE_TELEGRAM_CHAT_ID)
export async function sendOrder(o: Order): Promise<boolean> {
  if (!telegramConfigured()) return false
  const r = await fetch(`https://api.telegram.org/bot${import.meta.env.VITE_TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: import.meta.env.VITE_TELEGRAM_CHAT_ID, text: formatOrder(o), parse_mode: 'HTML' }),
  })
  return r.ok
}
