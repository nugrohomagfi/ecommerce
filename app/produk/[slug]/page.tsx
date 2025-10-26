import { products } from "@/lib/products"
import ProductDetail from "@/components/product-detail"
import { notFound } from "next/navigation"

export default function Page({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug)
  if (!product) return notFound()
  return <ProductDetail product={product} />
}
