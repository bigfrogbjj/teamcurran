// Shared by the shop pages and the checkout route, so both price an order the same way.
export const TAX_RATE = 0.0875

export type StockMap = Record<string, number>

export function stockColor(sleeveKey: string | null | undefined, colorKey: string | null | undefined): string {
  return sleeveKey ? `${sleeveKey}:${colorKey ?? ''}` : colorKey ?? ''
}

export function stockId(slug: string, color: string, size: string): string {
  return `${slug}|${color}|${size}`
}

const GI_BASE = 2195
const BASE = 1495
const EXTRA_RATE = 0.1

// Base covers one item (a gi if there is one, otherwise the dearest item);
// every other unit adds 10% of its price after tax.
export function calcShipping(lines: { slug: string; unitMinor: number; qty: number }[]): number {
  const units = lines.flatMap((l) => Array.from({ length: l.qty }, () => ({ gi: l.slug.startsWith('tc-gi-'), price: l.unitMinor })))
  if (!units.length) return 0
  units.sort((a, b) => Number(b.gi) - Number(a.gi) || b.price - a.price)
  const extras = units.slice(1).reduce((s, u) => s + u.price, 0)
  return (units[0].gi ? GI_BASE : BASE) + Math.round(extras * (1 + TAX_RATE) * EXTRA_RATE)
}
