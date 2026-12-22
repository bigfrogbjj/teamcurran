import { createClient } from '@supabase/supabase-js'
import { stockId, type StockMap } from './tc-stock'

// A missing row, or a read error, means sold out.
export async function getStock(): Promise<StockMap> {
  const db = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } }
  )
  const { data, error } = await db.from('tc_shop_stock').select('slug, color_key, size, qty')
  if (error) console.error('TC shop: stock read failed', error.message)
  return Object.fromEntries((data ?? []).map((r) => [stockId(r.slug, r.color_key, r.size), r.qty]))
}
