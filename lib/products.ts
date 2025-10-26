export type Product = {
  id: string
  slug: string
  nama: string
  deskripsi: string
  harga: number
  gambar: string
  kategori?: string
  stok?: number
}

// Catatan: Dalam produksi, data diambil dari API/Database. Ini hanya contoh statis.
export const products: Product[] = [
  {
    id: "1",
    slug: "kopi-gayo-premium",
    nama: "Kopi Gayo Premium",
    deskripsi: "Biji kopi arabika pilihan dari dataran tinggi Gayo dengan aroma cokelat dan citrus.",
    harga: 120000,
    gambar: "https://images.unsplash.com/photo-1509043759401-136742328bb3?q=80&w=1200&auto=format&fit=crop",
    kategori: "Minuman",
    stok: 25,
  },
  {
    id: "2",
    slug: "batik-mega-mendung",
    nama: "Batik Mega Mendung",
    deskripsi: "Kain batik klasik motif Mega Mendung khas Cirebon, nyaman dan elegan.",
    harga: 350000,
    gambar: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop",
    kategori: "Fashion",
    stok: 12,
  },
  {
    id: "3",
    slug: "kerajinan-rotan-anyam",
    nama: "Kerajinan Rotan Anyam",
    deskripsi: "Keranjang rotan multifungsi buatan tangan, kuat dan estetik.",
    harga: 180000,
    gambar: "https://images.unsplash.com/photo-1579613832125-5d34a13ffe2a?q=80&w=1200&auto=format&fit=crop",
    kategori: "Rumah Tangga",
    stok: 30,
  },
  {
    id: "4",
    slug: "sambal-matah-bali",
    nama: "Sambal Matah Bali",
    deskripsi: "Sambal khas Bali dengan cita rasa pedas segar, cocok untuk segala hidangan.",
    harga: 45000,
    gambar: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?q=80&w=1200&auto=format&fit=crop",
    kategori: "Makanan",
    stok: 100,
  },
]

export function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n)
}
