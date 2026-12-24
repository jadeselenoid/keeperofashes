/* BUKTI. Terbuka ketika pembaca sampai di penanda [[bukti:id]] di data/chapters.js.
   gambar: berkas di assets/images/ (gambarPeriksa: gambar lain saat diperiksa, boleh dikosongkan)
   jenis : benda | surat | berkas | potret | maklumat | catatan
   bentuk: benda (diperbesar) | amplop (dibuka) | potret, peta (dibalik) | berkas, maklumat, catatan (dibaca)
   tangan: liora | evangeline | oren | juru   (gaya tulisan)      segel: mahkota | haleth | abu */
window.KOA_EVIDENCE = [
  {
    id: "sisir-kayu",
    jenis: "benda",
    bentuk: "benda",
    judul: "Wooden Comb",
    gambar: "benda/sisir-kayu",
    ringkas: "Sisir kayu dengan dua gigi patah, disimpan di rak atas lemari.",
    isi: "Di rak atas ada sisir kayu dengan dua gigi patah. Beberapa helai rambut masih tersangkut di sana, dan itu satu-satunya benda di kamar ini yang tidak pernah ia bersihkan.",
    bab: 0
  },
  {
    id: "botol-merah",
    jenis: "benda",
    bentuk: "benda",
    judul: "The Bottle Beside the Vase",
    gambar: "benda/botol-merah",
    ringkas: "Botol kaca tebal, hijau di bagian dasar, bertutup sumbat lilin. Isinya merah gelap dan tidak mengering.",
    isi: "Tingginya tidak sampai sejengkal. Kacanya tebal dan hijau di bagian dasar, jenis kaca murah yang dulu dipakai untuk menyimpan minyak, dan mulutnya ditutup sumbat lilin yang sudah diganti beberapa kali. Yang di dalamnya berwarna merah gelap. Tidak menghitam, tidak mengering, tidak memisah menjadi endapan dan cairan seperti seharusnya. Pada hari-hari tertentu, kalau cahaya datang dari arah yang tepat, warnanya terlihat seperti baru dituang kemarin.\n\nDebu di sekitar botol itu bercerita lain. Debu selalu lebih jujur daripada benda yang ia tumpangi.",
    bab: 0
  },
  {
    id: "tali-bram",
    jenis: "benda",
    bentuk: "benda",
    judul: "Bram's Cord",
    gambar: "benda/tali-bram",
    ringkas: "Sepotong tali kulit dengan simpul rumit di tengahnya, diberikan pada pagi keberangkatan.",
    isi: "Pagi harinya, Bram menyerahkan sesuatu kepadanya tanpa sepatah kata, sebelum rombongan berangkat. Sepotong tali kulit dengan simpul yang rumit di tengahnya, jenis simpul yang dipakai untuk menandai perangkap siapa.\n\n“Simpulku,” kata Bram. “Kalau kau lihat ini lagi, berarti ada orang Dunhollow di dekatmu.”",
    bab: 1
  },
  {
    id: "perjanjian-vren",
    jenis: "berkas",
    bentuk: "berkas",
    judul: "Treaty of Vren, Article Fourteen",
    gambar: "benda/perjanjian-vren",
    ringkas: "Pasal yang tidak menyebut kata sandera sekali pun.",
    isi: "Pasal keempat belas tidak menyebut kata sandera sekali pun. Yang dipakai adalah kata jaminan, dan kata itu diulang empat kali dalam tiga kalimat, dan pada pengulangan yang keempat Liora mendengar namanya sendiri diselipkan di tengahnya, satu kali, dengan nada yang sama seperti ketika orang membacakan jumlah karung gandum.\n\nDi dalam pasal itu namanya ditulis lengkap, dan itu baru kedua kalinya seumur hidup Liora mendengar namanya disebut lengkap oleh orang asing. Liora Haleth, anak Garrick Haleth, dari Kaum Haleth di Dataran Morrowyn.\n\nDi Dunhollow, kata haleth dalam bahasa lama berarti abu perapian: abu yang ditimbun semalaman di atas bara supaya api bisa dinyalakan lagi besok pagi tanpa harus mulai dari awal. Nenek-nenek di desa memakai kata itu untuk memuji anak yang pendiam dan tahan lama.",
    tangan: "juru",
    bab: 1
  },
  {
    id: "roti-putih",
    jenis: "benda",
    bentuk: "benda",
    judul: "White Bread",
    gambar: "benda/roti-putih",
    ringkas: "Roti yang bagian dalamnya masih hangat, dan tidak ada yang mengaku mengirimnya.",
    isi: "Dan di ambang pintunya, di atas lantai papan, ada sepotong roti.\n\nBukan roti pelayan. Roti putih, yang bagian dalamnya masih hangat, jenis yang Liora belum pernah lihat di dapur bawah. Di sebelahnya ada cangkir berisi susu kambing.\n\nRoti itu datang lagi tiga hari kemudian, dan sesudah itu dua kali seminggu, selalu pada malam setelah ada sesuatu yang buruk terjadi padanya, dan selalu diletakkan di tempat yang sama persis.",
    bab: 2
  },
  {
    id: "tali-784",
    jenis: "benda",
    bentuk: "benda",
    judul: "The Cord Under the Floorboard",
    gambar: "benda/tali-784",
    ringkas: "Tali kulit sepanjang satu lengan, penuh simpul kecil, ditemukan di bawah papan lantai.",
    isi: "Sepotong tali kulit, panjangnya kira-kira satu lengan, dengan simpul-simpul kecil di sepanjangnya. Simpulnya tidak rapi. Jaraknya tidak sama. Dan pada ujungnya ada satu simpul yang lebih besar daripada yang lain, diikat berkali-kali, seperti orang yang berhenti menghitung.\n\nLiora menghitung simpulnya di bawah lampu minyak.\n\nTujuh ratus delapan puluh empat.",
    bab: 3
  },
  {
    id: "maklumat-pengiring",
    jenis: "maklumat",
    bentuk: "maklumat",
    judul: "Appointment of the Attendant",
    gambar: "benda/maklumat-pengiring",
    ringkas: "Dibacakan Nyonya Harwen di dapur bawah, bukan di aula.",
    isi: "“Mulai hari ini, jaminan Haleth menjadi pengiring pribadi Tuan Putri,” katanya kepada ruangan yang penuh pelayan manusia. “Kamarnya dipindah ke lantai empat. Tugasnya ditentukan langsung oleh Tuan Putri, dan tidak ada satu pun dari kalian yang boleh menyuruhnya mengerjakan apa pun lagi.”",
    kop: "Vaernholm, Musim Tunas, Tahun Perjanjian 4",
    bab: 4
  },
  {
    id: "jadwal-pengiring",
    jenis: "berkas",
    bentuk: "berkas",
    judul: "The Attendant's Schedule",
    gambar: "benda/jadwal-pengiring",
    ringkas: "Daftar baru yang dibacakan pada suatu pagi. Baris di pinggirnya ditulis belakangan, dengan tinta berbeda.",
    isi: "Tuan Putri memanggilnya pada suatu pagi dan membacakan daftar baru: kotak tinta diantar sebelum lonceng keempat, bukan sesudah; koridor lantai tiga tidak lagi dipakai, melainkan tangga timur; dan apabila Tuan Putri sedang berada di dewan, pengiringnya menunggu di ruangan penuh buku dan tidak berjalan ke mana pun.",
    pinggir: "Dia tetap lewat sana. Tentu saja dia tetap lewat sana.",
    tangan: "evangeline",
    bab: 5
  },
  {
    id: "selimut-kuda",
    jenis: "benda",
    bentuk: "benda",
    judul: "The Storehouse Blanket",
    gambar: "benda/selimut-kuda",
    ringkas: "Wol kasar dan tebal, ditenun rapat, dengan pinggiran yang sudah dijahit ulang entah berapa kali.",
    isi: "Ada bunyi sesuatu yang berat dilempar ke ranjang, jatuh menimpa kakinya.\n\n“Baunya kandang,” kata Tuan Putri, sebelum Liora sempat menjawab apa pun. “Jangan berterima kasih, aku tidak mencucinya.”",
    bab: 7
  },
  {
    id: "kain-garis-ganda",
    jenis: "benda",
    bentuk: "benda",
    judul: "Double-Striped Cloth",
    gambar: "benda/kain-garis-ganda",
    ringkas: "Sepotong kain yang ditemukan tersangkut di semak di utara Vren.",
    isi: "Liora mendengarnya dari Vera, yang mendengarnya dari juru tulis yang mabuk, yang seharusnya tidak bicara: sepotong kain ditemukan tersangkut di semak di utara Vren, dua puluh langkah dari tempat kedua pemburu itu mati. Kain tenun kasar. Pola garis ganda di pinggirannya.\n\nPola garis ganda adalah pola Kaum Haleth. Setiap selendang di Dunhollow punya itu.\n\n“Mereka bilang warnanya belum pudar,” kata Vera. Tangannya tidak berhenti bekerja, dan itu cara Vera menunjukkan bahwa ia sedang ketakutan. “Kain yang tersangkut di semak selama sebulan di utara Vren, hujan dua kali, dan warnanya belum pudar.”",
    bab: 11
  },
  {
    id: "surat-keempat",
    jenis: "surat",
    bentuk: "amplop",
    judul: "The Letter Written Four Times",
    gambar: "benda/surat-keempat",
    ringkas: "Surat kepada ayahnya, disusun seperti laporan pagar.",
    isi: "Yang keempat ia tulis sebagaimana ayahnya dulu menulis laporan pagar, yaitu tanpa satu pun kata yang tidak diperlukan.\n\nIa menuliskan nama tanaman akarnya. Ia menuliskan bahwa perebusannya dua kali dan penguncinya air abu. Ia menuliskan berapa lama warnanya bertahan di bawah hujan, dan ia menuliskannya dalam hari, bukan dalam musim, karena ayahnya selalu mengatakan bahwa orang yang melapor dalam musim sedang menyembunyikan sesuatu. Ia tidak menuliskan satu pun nama orang di gedung itu.\n\nDi baris terakhir ia menuliskan bahwa ia sehat dan bahwa ia tidak memerlukan apa-apa, dan kedua keterangan itu adalah satu-satunya kebohongan di dalam seluruh surat itu.",
    segel: "abu",
    bab: 11
  },
  {
    id: "penolakan-jaminan",
    jenis: "maklumat",
    bentuk: "maklumat",
    judul: "Refusal of the Surety",
    gambar: "benda/penolakan-jaminan",
    ringkas: "Dicatat Nyonya Harwen atas perintah Tuan Putri, di hadapan seluruh aula.",
    isi: "“Malam ini, pemegang tanggung jawab jaminan Perjanjian Vren menolak jaminan itu.”",
    kop: "Vaernholm, Musim Luruh, Tahun Perjanjian 10",
    bab: 12
  },
  {
    id: "gulungan-takhta",
    jenis: "surat",
    bentuk: "amplop",
    judul: "The Scroll Sealed by the Throne",
    gambar: "benda/gulungan-takhta",
    ringkas: "Tiga kalimat, tanpa nama di bagian bawahnya. Hanya segel.",
    isi: "Bahwa seorang warga Caelrath ditemukan mati di tanah netral. Bahwa Dataran Morrowyn bertanggung jawab atas keamanan tanah netral di sisi utara berdasarkan Perjanjian Vren yang telah diperbarui. Dan bahwa takhta menuntut penjelasan dari pemegang keputusan Kaum Haleth secara langsung, di tempat, dalam waktu tujuh hari.",
    segel: "mahkota",
    tangan: "juru",
    bab: 13
  },
  {
    id: "peta-utara-di-bawah",
    jenis: "potret",
    bentuk: "peta",
    judul: "The Map with North Below",
    gambar: "benda/peta-utara-di-bawah",
    ringkas: "Peta Dataran Morrowyn yang digambar juru ukur Caelrath. Balik petanya untuk melihat dataran itu dari sisi orang Morrowyn.",
    isi: "Liora membukanya di atas meja. Itu peta Dataran Morrowyn, digambar oleh juru ukur Caelrath, dengan sungai dan punggung bukit dan tujuh puluh satu tanda kecil yang masing-masing berarti satu permukiman.\n\nIa mencari cukup lama, karena peta itu digambar dengan utara di bawah, dan karena tidak ada nama yang tertulis dalam bahasa yang ia kenal.\n\nIa menemukannya akhirnya, di lekukan di sebelah kiri atas, di tempat sungai bercabang dua.",
    balik: "Di lekukan di sebelah kiri atas, di tempat sungai bercabang dua.",
    bab: 19,
    gambarPeriksa: "peta-dataran"
  },
  {
    id: "daftar-tujuh-baris",
    jenis: "catatan",
    bentuk: "catatan",
    judul: "Seven Lines",
    gambar: "benda/daftar-tujuh-baris",
    ringkas: "Daftar yang ditulis Liora sebelum tidur, tanpa niat menyimpannya.",
    isi: "Roti di ambang pintu. Huruf-huruf di ruangan penuh buku. Kendi yang pecah di dapur bawah. Peta dengan utara di bawah. Selimut dari gudang bawah. Perapian yang menyala di lorong tanpa pipa pada musim dingin keempat. Dan satu hal lagi yang ia tulis paling akhir, yaitu bahwa dalam sembilan tahun tidak ada satu orang pun di rumah itu yang pernah memukul wajahnya, padahal punggung dan tangan dan tengkuk adalah urusan lain.",
    tangan: "liora",
    bab: 19
  },
  {
    id: "sepatu-senna",
    jenis: "benda",
    bentuk: "benda",
    judul: "Double-Laced Shoes",
    gambar: "benda/sepatu-senna",
    ringkas: "Sepatu kulit kecil yang talinya diikat pada pagi harinya.",
    isi: "Itu yang dilihat orang pertama kali, dan itu yang membuat tiga orang dewasa berhenti di tempat dan tidak mau lebih dekat. Baju wol cokelat, rok tebal, dan sepatu kulit kecil yang masih terikat talinya dengan simpul ganda yang jelas dikerjakan oleh tangan orang dewasa pada pagi harinya.",
    bab: 20
  },
  {
    id: "surat-untuk-caelrath",
    jenis: "surat",
    bentuk: "amplop",
    judul: "The Eighth Letter",
    gambar: "benda/surat-untuk-caelrath",
    ringkas: "Surat Liora kepada Tuan Putri Caelrath, sesudah tujuh surat lain dibakar.",
    isi: "Kepada Tuan Putri Caelrath.\n\nKemarin malam, seorang anak kaum saya berumur delapan tahun mati di petak gembalaan empat ratus langkah dari rumahnya. Pakaiannya utuh. Abunya ada di dalam pakaian itu. Rumput mati dua lengan dan empat jari di sekeliling tubuhnya. Tidak ada setetes pun di kainnya, di tanahnya, atau di mana pun.\n\nJejak baunya berhenti di satu titik, delapan puluh langkah sebelum tempat ia ditemukan, dengan cara yang tidak pernah kami lihat sebelumnya.\n\nIni kematian pertama di kaum saya dengan cara itu. Saya tidak tahu apakah ini yang pertama di seluruh Dataran Morrowyn, dan saya sedang mencari tahu.\n\nYang Anda cari tidak memihak kaum Anda atau kaum saya.\n\nSaya menawarkan hal-hal berikut. Lintas tanpa batas jumlah untuk orang Anda di seluruh wilayah saya selama urusan ini berlangsung. Dua saksi yang Anda minta dalam perundingan pertama, untuk Anda tanyai, dengan syarat saya hadir di ruangan yang sama. Seluruh catatan kematian kaum saya selama empat bulan terakhir, termasuk yang saya anggap bukan bagian dari ini.\n\nSaya meminta dua hal. Pertama, seluruh daftar Anda, dengan tanggal dan tempat, bukan ringkasannya. Kedua, nama hal yang Anda cari, apabila Anda sudah memilikinya.\n\nSaya tahu Anda sudah menghukum seseorang bulan lalu. Saya juga tahu orang mati lagi empat hari sesudahnya.\n\nTempat dan waktu terserah Anda. Saya akan datang ke mana pun, termasuk ke dalam tembok Anda.\n\nLiora Haleth, pemegang keputusan Kaum Haleth.",
    segel: "haleth",
    tangan: "liora",
    bab: 20
  },
  {
    id: "kapur-gosok",
    jenis: "benda",
    bentuk: "benda",
    judul: "Five Balls of Polishing Chalk",
    gambar: "benda/kapur-gosok",
    ringkas: "Bubuk abu-abu kehijauan untuk menggosok perak, dibungkus dalam saputangan.",
    isi: "Bubuk abu-abu kehijauan untuk menggosok perak, digali dari satu tambang di punggung bukit di belakang Vaernholm, dan diayak tiga kali sebelum dipakai karena butiran kasar akan menggores pinggan.\n\nAda sedikit sekali. Mungkin empat atau lima butir, menempel di cekungan dangkal di permukaan batu, dengan warna abu-abu yang sedikit lebih hijau daripada batunya sendiri. Orang biasa tidak akan pernah menemukannya. Anjing tidak akan menemukannya. Delapan orang kaumnya yang berubah bentuk malam itu berdiri di jarak sepuluh langkah dari batu itu dan tidak satu pun dari mereka pernah mencium kapur gosok Vaernholm seumur hidup mereka, jadi bagi mereka benda itu hanyalah satu lapisan lagi di antara lapisan-lapisan lain yang tidak berarti apa-apa.\n\nIa mengeluarkan saputangannya, membasahi ujungnya dengan ludah, dan mengangkat butiran-butiran itu satu per satu dengan ujung kain, dan membungkusnya, dan menyimpannya di dalam sakunya.",
    bab: 21
  },
  {
    id: "balasan-caelrath",
    jenis: "surat",
    bentuk: "amplop",
    judul: "The Reply from Vaernholm",
    gambar: "benda/balasan-caelrath",
    ringkas: "Jawaban pendek, ditulis dengan tangan yang Liora kenali.",
    isi: "Empat belas hari dari sekarang. Vaernholm, bukan perbatasan, karena yang perlu Anda lihat tidak bisa dipindahkan. Bawa dua orang. Perjanjian Vren pasal keenam berlaku untuk Anda sepanjang Anda berada di dalam tembok, dan saya menuliskannya di sini supaya Anda bisa menunjukkan kertas ini kepada dewan Anda.\n\nDaftar yang Anda minta ada bersama surat ini. Tiga puluh satu nama sekarang.\n\nSaya belum punya nama untuk hal yang kita cari. Siapa pun yang mengatakan sudah punya, sedang berbohong kepada Anda.",
    segel: "mahkota",
    tangan: "evangeline",
    bab: 21
  },
  {
    id: "goresan-plester",
    jenis: "potret",
    bentuk: "potret",
    judul: "Scratches in the Plaster",
    gambar: "benda/goresan-plester",
    ringkas: "Hitungan hari yang dibuat dengan paku, pada ketinggian dada seorang anak.",
    isi: "Dan di dinding seberang jendela, pada ketinggian dada anak berumur sebelas tahun, masih ada goresan-goresan kecil di plester yang dulu ia buat dengan paku untuk menghitung hari, sebelum ia berhenti menghitung di hari ketiga ratus dua puluh karena menghitung membuatnya lebih buruk.",
    balik: "Tidak ada yang menutupnya dengan cat.",
    bab: 22
  },
  {
    id: "maklumat-sebutan",
    jenis: "maklumat",
    bentuk: "maklumat",
    judul: "The Order of Address",
    gambar: "benda/maklumat-sebutan",
    ringkas: "Dibacakan sekali lagi di dapur pada lonceng pertama.",
    isi: "“Atas perintah Tuan Putri Caelrath. Tamu dari Dataran Morrowyn disebut dengan sebutan pemegang keputusan oleh seluruh isi istana ini, tanpa kecuali. Siapa pun yang memakai sebutan lain untuknya dikeluarkan dari Vaernholm pada hari itu juga, tanpa surat jalan dan tanpa upah bulan berjalan.”",
    kop: "Vaernholm, Musim Luruh, Tahun Perjanjian 109",
    bab: 23
  },
  {
    id: "lukisan-veyra",
    jenis: "potret",
    bentuk: "potret",
    judul: "The Last Painting in the Gallery",
    gambar: "benda/lukisan-veyra",
    ringkas: "Lukisan terakhir dari tujuh generasi Wangsa Veyra.",
    isi: "Galeri itu panjang, tiga puluh langkah, dengan jendela tinggi di satu sisi dan lukisan di sisi lain. Lukisan-lukisan itu lukisan Wangsa Veyra, tujuh generasi, dan yang terakhir di deretan adalah lukisan seorang laki-laki berambut terang yang berdiri dengan satu tangan di atas bahu seorang anak perempuan berumur sekitar enam tahun.\n\nLiora belum pernah melihat lukisan itu selama sembilan tahun ia tinggal di gedung itu, karena pelayan tidak masuk ke galeri lantai dua.",
    balik: "Galeri Lantai Dua, Istana Vaernholm. Pelayan tidak masuk ke sini.",
    bab: 25
  },
  {
    id: "surat-untuk-oren",
    jenis: "surat",
    bentuk: "amplop",
    judul: "Letter to Oren Vance",
    gambar: "benda/surat-untuk-oren",
    ringkas: "Ditulis untuk kertas yang akan melewati tujuh penyeberangan.",
    isi: "Mereka sudah dua kali menghukum mati orang untuk hal ini. Dua-duanya memakai bukti yang disusun oleh tangan yang sama. Saya belum tahu tangan siapa. Saya tahu tangan itu ada di dalam gedung ini.",
    segel: "haleth",
    tangan: "liora",
    bab: 27
  },
  {
    id: "surat-oren",
    jenis: "surat",
    bentuk: "amplop",
    judul: "Three Terms and One Sentence",
    gambar: "benda/surat-oren",
    ringkas: "Surat Oren Vance, dengan tulisan tangan yang terlalu besar untuk kertas sekecil itu.",
    isi: "Dewan kaumnya memberinya dua bulan tambahan, dengan tiga syarat yang ditulis Oren dengan tulisan tangannya yang terlalu besar untuk kertas sekecil itu. Liora harus mengirim kabar setiap dua belas hari. Liora tidak boleh menandatangani apa pun atas nama Morrowyn. Dan apabila ada satu lagi orang Morrowyn yang mati, Liora harus pulang pada hari itu juga, tanpa menunggu izin siapa pun.\n\nKalau gedung itu sudah mulai terasa seperti rumah, pulanglah lebih cepat.",
    segel: "haleth",
    tangan: "oren",
    bab: 28
  },
  {
    id: "catatan-jeda",
    jenis: "catatan",
    bentuk: "catatan",
    judul: "A Page on the Pause",
    gambar: "benda/catatan-jeda",
    ringkas: "Kesimpulan yang ditulis Liora sesederhana mungkin supaya ia tidak bisa menipu dirinya sendiri.",
    isi: "Yang melakukannya berhenti setiap kali ada orang lain yang disalahkan, dan berhenti selama waktu yang diperlukan supaya tuduhan itu melekat. Lalu ia mulai lagi.\n\nBerarti jeda ini akan berakhir.",
    tangan: "liora",
    bab: 28
  },
  {
    id: "catatan-lengan",
    jenis: "catatan",
    bentuk: "catatan",
    judul: "A Page on the Arm",
    gambar: "benda/catatan-lengan",
    ringkas: "Dua baris di bawah satu nama.",
    isi: "Lengannya bersih, kecuali satu luka yang saya buat sendiri. Diperlihatkan sendiri, tanpa diminta, sebelum siapa pun sempat memintanya.\n\nOrang yang menunjukkan lengannya lebih dulu adalah orang yang sudah memastikan tidak ada yang perlu ditunjukkan.",
    tangan: "liora",
    bab: 29
  },
  {
    id: "berkas-orang-hilang",
    jenis: "berkas",
    bentuk: "berkas",
    judul: "Missing Persons File",
    gambar: "benda/berkas-orang-hilang",
    ringkas: "Ditulis dengan tinta yang sudah berubah cokelat.",
    isi: "Tuan Casimir Dren. Wilayah Batu Pucat. Hilang pada malam keempat Musim Tunas, Tahun Perjanjian 5. Tidak ditemukan. Wilayah diserahkan kepada saudara perempuannya pada Tahun Perjanjian 7.",
    tangan: "juru",
    bab: 30
  },
  {
    id: "kertas-peti",
    jenis: "berkas",
    bentuk: "berkas",
    judul: "The Paper Beside the Chest",
    gambar: "benda/kertas-peti",
    ringkas: "Peti keempat dari kiri, di baris keempat.",
    isi: "Casimir Dren. Batu Pucat. Malam kedelapan puluh enam Musim Kelam, Tahun Perjanjian 4.",
    tangan: "evangeline",
    bab: 30
  },
  {
    id: "catatan-tanggal",
    jenis: "catatan",
    bentuk: "catatan",
    judul: "A Page on the Date",
    gambar: "benda/catatan-tanggal",
    ringkas: "Ditulis di lantai batu, dengan tangan yang tidak sepenuhnya diam.",
    isi: "Yang melakukan ini merencanakan siapa yang mati, berapa lama sebelumnya, dan sudah melakukannya sejak sebelum saya datang ke gedung ini.\n\nPada malam kedelapan puluh enam Musim Kelam, Tahun Perjanjian 4, Evangeline Veyra berumur sebelas tahun.",
    tangan: "liora",
    bab: 30
  },
  {
    id: "kabar-dua-belas-hari",
    jenis: "surat",
    bentuk: "amplop",
    judul: "The Twelve-Day Report",
    gambar: "benda/kabar-dua-belas-hari",
    ringkas: "Kabar untuk Oren Vance pada malam sebelum berangkat.",
    isi: "Ada saksi. Dia hidup, dia ingat, dan dia bersedia berdiri di depan mereka. Kalau saya tidak mengirim kabar berikutnya dalam dua belas hari, jangan kirim siapa pun. Tutup saja perbatasan.",
    segel: "haleth",
    tangan: "liora",
    bab: 31
  },
  {
    id: "guci-minyak",
    jenis: "benda",
    bentuk: "benda",
    judul: "Clay Jar",
    gambar: "benda/guci-minyak",
    ringkas: "Salah satu dari empat guci yang dibawa dengan sangat hati-hati ke Celah Batu Kembar.",
    isi: "Mereka memakai pakaian biasa, tanpa lambang. Mereka memakai busur silang, tombak pendek, dan empat guci tanah liat yang dibawa dengan sangat hati-hati.\n\nMinyak lampu tanah hitam menyala dengan warna yang tidak seperti minyak lain, dan membakar lebih lama, dan menempel.",
    bab: 32
  },
  {
    id: "perintah-raja",
    jenis: "berkas",
    bentuk: "berkas",
    judul: "The Letter from the King's Small Room",
    gambar: "benda/perintah-raja",
    ringkas: "Suratnya sudah lama habis terbakar. Yang tersisa hanya ingatan orang yang menyalinnya dua kali.",
    isi: "Agar sandera perdamaian dari Dataran Morrowyn dihabisi di dalam tembok sebelum fajar, dan agar kematiannya dicatat sebagai demam musim luruh, dan agar tubuhnya dikembalikan ke Morrowyn dalam peti tertutup.",
    tangan: "juru",
    hangus: true,
    bab: 33
  },
  {
    id: "cangkir-tembaga",
    jenis: "benda",
    bentuk: "benda",
    judul: "The Copper Cup of Vaernholm",
    gambar: "benda/cangkir-tembaga",
    ringkas: "Satu dari seribu dua ratus cangkir.",
    isi: "Cangkir Vaernholm terbuat dari tembaga, dan tembaga menghitam kalau tidak digosok, dan di gedung itu ada satu pekerjaan yang sudah dikerjakan dengan cara yang sama persis selama empat ratus tahun, yaitu menggosok seribu dua ratus cangkir tembaga dengan kapur gosok dari gudang dapur bawah pada pagi hari sebelum jamuan.",
    bab: 34
  },
  {
    id: "peti-dan-botol",
    jenis: "benda",
    bentuk: "benda",
    judul: "Wooden Chest and Clay Bottle",
    gambar: "benda/peti-dan-botol",
    ringkas: "Dua benda yang dibawakan Kell Maret tanpa bertanya untuk apa.",
    isi: "Yang pertama botol tanah liat kecil bertutup gabus, dari jenis yang dipakai perempuan tua bernama Maret untuk menyimpan rebusan akar.\n\nYang kedua peti kayu biasa yang isinya sudah dikosongkan.\n\nLalu ia mengumpulkan abu dari jalan tanah tersebut dengan kedua telapak tangannya, dari tanah dan dari sela batu dan dari lipatan pakaian yang tertinggal di sana, sebanyak yang bisa dikumpulkan, dan memasukkannya ke dalam peti kayu itu.",
    bab: 41
  },
  {
    id: "surat-keenam",
    jenis: "surat",
    bentuk: "amplop",
    judul: "The Sixth Letter",
    gambar: "benda/surat-keenam",
    ringkas: "Pada lipatan luarnya hanya ada satu baris: Untuk dibaca sesudahnya.",
    isi: "Evangeline Veyra menulis bahwa peti kayu sebaiknya tidak dibuka terlalu sering karena abu beterbangan. Bahwa botol tanah liat lebih baik daripada botol kaca karena kaca memanaskan isinya di bawah matahari. Bahwa orang Morrowyn menyimpan abu orang luar sampai ada yang mengambilnya, dan karena tidak akan ada yang datang mengambilnya, Liora tidak perlu merasa berutang kepada siapa pun soal itu. Bahwa pagar petak atas tidak rusak, dan bahwa sumurnya harus diperiksa setiap musim.\n\nSelimut itu saya pakai sampai malam terakhir. Jangan berterima kasih.",
    segel: "abu",
    tangan: "evangeline",
    luar: "Untuk dibaca sesudahnya.",
    bab: 42
  }
];
