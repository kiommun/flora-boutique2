import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { siteConfig } from '../config/siteConfig'
const items = [
  { k: 'telegram', label: 'Telegram', bg: '#2AABEE', href: siteConfig.links.telegram, icon: 'M21 4 3 11l5 2 2 6 3-4 5 4z' },
  { k: 'max', label: 'MAX', bg: '#7B3FF2', href: siteConfig.links.max, icon: 'M5 18V6l7 8 7-8v12' },
  { k: 'whatsapp', label: 'WhatsApp', bg: '#25D366', href: siteConfig.links.whatsapp, icon: 'M4 20l1.5-4A8 8 0 1 1 8 18.5z' },
]
export function ContactLinks() {
  return <div className="flex gap-3">{items.map(i => <a key={i.k} href={i.href} target="_blank" rel="noreferrer" className="text-sm underline decoration-rose underline-offset-4">{i.label}</a>)}</div>
}
export default function ContactWidget() {
  const [open, setOpen] = useState(false)
  return (
    <div className="fixed bottom-20 right-4 z-40 flex flex-col items-end gap-3 md:bottom-6">
      <AnimatePresence>{open && items.map((i, n) => (
        <motion.a key={i.k} href={i.href} target="_blank" rel="noreferrer" aria-label={i.label}
          initial={{ opacity: 0, y: 20, scale: 0.5 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.5 }} transition={{ delay: n * 0.06, type: 'spring' }}
          whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.9 }} style={{ background: i.bg }} className="flex h-12 w-12 items-center justify-center rounded-full shadow-lg">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round"><path d={i.icon} /></svg>
        </motion.a>))}
      </AnimatePresence>
      <motion.button whileTap={{ scale: 0.9 }} onClick={() => setOpen(!open)} aria-label="Связаться" className="flex h-14 w-14 items-center justify-center rounded-full bg-rose text-2xl text-milk shadow-xl">
        <motion.span animate={{ rotate: open ? 45 : 0 }}>+</motion.span>
      </motion.button>
    </div>
  )
}
