import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { CartProvider, useCart } from './store'
import Home from './pages/Home'
import Admin from './pages/Admin'
import CartDrawer from './components/CartDrawer'
import ContactWidget from './components/ContactWidget'
import { siteConfig } from './config/siteConfig'

function Header() {
  const { count, setOpen } = useCart(); const [menu, setMenu] = useState(false)
  const go = (id: string) => { setMenu(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }
  return (
    <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between bg-milk/70 px-6 py-4 backdrop-blur">
      <Link to="/" className="font-serif text-3xl">{siteConfig.name}</Link>
      <nav className={`${menu ? 'flex' : 'hidden'} absolute left-0 top-full w-full flex-col gap-4 bg-milk p-6 md:static md:flex md:w-auto md:flex-row md:bg-transparent md:p-0`}>
        <button onClick={() => go('catalog')} className="text-left text-sm">Каталог</button><a href={`tel:${siteConfig.phone}`} className="text-sm">{siteConfig.phone}</a>
      </nav>
      <div className="flex items-center gap-4">
        <button onClick={() => setOpen(true)} className="text-sm">Корзина ({count})</button>
        <button className="md:hidden" aria-label="Меню" onClick={() => setMenu(!menu)}>☰</button>
      </div>
    </header>)
}
function BottomBar() {
  const { count, setOpen } = useCart()
  return (<div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 bg-milk/95 py-3 text-center text-xs backdrop-blur md:hidden">
    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Главная</button>
    <button onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}>Каталог</button>
    <button onClick={() => setOpen(true)}>Корзина ({count})</button></div>)
}
export default function App() {
  const admin = useLocation().pathname.startsWith('/admin')
  return (
    <CartProvider>
      {!admin && <Header />}
      <Routes><Route path="/" element={<Home />} /><Route path="/admin" element={<Admin />} /></Routes>
      {!admin && <><CartDrawer /><ContactWidget /><BottomBar /></>}
    </CartProvider>)
}
