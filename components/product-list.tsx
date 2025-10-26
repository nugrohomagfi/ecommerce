"use client"

import { products } from "@/lib/products"
import { ProductCard } from "./product-card"

export default function ProductList() {
  return (
    <section className="container mx-auto px-4 py-12">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Produk Unggulan</h2>
          <p className="text-muted-foreground">Temukan pilihan terbaik untuk Anda</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}
