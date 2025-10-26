"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "./ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card"
import { formatRupiah, Product } from "@/lib/products"
import { useCart } from "./cart-context"

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart()
  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-lg">
      <CardHeader className="p-0">
        <Link href={`/produk/${product.slug}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={product.gambar} alt={product.nama} className="h-48 w-full object-cover bg-muted" />
        </Link>
      </CardHeader>
      <CardContent className="space-y-1 pt-4">
        <Link href={`/produk/${product.slug}`} className="line-clamp-1 font-medium hover:underline">
          {product.nama}
        </Link>
        <p className="text-sm text-muted-foreground line-clamp-2">{product.deskripsi}</p>
        <p className="text-base font-semibold text-foreground">{formatRupiah(product.harga)}</p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button className="w-full" onClick={() => add(product)}>Tambah ke Keranjang</Button>
      </CardFooter>
    </Card>
  )
}
