import React, { useState, useEffect } from 'react'
import { Zap, ArrowLeft } from 'lucide-react'
import { GAMES_DATA } from '../data/mockData' // Jalurnya sesuaikan dengan project lo ya bro
// =========================================================================
// 1. IMPORT ASSET GAMBAR (Pastikan path folder assets lo bener di VS Code)
// =========================================================================
import diamondImg from '../assets/diamond.png'
import pointsImg from '../assets/Points.png'
import ucImg from '../assets/uc.png'

// =========================================================================
// 2. KOMPONEN IKON DINAMIS (Merender ikon sesuai tipe game / joki)
// =========================================================================
const GameIcon = ({ gameType, nominalItem }) => {
  // Jika ini item joki dan memiliki gambar spesifik dari data nominal, gunakan itu
  if (nominalItem?.image) {
    return (
      <div className="relative shrink-0 select-none w-8 h-8 flex items-center justify-center">
        <img
          src={nominalItem.image}
          alt={nominalItem.name}
          className="w-full h-full object-contain"
        />
      </div>
    )
  }

  // Menentukan ikon berdasarkan tipe game (Joki MLBB tetep pake Diamond)
  let currentIcon = diamondImg
  if (gameType === 'pubg-mobile') {
    currentIcon = ucImg
  } else if (gameType === 'valorant') {
    currentIcon = pointsImg
  } else if (gameType.includes('joki')) {
    currentIcon = diamondImg // Memastikan semua kategori joki tetep pake ikon Diamond
  }

  return (
    <div className="relative shrink-0 select-none w-7 h-7 flex items-center justify-center">
      <img
        src={currentIcon}
        alt={`${gameType} icon`}
        className="w-full h-full object-contain filter drop-shadow-[0_2px_6px_rgba(255,255,255,0.1)]"
      />
    </div>
  )
}

