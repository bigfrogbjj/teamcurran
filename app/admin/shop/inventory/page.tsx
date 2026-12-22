'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { TC_PRODUCTS, type TCProduct } from '@/lib/tc-products'
import { stockColor, stockId, type StockMap } from '@/lib/tc-stock'

function colourRows(p: TCProduct) {
  if (p.sleeveVariants) {
    return p.sleeveVariants.flatMap((s) => s.colorVariants.map((c) => ({ key: stockColor(s.key, c.key), label: `${s.label} · ${c.label}` })))
  }
  return p.colorVariants?.map((c) => ({ key: c.key, label: c.label })) ?? [{ key: '', label: '' }]
}

export default function InventoryPage() {
  const [stock, setStock] = useState<StockMap | null>(null)
  const [changed, setChanged] = useState<Set<string>>(new Set())
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetch('/api/admin/shop-stock').then(async (r) => {
      if (r.ok) setStock((await r.json()).stock)
      else setMessage('Sign in as an admin to manage inventory.')
    })
  }, [])

  function set(id: string, value: string) {
    setStock((s) => ({ ...s, [id]: Math.max(0, parseInt(value, 10) || 0) }))
    setChanged((c) => new Set(c).add(id))
  }

  async function save() {
    const rows = [...changed].map((id) => {
      const [slug, color_key, size] = id.split('|')
      return { slug, color_key, size, qty: stock![id] }
    })
    const res = await fetch('/api/admin/shop-stock', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rows }),
    })
    if (res.ok) { setChanged(new Set()); setMessage('Saved.') }
    else setMessage((await res.json()).error ?? 'Could not save.')
  }

  return (
    <div className="min-h-screen bg-black text-white px-4 py-8">
      <div className="max-w-5xl mx-auto">
        <Link href="/admin/shop" className="text-gray-400 hover:text-blue-400 text-sm">← Shop admin</Link>
        <h1 className="text-2xl font-black uppercase mt-4 mb-1">Inventory</h1>
        <p className="text-gray-400 text-sm mb-6">Quantity on hand. 0 shows as sold out. Paid orders subtract automatically.</p>
        <div className="sticky top-0 bg-black py-3 flex items-center gap-4 z-10">
          <button onClick={save} disabled={!changed.size} className="bg-blue-700 disabled:opacity-40 rounded-lg px-5 py-2 font-bold uppercase text-sm">
            Save changes ({changed.size})
          </button>
          <span role="status" className="text-sm text-gray-300">{message}</span>
        </div>
        {stock && TC_PRODUCTS.map((p) => (
          <section key={p.slug} className="bg-gray-900 border border-gray-800 rounded-xl p-4 mb-4">
            <h2 className="font-bold uppercase mb-3">{p.name}{p.hidden && <span className="text-yellow-400 text-xs ml-2">hidden until photo</span>}</h2>
            {colourRows(p).map((c) => (
              <div key={c.key} className="mb-3">
                {c.label && <p className="text-xs text-gray-400 mb-1">{c.label}</p>}
                <div className="flex flex-wrap gap-2">
                  {p.variants.map((v) => {
                    const id = stockId(p.slug, c.key, v.sku)
                    return (
                      <label key={v.sku} className="text-xs text-gray-400 text-center">
                        {v.label}
                        <input type="number" min="0" value={stock[id] ?? 0} onChange={(e) => set(id, e.target.value)}
                          className="block w-16 mt-1 bg-black border border-gray-700 rounded px-2 py-1 text-white text-center" />
                      </label>
                    )
                  })}
                </div>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  )
}
