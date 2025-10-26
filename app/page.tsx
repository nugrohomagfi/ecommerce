import ProductList from "@/components/product-list"

export default function Home() {
  return (
    <main>
      <section className="bg-gradient-to-b from-white to-slate-50">
        <div className="container mx-auto grid grid-cols-1 items-center gap-6 px-4 py-16 md:grid-cols-2">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Belanja Produk Lokal Indonesia</h1>
            <p className="text-muted-foreground">
              Dukung UMKM dan temukan produk berkualitas dari seluruh penjuru Nusantara.
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop"
            alt="Hero"
            className="h-64 w-full rounded-lg object-cover shadow md:h-80"
          />
        </div>
      </section>
      <ProductList />
    </main>
  )
}
