import { notFound } from 'next/navigation'
import { getProductWithPrice } from '@/lib/tc-shop-prices'
import { getStock } from '@/lib/tc-stock-server'
import { ProductDetail } from './ProductDetail'

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = await getProductWithPrice(slug)
  if (!product || product.hidden) notFound()
  return <ProductDetail product={product} stock={await getStock()} />
}
