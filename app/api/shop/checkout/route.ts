import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { discounted } from '@/lib/tc-products'
import { getProductsWithPrices } from '@/lib/tc-shop-prices'
import { GIFT_CREDIT_CODE, GIFT_CREDIT_MINOR, giftCreditProblem } from '@/lib/tc-gift-credit'
import { createHostedCheckout, isCloverConfigured } from '@/lib/clover'
import { getStock } from '@/lib/tc-stock-server'
import { TAX_RATE, calcShipping, stockColor, stockId } from '@/lib/tc-stock'
import type { CartLine } from '@/app/shop/CartContext'

function adminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } }
  )
}

export async function POST(req: NextRequest) {
  const { lines, fullName, email, phone, gym, shippingMinor, promoCode, creditCode, shipAddress } = await req.json() as {
    lines: CartLine[]
    fullName: string
    email: string
    phone?: string
    gym?: string
    shippingMinor: number
    promoCode?: string
    creditCode?: string
    shipAddress?: string | null
  }

  if (!lines?.length || !fullName || !email) {
    return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 })
  }

  // Prices, names and colours come from our own catalogue (with any admin price
  // override), never from the browser: the cart is stored client-side, so a line's priceMinor
  // can be edited to anything. Unknown products, sizes and odd quantities are
  // refused rather than charged.
  const catalogue = new Map((await getProductsWithPrices()).map((p) => [p.slug, p]))
  const stock = await getStock()
  const wanted: Record<string, number> = {}
  const stockRefs: { slug: string; color_key: string; size: string }[] = []
  for (const line of lines) {
    const product = catalogue.get(line?.slug)
    const qty = Number(line?.qty)
    if (!product || product.hidden) {
      return NextResponse.json({ error: 'An item in your cart is no longer available.' }, { status: 400 })
    }
    if (!Number.isInteger(qty) || qty < 1 || qty > 20) {
      return NextResponse.json({ error: 'Please check the quantities in your cart.' }, { status: 400 })
    }
    if (!product.variants.some((v) => v.sku === line.sizeLabel || v.label === line.sizeLabel)) {
      return NextResponse.json({ error: `Please choose a valid size for ${product.name}.` }, { status: 400 })
    }
    // Name and colour also come from the catalogue: they go on the Clover
    // receipt and the saved order, so a cheap item can't be relabelled as a gi.
    const sleeve = product.sleeveVariants?.find((sv) => line.name === `${product.name} (${sv.label})`) ?? null
    if (!sleeve && line.name !== product.name) {
      return NextResponse.json({ error: `Please re-add ${product.name} to your cart.` }, { status: 400 })
    }
    const colours = sleeve?.colorVariants ?? product.colorVariants ?? []
    const colour = line.colorKey ? colours.find((c) => c.key === line.colorKey) ?? null : null
    if (colours.length > 0 && !colour) {
      return NextResponse.json({ error: `Please choose a colour for ${product.name}.` }, { status: 400 })
    }
    if (colours.length === 0 && line.colorKey) {
      return NextResponse.json({ error: `Please re-add ${product.name} to your cart.` }, { status: 400 })
    }
    line.qty = qty
    line.priceMinor = product.priceMinor
    line.name = sleeve ? `${product.name} (${sleeve.label})` : product.name
    line.colorKey = colour?.key ?? null
    line.colorLabel = colour?.label ?? null

    const ref = { slug: product.slug, color_key: stockColor(sleeve?.key, colour?.key), size: line.sizeLabel }
    const id = stockId(ref.slug, ref.color_key, ref.size)
    wanted[id] = (wanted[id] ?? 0) + qty
    if (wanted[id] > (stock[id] ?? 0)) {
      const left = stock[id] ?? 0
      return NextResponse.json({ error: `${line.name} in size ${line.sizeLabel} ${left ? `has only ${left} left` : 'is sold out'}.` }, { status: 400 })
    }
    stockRefs.push(ref)
  }

  if (!isCloverConfigured()) {
    return NextResponse.json({ error: 'Checkout is not configured.' }, { status: 500 })
  }

  // Promo code — server-side verification
  let discountPct = 0
  let creditMinor = 0
  const upperPromo = promoCode?.toUpperCase()
  const upperCredit = creditCode?.toUpperCase()

  if (upperCredit === GIFT_CREDIT_CODE) {
    const problem = await giftCreditProblem(adminClient())
    if (problem) return NextResponse.json({ error: problem }, { status: 400 })
    creditMinor = GIFT_CREDIT_MINOR
  }

  if (upperPromo === 'WHOLESALE30') {
    // Applied after subtotal is known — enforced below
    discountPct = 30
  } else if (upperPromo === 'STAFF30') {
    discountPct = 30
  } else if (upperPromo === 'ALEXASORDER') {
    const { data: usedPromo } = await adminClient()
      .from('tc_shop_orders')
      .select('id')
      .eq('promo_code', 'ALEXASORDER')
      .eq('status', 'paid')
      .maybeSingle()
    if (!usedPromo) discountPct = 50
  } else if (upperPromo === 'BFN20') {
    try {
      const bfn = createClient(
        process.env.BFN_SUPABASE_URL!,
        process.env.BFN_SUPABASE_SERVICE_ROLE_KEY!,
        { auth: { persistSession: false, autoRefreshToken: false } }
      )
      const { data: bfnMember } = await bfn
        .from('members')
        .select('status')
        .eq('email', email.toLowerCase())
        .maybeSingle()
      if (bfnMember?.status === 'active') discountPct = 20
    } catch {}
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://teamcurran.com'
  const externalRef = `tc-shop-${Date.now()}`

  // WHOLESALE30 requires $500 pre-discount subtotal
  const rawSubtotalMinor = lines.reduce((sum, l) => sum + l.priceMinor * l.qty, 0)
  if (upperPromo === 'WHOLESALE30' && rawSubtotalMinor < 50000) {
    return NextResponse.json({ error: 'WHOLESALE30 requires a minimum order of $500.' }, { status: 400 })
  }

  const subtotalAfterPct = lines.reduce((sum, l) => sum + discounted(l.priceMinor, discountPct) * l.qty, 0)
  // The credit never exceeds the items, so Clover's total always matches ours.
  creditMinor = Math.min(creditMinor, subtotalAfterPct)
  const subtotalMinor = subtotalAfterPct - creditMinor
  // Shipping follows the address, not the amount the browser sends: an address
  // means we ship it and charge for it, no address means pickup.
  const shipTo = shipAddress?.trim() || null
  if (shippingMinor > 0 && !shipTo) {
    return NextResponse.json({ error: 'Please enter your full shipping address.' }, { status: 400 })
  }
  const computedShipping = shipTo
    ? calcShipping(lines.map((l) => ({ slug: l.slug, unitMinor: discounted(l.priceMinor, discountPct), qty: l.qty })))
    : 0
  const taxMinor = Math.round(subtotalMinor * TAX_RATE)
  const totalMinor = subtotalMinor + taxMinor + computedShipping
  // Clover can't take a payment of $0.
  if (totalMinor <= 0) {
    return NextResponse.json({ error: 'Your gift credit covers this whole order, and checkout needs an amount to charge. Please add another item.' }, { status: 400 })
  }

  const nameParts = fullName.trim().split(/\s+/)
  const firstName = nameParts[0] ?? ''
  const lastName = nameParts.slice(1).join(' ') || ''

  const cloverLineItems = [
    ...lines.map((line) => ({
      name: [line.name, line.colorLabel, `Size ${line.sizeLabel}`].filter(Boolean).join(' · '),
      price: discounted(line.priceMinor, discountPct),
      unitQty: line.qty,
    })),
    ...(creditMinor > 0 ? [{ name: 'Gift Credit', price: -creditMinor, unitQty: 1 }] : []),
    ...(computedShipping > 0 ? [{ name: 'Shipping', price: computedShipping, unitQty: 1 }] : []),
    ...(taxMinor > 0 ? [{ name: 'Sales Tax (8.75%)', price: taxMinor, unitQty: 1 }] : []),
  ]

  try {
    const session = await createHostedCheckout({
      lineItems: cloverLineItems,
      customer: { email: email.toLowerCase(), firstName, lastName },
      externalReferenceId: externalRef,
      successUrl: `${siteUrl}/shop/success?checkoutSessionId={checkoutSessionId}`,
      cancelUrl: `${siteUrl}/shop/checkout`,
    })

    // Save pending order
    try {
      const { error: saveError } = await adminClient().from('tc_shop_orders').insert({
        clover_session_id: session.checkoutSessionId,
        external_ref: externalRef,
        status: 'pending',
        customer_name: fullName,
        customer_email: email.toLowerCase(),
        customer_phone: phone ?? null,
        customer_gym: gym ?? null,
        ship_address: shipTo,
        lines: lines.map((l, i) => ({
          ...stockRefs[i],
          name: [l.name, l.colorLabel, `Size ${l.sizeLabel}`].filter(Boolean).join(' · '),
          price_minor: discounted(l.priceMinor, discountPct),
          qty: l.qty,
        })),
        subtotal_minor: subtotalMinor,
        tax_minor: taxMinor,
        shipping_minor: computedShipping,
        total_minor: totalMinor,
        discount_pct: discountPct,
        ...(upperPromo ? { promo_code: upperPromo } : {}),
        ...(creditMinor > 0 ? { credit_code: GIFT_CREDIT_CODE } : {}),
      })
      if (saveError) throw saveError
    } catch (dbErr) {
      console.error('TC shop: failed to save pending order', dbErr)
      // Without the saved order the credit could be spent again, so stop here.
      if (creditMinor > 0) {
        return NextResponse.json({ error: 'Could not start checkout. Please try again.' }, { status: 500 })
      }
    }

    return NextResponse.json({ url: session.href })
  } catch (err) {
    console.error('TC shop Clover checkout error:', err)
    return NextResponse.json({ error: 'Could not start checkout. Please try again.' }, { status: 500 })
  }
}
