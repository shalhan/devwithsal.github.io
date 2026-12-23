// Data contoh untuk demo portfolio. Harga dan spesifikasi belum final.
const products = [
  {
    "id": "24492376624",
    "name": "Glucose Brix 85 Ex India",
    "category": "Glukosa",
    "bestsellerRank": 1,
    "photo": "aset/drum-glukosa-india.webp",
    "cutout": true,
    "origin": "India",
    "shopCategories": [
      "Minuman",
      "Bahan Pokok"
    ],
    "variants": [
      { "name": "1 kg", "kg": 1, "price": 20150 },
      { "name": "5 kg", "kg": 5, "price": 97900 },
      { "name": "300 kg", "kg": 300, "price": 4867000 }
    ],
    "gallery": [
      "aset/glukosa-india-2.webp"
    ],
    "specs": {
      "Merek": "Ambuja",
      "Masa Penyimpanan": "24 bulan",
      "Kondisi Penyimpanan": "Suhu ruangan",
      "Jenis Kemasan": "Jerigen / drum",
      "Produk Custom": "Tidak"
    }
  },
  {
    "id": "27367955058",
    "name": "Glucose Brix 85 Ex China",
    "category": "Glukosa",
    "bestsellerRank": 2,
    "photo": "aset/jar.webp",
    "cutout": true,
    "origin": "China",
    "shopCategories": [
      "Minuman",
      "Bahan Pokok"
    ],
    "variants": [
      { "name": "1 kg", "kg": 1, "price": 21150 },
      { "name": "300 kg", "kg": 300, "price": 5128000 }
    ],
    "gallery": [
      "aset/glukosa-china-2.webp",
      "aset/glukosa-china-3.webp",
      "aset/glukosa-china-4.webp",
      "aset/glukosa-china-5.webp",
      "aset/glukosa-china-6.webp"
    ],
    "specs": {
      "Merek": "Cargill",
      "Masa Penyimpanan": "24 bulan",
      "Kondisi Penyimpanan": "Suhu ruangan",
      "Jenis Kemasan": "Jerigen / drum",
      "Produk Custom": "Tidak"
    }
  },
  {
    "id": "27777252415",
    "name": "Tri Iso Propanolamine (TIPA) 85% Ex China",
    "category": "Bahan kimia",
    "bestsellerRank": 3,
    "photo": "aset/drum-tipa.webp",
    "cutout": true,
    "origin": "China",
    "shopCategories": [
      "Kesehatan Lainnya"
    ],
    "variants": [
      { "name": "5 kg", "kg": 5, "price": 320000 },
      { "name": "10 kg", "kg": 10, "price": 580000 }
    ],
    "gallery": [
      "aset/tipa-2.webp",
      "aset/tipa-3.webp"
    ],
    "specs": {
      "Merek": "Hong Bao Li",
      "Masa Penyimpanan": "24 bulan",
      "Kondisi Penyimpanan": "Suhu ruangan",
      "Jenis Kemasan": "Jerigen / drum",
      "Produk Custom": "Tidak"
    }
  },
  {
    "id": "28478394706",
    "name": "Sorbitol Liquid 70/70 Ex Huanfa China",
    "category": "Sorbitol",
    "bestsellerRank": null,
    "photo": "aset/sorbitol.webp",
    "cutout": false,
    "origin": "China",
    "shopCategories": [
      "Minuman"
    ],
    "variants": [
      { "name": "Jerigen 1 kg", "kg": 1, "price": null },
      { "name": "Jerigen 5 kg", "kg": 5, "price": 105660 }
    ],
    "gallery": [
      "aset/sorbitol-2.webp"
    ],
    "specs": {
      "Merek": "Huanfa",
      "Masa Penyimpanan": "24 bulan",
      "Kondisi Penyimpanan": "Suhu ruangan",
      "Jenis Kemasan": "Jerigen",
      "Produk Custom": "Tidak"
    }
  },
  {
    "id": "29667960029",
    "name": "Stearic Acid 1800 Ex Sumiasih",
    "category": "Asam lemak",
    "bestsellerRank": null,
    "photo": "aset/stearic.webp",
    "cutout": false,
    "origin": "Sumi Asih, Indonesia",
    "country": "Indonesia",
    "shopCategories": [
      "Kecantikan Lainnya"
    ],
    "variants": [
      { "name": "1 kg", "kg": 1, "price": 55500 },
      { "name": "5 kg", "kg": 5, "price": 265750 }
    ],
    "gallery": [
      "aset/stearic-2.webp"
    ],
    "specs": {
      "Merek": "Sumi Asih",
      "Masa Penyimpanan": "24 bulan",
      "Kondisi Penyimpanan": "Suhu ruangan",
      "Jenis Kemasan": "Karung",
      "Produk Custom": "Tidak"
    }
  },
  {
    "id": "28077353976",
    "name": "Mineral Oil (White Oil) Ex China",
    "category": "Minyak mineral",
    "bestsellerRank": null,
    "photo": "aset/drum-mineral-oil.webp",
    "cutout": true,
    "origin": "China",
    "shopCategories": [
      "Kecantikan Lainnya"
    ],
    "variants": [
      { "name": "Botol 1 kg", "kg": 1, "price": 67500 },
      { "name": "Jerigen 4 kg", "kg": 4, "price": 270000 }
    ],
    "gallery": [
      "aset/mineral-oil-2.webp"
    ],
    "specs": {
      "Merek": "Taidas",
      "Masa Penyimpanan": "24 bulan",
      "Kondisi Penyimpanan": "Suhu ruangan",
      "Jenis Kemasan": "Jerigen / drum",
      "Produk Custom": "Tidak",
      "Komposisi": "Mineral"
    }
  },
  {
    "id": "27727273954",
    "name": "Emal 270 N Ex KAO (Surfaktan)",
    "category": "Surfaktan",
    "bestsellerRank": null,
    "photo": "aset/emal.webp",
    "cutout": false,
    "origin": "Kao Indonesia",
    "country": "Indonesia",
    "shopCategories": [
      "Kecantikan Lainnya"
    ],
    "variants": [
      { "name": "Botol 1 kg", "kg": 1, "price": 55000 },
      { "name": "Jerigen 5 kg", "kg": 5, "price": 262000 },
      { "name": "20 kg", "kg": 20, "price": 1049000 },
      { "name": "160 kg", "kg": 160, "price": 7500000 }
    ],
    "gallery": [
      "aset/emal-2.webp"
    ],
    "specs": {
      "Merek": "Kao",
      "Masa Penyimpanan": "24 bulan",
      "Kondisi Penyimpanan": "Suhu ruangan",
      "Jenis Kemasan": "Jerigen / drum",
      "Produk Custom": "Tidak"
    }
  },
  {
    "id": "27277243341",
    "name": "Glyserol Mono Stearat (GMS) Ex IMEX",
    "category": "Gliseril stearat",
    "bestsellerRank": null,
    "photo": "aset/gms.webp",
    "cutout": false,
    "origin": "IMEX",
    "country": "Indonesia",
    "shopCategories": [
      "Kesehatan Lainnya"
    ],
    "variants": [
      { "name": "1 kg", "kg": 1, "price": 97500 },
      { "name": "5 kg", "kg": 5, "price": 485000 }
    ],
    "gallery": [
      "aset/gms-2.webp"
    ],
    "specs": {
      "Merek": "IMEX",
      "Masa Penyimpanan": "24 bulan",
      "Kondisi Penyimpanan": "Suhu ruangan",
      "Jenis Kemasan": "Karung",
      "Produk Custom": "Tidak"
    }
  },
  {
    "id": "55859416176",
    "name": "Glycerine Ex Soci / Ex Sumiasih",
    "category": "Gliserin",
    "bestsellerRank": null,
    "photo": "aset/gliserin.webp",
    "cutout": false,
    "origin": "Soci / Sumi Asih",
    "country": "Indonesia",
    "shopCategories": [
      "Kecantikan Lainnya"
    ],
    "variants": [
      { "name": "1 kg", "kg": 1, "price": 45000 },
      { "name": "5 kg", "kg": 5, "price": 225000 },
      { "name": "20 kg", "kg": 20, "price": null }
    ],
    "gallery": [],
    "specs": {
      "Merek": "Soci / Sumi Asih",
      "Masa Penyimpanan": "24 bulan",
      "Kondisi Penyimpanan": "Suhu ruangan",
      "Jenis Kemasan": "Jerigen / drum",
      "Produk Custom": "Tidak"
    }
  }
];

// Urutan mengikuti menu kategori toko. Kategori tanpa produk otomatis tidak tampil.
const shopCategories = [
  'Kecantikan Lainnya', 'Minuman', 'Kesehatan Lainnya', 'Kosmetik Wajah', 'Bahan Pokok', 'Perawatan Wajah'
];
