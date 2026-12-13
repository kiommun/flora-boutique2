import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ButtonHTMLAttributes, useRef } from 'react'
// Магнитная кнопка: тянется к курсору, заливка градиентом при hover, scale при клике
export default function Button({ children, className = '', ...p }: ButtonHTMLAttributes<HTMLButtonElement>) {
  const ref = useRef<HTMLButtonElement>(null)
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 }), y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })
  const move = (e: React.MouseEvent) => { const r = ref.current!.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * 0.25); y.set((e.clientY - r.top - r.height / 2) * 0.35) }
  return (
    <motion.button ref={ref} style={{ x, y }} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0) }} whileTap={{ scale: 0.94 }}
      className={`group relative overflow-hidden rounded-full bg-wine px-7 py-3 text-sm font-medium text-milk ${className}`} {...(p as any)}>
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-rose to-gold transition-transform duration-500 group-hover:translate-x-0" />
      <span className="absolute inset-y-0 -left-1/3 w-1/4 skew-x-12 bg-white/30 opacity-0 group-hover:left-full group-hover:opacity-100 transition-all duration-700" />
      <span className="relative">{children}</span>
    </motion.button>
  )
}
