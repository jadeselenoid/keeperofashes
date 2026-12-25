/* TOKOH. Terbuka ketika pembaca sampai di penanda [[tokoh:id]] di data/chapters.js.
   bab: bab pertama tempat tokoh itu ditemui. -1 = terlihat sejak awal.
   gambar: berkas di dalam assets/images/
   wajah : [x, y, tinggi, putar, tengah] = tengah kepala dan puncak rambut, lalu tinggi kepala dari puncak ke dagu (persen gambar), lalu putaran (derajat), lalu garis tengah tubuh yang diletakkan di tengah halaman (persen gambar)
   gambar2: gambar kedua yang baru terbuka sesudah bab tertentu selesai
   tutup  : menggelapkan satu sisi gambar sampai bab tertentu selesai, supaya tidak membocorkan cerita */
window.KOA_CHARACTERS = [
  {
    id: "evangeline",
    nama: "Evangeline Veyra",
    gelar: "Princess of Caelrath",
    sisi: "vaernholm",
    bab: 2,
    gambar: "tokoh/evangeline.webp",
    catatan: [{"bab": 5, "teks": "Menghitung segalanya, termasuk orang di setiap ruangan yang ia masuki."}, {"bab": 14, "teks": "Wajahnya sudah selesai tumbuh. Rambutnya tidak lagi dikepang."}, {"bab": 28, "teks": "Menyimpan abu yang menurut hukumnya sendiri harus dikirim pulang."}],
    deskripsi: "Pewaris takhta Caelrath dari Wangsa Veyra. Berumur delapan tahun ketika sebuah kereta hitam membawa seorang anak dari Dataran Morrowyn ke aulanya. Tidak pernah menaikkan suara, dan memakai nada yang sama untuk segala keadaan.",
    kutipan: {"teks": "Baunya kandang. Jangan berterima kasih, aku tidak mencucinya.", "bab": 7},
    wajah: [48.2, 7.6, 23.4, 5, 48.7]
  },
  {
    id: "liora",
    nama: "Liora Haleth",
    gelar: "Surety of the Treaty of Vren",
    sisi: "morrowyn",
    bab: 1,
    gambar: "tokoh/liora.webp",
    gambar2: {"berkas": "tokoh/liora-serigala.webp", "bab": 8, "label": "Second Form"},
    catatan: [{"bab": 4, "teks": "Pengiring pribadi Tuan Putri, dengan kamar di lantai empat."}, {"bab": 8, "teks": "Tubuhnya berubah untuk pertama kalinya pada musim semi tahun kelima."}, {"bab": 13, "teks": "Pemegang keputusan kaum Haleth selama tujuh puluh satu tahun."}],
    deskripsi: "Anak Garrick Haleth dari Dunhollow, diserahkan ke Vaernholm pada umur sepuluh tahun. Sabar, keras kepala, dan memutuskan sejak malam pertama bahwa ia tidak akan meminta apa pun kepada siapa pun.",
    kutipan: {"teks": "Kalau kaumku melanggar, aku dibunuh.", "bab": 1},
    wajah: [48.2, 7.8, 24.1, 4, 48.8]
  },
  {
    id: "harwen",
    nama: "Madam Harwen",
    gelar: "Head Servant of Vaernholm",
    sisi: "vaernholm",
    bab: 2,
    gambar: "tokoh/harwen.webp",
    catatan: [{"bab": 7, "teks": "Mencatat selembar selimut sebagai rusak, dan tidak bertanya."}],
    deskripsi: "Rambutnya disanggul tinggi dan buku catatannya selalu terbuka. Ia memeriksa seorang anak seperti orang memeriksa kuda, dari atas ke bawah.",
    kutipan: null,
    wajah: [52.8, 7.2, 15.8, -3, 52.2]
  },
  {
    id: "vera",
    nama: "Vera",
    gelar: "Lower Kitchen Servant",
    sisi: "vaernholm",
    bab: 2,
    gambar: "tokoh/vera.webp",
    catatan: [{"bab": 23, "teks": "Seratus tahun kemudian, seorang keturunannya bekerja di dapur yang sama dan memakai nama yang sama."}],
    deskripsi: "Sudah bekerja di istana itu lebih lama daripada yang mau ia hitung. Tidak ramah, tetapi menjelaskan hal-hal yang tidak dijelaskan orang lain, biasanya tanpa menoleh.",
    kutipan: {"teks": "Jangan hitung apa pun malam ini.", "bab": 11},
    wajah: [45.1, 6.4, 24.2, 6, 47.4]
  },
  {
    id: "tam",
    nama: "Tam",
    gelar: "Bucket Boy",
    sisi: "vaernholm",
    bab: 2,
    gambar: "tokoh/tam.webp",
    catatan: [{"bab": 12, "teks": "Berdiri di jendela pada malam ketika semua orang di sayapnya dikurung di dalam ruangan."}],
    deskripsi: "Dua tahun lebih tua daripada Liora, dan mengajaknya bicara lebih dulu pada hari keempatnya di dapur bawah.",
    kutipan: {"teks": "Kalau kau angkat karung begitu, punggungmu habis dalam setahun. Tekuk lututmu.", "bab": 3},
    wajah: [45.8, 6.9, 14.9, 6, 46.9]
  },
  {
    id: "lucan",
    nama: "Lucan Ferrant",
    gelar: "Servant of the Throne",
    sisi: "vaernholm",
    bab: 7,
    gambar: "tokoh/lucan.webp",
    catatan: [{"bab": 15, "teks": "Selama seratus tahun berdiri selangkah di belakang sisi kiri Tuan Putri."}, {"bab": 33, "teks": "Kebiasaannya menyalin segalanya dua kali. Satu untuk arsip."}],
    deskripsi: "Bukan bangsawan dan tidak punya wangsa. Pakaiannya bagus, tetapi dipakai seperti pakaian kerja. Selalu meminta izin sebelum mengatakan hal yang tidak disukai orang.",
    kutipan: {"teks": "Dan jaminan Perjanjian Vren punya nama.", "bab": 9},
    wajah: [48.6, 5.5, 23.4, -1, 48.4]
  },
  {
    id: "oren",
    nama: "Oren Vance",
    gelar: "Deputy Decision Holder",
    sisi: "morrowyn",
    bab: 13,
    gambar: "tokoh/oren.webp",
    tutup: {"sampaiBab": 41, "sisi": "kanan"},
    catatan: [{"bab": 41, "teks": "Pekerjaannya sepanjang tujuh puluh tahun adalah tidak mundur dari apa pun."}],
    deskripsi: "Pendek dan berdada lebar, dengan kebiasaan menjawab pertanyaan sebelum pertanyaannya selesai diucapkan. Sudah dua puluh tahun menjadi wakil Liora.",
    kutipan: {"teks": "Kalau gedung itu sudah mulai terasa seperti rumah, pulanglah lebih cepat.", "bab": 28},
    wajah: [53.0, 6.4, 22.1, 0, 51.5]
  },
  {
    id: "marisse",
    nama: "Madam Marisse Kalder",
    gelar: "Territory Holder of Caelrath",
    sisi: "vaernholm",
    bab: 34,
    gambar: "tokoh/marisse.webp",
    catatan: [{"bab": 42, "teks": "Ditemukan di sebuah rumah batu kecil, sesudah sebelas surat."}],
    deskripsi: "Berteriak paling keras pada malam jamuan, dan termasuk yang hidup.",
    kutipan: {"teks": "Dia akan mengeluh. Dia selalu mengeluh.", "bab": 42},
    wajah: [52.4, 7.8, 19.7, -3, 49.5]
  },
  {
    id: "senna",
    nama: "Madam Senna Rennet",
    gelar: "Decision Holder of the Haleth",
    sisi: "morrowyn",
    bab: 44,
    gambar: "tokoh/senna.webp",
    catatan: [],
    deskripsi: "Berumur dua puluh delapan tahun, dinamai menurut kakak perempuan kakeknya, dan belum pernah sekali pun dalam hidupnya melihat vampir.",
    kutipan: null,
    wajah: [51.0, 10.6, 20.4, -4, 50.2]
  }
];
