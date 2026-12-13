import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { useCart } from '../store'
import { siteConfig } from '../config/siteConfig'
import { formatOrder, Order, sendOrder } from '../services/telegram'
import Button from './Button'

const field = 'w-full rounded-xl border border-rose/30 bg-milk px-4 py-3 text-sm focus:border-rose outline-none'
export default function CartDrawer() {
  const { items, open, setOpen, change, clear, total } = useCart()
  const [delivery, setDelivery] = useState(true)
  const [f, setF] = useState({ name: '', phone: '', address: '', date: '', slot: siteConfig.timeSlots[0], incognito: false, card: '' })
  const [step, setStep] = useState<'cart' | 'form'>('cart')
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [preview, setPreview] = useState('')
  const deliveryCost = delivery ? (total >= siteConfig.freeDeliveryFrom ? 0 : siteConfig.deliveryPrice) : 0
  const set = (k: string, v: any) => setF(s => ({ ...s, [k]: v }))

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setStatus('sending')
    const o: Order = { ...f, delivery, items, subtotal: total, deliveryCost, total: total + deliveryCost }
    try {
      if (await sendOrder(o)) { setStatus('done'); clear() }
      else { setPreview(formatOrder(o).replace(/<[^>]+>/g, '')); setStatus('idle') } // fallback: превью заказа
    } catch { setStatus('error') }
  }
  const close = () => { setOpen(false); setStep('cart'); setStatus('idle') }
  return (
    <AnimatePresence>{open && (<>
      <motion.div className="fixed inset-0 z-50 bg-wine/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
      <motion.aside role="dialog" aria-label="Корзина" className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-milk p-6 shadow-2xl"
        initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 28 }}>
        <div className="mb-4 flex items-center justify-between"><h2 className="font-serif text-3xl">{step === 'cart' ? 'Корзина' : 'Оформление'}</h2><button onClick={close} aria-label="Закрыть" className="text-2xl">×</button></div>
        <div className="flex-1 overflow-y-auto">
          {status === 'done' ? <p className="mt-10 text-center font-serif text-2xl">Спасибо! Заказ отправлен, мы скоро свяжемся с вами.</p>
          : step === 'cart' ? (items.length === 0 ? <p className="mt-10 text-center text-wine/60">Корзина пуста — выберите букет в каталоге.</p> :
            items.map(i => (
              <div key={i.id} className="flex items-center justify-between border-b border-rose/20 py-3">
                <div><p className="font-serif text-lg">{i.name}</p><p className="text-sm text-wine/60">{i.price} ₽</p></div>
                <div className="flex items-center gap-3"><button onClick={() => change(i.id, -1)} className="h-8 w-8 rounded-full bg-blush">−</button><span>{i.qty}</span><button onClick={() => change(i.id, 1)} className="h-8 w-8 rounded-full bg-blush">+</button></div>
              </div>)))
          : (
            <form id="order" onSubmit={submit} className="space-y-3">
              <input required className={field} placeholder="Ваше имя" value={f.name} onChange={e => set('name', e.target.value)} />
              <input required type="tel" className={field} placeholder="Телефон" value={f.phone} onChange={e => set('phone', e.target.value)} />
              <div className="grid grid-cols-2 rounded-full bg-blush p-1 text-sm">
                {[true, false].map(v => <button type="button" key={String(v)} onClick={() => setDelivery(v)} className={`rounded-full py-2 transition ${delivery === v ? 'bg-wine text-milk' : ''}`}>{v ? 'Доставка курьером' : 'Самовывоз из студии'}</button>)}
              </div>
              {delivery && (<>
                <input required className={field} placeholder="Адрес доставки" value={f.address} onChange={e => set('address', e.target.value)} />
                <div className="grid grid-cols-2 gap-3">
                  <input required type="date" className={field} value={f.date} onChange={e => set('date', e.target.value)} />
                  <select className={field} value={f.slot} onChange={e => set('slot', e.target.value)}>{siteConfig.timeSlots.map(s => <option key={s}>{s}</option>)}</select>
                </div>
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.incognito} onChange={e => set('incognito', e.target.checked)} className="accent-rose" />Доставить инкогнито</label>
              </>)}
              <textarea className={field} rows={3} placeholder="Текст бесплатной открытки" value={f.card} onChange={e => set('card', e.target.value)} />
              {status === 'error' && <p className="text-sm text-rose">Не удалось отправить заказ. Проверьте соединение и попробуйте ещё раз.</p>}
            </form>)}
        </div>
        {status !== 'done' && items.length > 0 && (
          <div className="border-t border-rose/20 pt-4">
            <div className="mb-1 flex justify-between text-sm"><span>Товары</span><span>{total} ₽</span></div>
            {step === 'form' && <div className="mb-1 flex justify-between text-sm"><span>Доставка</span><span>{delivery ? (deliveryCost ? `${deliveryCost} ₽` : 'бесплатно') : '—'}</span></div>}
            <div className="mb-4 flex justify-between font-serif text-2xl"><span>Итого</span><span>{total + deliveryCost} ₽</span></div>
            {step === 'cart' ? <Button className="w-full" onClick={() => setStep('form')}>Оформить заказ</Button>
              : <Button className="w-full" type="submit" form="order" disabled={status === 'sending'}>{status === 'sending' ? 'Отправляем…' : 'Подтвердить заказ'}</Button>}
          </div>)}
        {preview && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-wine/60 p-6">
            <div className="max-h-full w-full overflow-auto rounded-2xl bg-milk p-6">
              <h3 className="mb-3 font-serif text-2xl">Ваш заказ</h3><pre className="whitespace-pre-wrap font-sans text-sm">{preview}</pre>
              <p className="my-3 text-sm text-wine/60">Отправка в Telegram не настроена. Скопируйте заказ и отправьте нам в мессенджер.</p>
              <Button onClick={() => { navigator.clipboard?.writeText(preview); setPreview('') }}>Скопировать и закрыть</Button>
            </div></div>)}
      </motion.aside></>)}</AnimatePresence>
  )
}
