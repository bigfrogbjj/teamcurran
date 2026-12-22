import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { createClient } from '@supabase/supabase-js'
import { cookies } from 'next/headers'
import { TC_PRODUCTS } from '@/lib/tc-products'
import { getStock } from '@/lib/tc-stock-server'

async function requireAdmin() {
  const cookieStore = await cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { getAll: () => cookieStore.getAll(), setAll: () => {} } }
  )
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null
  const admin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } }
  )
  const { data } = await admin.from('members').select('is_admin').eq('id', user.id).single()
  return data?.is_admin ? admin : null
}

export async function GET() {
  if (!(await requireAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  return NextResponse.json({ stock: await getStock() })
}

export async function PUT(req: NextRequest) {
  const db = await requireAdmin()
  if (!db) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { rows } = await req.json() as { rows: { slug: string; color_key: string; size: string; qty: number }[] }
  const valid = Array.isArray(rows) && rows.every(
    (r) => TC_PRODUCTS.some((p) => p.slug === r.slug) && typeof r.color_key === 'string' && typeof r.size === 'string' && Number.isInteger(r.qty) && r.qty >= 0
  )
  if (!valid) return NextResponse.json({ error: 'Invalid stock values' }, { status: 400 })

  const { error } = await db.from('tc_shop_stock').upsert(rows, { onConflict: 'slug,color_key,size' })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ok: true })
}
