import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function GET(req: NextRequest) {
  if (req.headers.get('x-internal-secret') !== process.env.INTERNAL_API_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const admin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } }
  )

  const { data: orders } = await admin
    .from('tc_shop_orders')
    .select('id,created_at,status,customer_name,customer_email,customer_gym,lines,total_minor,promo_code,ship_address')
    .eq('status', 'paid')
    .order('customer_gym', { ascending: true })
    .order('customer_name', { ascending: true })

  return NextResponse.json({ orders: orders ?? [] })
}
