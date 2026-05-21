// src/data/mockData.js
// src/data/mockData.js
import React from 'react'

// =========================================================================
// 1. IMPORT FOTO UNTUK CARD (HALAMAN DEPAN - TETAP AMAN TIDAK BERUBAH)
// =========================================================================
import mlbbCardImg from '../assets/games/mlbb-card.jpg'
import pubgCardImg from '../assets/games/pubg-card.png'
import valorantCardImg from '../assets/games/valorant-card.jpg'
import jokiEceranImg from '../assets/games/joki-eceran.jpg'
import jokiPaketanImg from '../assets/games/joki-paketan.jpg'
import jokiMabarImg from '../assets/games/joki-mabar.jpeg'
import googlePlayImg from '../assets/games/google-play.png'
import steamWalletImg from '../assets/games/steam-wallet.jpg'
import tiktokCoinsImg from '../assets/games/tiktok-coins.png'


import mlbbHero from '../assets/games/mlbb-hero.jpg'
import pubgHero from '../assets/games/pubg-hero.jpg'
import valorantHero from '../assets/games/valorant-hero.jpg'
import jokiEceranHero from '../assets/games/joki-eceran-hero.jpg'
import jokiPaketanHero from '../assets/games/joki-paketan-hero.png' 
import jokiMabarHero from '../assets/games/joki-mabar-hero.jpg'

export const CATEGORY_FILTERS = [
  'Top Up Games',
  'Joki MLBB',
  'Top Up via LINK',
  'Pulsa & Data',
  'Voucher',
]

export const CATEGORIES = CATEGORY_FILTERS

