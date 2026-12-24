/* ============================================================
   KEEPER OF ASHES : PENGATURAN
   Semua yang boleh kamu ubah tanpa menyentuh script.js ada di sini.
   Isi novel ada di folder data/. Panduan lengkap ada di README.md.
   ============================================================ */
window.KOA_CONFIG = {

  judul: "Keeper of Ashes",
  penulis: "Vaneshia",
  barisPenulis: "A Tale of Blood and Ash by Vaneshia",
  tagline: "She Keeps What the Fire Left Behind",

  /* Kutipan di layar pembuka. Setiap kunjungan menampilkan salah satunya. */
  kutipan: [
    "Baunya kandang. Jangan berterima kasih, aku tidak mencucinya.",
    "Di sana, kita ini bukan tamu dan bukan musuh. Kita barang yang belum diputuskan mau diapakan."
  ],

  /* Sampul buku dan latar layar pembuka. Klik bukunya untuk melihat sampul belakang.
     lambang : simbol di sampul     lukisan : gambar di belakang simbol
     layar   : latar untuk laptop dan tablet mendatar     layarTegak : latar untuk HP */
  sampul: {
    lambang: "assets/images/ui/serigala-perak.webp",
    lambangKecil: "assets/images/ui/serigala-emas.webp",
    lukisan: "assets/images/ui/lukisan-sampul.webp",
    layar: "assets/images/latar-pembuka.webp",
    layarTegak: "assets/images/latar-pembuka-tegak.webp"
  },

  /* Latar halaman tokoh dan arsip. */
  latarTokoh: "assets/images/latar-aula.webp",
  latarArsip: "assets/images/latar-arsip.webp",

  /* ---------- AUDIO ----------
     Lagu utama novel ini adalah assets/audio/ashes.mp3. Suara latar (hujan, angin, api,
     sungai, malam, lorong) selalu diputar bersamaan dengan musik apa pun.

     laguUtamaDi:
       "dominan"  lagu utama diputar di mana-mana, kecuali di bab yang tercantum pada babMusikLain
       "semua"    lagu utama diputar di seluruh website tanpa kecuali
       "pembuka"  lagu utama hanya di luar cerita, di dalam bab dipakai musik per bab

     babMusikLain: nomor bab yang memakai musiknya sendiri (lihat `musik` di data/chapters.js).
     Hapus nomornya kalau bab itu mau memakai lagu utama. Prolog 0, epilog 45.          */
  laguUtama: "assets/audio/ashes.mp3",
  laguUtamaDi: "dominan",
  babMusikLain: [6, 8, 15, 29, 32, 34, 35, 36],

  /* Musik per suasana. Nama di kiri dipakai oleh `musik` di data/chapters.js. */
  musik: {
    bara:    "assets/audio/bara.mp3",
    istana:  "assets/audio/istana.mp3",
    dataran: "assets/audio/dataran.mp3",
    dongeng: "assets/audio/dongeng.mp3",
    ancaman: "assets/audio/ancaman.mp3",
    duka:    "assets/audio/duka.mp3",
    perang:  "assets/audio/perang.mp3"
  },

  /* Suara latar. Nama di kiri dipakai oleh `latar` di data/chapters.js. */
  suaraLatar: {
    angin:  "assets/audio/angin.mp3",
    lorong: "assets/audio/lorong.mp3",
    hujan:  "assets/audio/hujan.mp3",
    malam:  "assets/audio/malam.mp3",
    sungai: "assets/audio/sungai.mp3",
    api:    "assets/audio/api.mp3"
  },

  efek: {
    halaman: ["assets/audio/halaman-1.mp3", "assets/audio/halaman-2.mp3"],
    ketik:   ["assets/audio/ketik-1.mp3", "assets/audio/ketik-2.mp3", "assets/audio/ketik-3.mp3"],
    amplop:  ["assets/audio/amplop.mp3"],
    segel:   ["assets/audio/segel.mp3"],
    temuan:  ["assets/audio/temuan.mp3"],
    selesai: ["assets/audio/bab-selesai.mp3"]
  },

  /* Musik dan suara di luar cerita (pembuka, daftar bab, tokoh, arsip, peta). */
  suasanaLuar: { musik: "bara", latar: "api" },

  /* ---------- ISTILAH ----------
     nama = istilah khas novel, arti = penjelasan kecil di bawahnya. */
  istilah: {
    mulai:     { nama: "Light the Ember",    arti: "Start Reading" },
    lanjut:    { nama: "Rekindle",           arti: "Continue Reading" },
    daftarBab: { nama: "Embers",             arti: "Chapter Index" },
    tokoh:     { nama: "Keepers",            arti: "Characters" },
    arsip:     { nama: "Remains",            arti: "Evidence Archive" },
    peta:      { nama: "Borders",            arti: "World Map" },
    setelan:   { nama: "Hearth",             arti: "Settings" },
    simpul:    { nama: "Knots",              arti: "Bookmarks" },
    terkunci:  "Still Ash",
    belum:     "Unlit",                      // bab yang belum dibaca
    terbuka:   "Burning",
    selesai:   "Kept",
    akhirBab:  "The Ember is Kept",
    tahun:     "Treaty Year",                // dipakai di catatan tokoh, benda, dan tempat
    tanpaTahun:"The Unrecorded Night"         // untuk bab yang tidak punya tahun
  },

  /* Pengaturan awal untuk pembaca baru.
     mode: "buku" | "gulir" | "ketik"     tema: "gelap" | "sepia" | "terang"
     ukuran: 15 sampai 26 (piksel)        kecepatan: 1 sampai 5              */
  setelanAwal: {
    mode: "buku", tema: "sepia", ukuran: 19, kecepatan: 3,
    volumeMusik: 0.55, volumeLatar: 0.5, efek: true, bisu: false, kurangiGerak: false
  },

  kataPerMenit: 200,

  /* Bab dan tempat di peta terbuka semua sejak awal. Benda dan tokoh baru terbuka saat ditemui di cerita.
     Ubah menjadi true kalau bab harus dibaca berurutan, atau kalau tempat harus ditemukan dulu. */
  kunciBab: false,
  kunciTempat: false,

  /* true = semua bab, benda, tempat, dan tokoh langsung terbuka.
     Berguna saat memeriksa isi. Kembalikan ke false sebelum dibagikan. */
  bukaSemua: false
};
