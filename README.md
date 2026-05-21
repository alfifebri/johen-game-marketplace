# 🎮 Johen Store - Top Up & Joki MLBB Platform

Johen Store adalah aplikasi web *frontend* penyedia layanan top up game, joki Mobile Legends (MLBB), dan pembelian voucher digital secara instan. Proyek ini dibangun menggunakan **React** dan **Tailwind CSS** dengan fokus pada performa yang cepat, antarmuka yang modern, serta pengalaman pengguna (*UI/UX*) yang responsif di berbagai perangkat.

---

## 🚀 Fitur Utama (Scope Pengerjaan)

Aplikasi ini telah memenuhi seluruh kriteria spesifikasi penugasan penayangan data dan fungsionalitas utama:

1. **Landing Page & Product Listing:**
   * Navigasi bar terintegrasi dengan pencarian produk (*Search Bar*).
   * Banner utama (*Hero Section*) yang menarik.
   * Filter kategori produk yang dinamis (Top Up Games, Joki MLBB, Voucher).
   * Tampilan kartu produk (*Product Cards*) yang rapi dengan indikator produk populer.

2. **Product Detail Page & Form Input:**
   * Layout detail produk dinamis berdasarkan ID produk.
   * Form input data *customer* (User ID & Zona ID/Server) lengkap dengan petunjuk pengisian.
   * Grid pilihan nominal top up / paket joki beserta harganya.
   * Metode pembayaran terintegrasi (*E-Wallet*, *QRIS*, *Virtual Account*).

3. **Checkout UI Simulation & Confirmation State:**
   * Simulasi *Order Summary* dinamis menggunakan manajemen *state* React (`useState`).
   * Fitur input kode voucher (Contoh: `JOHENUNTUNG`).
   * Rincian kalkulasi harga asli, biaya admin, dan diskon voucher.
   * Halaman konfirmasi sukses pembayaran setelah user menekan tombol "Konfirmasi Bayar".

4. **Technical Clean Code:**
   * Menggunakan arsitektur data terpisah di file `src/data/mockData.js` untuk mensimulasikan respons API.
   * Menggunakan utilitas kelas Tailwind CSS untuk transisi, animasi efek *hover*, dan tata letak grid yang fleksibel.

---

## 🛠️ Teknologi yang Digunakan

* **Frontend Framework:** React.js
* **Styling Framework:** Tailwind CSS
* **Routing:** React Router DOM (untuk navigasi antar halaman)
* **Icons:** React Icons / Heroicons

---

## 💻 Cara Menjalankan Proyek Secara Lokal

Pastikan Anda sudah menginstal [Node.js](https://nodejs.org/) di komputer Anda sebelum menjalankan langkah-langkah di bawah ini:

### 1. Clone Repository
```bash
git clone [https://github.com/username-kamu/johen-store.git](https://github.com/username-kamu/johen-store.git)
cd johen-store