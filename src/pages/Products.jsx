import React, { useState } from 'react'
import { Zap, ArrowLeft } from 'lucide-react'

// =========================================================================
// 1. IMPORT ASSET GAMBAR (Pastikan file ini ada di folder assets lo)
// =========================================================================
import diamondImg from '../assets/diamond.png'
import pointsImg from '../assets/Points.png'
import ucImg from '../assets/uc.png'

// =========================================================================
// 2. KOMPONEN IKON DINAMIS
// =========================================================================
const GameIcon = ({ gameType }) => {
  const type = gameType?.toLowerCase() || 'mlbb'

  let currentIcon = diamondImg
  if (type.includes('valorant')) {
    currentIcon = pointsImg
  } else if (type.includes('pubg')) {
    currentIcon = ucImg
  }

  return (
    <div className="relative shrink-0 select-none w-7 h-7 flex items-center justify-center">
      <img
        src={currentIcon}
        alt={`${type} icon`}
        className="w-full h-full object-contain"
      />
    </div>
  )
}

// =========================================================================
// 3. KOMPONEN UTAMA PRODUCT DETAIL
// =========================================================================
export default function ProductDetail({ game, onBack }) {
  // State Form Input
  const [userId, setUserId] = useState('')
  const [zoneId, setZoneId] = useState('')
  const [selectedNominal, setSelectedNominal] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [selectedPayment, setSelectedPayment] = useState(null)
  const [whatsapp, setWhatsapp] = useState('')
  const [promoCode, setPromoCode] = useState('')

  // -----------------------------------------------------------------------
  // 🔍 SUPER SCANNER DETECTOR (ANTI-GAGAL)
  // Mau isi prop 'game' itu berwujud string biasa ("pubg") atau object
  // ({ title: "PUBG Mobile", gameId: 2 }), trik ini bakal men-scan semuanya!
  // -----------------------------------------------------------------------
  let normalizedGame = 'mlbb'

  if (game) {
    // Convert semua isi data game ke bentuk teks string huruf kecil
    const scannedData =
      typeof game === 'object'
        ? JSON.stringify(game).toLowerCase()
        : String(game).toLowerCase()

    // Debugging di console biar lo bisa liat data asli dari Home.jsx
    console.log('=== DEBUG DATA GAME ===')
    console.log('Data mentah dari parent:', game)
    console.log('Hasil scan teks:', scannedData)

    if (scannedData.includes('pubg')) {
      normalizedGame = 'pubg'
    } else if (scannedData.includes('valorant')) {
      normalizedGame = 'valorant'
    }
  }

  // -----------------------------------------------------------------------
  // LOGIKA KONDISIONAL FORM INPUT & TEKS BERDASARKAN GAME
  // -----------------------------------------------------------------------
  let accountLabel = 'ID'
  let accountPlaceholder = 'Masukkan ID'
  let currencyName = 'Diamonds'
  let showZoneIdField = false
  let gameTitle = 'Mobile Legends'

  if (normalizedGame === 'pubg') {
    accountLabel = 'Player ID (Character ID)'
    accountPlaceholder = 'Masukkan Player ID'
    currencyName = 'UC'
    showZoneIdField = false
    gameTitle = 'PUBG Mobile'
  } else if (normalizedGame === 'valorant') {
    accountLabel = 'Riot ID'
    accountPlaceholder = 'Masukkan Riot ID (Contoh: Username#TAG)'
    currencyName = 'Points'
    showZoneIdField = false
    gameTitle = 'Valorant'
  } else {
    // Default Mobile Legends
    accountLabel = 'ID / User ID'
    accountPlaceholder = 'Masukkan ID'
    currencyName = 'Diamonds'
    showZoneIdField = true
    gameTitle = 'Mobile Legends'
  }

  // -----------------------------------------------------------------------
  // LOGIKA DATA NOMINAL & ITEM SPESIAL (OURASTORE STYLE)
  // -----------------------------------------------------------------------
  const getNominalData = () => {
    if (normalizedGame === 'pubg') {
      return [
        { id: 'pb1', name: '60 UC', price: 16126 },
        { id: 'pb2', name: '325 UC', price: 80999 },
        { id: 'pb3', name: '660 UC', price: 161997 },
        { id: 'pb4', name: '1800 UC', price: 405363 },
      ]
    }
    if (normalizedGame === 'valorant') {
      return [
        { id: 'vl1', name: '475 Points', price: 54259 },
        { id: 'vl2', name: '1000 Points', price: 108518 },
        { id: 'vl3', name: '1475 Points', price: 162777 },
        { id: 'vl4', name: '2050 Points', price: 217024 },
      ]
    }
    return [
      { id: 'dm1', name: '44 (40+4) Diamonds', price: 12270 },
      { id: 'dm2', name: '50 (46+4) Diamonds', price: 14337 },
      { id: 'dm3', name: '86 (78+8) Diamonds', price: 24540 },
      { id: 'dm4', name: '172 (156+16) Diamonds', price: 49080 },
    ]
  }

  const getSpecialItems = () => {
    if (normalizedGame === 'mlbb') {
      return [
        {
          id: 'sp_ml1',
          name: 'Weekly Diamond Pass',
          price: 29584,
          tag: 'SPECIAL ITEMS ✨',
        },
        {
          id: 'sp_ml2',
          name: 'Twilight Pass',
          price: 153076,
          tag: 'SPECIAL ITEMS ✨',
        },
      ]
    }
    if (normalizedGame === 'pubg') {
      return [
        {
          id: 'sp_pb1',
          name: 'Elite Pass',
          price: 185649,
          tag: 'ELITE PASS ⚔️',
        },
        {
          id: 'sp_pb2',
          name: 'Elite Pass Plus',
          price: 464120,
          tag: 'ELITE PASS ⚔️',
        },
      ]
    }
    return [] // Valorant kosong
  }

  const normalNominals = getNominalData()
  const specialItems = getSpecialItems()

  const payments = [
    { id: 'qris', name: 'QRIS Instant', type: 'E-Wallet', fee: 0, icon: '📱' },
    { id: 'dana', name: 'DANA', type: 'E-Wallet', fee: 1000, icon: '👛' },
    { id: 'ovo', name: 'OVO', type: 'E-Wallet', fee: 800, icon: '💜' },
  ]

  const formatRupiah = (angka) => 'Rp ' + angka.toLocaleString('id-ID')
  const hargaItem = selectedNominal ? selectedNominal.price * quantity : 0
  const adminFee = selectedPayment ? selectedPayment.fee : 0
  const totalBayar = hargaItem + adminFee

  return (
    <div className="w-full text-gray-200 pb-20 px-4 md:px-0">
      {/* LAYOUT UTAMA: 2 KOLOM */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* KOLOM KIRI: PETUNJUK */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-[#141517] border border-white/5 rounded-2xl p-5 md:p-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-4 flex items-center gap-1.5 pl-1">
              📋 PETUNJUK PENGISIAN:
            </h3>
            <ol className="list-decimal list-inside text-xs md:text-sm text-gray-400 leading-relaxed space-y-3 pl-1">
              <li>
                Masukkan data akun Anda dengan benar pada kolom di samping.
              </li>
              <li>
                Pilih jenis nominal{' '}
                <span className="text-white font-semibold">{currencyName}</span>{' '}
                game yang ingin Anda beli.
              </li>
              <li>Tentukan metode pembayaran pilihan Anda.</li>
              <li>
                Masukkan nomor WhatsApp aktif untuk menerima resi pembaharuan.
              </li>
              <li>
                Klik tombol{' '}
                <span className="text-white font-semibold">
                  "Beli Sekarang"
                </span>{' '}
                untuk menyelesaikan pesanan.
              </li>
            </ol>
          </div>
        </div>

        {/* KOLOM KANAN: FORM SELEKSI */}
        <div className="lg:col-span-2 space-y-6">
          {/* STEP 1: MASUKKAN DATA AKUN */}
          <div className="bg-[#141517] border border-white/5 rounded-2xl p-5 md:p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 bg-purple-600 rounded-lg flex items-center justify-center text-white font-black text-sm shadow-md">
                1
              </div>
              <h2 className="text-sm md:text-base font-bold uppercase tracking-wider text-white">
                Masukkan Data Akun
              </h2>
            </div>

            <div
              className={`grid grid-cols-1 ${showZoneIdField ? 'md:grid-cols-2' : ''} gap-4`}
            >
              <div>
                <label className="text-xs text-gray-400 block mb-2 font-semibold uppercase tracking-wider">
                  {accountLabel}
                </label>
                <input
                  type="text"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  placeholder={accountPlaceholder}
                  className="w-full h-12 px-4 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 text-sm transition-all"
                />
              </div>
              {showZoneIdField && (
                <div>
                  <label className="text-xs text-gray-400 block mb-2 font-semibold uppercase tracking-wider">
                    Server / Zone ID
                  </label>
                  <input
                    type="text"
                    value={zoneId}
                    onChange={(e) => setZoneId(e.target.value)}
                    placeholder="Contoh: (1234)"
                    className="w-full h-12 px-4 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 text-sm transition-all"
                  />
                </div>
              )}
            </div>
          </div>

          {/* STEP 2: SELEKSI NOMINAL HARGA */}
          <div className="bg-[#141517] border border-white/5 rounded-2xl p-5 md:p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-7 h-7 bg-purple-600 rounded-lg flex items-center justify-center text-white font-black text-sm shadow-md">
                2
              </div>
              <h2 className="text-sm md:text-base font-bold uppercase tracking-wider text-white">
                Pilih Nominal
              </h2>
            </div>

            {/* Sub-Section A: Special Items (Weekly/Elite Pass) */}
            {specialItems.length > 0 && (
              <div className="mb-6 space-y-3">
                <h3 className="text-xs text-amber-400 font-semibold flex items-center gap-1.5 pl-1">
                  Special Items ✨
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {specialItems.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => setSelectedNominal(item)}
                      className={`bg-zinc-800/60 border rounded-2xl cursor-pointer overflow-hidden group transition-all duration-300 ${
                        selectedNominal?.id === item.id
                          ? 'border-purple-500 ring-2 ring-purple-600'
                          : 'border-white/5 hover:border-white/10 hover:bg-zinc-800/80'
                      }`}
                    >
                      <div className="p-4 flex gap-4 items-center h-full">
                        <div className="group-hover:translate-x-1 group-hover:rotate-6 transition-transform duration-300 block">
                          <GameIcon gameType={normalizedGame} />
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="text-sm font-bold text-gray-100 group-hover:text-white line-clamp-1">
                            {item.name}
                          </div>
                          <div className="text-lg font-black text-orange-500/90 group-hover:text-orange-500 tracking-tight">
                            {formatRupiah(item.price)}
                          </div>
                        </div>
                      </div>
                      <div className="h-8 bg-zinc-900 border-t border-white/5 flex items-center px-4 justify-between text-[10px] text-gray-500 font-medium">
                        <span>{item.tag}</span>
                        <span className="flex items-center gap-1 text-emerald-400">
                          <Zap className="w-2.5 h-2.5 text-emerald-400 fill-emerald-400" />{' '}
                          PENGIRIMAN INSTAN
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Sub-Section B: Grid Utama Nominal Topup */}
            <div className="space-y-3">
              <h3 className="text-xs text-amber-400 font-semibold flex items-center gap-1.5 pl-1">
                Top Up Instan ⚡
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {normalNominals.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedNominal(item)}
                    className={`bg-zinc-800/60 border rounded-2xl cursor-pointer overflow-hidden group transition-all duration-300 flex flex-col justify-between ${
                      selectedNominal?.id === item.id
                        ? 'border-purple-500 ring-2 ring-purple-600'
                        : 'border-white/5 hover:border-white/10 hover:bg-zinc-800/80'
                    }`}
                  >
                    <div className="p-4 flex gap-4 items-center">
                      <div className="group-hover:translate-x-1 group-hover:rotate-6 transition-transform duration-300 block">
                        <GameIcon gameType={normalizedGame} />
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="text-sm font-bold text-gray-100 group-hover:text-white line-clamp-1">
                          {item.name}
                        </div>
                        <div className="text-lg font-black text-orange-500/90 group-hover:text-orange-500 tracking-tight">
                          {formatRupiah(item.price)}
                        </div>
                      </div>
                    </div>
                    <div className="h-8 bg-zinc-900 border-t border-white/5 flex items-center px-4 justify-end text-[10px] text-gray-500 font-medium">
                      <span className="flex items-center gap-1 text-emerald-400">
                        <Zap className="w-2.5 h-2.5 text-emerald-400 fill-emerald-400" />{' '}
                        PENGIRIMAN INSTAN
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* STEP 3: JUMLAH */}
          <div className="bg-[#141517] border border-white/5 rounded-2xl p-5 md:p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 bg-purple-600 rounded-lg flex items-center justify-center text-white font-black text-sm shadow-md">
                3
              </div>
              <h2 className="text-sm md:text-base font-bold uppercase tracking-wider text-white">
                Masukkan Jumlah Pembelian
              </h2>
            </div>
            <div className="flex items-center bg-black/40 border border-white/10 rounded-xl w-36 h-12 overflow-hidden justify-between px-2">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center cursor-pointer text-gray-300 transition-colors"
              >
                -
              </button>
              <span className="text-sm font-bold text-white px-2">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center cursor-pointer text-gray-300 transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* STEP 4: METODE PEMBAYARAN */}
          <div className="bg-[#141517] border border-white/5 rounded-2xl p-5 md:p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 bg-purple-600 rounded-lg flex items-center justify-center text-white font-black text-sm shadow-md">
                4
              </div>
              <h2 className="text-sm md:text-base font-bold uppercase tracking-wider text-white">
                Pilih Metode Pembayaran
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {payments.map((pay) => (
                <div
                  key={pay.id}
                  onClick={() => setSelectedPayment(pay)}
                  className={`p-4 rounded-xl border cursor-pointer bg-black/20 flex items-center justify-between transition-all ${
                    selectedPayment?.id === pay.id
                      ? 'border-purple-500 bg-purple-500/10'
                      : 'border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{pay.icon}</span>
                    <div>
                      <div className="text-sm font-bold text-white">
                        {pay.name}
                      </div>
                      <div className="text-[11px] text-gray-400">
                        {pay.type}
                      </div>
                    </div>
                  </div>
                  <div className="text-xs font-semibold text-emerald-400">
                    {pay.fee === 0 ? 'Free Admin' : `+${formatRupiah(pay.fee)}`}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* STEP 5: KONTAK */}
          <div className="bg-[#141517] border border-white/5 rounded-2xl p-5 md:p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 bg-purple-600 rounded-lg flex items-center justify-center text-white font-black text-sm shadow-md">
                5
              </div>
              <h2 className="text-sm md:text-base font-bold uppercase tracking-wider text-white">
                Konfirmasi Kontak
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-400 block mb-2 font-semibold">
                  Nomor WhatsApp Aktif
                </label>
                <input
                  type="text"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="Contoh: 081234567890"
                  className="w-full h-12 px-4 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-2 font-semibold">
                  Kode Promo (Opsional)
                </label>
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Masukkan kode kupon"
                  className="w-full h-12 px-4 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 text-sm"
                />
              </div>
            </div>

            {/* ESTIMASI TOTAL & TOMBOL SUBMIT */}
            <div className="pt-4 border-t border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="text-xs text-gray-400">
                  Estimasi Total Pembayaran:
                </div>
                <div className="text-xl font-black text-amber-400 mt-0.5">
                  {formatRupiah(totalBayar)}
                </div>
              </div>
              <button className="h-12 px-8 bg-linear-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold rounded-xl shadow-lg transition-all transform active:scale-95 cursor-pointer text-sm uppercase tracking-wider">
                Beli Sekarang Juga!
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
