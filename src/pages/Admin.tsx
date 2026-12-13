import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { categories, deleteProduct, getProducts, Product, resetProducts, upsertProduct } from '../services/productService'
import { siteConfig } from '../config/siteConfig'
import Button from '../components/Button'

const input = 'w-full rounded-xl border border-rose/30 bg-milk px-4 py-2 text-sm'
const empty = (): Product => ({ id: String(Date.now()), name: '', price: 0, description: '', composition: '', category: categories[0], image: '' })
export default function Admin() {
  const [ok, setOk] = useState(sessionStorage.getItem('adm') === '1'); const [pw, setPw] = useState('')
  const [list, setList] = useState(getProducts()); const [edit, setEdit] = useState<Product | null>(null)
  useEffect(() => { const h = () => setList(getProducts()); window.addEventListener('products-changed', h); return () => window.removeEventListener('products-changed', h) }, [])
  if (!ok) return (
    <form className="mx-auto mt-32 max-w-sm space-y-4 p-6" onSubmit={e => { e.preventDefault(); if (pw === siteConfig.adminPassword) { sessionStorage.setItem('adm', '1'); setOk(true) } else alert('Неверный пароль') }}>
      <h1 className="font-serif text-4xl">Вход в админ-панель</h1>
      <input type="password" className={input} placeholder="Пароль" value={pw} onChange={e => setPw(e.target.value)} />
      <p className="text-xs text-wine/50">Демо-пароль: admin123 (задаётся в VITE_ADMIN_PASSWORD)</p>
      <Button type="submit">Войти</Button>
    </form>)
  const file = (f?: File) => { if (!f) return; const r = new FileReader(); r.onload = () => setEdit(e => e && { ...e, image: String(r.result) }); r.readAsDataURL(f) }
  return (
    <div className="mx-auto max-w-5xl p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><h1 className="font-serif text-4xl">Товары</h1>
        <div className="flex gap-2"><Link to="/" className="px-4 py-3 text-sm underline">На сайт</Link><Button onClick={() => setEdit(empty())}>Добавить букет</Button><Button onClick={() => confirm('Сбросить все изменения?') && resetProducts()}>Сбросить к демо-данным</Button></div></div>
      <div className="space-y-2">{list.map(p => (
        <div key={p.id} className="flex items-center gap-4 rounded-2xl bg-blush/60 p-3">
          <img src={p.image} alt="" className="h-14 w-14 rounded-xl bg-blush object-cover" /><div className="flex-1"><p className="font-serif text-lg">{p.name}</p><p className="text-xs text-wine/60">{p.category} · {p.price} ₽</p></div>
          <button onClick={() => setEdit(p)} className="text-sm underline">Изменить</button><button onClick={() => confirm(`Удалить «${p.name}»?`) && deleteProduct(p.id)} className="text-sm text-rose underline">Удалить</button>
        </div>))}</div>
      {edit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-auto bg-wine/50 p-4">
          <form className="w-full max-w-lg space-y-3 rounded-3xl bg-milk p-6" onSubmit={e => { e.preventDefault(); upsertProduct(edit); setEdit(null) }}>
            <h2 className="font-serif text-3xl">Карточка букета</h2>
            <input required className={input} placeholder="Название" value={edit.name} onChange={e => setEdit({ ...edit, name: e.target.value })} />
            <div className="grid grid-cols-2 gap-3">
              <input required type="number" min={0} className={input} placeholder="Цена" value={edit.price || ''} onChange={e => setEdit({ ...edit, price: +e.target.value })} />
              <input type="number" min={0} className={input} placeholder="Старая цена" value={edit.oldPrice || ''} onChange={e => setEdit({ ...edit, oldPrice: +e.target.value || undefined })} />
            </div>
            <select className={input} value={edit.category} onChange={e => setEdit({ ...edit, category: e.target.value as Product['category'] })}>{categories.map(c => <option key={c}>{c}</option>)}</select>
            <textarea className={input} placeholder="Описание" value={edit.description} onChange={e => setEdit({ ...edit, description: e.target.value })} />
            <textarea className={input} placeholder="Состав" value={edit.composition} onChange={e => setEdit({ ...edit, composition: e.target.value })} />
            <input className={input} placeholder="Ссылка на фото (URL)" value={edit.image.startsWith('data:') ? '' : edit.image} onChange={e => setEdit({ ...edit, image: e.target.value })} />
            <input type="file" accept="image/*" className="text-sm" onChange={e => file(e.target.files?.[0])} />
            <div className="flex gap-2"><Button type="submit">Сохранить</Button><button type="button" className="px-4 text-sm underline" onClick={() => setEdit(null)}>Отмена</button></div>
          </form></div>)}
    </div>)
}