// =========================================================================
// 3. KOMPONEN UTAMA PRODUCT DETAIL
// =========================================================================
export default function ProductDetail({ game, onBack }) {
  // Mengambil ID aktual game dari props
  const gameId = game?.id || 'mobile-legends'
  const gameTitle = game?.title || 'Mobile Legends'

  // State Form Input Gabungan (Top up & Joki)
  const [userId, setUserId] = useState('')
  const [zoneId, setZoneId] = useState('')

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [isConfirmed, setIsConfirmed] = useState(false)
  // State Khusus Form Joki
  const [jokiForm, setJokiForm] = useState({
    email: '',
    password: '',
    loginVia: '',
    nickname: '',
    requestHero: '',
    catatan: '',
    server: '',
    role: '',
    tanggalMain: '',
    jamMain: '',
    id: '', // Diperlukan untuk mapping input ID Joki Mabar
  })

  const [selectedNominal, setSelectedNominal] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [selectedPayment, setSelectedPayment] = useState(null)
  const [whatsapp, setWhatsapp] = useState('')
  const [promoCode, setPromoCode] = useState('')

  // Reset state pilihan nominal & form jika user berpindah halaman game
  useEffect(() => {
    setSelectedNominal(null)
    setJokiForm({
      email: '',
      password: '',
      loginVia: '',
      nickname: '',
      requestHero: '',
      catatan: '',
      server: '',
      role: '',
      tanggalMain: '',
      jamMain: '',
      id: '',
    })
    setUserId('')
    setZoneId('')
  }, [gameId])

  const handleJokiFormChange = (e) => {
    setJokiForm({ ...jokiForm, [e.target.name]: e.target.value })
  }

  // =========================================================================
  // 4. LOGIKA KONDISIONAL PEMILIHAN MATA UANG & STRUKTUR DATA NOMINAL
  // =========================================================================
  let currencyName = 'Diamonds'
  if (gameId === 'pubg-mobile') currencyName = 'UC'
  if (gameId === 'valorant') currencyName = 'Points'
  if (gameId.includes('joki')) currencyName = 'Layanan Joki'

  // Fungsi penampung data nominal terpisah murni per gameId
  const getNominalSections = () => {
    // A. PEMISAHAN DATA: PUBG MOBILE
    if (gameId === 'pubg-mobile') {
      return {
        hasSpecialItems: true,
        specialItems: [
          {
            id: 'pb_sp1',
            name: 'Elite Pass',
            price: 185649,
            tag: 'ELITE PASS ⚔️',
          },
          {
            id: 'pb_sp2',
            name: 'Elite Pass Plus',
            price: 464120,
            tag: 'ELITE PASS ⚔️',
          },
        ],
        normalSections: [
          {
            title: 'All Region 🌍',
            items: [
              { id: 'pb_all1', name: '60 UC', price: 16126 },
              { id: 'pb_all2', name: '325 UC', price: 80999 },
              { id: 'pb_all3', name: '660 UC', price: 161997 },
              { id: 'pb_all4', name: '1800 UC', price: 405363 },
              { id: 'pb_all5', name: '3850 UC', price: 810725 },
              { id: 'pb_all6', name: '8100 UC', price: 1621633 },
            ],
          },
        ],
      }
    }

    // B. PEMISAHAN DATA: VALORANT
    if (gameId === 'valorant') {
      return {
        hasSpecialItems: false,
        specialItems: [],
        normalSections: [
          {
            title: 'Region Indonesia 🇮🇩',
            items: [
              { id: 'vl1', name: '475 Points', price: 54259 },
              { id: 'vl2', name: '1000 Points', price: 108518 },
              { id: 'vl3', name: '950 Points', price: 108518 },
              { id: 'vl4', name: '1475 Points', price: 162777 },
              { id: 'vl5', name: '2050 Points', price: 217024 },
              { id: 'vl6', name: '2000 Points', price: 217025 },
            ],
          },
        ],
      }
    }

    // C. PEMISAHAN DATA: JOKI RANK ECERAN
    if (gameId === 'joki-eceran') {
      return {
        hasSpecialItems: true,
        specialItems: [
          {
            id: 'jk_ec_p1',
            name: '15 Bintang + 4 Bonus Bintang Epic',
            price: 80000,
            originalPrice: 135000,
            discount: '41%',
            tag: 'PROMO SPESIAL 🔥',
          },
          {
            id: 'jk_ec_p2',
            name: '15 Bintang + 4 Bonus Bintang Legend',
            price: 95000,
            originalPrice: 153000,
            discount: '38%',
            tag: 'PROMO SPESIAL 🔥',
          },
          {
            id: 'jk_ec_p3',
            name: '15 Bintang + 4 Bonus Bintang Mythic',
            price: 185000,
            originalPrice: 450000,
            discount: '59%',
            tag: 'PROMO SPESIAL 🔥',
          },
          {
            id: 'jk_ec_p4',
            name: '15 Bintang + 4 Bonus Bintang Mythic Honor',
            price: 215000,
            originalPrice: 486000,
            discount: '56%',
            tag: 'PROMO SPESIAL 🔥',
          },
        ],
        normalSections: [
          {
            title: 'Joki Rank/Star ⭐',
            items: [
              { id: 'jk_st1', name: 'Master/Bintang', price: 4000 },
              { id: 'jk_st2', name: 'Grandmaster/Bintang', price: 5000 },
              {
                id: 'jk_st3',
                name: 'Epic/Bintang',
                price: 6000,
                originalPrice: 7500,
                discount: '20%',
              },
              {
                id: 'jk_st4',
                name: 'Legend/Bintang',
                price: 7000,
                originalPrice: 8500,
                discount: '18%',
              },
              {
                id: 'jk_st5',
                name: 'Mythic/Bintang',
                price: 13000,
                originalPrice: 25000,
                discount: '48%',
              },
              {
                id: 'jk_st6',
                name: 'Mythic Honor/Bintang',
                price: 15000,
                originalPrice: 27000,
                discount: '44%',
              },
            ],
          },
        ],
      }
    }

    // D. PEMISAHAN DATA: JOKI RANK PAKETAN
    if (gameId === 'joki-paketan') {
      return {
        hasSpecialItems: false,
        specialItems: [],
        normalSections: [
          {
            title: 'Paket MLBB Rising Open 🏆',
            items: [
              {
                id: 'jk_pk1',
                name: 'Rising Piala Biru (Bracket Kota)',
                price: 100000,
              },
              {
                id: 'jk_pk2',
                name: 'Rising Piala Hijau (Bracket Area)',
                price: 100000,
              },
              { id: 'jk_pk3', name: 'Rising Piala Coklat', price: 100000 },
              {
                id: 'jk_pk4',
                name: 'Rising Piala Ungu (Bracket Provinsi)',
                price: 100000,
              },
              {
                id: 'jk_pk5',
                name: 'Rising Piala Merah (Bracket Regional)',
                price: 150000,
              },
              {
                id: 'jk_pk6',
                name: 'Rising Piala Emas (Bracket Subregional)',
                price: 150000,
              },
            ],
          },
          {
            title: 'Paket Grandmaster 🛡️',
            items: [
              { id: 'jk_gm1', name: 'Grandmaster 5 - Epic 5', price: 125000 },
              { id: 'jk_gm2', name: 'Grandmaster 5 - Legend 5', price: 275000 },
              { id: 'jk_gm3', name: 'Grandmaster 1 - Mythic', price: 350000 },
            ],
          },
        ],
      }
    }

    // E. PEMISAHAN DATA: JOKI MAIN BARENG (MABAR)
    if (gameId === 'joki-mabar') {
      return {
        hasSpecialItems: false,
        specialItems: [],
        normalSections: [
          {
            title: 'Promo Spesial Mabar 15 Bintang ✨',
            items: [
              {
                id: 'mb_15_1',
                name: '15 Bintang + 4 Bonus Bintang Mabar Epic',
                price: 120000,
                originalPrice: 180000,
                discount: '33%',
              },
              {
                id: 'mb_15_2',
                name: '15 Bintang + 4 Bonus Bintang Mabar Legend',
                price: 135000,
                originalPrice: 198000,
                discount: '32%',
              },
              {
                id: 'mb_15_3',
                name: '15 Bintang + 4 Bonus Bintang Mabar Mythic',
                price: 225000,
                originalPrice: 504000,
                discount: '55%',
              },
              {
                id: 'mb_15_4',
                name: '15 Bintang + 4 Bonus Bintang Mabar Mythic Honor',
                price: 255000,
                originalPrice: 540000,
                discount: '53%',
              },
            ],
          },
        ],
      }
    }

    // F. DEFAULT: MOBILE LEGENDS (BANG BANG) TOPUP
    return {
      hasSpecialItems: true,
      specialItems: [
        {
          id: 'ml_sp1',
          name: 'Weekly Diamond Pass',
          price: 29584,
          tag: 'SPECIAL ITEMS ✨',
        },
        {
          id: 'ml_sp2',
          name: 'Twilight Pass',
          price: 153076,
          tag: 'SPECIAL ITEMS ✨',
        },
      ],
      normalSections: [
        {
          title: 'Top Up Instan ⚡',
          items: [
            { id: 'ml_dm1', name: '44 (40+4) Diamonds', price: 12270 },
            { id: 'ml_dm2', name: '50 (46+4) Diamonds', price: 14337 },
            { id: 'ml_dm3', name: '86 (78+8) Diamonds', price: 24540 },
            { id: 'ml_dm4', name: '172 (156+16) Diamonds', price: 49080 },
          ],
        },
      ],
    }
  }

  const dataNominalComponent = getNominalSections()

  // =========================================================================
  // 5. RENDER DINAMIS FORM INPUT AKUN BERDASARKAN GAME / JOKI TYPE
  // =========================================================================
  const renderFormInputData = () => {
    // Kategori Joki Rank Eceran & Paketan (6 Kolom Input Sesuai Screenshot)
    if (gameId === 'joki-eceran' || gameId === 'joki-paketan') {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
          <div>
            <label className="text-xs text-gray-400 block mb-1.5 font-semibold">
              Email
            </label>
            <input
              type="text"
              name="email"
              value={jokiForm.email}
              onChange={handleJokiFormChange}
              placeholder="Masukkan Email"
              className="w-full h-11 px-4 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 text-sm transition-all"
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 block mb-1.5 font-semibold">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={jokiForm.password}
              onChange={handleJokiFormChange}
              placeholder="Masukkan Password"
              className="w-full h-11 px-4 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 text-sm transition-all"
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 block mb-1.5 font-semibold">
              Login Via
            </label>
            <input
              type="text"
              name="loginVia"
              value={jokiForm.loginVia}
              onChange={handleJokiFormChange}
              placeholder="Pilih Login Via (Moonton, VK, FB, dsb)"
              className="w-full h-11 px-4 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 text-sm transition-all"
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 block mb-1.5 font-semibold">
              Nickname
            </label>
            <input
              type="text"
              name="nickname"
              value={jokiForm.nickname}
              onChange={handleJokiFormChange}
              placeholder="Masukkan Nickname"
              className="w-full h-11 px-4 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 text-sm transition-all"
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 block mb-1.5 font-semibold">
              Request Hero Minimal 3
            </label>
            <input
              type="text"
              name="requestHero"
              value={jokiForm.requestHero}
              onChange={handleJokiFormChange}
              placeholder="Masukkan Request Hero Minimal 3"
              className="w-full h-11 px-4 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 text-sm transition-all"
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 block mb-1.5 font-semibold">
              Catatan untuk Penjoki
            </label>
            <input
              type="text"
              name="catatan"
              value={jokiForm.catatan}
              onChange={handleJokiFormChange}
              placeholder="Masukkan Catatan untuk Penjoki"
              className="w-full h-11 px-4 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 text-sm transition-all"
            />
          </div>
        </div>
      )
    }

    // Kategori Joki Main Bareng / Mabar (7 Kolom Input Sesuai Screenshot)
    if (gameId === 'joki-mabar') {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
          <div>
            <label className="text-xs text-gray-400 block mb-1.5 font-semibold">
              Nickname
            </label>
            <input
              type="text"
              name="nickname"
              value={jokiForm.nickname}
              onChange={handleJokiFormChange}
              placeholder="Masukkan Nickname"
              className="w-full h-11 px-4 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 text-sm transition-all"
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 block mb-1.5 font-semibold">
              ID
            </label>
            <input
              type="text"
              name="id"
              value={jokiForm.id}
              onChange={handleJokiFormChange}
              placeholder="Masukkan ID"
              className="w-full h-11 px-4 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 text-sm transition-all"
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 block mb-1.5 font-semibold">
              Server
            </label>
            <input
              type="text"
              name="server"
              value={jokiForm.server}
              onChange={handleJokiFormChange}
              placeholder="Masukkan Server"
              className="w-full h-11 px-4 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 text-sm transition-all"
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 block mb-1.5 font-semibold">
              Role (dapat berubah saat main)
            </label>
            <input
              type="text"
              name="role"
              value={jokiForm.role}
              onChange={handleJokiFormChange}
              placeholder="Pilih Role (dapat berubah saat main)"
              className="w-full h-11 px-4 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 text-sm transition-all"
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 block mb-1.5 font-semibold">
              Tanggal Main
            </label>
            <input
              type="text"
              name="tanggalMain"
              value={jokiForm.tanggalMain}
              onChange={handleJokiFormChange}
              placeholder="Masukkan Tanggal Main"
              className="w-full h-11 px-4 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 text-sm transition-all"
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 block mb-1.5 font-semibold">
              Jam Main
            </label>
            <input
              type="text"
              name="jamMain"
              value={jokiForm.jamMain}
              onChange={handleJokiFormChange}
              placeholder="Masukkan Jam Main"
              className="w-full h-11 px-4 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 text-sm transition-all"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-xs text-gray-400 block mb-1.5 font-semibold">
              Catatan untuk Penjoki
            </label>
            <input
              type="text"
              name="catatan"
              value={jokiForm.catatan}
              onChange={handleJokiFormChange}
              placeholder="Masukkan Catatan untuk Penjoki"
              className="w-full h-11 px-4 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 text-sm transition-all"
            />
          </div>
        </div>
      )
    }

    // Khusus PUBG Mobile Top up
    if (gameId === 'pubg-mobile') {
      return (
        <div className="space-y-1">
          <label className="text-xs text-gray-400 block mb-1.5 font-semibold uppercase tracking-wider">
            PLAYER ID (CHARACTER ID)
          </label>
          <input
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="Masukkan Player ID PUBG"
            className="w-full h-11 px-4 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 text-sm"
          />
        </div>
      )
    }

    // Khusus Valorant Top up
    if (gameId === 'valorant') {
      return (
        <div className="space-y-1">
          <label className="text-xs text-gray-400 block mb-1.5 font-semibold uppercase tracking-wider">
            Riot ID
          </label>
          <input
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="Masukkan Riot ID"
            className="w-full h-11 px-4 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 text-sm"
          />
        </div>
      )
    }

    // Default: Mobile Legends Top Up
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-gray-400 block mb-1.5 font-semibold uppercase tracking-wider">
            ID
          </label>
          <input
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="Masukkan ID"
            className="w-full h-11 px-4 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 text-sm"
          />
        </div>
        <div>
          <label className="text-xs text-gray-400 block mb-1.5 font-semibold uppercase tracking-wider">
            SERVER
          </label>
          <input
            type="text"
            value={zoneId}
            onChange={(e) => setZoneId(e.target.value)}
            placeholder="Masukkan Server"
            className="w-full h-11 px-4 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 text-sm"
          />
        </div>
      </div>
    )
  }

  // Metode Pembayaran Statis
  const payments = [
    { id: 'qris', name: 'QRIS Instant', type: 'E-Wallet', fee: 0, icon: '📱' },
    { id: 'dana', name: 'DANA', type: 'E-Wallet', fee: 200, icon: '👛' },
  ]

  const formatRupiah = (angka) => 'Rp ' + angka.toLocaleString('id-ID')
  const hargaItem = selectedNominal ? selectedNominal.price * quantity : 0
  const adminFee = selectedPayment ? selectedPayment.fee : 0
  const totalBayar = hargaItem + adminFee

  return (
    <div className="w-full text-gray-200 pb-20 px-4 md:px-0 animate-fade-in">
      {/* TOMBOL KEMBALI */}
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors bg-white/5 px-4 py-2 rounded-xl border border-white/5 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
      </button>

      {/* LAYOUT GRID UTAMA */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* KOLOM KIRI: PETUNJUK */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-[#141517] border border-white/5 rounded-2xl p-5 md:p-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-4 pl-1">
              📋 PETUNJUK PENGISIAN:
            </h3>
            <ol className="list-decimal list-inside text-xs md:text-sm text-gray-400 space-y-3 pl-1 leading-relaxed">
              <li>
                Masukkan data akun Anda dengan benar pada kolom di samping.
              </li>
              <li>
                Pilih jenis nominal{' '}
                <span className="text-white font-semibold">{currencyName}</span>{' '}
                yang ingin Anda beli.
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

        {/* KOLOM KANAN: PROSES FORMULIR */}
        <div className="lg:col-span-2 space-y-6">
          {/* STEP 1: INPUT DATA AKUN (DINAMIS SELEKTIF) */}
          <div className="bg-[#141517] border border-white/5 rounded-2xl p-5 md:p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-md">
                1
              </div>
              <h2 className="text-xs md:text-sm font-bold uppercase tracking-wider text-white">
                MASUKKAN DATA AKUN
              </h2>
            </div>
            {renderFormInputData()}
            <p className="text-[11px] text-gray-500 italic flex items-center gap-1">
              ⚠️ Please make sure you fill the correct account data
            </p>
          </div>

          {/* STEP 2: PILIH NOMINAL (MURNI SELEKTIF PER GAME) */}
          <div className="bg-[#141517] border border-white/5 rounded-2xl p-5 md:p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-6 h-6 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-md">
                2
              </div>
              <h2 className="text-xs md:text-sm font-bold uppercase tracking-wider text-white">
                PILIH NOMINAL {currencyName.toUpperCase()}
              </h2>
            </div>

            {/* SEKSI A: SPECIAL ITEMS / PROMO SPESIAL */}
            {dataNominalComponent.hasSpecialItems && (
              <div className="mb-6 space-y-3">
                <h3 className="text-xs text-amber-400 font-semibold pl-1">
                  {gameId.includes('joki')
                    ? 'Promo Spesial 🔥'
                    : 'Special Items ✨'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {dataNominalComponent.specialItems.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => setSelectedNominal(item)}
                      className={`bg-zinc-800/60 border rounded-2xl cursor-pointer overflow-hidden group transition-all duration-300 relative ${
                        selectedNominal?.id === item.id
                          ? 'border-purple-500 ring-2 ring-purple-600'
                          : 'border-white/5 hover:border-white/10'
                      }`}
                    >
                      <div className="p-4 flex gap-4 items-center">
                        <GameIcon gameType={gameId} nominalItem={item} />
                        <div className="flex-1 space-y-0.5">
                          <div className="text-xs font-bold text-gray-100 line-clamp-1">
                            {item.name}
                          </div>
                          <div className="flex items-baseline gap-2">
                            <span className="text-base font-black text-orange-500">
                              {formatRupiah(item.price)}
                            </span>
                            {item.originalPrice && (
                              <span className="text-xs text-gray-500 line-through">
                                {formatRupiah(item.originalPrice)}
                              </span>
                            )}
                          </div>
                        </div>
                        {item.discount && (
                          <span className="absolute top-2 right-2 bg-red-600 text-white font-black text-[9px] px-1.5 py-0.5 rounded">
                            Disc {item.discount}
                          </span>
                        )}
                      </div>
                      <div className="h-7 bg-zinc-900 border-t border-white/5 flex items-center px-4 justify-between text-[10px] text-gray-500">
                        <span>{item.tag}</span>
                        <span className="text-emerald-400 flex items-center gap-1 text-[9px] font-bold">
                          ⚡{' '}
                          {gameId.includes('joki')
                            ? 'KIRIM MANUAL'
                            : 'PENGIRIMAN INSTAN'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SEKSI B: GRIDS SEKSI UTAMA */}
            {dataNominalComponent.normalSections.map((section, idx) => (
              <div key={idx} className="space-y-3 mb-6 last:mb-0">
                <h3 className="text-xs text-amber-400 font-semibold pl-1">
                  {section.title}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {section.items.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => setSelectedNominal(item)}
                      className={`bg-zinc-800/60 border rounded-2xl cursor-pointer overflow-hidden group transition-all duration-300 flex flex-col justify-between relative ${
                        selectedNominal?.id === item.id
                          ? 'border-purple-500 ring-2 ring-purple-600'
                          : 'border-white/5 hover:border-white/10'
                      }`}
                    >
                      <div className="p-4 flex gap-3 items-center">
                        <GameIcon gameType={gameId} nominalItem={item} />
                        <div className="flex-1 space-y-0.5">
                          <div className="text-xs font-bold text-gray-100 line-clamp-1">
                            {item.name}
                          </div>
                          <div className="text-base font-black text-orange-500">
                            {formatRupiah(item.price)}
                          </div>
                          {item.originalPrice && (
                            <div className="text-[11px] text-gray-500 line-through">
                              {formatRupiah(item.originalPrice)}
                            </div>
                          )}
                        </div>
                        {item.discount && (
                          <span className="absolute top-2 right-2 bg-red-600/90 text-white font-black text-[9px] px-1.5 py-0.5 rounded">
                            Disc {item.discount}
                          </span>
                        )}
                      </div>
                      <div className="h-7 bg-zinc-900 border-t border-white/5 flex items-center px-4 justify-end text-[9px] font-bold text-gray-500">
                        <span
                          className={
                            gameId.includes('joki')
                              ? 'text-orange-400'
                              : 'text-emerald-400'
                          }
                        >
                          ⚡{' '}
                          {gameId.includes('joki')
                            ? 'KIRIM MANUAL'
                            : 'PENGIRIMAN INSTAN'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* STEP 3: JUMLAH */}
          <div className="bg-[#141517] border border-white/5 rounded-2xl p-5 md:p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-md">
                3
              </div>
              <h2 className="text-xs md:text-sm font-bold uppercase tracking-wider text-white">
                MASUKKAN JUMLAH PEMBELIAN
              </h2>
            </div>
            <div className="flex items-center bg-black/40 border border-white/10 rounded-xl w-32 h-10 overflow-hidden justify-between px-2">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-300 transition-colors"
              >
                -
              </button>
              <span className="text-xs font-bold text-white px-2">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-300 transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* STEP 4: PEMBAYARAN */}
          <div className="bg-[#141517] border border-white/5 rounded-2xl p-5 md:p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-md">
                4
              </div>
              <h2 className="text-xs md:text-sm font-bold uppercase tracking-wider text-white">
                PILIH METODE PEMBAYARAN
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
                      <div className="text-xs font-bold text-white">
                        {pay.name}
                      </div>
                      <div className="text-[10px] text-gray-400">
                        {pay.type}
                      </div>
                    </div>
                  </div>
                  <div className="text-xs font-semibold text-emerald-400">
                    {pay.fee === 0
                      ? 'Free Admin'
                      : `+ ${formatRupiah(pay.fee)}`}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* STEP 5: RINGKASAN & WHATSAPP */}
          <div className="bg-[#141517] border border-white/5 rounded-2xl p-5 md:p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-md">
                5
              </div>
              <h2 className="text-xs md:text-sm font-bold uppercase tracking-wider text-white">
                KONFIRMASI KONTAK
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-400 block mb-1.5 font-semibold">
                  Nomor WhatsApp Aktif
                </label>
                <input
                  type="text"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="Contoh: 081234567890"
                  className="w-full h-11 px-4 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1.5 font-semibold">
                  Kode Promo (Opsional)
                </label>
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Masukkan kode kupon"
                  className="w-full h-11 px-4 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 text-sm"
                />
              </div>
            </div>

            {/* Total Pembayaran */}
            <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs text-gray-400">
                  Estimasi Total Pembayaran:
                </div>
                <div className="text-lg font-black text-amber-400 mt-0.5">
                  {formatRupiah(totalBayar)}
                </div>
              </div>
              <button
                onClick={() => setIsCheckoutOpen(true)} // <-- Cukup tambahin baris ini aja bro!
                className="h-11 px-6 bg-linear-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold rounded-xl shadow-lg transition-all transform active:scale-95 text-xs uppercase tracking-wider"
              >
                Pesan Sekarang!
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
