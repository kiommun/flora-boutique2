import { lazy, Suspense, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { categories, getProducts, Product } from '../services/productService'
import { useCart } from '../store'
import { siteConfig } from '../config/siteConfig'
import Button from '../components/Button'
import { ContactLinks } from '../components/ContactWidget'
const Hero3D = lazy(() => import('../components/Hero3D'))

function Card({ p }: { p: Product }) {
  const { add } = useCart(); const [view, setView] = useState(false)
  return (
    <motion.article whileHover={{ y: -6 }} className="group overflow-hidden rounded-3xl bg-blush/60">
      <div className="relative aspect-[4/5] overflow-hidden bg-blush">
        <img src={p.image} alt={p.name} loading="lazy" onError={e => ((e.target as HTMLImageElement).style.opacity = '0')} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
        {p.oldPrice && <span className="absolute left-3 top-3 rounded-full bg-rose px-3 py-1 text-xs text-milk">−{Math.round((1 - p.price / p.oldPrice) * 100)}%</span>}
        <button onClick={() => setView(!view)} className="absolute bottom-3 right-3 rounded-full bg-milk/90 px-4 py-2 text-xs backdrop-blur">{view ? 'Скрыть' : 'Состав'}</button>
        {view && <div className="absolute inset-0 flex items-center justify-center bg-milk/90 p-6 text-center"><p className="font-serif text-xl">{p.composition}</p></div>}
      </div>
      <div className="p-5">
        <h3 className="font-serif text-2xl">{p.name}</h3><p className="mt-1 text-sm text-wine/60">{p.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <p><span className="font-bold">{p.price} ₽</span>{p.oldPrice && <span className="ml-2 text-sm text-wine/40 line-through">{p.oldPrice} ₽</span>}</p>
          <Button onClick={() => add(p)} className="!px-5 !py-2">В корзину</Button>
        </div>
      </div>
    </motion.article>
  )
}
export default function Home() {
  const [products, setProducts] = useState(getProducts()); const [cat, setCat] = useState<string>('Все')
  useEffect(() => { const h = () => setProducts(getProducts()); window.addEventListener('products-changed', h); return () => window.removeEventListener('products-changed', h) }, [])
  const list = cat === 'Все' ? products : products.filter(p => p.category === cat)
  return (<>
    <section className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-b from-blush to-milk">
      <Suspense fallback={null}><Hero3D /></Suspense>
      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-6xl px-6">
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="max-w-xl font-serif text-5xl leading-[1.05] md:text-8xl">Цветы, собранные вручную</motion.h1>
        <p className="mt-6 max-w-md text-wine/70">Авторские букеты из свежих сортов. Доставка по городу в день заказа.</p>
        <div className="pointer-events-auto mt-8"><Button onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}>Выбрать букет</Button></div>
      </div>
    </section>
    <section id="catalog" className="mx-auto max-w-6xl px-6 py-24">
      <h2 className="font-serif text-4xl md:text-6xl">Каталог</h2>
      <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
        {['Все', ...categories].map(c => <button key={c} onClick={() => setCat(c)} className={`whitespace-nowrap rounded-full border px-5 py-2 text-sm transition ${cat === c ? 'border-wine bg-wine text-milk' : 'border-rose/40 hover:bg-blush'}`}>{c}</button>)}
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map(p => <Card key={p.id} p={p} />)}</div>
      {list.length === 0 && <p className="mt-10 text-wine/60">В этой категории пока нет букетов.</p>}
    </section>
    <footer className="bg-blush px-6 py-12 pb-28"><div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 md:flex-row"><div><p className="font-serif text-3xl">{siteConfig.name}</p><p className="text-sm">{siteConfig.phone}</p></div><ContactLinks /></div></footer>
  </>)
}
