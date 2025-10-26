"use client"

import { useCart } from "./cart-context"
import { formatRupiah } from "@/lib/products"
import { Button } from "./ui/button"
import Link from "next/link"
import { Input } from "./ui/input"
import { SheetFooter, SheetHeader, SheetTitle, SheetClose } from "./ui/sheet"

export default function CartDrawer() {
  const { items, subtotal, update, remove, clear } = useCart()

  if (items.length === 0) {
    return (
      <div className="flex h-full flex-col bg-background">
        <SheetHeader>
          <SheetTitle>Keranjang</SheetTitle>
        </SheetHeader>
        <div className="flex flex-1 items-center justify-center p-6 text-center">
          <div>
            <h3 className="mb-2 text-lg font-medium">Keranjang kosong</h3>
            <p className="text-muted-foreground mb-4 text-sm">Tambahkan produk untuk mulai berbelanja.</p>
            <Button asChild>
              <Link href="/">Lihat Produk</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col bg-background">
      <SheetHeader>
        <SheetTitle>Keranjang</SheetTitle>
      </SheetHeader>
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {items.map(({ product, qty }) => (
          <div key={product.id} className="flex items-center gap-3 rounded-lg border bg-card p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={product.gambar} alt={product.nama} className="h-16 w-16 rounded object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{product.nama}</p>
              <p className="text-sm text-muted-foreground">{formatRupiah(product.harga)}</p>
            </div>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                min={1}
                value={qty}
                onChange={(e) => update(product.id, Math.max(1, Number(e.target.value)))}
                className="w-16"
              />
              <Button size="sm" variant="ghost" onClick={() => remove(product.id)}>
                Hapus
              </Button>
            </div>
          </div>
        ))}
      </div>
      <SheetFooter>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="font-semibold">{formatRupiah(subtotal)}</span>
        </div>
        <SheetClose asChild>
          <Button asChild className="w-full">
            <Link href="/checkout">Lanjut ke Checkout</Link>
          </Button>
        </SheetClose>
        <Button variant="ghost" className="w-full" onClick={clear}>Bersihkan Keranjang</Button>
      </SheetFooter>
    </div>
  )
}
