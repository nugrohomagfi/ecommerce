"use client"

import Link from "next/link"
import { ShoppingCart, Store } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet"
import CartDrawer from "./cart-drawer"
import { Badge } from "./ui/badge"
import { useCart } from "./cart-context"
import { Input } from "./ui/input"
import { Button } from "./ui/button"

export default function Header() {
  const { items } = useCart()
  const totalQty = items.reduce((a, b) => a + b.qty, 0)

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center gap-4 px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold text-foreground">
          <Store className="h-6 w-6" />
          <span>Toko Nusantara</span>
        </Link>
        <div className="ml-auto flex items-center gap-3">
          <div className="hidden md:block">
            <Input placeholder="Cari produk..." className="w-64" />
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="relative flex items-center justify-center" aria-label="Buka keranjang">
                <ShoppingCart className="h-5 w-5" />
                {totalQty > 0 && (
                  <Badge className="absolute -right-2 -top-2 rounded-full px-1.5 py-0 text-[10px] leading-5">
                    {totalQty}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="inset-0 h-full w-full max-w-none border-0">
              <CartDrawer />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
