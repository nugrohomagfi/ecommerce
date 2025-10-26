"use client"

import { formatRupiah, Product } from "@/lib/products"
import { Button } from "./ui/button"
import { useCart } from "./cart-context"

export default function ProductDetail({ product }: { product: Product }) {
  const { add } = useCart()
  return (
    <div className="container mx-auto grid grid-cols-1 gap-8 px-4 py-8 md:grid-cols-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={product.gambar} alt={product.nama} className="h-80 w-full rounded-lg object-cover bg-muted md:h-[28rem]" />
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold">{product.nama}</h1>
        <p className="text-muted-foreground">{product.deskripsi}</p>
        <p className="text-2xl font-bold text-foreground">{formatRupiah(product.harga)}</p>
        <div className="pt-2">
          <Button className="w-full md:w-auto" onClick={() => add(product)}>Tambah ke Keranjang</Button>
        </div>
        <ul className="text-sm text-muted-foreground">
          {product.kategori && <li>Kategori: {product.kategori}</li>}
          {typeof product.stok === "number" && <li>Stok: {product.stok}</li>}
        </ul>
      </div>
    </div>
  )
}