// =========================================================================
// 3. GAMES_DATA (Kombinasi Card depan & Banner dalam)
// =========================================================================
export const GAMES_DATA = [
  {
    id: 'mobile-legends',
    title: 'Mobile Legends',
    developer: 'Moonton',
    category: 'Top Up Games',
    isPopular: true,
    image: mlbbCardImg,       // Kotak kecil depan gak berubah
    bannerImage: mlbbHero,   // Banner dalam landscape baru
  },
  {
    id: 'pubg-mobile',
    title: 'PUBG Mobile',
    developer: 'Tencent Games',
    category: 'Top Up Games',
    isPopular: true,
    image: pubgCardImg,
    bannerImage: pubgHero,
  },
  {
    id: 'valorant',
    title: 'Valorant',
    developer: 'Riot Games',
    category: 'Top Up Games',
    isPopular: false,
    image: valorantCardImg,
    bannerImage: valorantHero,
  },
  
  // --- SEKTOR JOKI MLBB ---
  {
    id: 'joki-rank-eceran',
    title: 'Joki Rank Eceran',
    developer: 'Johen Store',
    category: 'Joki MLBB',
    isPopular: true,
    image: jokiEceranImg,
    bannerImage: jokiEceranHero,
  },
  {
    id: 'joki-rank-paketan',
    title: 'Joki Rank Paketan',
    developer: 'Johen Store',
    category: 'Joki MLBB',
    isPopular: true,
    image: jokiPaketanImg,
    bannerImage: jokiPaketanHero,
  },
  {
    id: 'joki-main-bareng',
    title: 'Joki Main Bareng',
    developer: 'Johen Store',
    category: 'Joki MLBB',
    isPopular: true,
    image: jokiMabarImg,
    bannerImage: jokiMabarHero,
  },

  {
    id: 'mlbb-paket-irit',
    title: 'Mobile Legends Paket Irit',
    developer: 'Moonton',
    category: 'Top Up via LINK',
    isPopular: false,
    image: 'https://images.unsplash.com/photo-1551103782-8ab07afd45c1?q=80&w=600&auto=format&fit=crop',
    bannerImage: null,
  },
  
  // --- SEKTOR VOUCHER ---
  {
    id: 'google-play-voucher',
    title: 'Google Play Voucher',
    developer: 'Google LLC',
    category: 'Voucher',
    isPopular: false,
    image: googlePlayImg,
    bannerImage: null,
  },
  {
    id: 'steam-wallet',
    title: 'Steam Wallet Code',
    developer: 'Valve Corporation',
    category: 'Voucher',
    isPopular: false,
    image: steamWalletImg,
    bannerImage: null,
  },
  {
    id: 'tiktok-coins-voucher',
    title: 'TikTok Coins Voucher',
    developer: 'ByteDance',
    category: 'Voucher',
    isPopular: false,
    image: tiktokCoinsImg,
    bannerImage: null,
  },
]
// =========================================================================
// STRUKTUR BARU NOMINAL DATA: Dipisahkan murni berdasarkan gameId lo!
// =========================================================================
export const NOMINAL_DATA = {
  // 1. DATA NOMINAL: MOBILE LEGENDS
  'mobile-legends': {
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
  },

  // 2. DATA NOMINAL: PUBG MOBILE
  'pubg-mobile': {
    hasSpecialItems: true,
    specialItems: [
      {
        id: 'pb_sp1',
        name: 'Elite Pass Upgrade',
        price: 185649,
        tag: 'ELITE PASS ⚔️',
      },
    ],
    normalSections: [
      {
        title: 'All Region 🌍',
        items: [
          { id: 'pb_uc1', name: '60 UC', price: 16126 },
          { id: 'pb_uc2', name: '325 UC', price: 80999 },
          { id: 'pb_uc3', name: '660 UC', price: 161997 },
          { id: 'pb_uc4', name: '1800 UC', price: 405363 },
        ],
      },
    ],
  },

  // 3. DATA NOMINAL: VALORANT
  valorant: {
    hasSpecialItems: false,
    specialItems: [],
    normalSections: [
      {
        title: 'Region Indonesia 🇮🇩',
        items: [
          { id: 'vl_pt1', name: '475 Points', price: 54259 },
          { id: 'vl_pt2', name: '1000 Points', price: 108518 },
          { id: 'vl_pt3', name: '1475 Points', price: 162777 },
          { id: 'vl_pt4', name: '2050 Points', price: 217024 },
        ],
      },
    ],
  },

  // 4. DATA LAYANAN: JOKI RANK ECERAN (Sesuai SS Ourastore lo!)
  'joki-rank-eceran': {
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
    ],
    normalSections: [
      {
        title: 'Joki Rank / Star ⭐',
        items: [
          { id: 'jk_st1', name: 'Master / Bintang', price: 4000 },
          { id: 'jk_st2', name: 'Grandmaster / Bintang', price: 5000 },
          {
            id: 'jk_st3',
            name: 'Epic / Bintang',
            price: 6000,
            originalPrice: 7500,
            discount: '20%',
          },
          {
            id: 'jk_st4',
            name: 'Legend / Bintang',
            price: 7000,
            originalPrice: 8500,
            discount: '18%',
          },
          {
            id: 'jk_st5',
            name: 'Mythic / Bintang',
            price: 13000,
            originalPrice: 25000,
            discount: '48%',
          },
        ],
      },
    ],
  },

  // 5. DATA LAYANAN: JOKI RANK PAKETAN (Sesuai SS Ourastore lo!)
  'joki-rank-paketan': {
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
        ],
      },
      {
        title: 'Paket Grandmaster s/d Mythic 🛡️',
        items: [
          { id: 'jk_gm1', name: 'Grandmaster 5 - Epic 5', price: 125000 },
          { id: 'jk_gm2', name: 'Grandmaster 5 - Legend 5', price: 275000 },
          { id: 'jk_gm3', name: 'Grandmaster 1 - Mythic', price: 350000 },
        ],
      },
    ],
  },

  // 6. DATA LAYANAN: JOKI MAIN BARENG (MABAR) (Sesuai SS Ourastore lo!)
  'joki-main-bareng': {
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
        ],
      },
    ],
  },
}

export const PAYMENT_METHODS = [
  { id: 'qris', name: 'QRIS Instant', group: 'E-Wallet', fee: 'Rp 0' },
  { id: 'dana', name: 'DANA', group: 'E-Wallet', fee: 'Rp 200' },
]
