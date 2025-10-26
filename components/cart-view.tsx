"use client"

import { useCart } from "./cart-context"
import { formatRupiah } from "@/lib/products"
import { Button } from "./ui/button"
import Link from "next/link"
import { Input } from "./ui/input"

export default function CartView() {
  const { items, subtotal, update, remove, clear } = useCart()

  if (items.length === 0) {
    return (
      <section className="container mx-auto px-4 py-12 text-center">
        <h1 className="mb-2 text-2xl font-semibold">Keranjang Anda kosong</h1>
        <p className="mb-6 text-muted-foreground">Yuk, mulai belanja produk lokal terbaik.</p>
        <Button asChild>
          <Link href="/">Lihat Produk</Link>
        </Button>
      </section>
    )
  }

  return (
    <section className="container mx-auto grid gap-8 px-4 py-12 md:grid-cols-[1fr_380px]">
      <div className="space-y-4">
        {items.map(({ product, qty }) => (
          <div key={product.id} className="flex items-center gap-4 rounded-lg border bg-card p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={product.gambar} alt={product.nama} className="h-20 w-20 rounded object-cover" />
            <div className="flex-1">
              <p className="font-medium">{product.nama}</p>
              <p className="text-sm text-muted-foreground">{formatRupiah(product.harga)}</p>
            </div>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                min={1}
                value={qty}
                onChange={(e) => update(product.id, Math.max(1, Number(e.target.value)))}
                className="w-20"
              />
              <Button variant="ghost" onClick={() => remove(product.id)}>
                Hapus
              </Button>
            </div>
          </div>
        ))}
      </div>
      <div className="h-max space-y-4 rounded-lg border bg-card p-4">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="font-semibold">{formatRupiah(subtotal)}</span>
        </div>
        <Button className="w-full" asChild>
          <Link href="/checkout">Lanjut ke Checkout</Link>
        </Button>
        <Button className="w-full" variant="ghost" onClick={clear}>
          Bersihkan Keranjang
        </Button>
      </div>
    </section>
  )
}
