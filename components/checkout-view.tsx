"use client"

import { useCart } from "./cart-context"
import { formatRupiah } from "@/lib/products"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Card, CardContent } from "./ui/card"


export default function CheckoutView() {
  const { items, subtotal, clear } = useCart()

  const onBayar = () => {
    if (items.length === 0) return

    const lines = items.map(({ product, qty }) => `- ${product.nama} x ${qty} = ${formatRupiah(product.harga * qty)}`)
    const message = [
      "Halo, saya ingin memesan:",
      ...lines,
      "",
      `Total: ${formatRupiah(subtotal)}`,
      "",
      "Alamat: (isi di sini)",
      "Nama: (isi di sini)",
      "No. HP: (isi di sini)",
    ].join("\n")

    const randomNineDigits = Math.floor(100000000 + Math.random() * 900000000) // 9 digits
    const phone = `628${randomNineDigits}`
    const waLink = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`

    // Redirect ke WhatsApp
    window.location.href = waLink

    // Bersihkan keranjang (best effort, mungkin tidak terpanggil bila navigasi cepat)
    try { clear() } catch {}
  }

  return (
    <section className="container mx-auto grid gap-8 px-4 py-12 md:grid-cols-[1fr_420px]">
      <div className="space-y-4">
        <Card>
          <CardContent className="space-y-4 p-4">
            <h2 className="text-lg font-semibold">Alamat Pengiriman</h2>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <Input placeholder="Nama Lengkap" />
              <Input placeholder="No. Telepon" />
              <Input placeholder="Provinsi" />
              <Input placeholder="Kota/Kabupaten" />
              <Input placeholder="Kecamatan" />
              <Input placeholder="Kode Pos" />
            </div>
            <Input placeholder="Alamat Lengkap (Jalan, RT/RW, No Rumah)" />
          </CardContent>
        </Card>
      </div>

      <div className="h-max space-y-4 rounded-lg border bg-card p-4">
        <h2 className="text-lg font-semibold">Ringkasan Pesanan</h2>
        <div className="space-y-2">
          {items.map(({ product, qty }) => (
            <div key={product.id} className="flex justify-between text-sm">
              <span>
                {product.nama} × {qty}
              </span>
              <span>{formatRupiah(product.harga * qty)}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t pt-3">
          <span className="font-medium">Total</span>
          <span className="text-lg font-semibold">{formatRupiah(subtotal)}</span>
        </div>
        <Button className="w-full" disabled={items.length === 0} onClick={onBayar}>
          Buat Pesanan via WhatsApp
        </Button>
      </div>
    </section>
  )
}
