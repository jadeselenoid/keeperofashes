/* ============================================================
   ISI NOVEL
   Setiap { ... } adalah satu bab. Cara mengubahnya ada di README.md.

   Di dalam `teks`:
   - pisahkan paragraf dengan satu baris kosong
   - *miring* untuk kata yang dimiringkan, ### untuk subjudul
   - [[kertas:jenis tangan segel]] ... [[/kertas]] menaruh tulisan di atas bendanya, misalnya
     [[kertas:catatan liora]]Isi catatannya.[[/kertas]]. Boleh di tengah paragraf, boleh juga
     mengapit beberapa paragraf (penandanya di baris sendiri).
     jenis  : catatan, surat, berkas, gulungan, maklumat, lipatan, plakat
     tangan : liora, evangeline, oren, juru        segel (boleh kosong): mahkota, haleth
   - [[bukti:id]]    membuka benda dari data/evidence.js
   - [[tokoh:id]]    membuka tokoh dari data/characters.js, taruh di tempat pembaca bertemu dia
   - [[lokasi:id]]   membuka tempat dari data/locations.js (hanya dipakai kalau kunciTempat di config.js true)
   - [[gambar:nama]] memasang assets/images/nama.webp di antara paragraf
   ============================================================ */
window.KOA_CHAPTERS = [
  {
    id: 0,
    label: "Prologue",
    judul: "Prologue",
    waktu: "Malam yang tidak dicatat dalam penanggalan mana pun",
    tempat: "sebuah rumah yang tidak disebutkan letaknya",
    sudut: "Ash kept by someone who will not give her name",
    gambar: "kamar",
    sisi: "morrowyn",
    cuaca: "debu",
    musik: "bara",
    latar: "angin",
    teks: String.raw`
Rumah itu bangun dari bawah ke atas.

Mula-mula dapur, karena api harus dinyalakan sebelum yang lain, lalu pekarangan, lalu kandang, lalu koridor lantai bawah tempat orang-orang berpapasan sambil membawa benda. Lantai atas bangun paling akhir, dan pada pagi mana pun hanya ada satu orang yang naik ke sana sebelum matahari sepenuhnya keluar.

Ia menaiki tangga itu dengan cara yang sudah lama tidak ditanyakan siapa pun, yaitu satu anak tangga setiap kali, dengan tangan kanan di dinding, dan dengan jeda kecil yang selalu jatuh pada anak tangga yang sama. Ada tongkat yang disandarkan di bawah, dan ada yang pernah mengusulkan agar dibuatkan pegangan kayu di sepanjang tangga itu.

Usul itu ditolak dengan alasan bahwa pegangan kayu akan membuat tangganya sempit.

Alasan sebenarnya tidak pernah disebutkan kepada siapa pun, dan alasan sebenarnya adalah bahwa orang yang dulu tinggal di kamar ujung koridor itu pernah menyebut pegangan tangga sebagai perabot untuk orang yang menyerah.

Di ujung koridor, di sebelah kanan, ada pintu yang catnya lebih tua daripada pintu-pintu lain di lantai itu.

Di gagangnya tidak ada debu.

Kunci itu diputar dua kali, seperti selalu.

Pintunya berat dan bagian bawahnya menggesek lantai papan, menimbulkan bunyi yang sama setiap kali, bunyi yang sudah lama tidak mengganggu siapa pun di rumah itu. Udara di dalam kamar lebih dingin daripada di koridor. Selalu begitu, meskipun jendelanya hanya satu dan menghadap timur, dan meskipun musim di luar sudah berganti tiga kali sejak terakhir ada yang bertanya mengapa kamar itu tidak dipakai.

Ia masuk tanpa menyalakan lampu. Tidak perlu. Enam langkah ke jendela, satu langkah ke kiri untuk menghindari kaki meja yang menjorok, lalu kait jendela yang harus diangkat sedikit sebelum didorong karena kayunya memuai sejak dua musim lalu. Semua itu sudah menjadi urusan tubuh, bukan urusan ingatan.

Jendela terbuka. Angin pagi masuk, membawa bau tanah basah dan asap dari dapur di ujung pekarangan. Di bawah sana seseorang sedang memukul-mukul panci, dan ada anak-anak yang berteriak soal giliran mengambil air. Suara-suara itu naik ke kamar, singgah sebentar, lalu kehilangan tempat dan menghilang lagi.

Ia berdiri di jendela lebih lama daripada yang diperlukan.

Lalu ia berbalik dan mulai mengerjakan apa yang memang ia datang untuk kerjakan.

Vas di meja kecil berisi air yang sudah dua hari. Ia menuangkannya ke pot di sudut, mengelap bibir vas dengan ujung kain yang ia bawa, dan mengisinya kembali dari kendi. Bunga di dalamnya tidak diganti. Bunga itu sudah lama kering dan sebagian kelopaknya rontok ke meja, tetapi ia tetap memberi airnya, dan kalau ada yang bertanya mengapa, ia barangkali akan menjawab bahwa vas memang untuk diisi.

Seprai ditarik pada keempat sudutnya meskipun tidak ada yang kusut. Bantal ditepuk dua kali. Debu di kepala ranjang diusap dengan punggung tangan, lalu diusap sekali lagi dengan kain. Pekerjaan itu memakan waktu kurang dari sepuluh menit dan ia melakukannya dengan kecermatan orang yang mengerjakan hal penting, bukan dengan kemalasan orang yang mengerjakan kebiasaan.

Lemari di sudut dibuka juga, walaupun tidak ada yang perlu dikerjakan di dalamnya.

Isinya tiga potong pakaian. Tidak satu pun dijahit untuk orang yang pernah tidur di kamar ini. Semuanya pemberian, dan semuanya pernah dikeluhkan dengan sungguh-sungguh: yang satu terlalu kasar, yang satu baunya seperti kandang, yang satu lagi warnanya disebut warna bubur. Ketiganya tetap dipakai sampai akhir, dan itu tidak pernah diakui sebagai kekalahan oleh siapa pun di rumah ini.

Di rak atas ada sisir kayu dengan dua gigi patah. Beberapa helai rambut masih tersangkut di sana, dan itu satu-satunya benda di kamar ini yang tidak pernah ia bersihkan.

[[bukti:sisir-kayu]]

Ia menutup lemari dan memeriksa bingkai jendela.

Di kayu bagian bawah ada goresan-goresan kecil, lima baris, dibuat oleh ujung kuku yang keras kepala. Dulu ada yang suka duduk di sana sampai pagi dengan alasan bahwa kasur di rumah ini membuat punggungnya sakit, dan bahwa udara di dalam kamar berbau anjing, dan bahwa satu-satunya tempat yang layak di seluruh bangunan ini adalah ambang jendela.

Goresan itu dulu membuatnya marah. Ia pernah berteriak soal kayu yang baru diganti, dan jawabannya waktu itu hanya satu kalimat pendek tentang siapa yang sebenarnya merusak siapa.

Sekarang goresan itu diusapnya dengan ibu jari, setiap pagi, seperti orang memeriksa apakah tulisan di batu nisan masih terbaca.

Di dinding sebelah utara, kira-kira setinggi bahu, ada tiga baris takik kecil pada papan.

Takik itu bukan hiasan dan bukan kerusakan. Jaraknya teratur, dibuat dengan pisau dapur, dan ketinggiannya naik dari kiri ke kanan.

Di rumah ini, orang mengukur tinggi anak-anak di tiang dapur, bukan di kamar tidur, dan takik di tiang dapur itu ada belasan baris dari belasan anak selama bertahun-tahun.

Tiga baris di dinding kamar ini dibuat oleh orang dewasa, pada tiga musim yang berbeda, dan diukur untuk seseorang yang pada saat itu bersikeras bahwa dirinya tidak bertambah tinggi sama sekali dan bahwa seluruh urusan itu bodoh.

Baris yang paling kanan berhenti di suatu tempat yang jauh lebih rendah daripada bahu orang yang pagi itu berdiri di depannya.

Di meja, di sebelah vas, ada botol kecil.

Tingginya tidak sampai sejengkal. Kacanya tebal dan hijau di bagian dasar, jenis kaca murah yang dulu dipakai untuk menyimpan minyak, dan mulutnya ditutup sumbat lilin yang sudah diganti beberapa kali. Yang di dalamnya berwarna merah gelap. Tidak menghitam, tidak mengering, tidak memisah menjadi endapan dan cairan seperti seharusnya. Pada hari-hari tertentu, kalau cahaya datang dari arah yang tepat, warnanya terlihat seperti baru dituang kemarin.

[[bukti:botol-merah]]

Debu di sekitar botol itu bercerita lain. Debu selalu lebih jujur daripada benda yang ia tumpangi.

Ia tidak menyentuh botol itu. Tangannya sempat berhenti di dekatnya, cukup lama untuk disebut berhenti, lalu meneruskan pekerjaan ke sisi ranjang yang lain.

Di kaki ranjang ada selimut.

Selimut itu jelas tidak berasal dari rumah ini. Wolnya kasar dan ditenun rapat dengan cara yang sudah tidak dipakai orang sekarang, warnanya entah kelabu, entah cokelat, dan pinggirannya sudah dijahit ulang paling sedikit tiga kali dengan benang yang tidak pernah betul-betul cocok. Ada bagian di tengah yang menipis sampai hampir tembus pandang. Siapa pun yang punya mata akan menyebutnya kain lap.

Selimut itu dilipat rapi, dan letaknya persis di tempat yang sama seperti kemarin, dan seperti tahun lalu.

Selimut itu tidak pernah dicuci.

Di rumah itu ada ruang cuci, dan di ruang cuci ada sabun yang dibuat dari lemak kambing dan abu, dan ada dua orang yang pekerjaannya mencuci seluruh kain penghuni rumah itu setiap pekan. Keduanya sudah diberi tahu sejak hari pertama mereka bekerja bahwa kain di kaki ranjang kamar ujung koridor lantai atas tidak termasuk ke dalam pekerjaan mereka, dan keduanya tidak pernah bertanya mengapa.

Empat kali setahun, selalu pada hari yang sama dalam tiap musim, jendela kamar dibiarkan terbuka sampai menjelang gelap, dan kain itu dibuka lipatannya di atas ranjang oleh orang yang memegang kuncinya, diangin-anginkan, lalu dilipat dua lagi di tempatnya.

Bau kandangnya sudah lama habis, dan yang tinggal hanya bau wol tua dan debu dan kayu. Tetap saja tidak ada yang boleh mencucinya.

Ia duduk di sisi ranjang.

Kasurnya tidak banyak melesak. Dari luar, dari koridor, orang yang lewat mungkin hanya mendengar bunyi papan dan mengira ada yang sedang membereskan perabot. Rumah itu sudah terbiasa. Orang-orang di dalamnya sudah lama berhenti bertanya. Pertanyaan pertama dulu dijawab dengan cara yang membuat mereka tidak ingin bertanya untuk kedua kali.

Tangannya diletakkan di lutut. Punggungnya tegak. Ia tidak berbicara kepada kamar itu, tidak kepada ranjang, tidak kepada botol di meja. Ia pernah melakukannya, dulu, pada tahun-tahun pertama, dan ia berhenti karena mendengar suaranya sendiri di ruangan sekosong itu ternyata lebih buruk daripada diam.

Di luar, anak-anak di pekarangan sudah selesai bertengkar soal air. Seseorang memanggil nama yang bukan namanya. Matahari naik cukup tinggi untuk membuat persegi cahaya di lantai bergeser dari papan kelima ke papan keenam, dan ia memperhatikan pergeseran itu sampai habis, karena ia memang selalu memperhatikannya sampai habis.

Lalu ia bangkit.

Jendela ditutup. Kaitnya diangkat sedikit, didorong, dan jatuh ke tempatnya dengan bunyi kecil. Kain lap dilipat dan disampirkan di sandaran kursi. Ia berdiri sebentar di tengah ruangan, memeriksa sekali lagi dengan pandangan, dengan kecurigaan orang yang hendak meninggalkan rumah untuk perjalanan jauh dan ingin memastikan tidak ada bara yang tertinggal.

[[gambar:jalan-utara]]

Meja: beres. Vas: berisi. Seprai: rata. Selimut: di kaki ranjang, dilipat, di tempatnya.

Botol itu masih merah.

Begitu pula kemarin, dan kemarin dulu, dan setiap pagi sebelum itu sejauh yang masih sanggup dihitung siapa pun di rumah itu.

Ia keluar dan menutup pintu, lalu memutar kunci dua kali seperti selalu, dan menyimpannya di tempat yang sama di balik pintu koridor. Kuncinya sebetulnya tidak ada gunanya. Tidak ada seorang pun di rumah itu yang berniat masuk, dan yang di dalam tidak akan keluar.

Di koridor, seseorang sudah menunggu.

Orang itu berdiri agak jauh dari pintu, dengan jarak yang sudah menjadi kesepakatan tak tertulis di rumah ini, dan menunggu sampai kunci selesai disimpan sebelum berbicara.

“Rumah ini penuh,” katanya.

“Aku tahu.”

“Keluarga dari dusun bawah datang kemarin. Tujuh orang. Mereka tidur di gudang.”

“Aku sudah bilang gudang diberi atap baru sebelum hujan besar.”

“Atapnya sudah. Yang kurang bukan atap.” Orang itu diam sebentar. “Ada satu kamar di lantai ini yang tidak dipakai siapa-siapa.”

Tidak ada jawaban. Papan di bawah kaki mereka berbunyi ketika salah satu dari mereka memindahkan berat badan.

“Aku tidak meminta kamarnya dibongkar,” kata orang itu, lebih hati-hati sekarang. “Barang-barangnya bisa dipindahkan ke peti. Semuanya. Aku sendiri yang akan mengangkatnya, dan tidak akan kubiarkan ada yang hilang.”

“Tidak.”

“Hanya untuk musim ini.”

“Tidak.”

Orang itu menarik napas dengan cara orang yang sudah menyiapkan kalimat berikutnya sejak kemarin malam, lalu memutuskan untuk tidak memakainya. Ia pernah memakai kalimat itu dua tahun lalu, dan hasilnya tidak baik untuk siapa pun.

“Baik,” katanya. “Yang tujuh orang itu kutempatkan di rumah sebelah, berarti.”

“Taruh di rumahku yang satunya. Yang dekat sungai.”

“Itu rumahmu.”

“Aku tidak tidur di sana.”

“Kau juga tidak tidur di sini,” kata orang itu, dan begitu kalimat itu keluar, ia langsung tahu bahwa ia sudah melewati batas, dan ia menunduk sedikit tanpa meminta maaf, karena meminta maaf akan membuatnya jadi lebih besar daripada yang perlu.

Mereka berjalan bersama ke tangga.

Hari itu berjalan seperti hari-hari lain. Ada dua perkara yang harus diputuskan sebelum tengah hari, dan keduanya tentang tanah. Yang pertama soal pagar yang digeser tiga langkah oleh seseorang yang mengira tidak ada yang akan mengukur. Yang kedua soal dua keluarga yang sudah bertengkar sejak sebelum salah satu dari mereka lahir, dan yang sebenarnya tidak memperebutkan apa pun lagi selain hak untuk terus bertengkar.

Ia mendengarkan keduanya sampai selesai. Ia tidak memotong, tidak menaikkan suara, dan tidak membiarkan satu pihak berbicara dua kali sebelum pihak lain berbicara sekali. Lalu ia memutuskan, dan kedua pihak pergi dengan setengah puas, yang menurut pengalamannya adalah satu-satunya tanda bahwa keputusannya benar.

Keputusannya untuk perkara pertama diberikan dalam empat kalimat, dan keempatnya mengenai pagar, bukan mengenai siapa yang benar.

Pagar itu dipindahkan sembilan tahun yang lalu, oleh orang yang sekarang sudah mati, tanpa dicatat siapa pun. Kedua belah pihak sama-sama mengerjakan tanah itu selama sembilan tahun. Maka batasnya dikembalikan ke tempat yang tercatat di arsip, dan hasil panen tahun ini dibagi dua, dan siapa pun yang memindahkan pagar lain kali tanpa mencatatnya akan membayar pemindahan itu dengan kayunya sendiri.

Tidak ada yang membantah. Salah satu dari keduanya kelihatan hendak membantah, lalu memikirkan ulang kalimat terakhir itu, lalu tidak jadi.

Perkara kedua memakan waktu lebih panjang, karena perkara kedua melibatkan sumur, dan di rumah itu sumur selalu lebih sulit daripada tanah.

Sumur itu digali oleh satu keluarga di atas tanah yang dipakai bersama oleh tiga keluarga, dan selama dua musim tidak ada yang mempermasalahkannya, dan pada musim ketiga ada yang memasang penutup berkunci.

Keputusannya untuk perkara tersebut hanya dua kalimat, dan kedua kalimat itu diucapkan dengan nada yang sama sekali tidak naik.

Penutupnya dibuka hari itu juga. Dan keluarga yang menggalinya dibebaskan dari giliran kerja pagar selama satu musim, karena menggali sumur adalah pekerjaan, dan pekerjaan dibayar dengan pekerjaan, bukan dengan hak memiliki air.

Sesudah itu ada urusan kayu, urusan jatah garam, dan seorang pemuda yang datang untuk minta izin menikah dan terlalu gugup untuk menyebutkan nama calonnya.

Pemuda itu akhirnya menyebutkan namanya pada percobaan ketiga, dan ketika namanya keluar, ia langsung menambahkan bahwa keluarganya sudah setuju, bahwa rumahnya sudah ada, dan bahwa ia sudah menyiapkan kayu untuk dua musim.

“Kau menyiapkan kayu untuk dua musim?”

“Sudah, Nyonya.”

“Di mana?”

“Di belakang rumah, ditumpuk dan ditutup terpal.”

“Ditumpuk setinggi apa?”

Pemuda itu menunjukkan ketinggian dengan tangannya, dan ketinggian itu adalah ketinggian yang akan jatuh menimpa seseorang dalam waktu kurang dari satu musim.

“Bongkar dan tumpuk ulang,” katanya. “Setengahnya saja, dua tumpukan, saling menyilang di ujung. Kalau tumpukan itu roboh ke arah pintu dapur dan ada yang di sana, aku yang harus mengurus akibatnya, dan aku sedang tidak ingin mengurus akibat apa pun.”

“Baik, Nyonya. Jadi—”

“Jadi kau boleh menikah. Tumpukannya tetap dibongkar.”

Pemuda itu pergi dengan wajah orang yang baru saja diberi dua hal sekaligus dan belum sempat memutuskan mana yang lebih penting.

Sesudah dia, ada perempuan yang datang membawa anak demam, bukan untuk minta obat melainkan untuk minta izin tidak ikut kerja pagar selama tiga hari.

Izin itu diberikan tanpa pertanyaan, dan sesudah perempuan itu pergi, ada yang disuruh mengantarkan kendi air panas ke rumahnya sore itu juga, dan orang yang disuruh tidak diberi tahu alasannya.

Semua orang di rumah itu memanggilnya dengan sebutan yang sama, sebutan yang diberikan kepada orang yang memutuskan, dan tidak ada seorang pun yang masih ingat kapan terakhir kali ada yang memanggilnya dengan namanya sendiri.

Menjelang sore, seorang anak menemukannya di beranda.

Anak itu umur lima atau enam tahun, dan belum cukup lama hidup untuk mempelajari daftar hal yang tidak boleh ditanyakan.

“Kenapa kamar di atas dikunci?”

Beberapa orang dewasa di dekat situ berhenti mengerjakan apa yang sedang mereka kerjakan. Seseorang memanggil nama anak itu dengan nada memperingatkan. Anak itu tidak menoleh, karena pertanyaannya belum dijawab dan ia tidak punya urusan dengan orang dewasa yang lain.

“Karena ada yang menitipkan sesuatu di sana.”

“Siapa?”

“Orang yang tidak suka pertanyaan.”

Anak itu memikirkannya dengan serius, dengan dahi berkerut, seperti orang memikirkan teka-teki dan bukan jawaban.

“Kapan dia ambil?”

Ada jeda yang agak panjang di beranda itu. Angin sore bergerak, dan di bawah sana seseorang mulai memanggil anak-anak untuk mandi.

“Entah.”

“Kalau dia tidak ambil-ambil?”

“Kalau dia tidak ambil-ambil, aku yang menyimpannya.”

“Kenapa kamu yang simpan?”

“Karena tidak ada orang lain yang mau.”

“Kenapa tidak ada yang mau?”

“Karena menyimpan barang orang lain itu pekerjaan,” katanya, “dan pekerjaan yang tidak ada selesainya biasanya tidak laku.”

Anak itu puas dengan jawaban yang sebetulnya tidak menjawab apa-apa, lalu berlari ke bawah karena ada yang lebih penting daripada kamar terkunci, yaitu giliran air panas.

Orang-orang dewasa di beranda kembali ke pekerjaan mereka, dan tidak ada satu pun yang mengangkat wajah.

Sepanjang koridor, langkahnya terdengar seperti langkah orang yang punya pekerjaan lain menunggu, dan memang begitu. Ada hal-hal yang harus diurus hari ini, dan besok, dan pada hari-hari sesudahnya. Ia mengurus semuanya dengan baik. Orang-orang bahkan memujinya untuk itu.

Hanya saja, besok pagi pintu itu akan dibuka lagi.

Karena menunggu bukan sesuatu yang ia pilih setiap pagi. Pilihan itu sudah dibuat sekali, bertahun-tahun yang lalu, pada satu malam ketika seseorang menitipkan sesuatu ke telapak tangannya dan tidak sempat mengatakan sampai kapan.
`
  },
  {
    id: 1,
    label: "Chapter 1",
    judul: "Anak yang Dititipkan",
    waktu: "Hari ketiga Musim Luruh, Tahun Perjanjian 1",
    tempat: "Dunhollow, Dataran Morrowyn, sampai Istana Vaernholm",
    sudut: "Ash kept by Liora",
    gambar: "batu-batas",
    sisi: "morrowyn",
    cuaca: "kabut",
    musik: "dataran",
    latar: "angin",
    teks: String.raw`
Mereka memberinya mantel baru pada pagi keberangkatan, dan itulah yang membuat Liora tahu bahwa ia tidak akan pulang.

[[tokoh:liora]]

Mantel itu terlalu bagus. Kain luarnya rapat, jahitannya kecil-kecil, dan di bagian dalamnya ada lapisan bulu yang tidak pernah ia punya seumur hidupnya. Di desa, pakaian anak-anak diwariskan dari kakak ke adik sampai habis. Kalau seorang anak diberi sesuatu yang baru, itu berarti ada yang ingin anak itu kelihatan pantas di depan orang asing.

Ibunya memakaikan mantel itu dalam diam, lalu merapikan kerahnya terlalu lama.

“Jangan dibuka di jalan,” kata ibunya. “Dingin.”

“Aku tidak pernah kedinginan.”

“Nanti kau kedinginan.”

Liora hendak membantah lagi, tetapi tangan ibunya masih di kerahnya dan tangan itu gemetar sedikit, dan Liora memutuskan untuk tidak mengatakan apa-apa. Ia baru sepuluh tahun, tetapi ia sudah cukup lama hidup di rumah yang sempit untuk tahu bahwa ada saat-saat ketika orang dewasa tidak sedang berbicara tentang cuaca.

Di luar, kaumnya sudah berkumpul di pelataran. Bukan semuanya, hanya yang dituakan dan yang dianggap perlu. Mereka berdiri dalam dua barisan yang tidak rapi, dan ketika Liora keluar, tidak ada yang bertepuk, tidak ada yang menangis, dan tidak ada yang berpura-pura bahwa ini adalah hari baik. Beberapa dari mereka menunduk. Satu orang, seorang lelaki tua yang dulu mengajarinya memasang jerat, menatapnya cukup lama, lalu memalingkan muka seolah-olah ada urusan penting di pagar.

Ayahnya menunggu di ujung pelataran bersama kuda-kuda. Garrick Haleth, yang di Dunhollow tidak pernah dipanggil dengan namanya, hanya dengan sebutan untuk orang yang memutuskan.

“Kau sudah makan?” tanya ayahnya.

“Sudah.”

“Makan lagi nanti di jalan. Perjalanannya jauh.”

Itu saja. Ayahnya naik ke kudanya dan tidak mengatakan apa pun lagi sampai mereka meninggalkan desa.

Mereka berjalan empat hari.

Hari pertama masih tanah mereka sendiri, dan Liora mengenali setiap belokan. Hari kedua, hutannya berubah. Pohon-pohonnya lebih tinggi dan lebih jarang, dan tanah di bawahnya tidak lagi berbau seperti tanah yang pernah ia gali. Hari ketiga mereka tidak bertemu siapa-siapa, dan rombongan mereka berhenti bicara satu sama lain tanpa ada yang menyuruh.

[[lokasi:dunhollow]]

Mereka menyeberangi Sungai Vren pada sore hari kedua.

Airnya tidak dalam di musim itu, tetapi lebar, dan arusnya bergerak dengan cara yang membuat orang tidak ingin berlama-lama di tengahnya. Di tepi seberang ada tanda batas dari batu yang sudah miring dan tidak ada yang membetulkan. Liora memandanginya sampai tanda itu lewat di belakang kudanya.

Semua orang di Dunhollow tahu nama sungai itu. Nama itu dipakai untuk menakut-nakuti anak kecil, dipakai dalam sumpah, dan dipakai sebagai tanggal: sebelum Vren, sesudah Vren. Perjanjian yang menyerahkan Liora pun memakai nama itu.

[[lokasi:batu-perbatasan]]

Yang tidak diketahui anak-anak di Dunhollow adalah bahwa sungai itu hanya sungai.

Malam hari ketiga mereka berkemah di cekungan tanpa api, karena api dilarang di sisi ini. Liora tidak bisa tidur, dan karena tidak bisa tidur, ia mendengarkan. Dua pengawal duduk tidak jauh darinya dan berbicara dengan suara yang mereka kira cukup pelan.

“Masih dua hari?”

“Sehari setengah. Kalau keretanya tepat waktu.”

“Kereta mereka selalu tepat waktu.”

Yang lebih tua menggeser duduknya. Namanya Bram, dan Liora mengenalnya karena Bram-lah yang dulu mengajari kaum muda memasang perangkap untuk rubah.

“Kau pernah sampai ke sana?” tanya yang muda.

“Sampai gerbangnya. Dua puluh tahun lalu.”

“Bagaimana?”

Bram tidak menjawab cepat. Di dalam gelap, Liora mendengar bunyi kulit sarung pedang digosok ibu jari, berkali-kali, seperti orang yang perlu memegang sesuatu.

“Besar,” kata Bram akhirnya. “Kau tahu bukit di belakang Dunhollow? Begitu, tetapi dari batu, dan semuanya dibikin orang. Namanya Vaernholm.”

“Dan di dalamnya?”

“Aku tidak masuk. Tidak ada yang masuk kalau tidak dipanggil.”

“Kata orang, di dalamnya tidak ada cermin.”

“Kata orang banyak hal.” Bram meludah ke samping. “Yang kutahu cuma satu. Di sana, kita ini bukan tamu dan bukan musuh. Kita barang yang belum diputuskan mau diapakan.”

Sesudah itu tidak ada yang bicara sampai salah satu dari mereka berdiri untuk berjaga.

“Anak itu umur sepuluh,” kata yang muda, lebih pelan.

“Iya.”

“Dan kita yang mengantarnya.”

“Iya.”

“Bagaimana kalau itu anakku?”

“Kalau itu anakmu,” kata Bram, “kau akan mengantarnya juga, dan kau akan diam seperti sekarang, dan dua puluh tahun lagi kau akan duduk di tempatku dan ditanya hal yang sama oleh orang yang lebih muda.”

Liora memejamkan mata dan mengatur napasnya supaya terdengar seperti orang tidur. Ia sudah pandai melakukan itu.

Pagi harinya, Bram menyerahkan sesuatu kepadanya tanpa sepatah kata, sebelum rombongan berangkat. Sepotong tali kulit dengan simpul yang rumit di tengahnya, jenis simpul yang dipakai untuk menandai perangkap siapa.

“Simpulku,” kata Bram. “Kalau kau lihat ini lagi, berarti ada orang Dunhollow di dekatmu.”

[[bukti:tali-bram]]

Liora menyimpannya di dalam sepatu, bukan di saku, karena saku adalah tempat pertama yang digeledah orang.

Tali itu bertahan sembilan tahun di dalam sepatunya, lalu di dalam jahitan mantelnya, lalu di bawah kasur jerami, dan tidak pernah sekali pun ia melihat simpul yang sama di dalam istana itu.

Pada hari keempat, mereka berhenti di tepi jalan dan menunggu.

Kereta itu datang menjelang sore. Hitam, tertutup, tanpa lambang apa pun di sisinya, ditarik empat kuda yang tidak satu pun mengeluarkan bunyi. Kusirnya turun, membungkuk kepada ayahnya dengan sopan yang terlalu sempurna, lalu membuka pintu kereta dan berdiri di sampingnya tanpa terburu-buru sama sekali.

Ayahnya turun dari kuda. Liora juga turun, karena tidak ada yang menyuruhnya tetap di atas.

“Masuk,” kata ayahnya.

Liora melihat ke dalam kereta. Gelap. Bangkunya berlapis kain merah tua dan jendelanya ditutup papan dari dalam, dan bau di dalamnya mengingatkannya pada ruangan yang lama tidak dibuka.

“Berapa lama aku di sana?” tanyanya.

“Sampai perjanjiannya selesai.”

“Berapa lama itu?”

Ayahnya tidak menjawab. Ia berjongkok, supaya wajahnya sejajar dengan wajah Liora, dan untuk satu saat Liora mengira ayahnya akan mengatakan sesuatu yang bisa ia bawa, sesuatu yang bisa ia ulang-ulang di dalam kepalanya nanti ketika ia perlu.

“Jangan berkelahi,” kata ayahnya. “Jangan berubah di dalam sana. Jangan pernah, Liora. Dengar?”

“Dengar.”

“Kalau mereka menghinamu, biarkan.”

“Kenapa?”

“Karena kau hidup kalau kau membiarkan.”

Tangan ayahnya sempat naik, dan Liora pikir tangan itu akan menyentuh kepalanya. Tangan itu turun lagi ke lutut. Ayahnya berdiri, mengangguk kepada kusir, dan mundur dua langkah.

Liora naik sendiri ke dalam kereta.

Pintu ditutup. Melalui papan jendela ia masih bisa melihat sedikit, garis-garis tipis cahaya dan sepotong jalan, dan kalau ia memiringkan kepala ia bisa melihat kaki kuda-kuda rombongan ayahnya. Ia menunggu kaki-kaki itu bergerak. Ia menunggu sampai kereta mulai berjalan dan guncangan pertama membuat lututnya terantuk bangku.

Ayahnya tidak menoleh.

Itu bagian yang paling lama ia simpan, bertahun-tahun kemudian, lebih lama daripada mantel dan kereta dan semua yang terjadi sesudahnya. Bukan karena ayahnya menyerahkannya. Ia sudah mengerti soal perjanjian, sedikit-sedikit, dari potongan percakapan di balik dinding. Yang ia simpan adalah bahwa ayahnya sudah selesai sebelum keretanya berbelok.

Perjalanan di dalam kereta memakan waktu satu malam dan sebagian pagi. Tidak ada yang berbicara kepadanya. Dua kali kereta berhenti, dan kedua kali itu ada tangan yang menyorongkan bungkusan kecil berisi roti dan daging kering melalui celah pintu, lalu pintu ditutup lagi sebelum ia sempat melihat wajah orangnya.

Ia tidak tidur. Ia menghitung belokan sampai angka tujuh puluh, lalu berhenti menghitung karena tidak ada gunanya menghafal jalan pulang yang tidak boleh ia tempuh.

[[lokasi:vaernholm]]

Istana itu tidak terlihat ketika mereka tiba.

Yang pertama ia rasakan adalah suhu. Kereta masuk ke suatu tempat yang membuat udara berubah seketika, lebih dingin dan lebih diam, dan bunyi roda berubah dari tanah menjadi batu. Lalu kereta berhenti, pintu dibuka, dan cahaya yang masuk bukan cahaya matahari melainkan cahaya obor.

[[lokasi:aula-besar]]

Mereka ada di dalam ruang berkubah yang luasnya seperti seluruh desanya.

Liora turun. Langit-langit ruangan itu begitu tinggi sampai obor-obor di dinding tidak sanggup mencapainya, dan di atas sana hanya ada gelap. Lantainya batu hitam yang dipoles, dan di lantai itu ada pantulan dirinya, kecil dan bermantel bagus dan berdiri sendirian.

Di hadapannya, di ujung ruangan, ada orang-orang.

Mereka diam dengan cara yang salah. Liora sudah biasa dengan orang banyak yang diam, di upacara, di pemakaman, tetapi orang yang diam tetap bernapas, tetap memindahkan berat badan dari satu kaki ke kaki lain, tetap berdeham. Yang di ruangan itu tidak melakukan apa-apa. Mereka berdiri seperti pakaian yang digantung.

[[gambar:istana]]

Seseorang membacakan sesuatu. Suaranya datar dan panjang, dan Liora hanya menangkap sebagian: nama-nama wilayah, tanggal, dan pasal-pasal yang tidak satu pun ia mengerti.

Yang dibacakan itu adalah Perjanjian Vren, dan pembacaannya memakan waktu yang melebihi seluruh perjalanan Liora dari kereta ke tengah ruangan.

Pasal-pasalnya disusun oleh orang yang menikmati pekerjaannya. Ada pasal tentang perbatasan, tentang perburuan di Hutan Blackmere, tentang berapa banyak orang bersenjata yang boleh berada dalam jarak sekian dari Sungai Vren. Ada pasal tentang apa yang terjadi kalau ada ternak hilang, dan pasal lain tentang apa yang terjadi kalau yang hilang bukan ternak.

Dan ada pasal keempat belas.

Pasal keempat belas tidak menyebut kata sandera sekali pun. Yang dipakai adalah kata jaminan, dan kata itu diulang empat kali dalam tiga kalimat, dan pada pengulangan yang keempat Liora mendengar namanya sendiri diselipkan di tengahnya, satu kali, dengan nada yang sama seperti ketika orang membacakan jumlah karung gandum.

Di dalam pasal itu namanya ditulis lengkap, dan itu baru kedua kalinya seumur hidup Liora mendengar namanya disebut lengkap oleh orang asing. [[kertas:berkas juru]]Liora Haleth, anak Garrick Haleth, dari Kaum Haleth di Dataran Morrowyn.[[/kertas]]

[[bukti:perjanjian-vren]]

Di Dunhollow, kata haleth dalam bahasa lama berarti abu perapian: abu yang ditimbun semalaman di atas bara supaya api bisa dinyalakan lagi besok pagi tanpa harus mulai dari awal. Nenek-nenek di desa memakai kata itu untuk memuji anak yang pendiam dan tahan lama.

Di ruangan ini, nama itu tidak berarti apa-apa bagi siapa pun.

“Atas nama Wangsa Veyra dan takhta Caelrath,” kata pembaca itu menutup, “jaminan diterima.”

Tidak ada tepuk tangan. Dua orang maju dan membubuhkan tanda pada perkamen, lalu seorang lagi membubuhkan sesuatu yang bukan tinta, dan ruangan itu berbau logam selama beberapa saat.

Di barisan samping, seseorang berbicara pada orang di sebelahnya dengan suara yang tidak diusahakan pelan.

“Tuan Putri tidak hadir?”

“Tuan Putri sedang tidak ingin.”

“Ini penyerahan jaminan.”

“Dan beliau sedang tidak ingin,” kata yang satu lagi, dan di dalam nada suaranya ada sesuatu yang membuat yang bertanya memutuskan untuk berhenti bertanya.

Liora menyimpan kalimat itu tanpa tahu mengapa. Pada malam-malam berikutnya, ketika ia berbaring menghadap pintu dan mendengarkan langkah-langkah yang tidak berbunyi, kalimat itulah yang paling sering kembali kepadanya. Di tempat ini ada orang yang bisa tidak hadir pada acara penting hanya karena sedang tidak ingin, dan semua orang menerimanya.

Ia belum tahu seperti apa orang itu. Ia hanya tahu bahwa orang itu ada, dan bahwa dirinya sekarang termasuk dalam daftar barang milik orang itu.

Kemudian seorang perempuan maju. Pakaiannya rapi dan rambutnya disanggul tinggi, dan ia memeriksa Liora seperti orang memeriksa kuda, dari atas ke bawah, lalu berhenti di wajahnya.

“Umurnya sepuluh?” tanya perempuan itu kepada seseorang di belakangnya.

“Sepuluh, Nyonya.”

“Mereka bilang sebelas.”

“Catatannya sepuluh.”

Perempuan itu mendesah pelan, seolah-olah itu merepotkan. Lalu ia berbicara kepada Liora untuk pertama kalinya.

“Kau tahu kenapa kau di sini?”

“Karena perjanjian.”

“Bagus. Selama perjanjian itu dipegang kaummu, kau akan diperlakukan dengan layak.” Perempuan itu berhenti sebentar. “Kau mengerti apa artinya kalau mereka tidak memegangnya?”

Liora mengerti. Ia sudah mendengarnya dari balik dinding, pada malam-malam ketika orang-orang dewasa mengira anak-anak sudah tidur.

“Mengerti,” katanya.

“Katakan.”

“Kalau kaumku melanggar, aku dibunuh.”

Ada sesuatu yang bergerak di antara orang-orang di ruangan itu. Bukan kaget. Lebih mirip orang yang mendengar anak kecil mengucapkan kata yang baru dipelajarinya dengan benar.

“Dia pintar,” kata seseorang dari barisan belakang, dan beberapa orang tertawa pendek. Tawa itu habis secepat ia muncul.

Perempuan bersanggul itu tidak tertawa. Ia memberi isyarat kepada seorang pelayan, dan urusannya selesai di situ. Tidak ada yang menanyakan apakah Liora lelah, lapar, atau haus. Tidak ada yang menyebut nama tempat itu kepadanya. Ia diserahkan dari satu tangan ke tangan lain seperti surat.

Pelayan itu membawanya melewati koridor-koridor yang semuanya terlihat sama.

“Jangan menyentuh apa pun,” kata pelayan itu sambil berjalan cepat. “Jangan berlari. Jangan masuk ke sayap barat. Kalau ada yang memanggilmu, berhenti. Kalau ada yang menyuruhmu, kerjakan. Kalau kau tidak tahu siapa yang memanggilmu, anggap saja dia lebih tinggi daripadamu, karena semua orang di sini lebih tinggi daripadamu.”

Liora tidak menjawab.

“Kau dengar?”

“Dengar.”

Pelayan itu menoleh sedikit. Umurnya mungkin sebaya dengan ibu Liora, mungkin jauh lebih tua, dan tidak ada cara untuk menebaknya. Wajahnya tidak jahat. Hanya lelah.

“Satu lagi,” katanya, lebih pelan. “Kalau kau terluka, jangan biarkan berdarah di koridor.”

[[lokasi:kamar-tangga]]

Kamar itu ada di sayap pelayan, di lantai dua sebelah utara, pintu ketiga dari ujung.

Ruangannya sempit, berisi satu ranjang kayu dengan kasur jerami, satu bangku, dan satu jendela kecil yang terlalu tinggi baginya untuk melihat ke luar tanpa berjinjit. Lantainya papan. Di sudut ada kendi berisi air dan sebuah baskom seng yang penyok di bibirnya.

“Air diganti dua hari sekali,” kata pelayan itu. “Jangan minta lebih.”

Pintu ditutup. Tidak dikunci. Entah mengapa, pintu yang tidak dikunci terasa lebih buruk, karena itu berarti tidak ada seorang pun di gedung ini yang menganggapnya mampu kabur.

Liora berdiri di tengah kamar itu sampai kakinya pegal.

Lalu ia melepas mantelnya, melipatnya, dan meletakkannya di bangku. Ia duduk di ranjang. Jerami di dalam kasur berbunyi. Ia menarik napas melalui hidung, dan untuk pertama kalinya sejak kereta berhenti, ia benar-benar memperhatikan bau tempat ini.

Tidak ada bau tubuh. Itu yang salah. Di rumahnya, setiap ruangan punya bau orang yang tinggal di dalamnya, dan dari bau itu ia selalu tahu siapa yang baru lewat, siapa yang sedang sakit, siapa yang berbohong. Di sini ada bau batu, bau lilin, bau kain yang disimpan terlalu lama, dan di belakang semua itu ada sesuatu yang manis dan tipis dan tidak mau ia kenali.

Ia memaksa dirinya mengenalinya. Darah lama. Bukan di satu tempat. Di mana-mana, seperti bau asap di dinding dapur.

Malam itu ia tidak menangis, dan ia cukup bangga pada dirinya untuk hal itu, dengan cara yang hanya masuk akal bagi anak sepuluh tahun. Ia berbaring miring menghadap pintu, karena itu yang diajarkan kepadanya, dan ia mendengarkan.

Rumah ini punya bunyi yang aneh. Tidak ada orang yang mendengkur. Tidak ada yang batuk. Sesekali ada langkah di koridor, selalu rata, selalu dengan jarak yang sama antara satu langkah dan langkah berikutnya, dan setiap kali langkah itu lewat, Liora menahan napasnya sampai langkah itu habis.

Menjelang pagi, ia bangun karena dingin.

Selimut di ranjang itu tipis dan berbau apak, dan ia menariknya sampai dagu, lalu sampai hidung, lalu menyerah dan menarik mantel barunya dari bangku dan memakainya di dalam selimut. Jendela kecil di atas sana sudah mulai kelabu.

Ia memikirkan dapur rumahnya, dan adiknya yang selalu mencuri tempat paling hangat di dekat tungku, dan hal-hal lain yang lebih baik tidak dipikirkan di malam pertama.

Lalu ia menghentikan dirinya sendiri, karena ada satu hal yang harus ia putuskan sebelum pagi, dan ia ingin memutuskannya sambil masih marah, bukan nanti ketika ia sudah terbiasa.

Ia tidak akan meminta apa pun kepada siapa pun di tempat ini. Tidak makanan, tidak selimut, tidak air lebih dari jatahnya.

Ia tidak akan menangis di tempat yang bisa dilihat orang. Ia tidak akan menyebut nama ayahnya di dalam gedung ini. Dan ia akan menghafal jalan keluar sebelum ia menghafal apa pun yang lain.

Keputusan itu bertahan sepuluh hari, dan itu pun hanya karena pada hari kesebelas ada orang yang memaksanya.
`
  },
  {
    id: 2,
    label: "Chapter 2",
    judul: "Anjing Istana",
    waktu: "Musim Luruh sampai Musim Kelam, Tahun Perjanjian 1",
    tempat: "Istana Vaernholm",
    sudut: "Ash kept by Liora",
    gambar: "roti",
    sisi: "vaernholm",
    cuaca: "debu",
    musik: "istana",
    latar: "lorong",
    teks: String.raw`
Sepuluh hari pertama Liora habis untuk belajar menjadi tidak terlihat.

[[tokoh:liora]]

Itu bukan pekerjaan yang diberikan kepadanya. Tidak ada yang memberinya pekerjaan sama sekali, dan itulah masalahnya. Di desa, seorang anak sepuluh tahun punya daftar: air, kayu, kambing, adik. Di sini ia bangun pagi, berdiri di kamarnya, dan mendapati bahwa tidak ada hal di gedung sebesar ini yang menjadi urusannya.

Maka ia mencari urusan sendiri. Ia menghafal koridor. Ia menghitung pintu dari kamarnya sampai tangga dapur, lalu dari tangga dapur sampai pintu samping yang selalu terkunci. Ia mempelajari jam: kapan koridor ramai, kapan kosong, kapan para pelayan manusia keluar dengan keranjang cucian, kapan mereka kembali dengan keranjang yang sama tetapi berjalan lebih lambat.

Ia juga belajar membedakan mereka.

Di istana ini ada dua macam penghuni, dan tidak seorang pun merasa perlu menjelaskannya kepada Liora. Yang pertama berbunyi ketika berjalan. Mereka menyeret kaki, mereka mengeluh pinggang, mereka berkeringat di dekat tungku, dan kalau mereka terlalu dekat, Liora bisa mendengar jantung mereka. Yang kedua tidak.

Yang kedua inilah yang memenuhi sayap-sayap atas gedung itu, dan pada hari keempat Liora berhenti berpura-pura tidak tahu apa mereka.

Soal makanan, ia bertahan dengan apa yang bisa ia ambil tanpa meminta. Di dapur ada bakul roti untuk pelayan manusia, dan Liora boleh mengambil dari situ dua kali sehari, kata juru masak, asal tidak lebih dan asal tidak di jam sibuk. Lalu pada hari keenam ada pelayan baru di dapur yang tidak tahu aturan itu dan mengusirnya dengan sapu, dan Liora tidak menjelaskan apa-apa, karena menjelaskan berarti meminta.

Ia makan dua kali pada hari keenam. Sekali pada hari ketujuh. Pada hari kesembilan ia minum air sampai perutnya penuh dan menyebut itu makan malam.

Tubuhnya mulai memberitahunya. Bukan dengan lapar, lapar sudah lewat. Dengan hal-hal kecil: pandangannya menggelap sebentar kalau ia berdiri terlalu cepat, dan tangannya dingin sepanjang pagi, dan bau-bauan di koridor jadi terlalu tajam, terutama bau yang manis dan tipis itu.

Ia mencoba menukarnya dengan kerja.

Itu cara yang masuk akal di Dunhollow. Kalau kau mengangkat, kau makan. Maka pada hari ketujuh ia turun ke dapur bawah pagi-pagi sekali, berdiri di dekat tumpukan kayu, dan mulai memindahkannya ke rak tanpa disuruh siapa pun.

[[lokasi:dapur-bawah]]

Ia memindahkan kayu selama hampir dua jam. Tidak ada yang menghentikannya, dan tidak ada yang memberinya apa-apa.

Seorang anak lelaki seusianya, mungkin setahun lebih tua, memperhatikannya dari dekat tungku sambil mengupas umbi. Rambutnya dipotong asal dan tangannya penuh luka lama dari pisau dapur.

“Kau tidak akan dapat roti,” katanya akhirnya.

“Aku kerja.”

“Kerja itu bukan tukar-menukar di sini.” Anak itu melempar kulit umbi ke ember. “Kerja itu memang harus. Roti itu urusan lain.”

“Lalu bagaimana caranya dapat roti?”

“Minta.”

Liora meletakkan kayu yang sedang ia pegang.

“Aku tidak minta.”

“Ya sudah.”

Anak itu terus mengupas. Beberapa saat kemudian, tanpa mengangkat wajah, ia berbicara lagi dengan nada yang sama sekali berubah, lebih cepat dan lebih pelan.

“Dengar. Aku kasih tahu sekali saja, karena kau baru. Di sini, kalau kau minta kepada yang berjantung, kau cuma berutang roti. Kalau kau minta kepada yang tidak berjantung, utangmu bukan roti.”

“Apa?”

“Namaku Tam, omong-omong,” kata anak itu, lalu buru-buru menutup mulutnya karena ada pelayan tua yang lewat. “Sudah. Jangan ajak aku bicara lagi hari ini.”

[[tokoh:tam]]

Liora tidak pernah melupakan kalimat itu, meskipun butuh waktu lama sebelum ia benar-benar mengerti bagian utangnya.

Pada hari kedelapan, seseorang menumpahkan sup ke lantai dapur, dan Liora yang disuruh membersihkannya. Ia membersihkannya. Supnya masih hangat dan baunya daging, dan ia bekerja sambil menahan air liurnya sendiri seperti orang menahan sesuatu yang memalukan.

Sesudah itu ia kembali ke kamarnya dan duduk menghadap dinding, dan untuk pertama kalinya sejak kereta, ia memikirkan kemungkinan bahwa ia akan mati di tempat ini tanpa ada yang perlu membunuhnya. Cukup dengan dilupakan.

Kemudian ia marah pada dirinya sendiri karena memikirkan itu, dan marah ternyata lebih bergizi daripada sup.

Pada hari kesepuluh ia mendengar ada yang membicarakannya.

“Dia belum makan.”

“Dia makan di dapur.”

“Tidak. Aku yang jaga bakul.”

“Ya sudah. Bukan urusanku. Bukan urusanmu juga.”

Liora berdiri di balik tikungan dan menunggu sampai mereka pergi, lalu kembali ke kamarnya dan duduk di ranjang dengan punggung lurus, karena duduk bersandar membuatnya mengantuk dan mengantuk di siang hari adalah tanda yang tidak mau ia berikan kepada siapa pun.

Pagi hari kesebelas, pintunya diketuk.

“Kau dipanggil,” kata pelayan yang dulu mengantarnya, perempuan berwajah lelah itu. Napasnya pendek karena baru naik tangga. “Cuci mukamu. Cepat.”

“Siapa yang memanggil?”

“Jangan bertanya. Cuci mukamu.”

Mereka berjalan jauh, lebih jauh daripada yang pernah Liora tempuh di dalam gedung itu, naik dua tangga dan melewati koridor yang lantainya tidak lagi papan melainkan batu berpola. Di ujungnya ada pintu ganda setinggi tiga orang dewasa.

Pelayan itu berhenti sepuluh langkah sebelum pintu dan tidak mau lebih dekat.

“Masuk sendiri,” katanya. “Jangan bicara kalau tidak ditanya. Jangan tatap matanya.”

“Mata siapa?”

Pelayan itu sudah berbalik.

Ruangan di balik pintu itu adalah ruangan yang sama tempat ia diserahkan, Liora mengenali lantainya, tetapi siang hari membuatnya tampak lain. Ada cahaya sekarang, masuk miring dari jendela-jendela tinggi di sisi barat, dan di dalam cahaya itu debu melayang pelan-pelan.

Orang-orang sudah ada di sana. Tidak sebanyak malam itu. Dua puluh, mungkin tiga puluh, berdiri dalam kelompok-kelompok kecil dengan gelas di tangan, berbicara pelan. Sebuah pertemuan yang sedang istirahat.

Dan di kursi di ujung ruangan, kursi yang malam itu kosong, duduk seorang anak perempuan.

Liora berhenti tanpa menyadari bahwa ia berhenti.

Anak itu lebih kecil daripadanya. Delapan tahun, barangkali, kakinya belum sampai lantai. Gaunnya hitam dengan bordir perak di lengan, rambutnya dikepang satu dan diikat dengan pita yang warnanya tidak cocok dengan apa pun di ruangan itu, dan ia duduk di kursi sebesar itu seperti orang yang sedang bosan di gerbong kereta.

Di dalam Perjanjian Vren, nama anak itu tertulis satu kali, di pasal yang menyebutkan siapa yang memegang jaminan: [[kertas:berkas juru]]Evangeline Veyra, pewaris takhta Caelrath.[[/kertas]] Sebelas hari sebelumnya, ketika nama itu dibacakan di aula, Liora mengira nama sepanjang itu pasti milik orang dewasa.

[[tokoh:evangeline]]

Semua orang dewasa di ruangan itu berdiri. Hanya anak itu yang duduk.

“Itu dia?” tanya anak itu. Suaranya jernih dan menembus seluruh ruangan tanpa perlu dikeraskan.

“Itu dia, Tuan Putri,” kata seseorang.

“Bawa ke sini. Lebih dekat.”

Sebuah tangan mendorong punggung Liora. Ia berjalan sampai sepuluh langkah dari kursi itu, dan berhenti karena tangan yang sama menahan bahunya.

Anak perempuan itu memiringkan kepala.

Lalu ia melakukan sesuatu yang membuat seluruh ruangan diam, yaitu mencondongkan badan ke depan, menarik napas pelan-pelan melalui hidung, dan mengernyit.

“Ya ampun,” katanya. “Baunya.”

Beberapa orang tertawa. Bukan tawa yang keras. Tawa yang sudah tahu lelucon berikutnya akan datang, dan menunggu.

“Apa mereka memandikannya sebelum dikirim?”

“Dia dimandikan, Tuan Putri.”

“Dengan apa? Air kubangan?” Anak itu bersandar lagi. “Bukan salah air. Memang begitu baunya. Anjing basah, jerami, dan sesuatu yang mati minggu lalu.”

Tawa lagi, lebih lebar kali ini.

“Aku bukan anjing,” kata Liora.

Ruangan itu menjadi sunyi dengan cara yang tiba-tiba, cara yang membuat Liora langsung tahu ia baru saja melanggar sesuatu yang lebih besar daripada aturan pelayan.

Anak perempuan di kursi itu mengangkat alis. Untuk pertama kalinya, ia benar-benar melihat Liora, bukan sekadar menatap ke arahnya.

“Kau bicara,” katanya, seolah-olah itu temuan yang menarik.

“Kau bertanya.”

“Aku tidak bertanya kepadamu.”

“Kau bertanya tentang aku, di depan aku.”

Seseorang di belakang Liora mendesis agar ia diam. Liora tidak diam. Ia sudah sebelas hari tidak berbicara lebih dari lima kalimat sehari, dan ternyata kata-kata itu tidak hilang, hanya menumpuk.

“Dan aku tidak bau,” katanya. “Aku tahu bagaimana bauku. Hidungku lebih baik daripada hidungmu.”

Ada yang menarik napas kaget di sisi ruangan.

Anak perempuan itu tidak marah. Itulah bagian yang paling tidak dimengerti Liora, waktu itu maupun bertahun-tahun kemudian. Wajahnya tidak berubah sedikit pun. Ia hanya turun dari kursi, dan ketika kakinya menyentuh lantai, seluruh ruangan bergerak sedikit, seperti air yang diguncang.

Ia berjalan mendekat. Berhenti satu langkah di depan Liora. Ia harus mendongak untuk menatap Liora, dan ia melakukannya tanpa canggung sama sekali.

“Namamu,” katanya.

“Liora Haleth.”

“Bukan. Itu nama yang dipakai orang-orangmu.” Anak itu tersenyum, dan senyumnya kecil dan rapi dan tidak sampai ke matanya. “Di sini kau anjing. Anjing titipan. Kalau aku memanggil anjing, kau datang.”

Lalu ia mengulang satu kata dari nama itu, pelan, seperti orang mencicipi sesuatu yang asing dan memutuskan bahwa rasanya kurang.

“Haleth,” katanya. “Abu perapian. Kaummu menamai diri sendiri dari sisa pembakaran, dan kalian bangga soal itu.”

“Kau tahu artinya?”

“Aku tahu arti banyak hal. Itu sebabnya aku membosankan.” Ia menepuk-nepuk gaunnya, seolah-olah ada debu di sana. “Abu yang disimpan supaya apinya bisa hidup lagi besok. Begitu, kan? Manis sekali. Dan tetap saja abu.”

“Aku tidak akan datang.”

“Kau akan datang.”

“Kenapa?”

“Karena kalau kau tidak datang, surat akan dikirim ke desamu, dan di dalamnya tertulis bahwa jaminan perdamaian mati karena sakit.” Anak itu mengucapkannya dengan nada yang sama seperti ketika ia membicarakan bau. “Lalu kaummu akan percaya, karena mereka ingin percaya. Mereka sudah ingin percaya sejak mereka menyerahkanmu.”

[[gambar:dapur]]

Liora merasa sesuatu naik ke tenggorokannya, dan ia menelannya.

“Nah,” kata anak itu. “Sekarang kau mengerti. Bagus. Aku tidak suka menjelaskan dua kali.”

Ia berbalik dan berjalan kembali ke kursinya, dan di tengah jalan ia berhenti dan menoleh sedikit, seperti teringat sesuatu yang remeh.

“Dan karena kau bilang hidungmu lebih baik daripada hidungku,” katanya, “ayo buktikan. Ada yang membawa bunga melati ke ruangan ini pagi tadi. Siapa?”

Liora tidak menjawab.

“Tidak bisa?”

Ia bisa. Baunya masih di sana, samar, bercampur dengan lilin dan anggur dan kain. Ia tahu persis dari arah mana bau itu datang dan di tangan siapa bunga itu pernah berada, karena bau manusia menempel di bunga lebih lama daripada bau bunga itu sendiri.

Ia menutup mulutnya rapat-rapat.

“Begitu,” kata anak perempuan itu, dan dalam nada suaranya ada sesuatu yang hampir seperti puas. “Anjing yang pintar. Tahu kapan harus diam.”

Ia naik kembali ke kursinya. Pertemuan itu dilanjutkan. Tidak ada yang mengantar Liora keluar.

Hukumannya datang dua jam kemudian, dan bukan dari anak itu.

Perempuan bersanggul tinggi, yang malam itu memeriksanya seperti memeriksa kuda, menemuinya di koridor bersama dua pengawal. Ia tidak marah. Tidak seorang pun di istana ini pernah kelihatan marah, dan Liora kemudian menyimpulkan bahwa itulah hal paling berbahaya tentang mereka.

“Kau menjawab Tuan Putri,” kata perempuan itu.

“Dia bicara tentang aku.”

“Kau menjawab Tuan Putri,” ulangnya, dengan tekanan yang sama persis, sebagaimana ayat dibacakan.

Lalu ia menyebutkan hukumannya.

Liora harus berlutut di ruang depan sayap timur, di tempat semua orang lewat, dari siang sampai lonceng tengah malam. Tanpa alas. Tanpa air. Tidak boleh bicara. Kalau ia bangkit sebelum lonceng, hitungannya diulang keesokan hari.

Batu di ruangan itu dingin dan tidak rata.

Vera datang pada jam keempat.

[[tokoh:vera]]

Ia tidak berbicara. Ia hanya lewat, dengan langkah orang yang memang punya urusan di sayap itu, dan di tangannya ada cangkir tanah liat. Ia memperlambat langkah ketika melewati Liora, dan cangkir itu turun beberapa jari.

“Nyonya Harwen melarang,” kata sebuah suara dari ujung ruangan.

[[tokoh:harwen]]

Salah seorang pengawal. Ia tidak bergerak dari tempatnya berdiri, dan nadanya bukan nada mengancam. Ia hanya menyebutkan keadaan.

Cangkir itu naik kembali.

“Aku membawanya untuk diriku sendiri,” kata Vera.

“Bagus. Minumlah.”

Vera berdiri di sana sebentar. Lalu ia mengangkat cangkir itu dan meminumnya sampai habis, di tempat itu juga, menghadap dinding, dan pergi tanpa melihat ke arah Liora sekali pun.

Liora mencatat dua hal pada saat itu, dan kedua-duanya ia simpan.

Pertama, nama perempuan bersanggul tinggi itu Harwen.

Kedua, Vera sudah tahu bahwa dirinya akan ditolak sebelum ia berjalan ke sayap itu, dan ia tetap berjalan ke sayap itu.

Sesudah Vera, yang lewat sebagian besar bukan manusia.

Mereka lewat dalam kelompok kecil, pulang dari suatu pertemuan, dan percakapan mereka berjalan terus tanpa terputus ketika mereka melintasi seorang anak yang berlutut di tengah ruangan. Satu-dua orang menoleh. Kebanyakan tidak. Bagi mereka, Liora kira, pemandangan itu kira-kira sama menariknya dengan kursi yang dipindahkan.

Seorang perempuan berhenti dan memiringkan kepala dengan penasaran yang jujur.

“Berapa lama?” tanyanya kepada pengawal.

“Sampai lonceng.”

“Dia akan pingsan sebelum itu.”

“Mungkin.”

“Taruhan?”

Pengawal itu tidak menjawab. Perempuan itu tertawa pendek dan berjalan lagi, dan Liora, yang sedang menghitung napasnya sendiri supaya tetap teratur, menambahkan satu nama lagi ke dalam daftar wajah yang ia hafalkan malam itu.

Jam-jam pertama adalah jam-jam marah, dan marah ternyata berguna. Ia menghafal wajah setiap orang yang lewat. Ada yang melihat dan membuang muka. Ada yang melihat dan memperlambat langkah supaya bisa melihat lebih lama. Ada seorang bangsawan muda, rambutnya terang, yang berhenti agak lama dan tersenyum dengan cara yang membuat bulu tengkuk Liora berdiri, lalu pergi tanpa berkata apa-apa.

Jam-jam berikutnya lebih buruk, karena marah habis.

Lututnya mati rasa, lalu tidak lagi mati rasa, dan itu jauh lebih buruk. Punggungnya mulai bungkuk tanpa izinnya. Dua kali pandangannya menggelap dan ia harus menancapkan kuku ke telapak tangan supaya tetap tegak. Ia memikirkan perintah ayahnya, jangan berubah, jangan pernah, dan ia mengulanginya di dalam kepala, dan bukan karena takut melanggar. Kalimat itu satu-satunya suara dari rumahnya yang masih ia punya.

Pada suatu saat, menjelang gelap, ia mendengar langkah kecil berhenti di ujung ruangan.

Ia tidak mengangkat kepala. Ia hanya tahu, dari bunyi langkah yang tidak membawa jantung itu, dan dari bau pita rambut yang kemarin tidak cocok dengan apa pun di ruangan.

Langkah itu tidak melanjutkan jalannya. Ia berhenti di sana, lama sekali untuk ukuran orang yang kebetulan lewat.

Lalu pergi.

Lonceng tengah malam berbunyi dua belas kali, dan Liora menunggu sampai bunyi yang kedua belas habis sebelum mencoba bangkit. Ia tidak bisa. Kakinya tidak mau menerima perintah, dan ia jatuh ke samping, dan ia tetap di lantai itu sampai hitungan lima puluh, lalu merangkak ke dinding dan berdiri dengan bantuan dinding.

Ia tidak menangis. Ia memeriksanya dengan teliti, berkali-kali, sepanjang jalan pulang ke kamarnya, seperti orang memeriksa apakah dompetnya masih ada. Tidak menangis. Baik.

Pintu kamarnya tidak dikunci, seperti biasa.

Dan di ambang pintunya, di atas lantai papan, ada sepotong roti.

Bukan roti pelayan. Roti putih, yang bagian dalamnya masih hangat, jenis yang Liora belum pernah lihat di dapur bawah. Di sebelahnya ada cangkir berisi susu kambing.

[[bukti:roti-putih]]

Liora berdiri menatapnya tanpa menyentuhnya.

Ia tahu persis apa ini. Ini jebakan, atau lelucon, atau umpan untuk membuatnya berutang. Mereka akan menagihnya besok di depan orang banyak. Lihat, anjing itu makan dari tanganku.

Ia memikirkan sumpahnya pada malam pertama. Tidak meminta apa pun kepada siapa pun di tempat ini.

Lalu ia duduk di lantai di ambang pintunya sendiri dan makan semuanya sampai habis, dan ia melakukannya dengan marah, dengan tangan gemetar, dengan air mata yang akhirnya datang. Bukan lututnya yang membuatnya menangis, dan bukan pula hukumannya. Rotinya hangat, dan ia sudah sebelas hari tidak menyentuh apa pun yang hangat.

Tidak ada yang mengaku mengirimnya. Liora bertanya kepada juru masak keesokan paginya, dengan hati-hati, seperti orang yang menanyakan cuaca.

“Roti putih tidak keluar dari dapurku untuk sayap pelayan,” kata juru masak. “Kalau ada, berarti kau mencuri.”

“Aku tidak mencuri.”

“Bagus. Jangan bilang-bilang soal roti itu lagi, Nak.”

Maka ia tidak bilang-bilang lagi.

Roti itu datang lagi tiga hari kemudian, dan sesudah itu dua kali seminggu, selalu pada malam setelah ada sesuatu yang buruk terjadi padanya, dan selalu diletakkan di tempat yang sama persis.

Butuh seratus tahun bagi Liora untuk mengerti mengapa.
`
  },
  {
    id: 3,
    label: "Chapter 3",
    judul: "Yang Terjadi pada Sandera Sebelumnya",
    waktu: "Musim Luruh sampai Musim Kelam, Tahun Perjanjian 1",
    tempat: "Lorong Dapur, Istana Vaernholm",
    sudut: "Ash kept by Liora",
    gambar: "lorong",
    sisi: "vaernholm",
    cuaca: "debu",
    musik: "istana",
    latar: "lorong",
    teks: String.raw`
Panggilan pertama datang empat hari sesudah hukuman itu.

Seorang pelayan menjemputnya pagi-pagi dan tidak menjelaskan apa pun, dan Liora sudah belajar untuk tidak bertanya. Mereka naik ke lantai yang sama seperti waktu itu, tetapi tidak ke ruang berkubah. Mereka berhenti di depan sebuah pintu yang lebih kecil, dan pelayan itu mengetuk dua kali, lalu mundur dan meninggalkannya sendirian di koridor.

[[tokoh:liora]]

“Masuk,” kata suara di dalam.

Ruangan itu penuh buku. Bukan tersusun di rak seperti yang Liora bayangkan tentang ruangan penuh buku, melainkan bertumpuk di lantai, di kursi, di jendela, dengan kertas-kertas lepas terselip di antaranya. Di tengah ruangan ada meja rendah, dan di belakang meja itu Tuan Putri duduk bersila di atas bantal, sedang membaca sesuatu yang lebar dan tua.

[[tokoh:evangeline]]

[[lokasi:ruang-buku]]

Ia tidak mengangkat kepala.

“Berdiri di situ,” katanya.

Liora berdiri di situ.

Sepuluh menit berlalu. Dua puluh. Tuan Putri membalik halaman, mencatat sesuatu, membalik halaman lagi. Sesekali ia bergumam pada dirinya sendiri, kata-kata yang tidak Liora kenali, dalam bahasa yang bukan bahasa yang dipakai di istana ini.

Setengah jam. Kaki Liora yang kanan mulai perih di bagian lutut, tempat batu kemarin meninggalkan bekas yang belum sembuh.

“Kau belum bertanya,” kata Tuan Putri, masih tanpa mengangkat kepala.

“Aku tidak boleh bicara kalau tidak ditanya.”

“Siapa yang bilang begitu?”

“Semua orang.”

Tuan Putri mengangkat kepalanya. Ada noda tinta di pipinya, dekat hidung, dan untuk sesaat ia kelihatan persis seperti anak kecil yang kena marah karena mencoret-coret.

“Ambilkan buku yang sampulnya hijau,” katanya. “Di tumpukan dekat jendela.”

Ada empat tumpukan dekat jendela dan di dalamnya ada sebelas buku bersampul hijau. Liora membawa yang paling atas.

“Bukan itu.”

Ia membawa yang berikutnya.

“Bukan itu.”

Yang ketiga, yang keempat, yang kelima. Pada buku keenam, Tuan Putri menghela napas panjang dan menyandarkan dagu ke tangan.

“Astaga,” katanya. “Kau tidak bisa membaca, ya.”

Liora tidak menjawab.

“Jawab.”

“Tidak bisa.”

“Sama sekali?”

“Namaku bisa.”

“Namamu.” Tuan Putri mengulanginya seperti orang mengulang harga yang keterlaluan. “Kaummu mengirim jaminan perdamaian yang tidak bisa membaca perjanjian yang menjaminnya. Luar biasa.”

Ia menunjuk ke lantai di dekat meja.

“Duduk di sana. Jangan menyentuh apa-apa. Aku tidak suka disuruh menunggu kalau aku butuh sesuatu dan orangnya ada di koridor.”

Maka Liora duduk di lantai, dan itu adalah hari pertama dari ribuan hari yang akan ia habiskan dengan duduk di lantai ruangan orang lain sambil menunggu disuruh.

Sesudah hari itu, panggilan datang hampir setiap hari.

Isinya selalu hal-hal kecil yang tidak masuk akal. Bawa buku ini ke ruang sebelah. Bawa kembali. Berdiri di sana. Pegang ini. Kipasi perapian, tetapi jangan terlalu kencang, kau bukan angin ribut. Pergi ke taman dan hitung berapa pohon yang daunnya sudah gugur semua, dan jangan kembali sebelum selesai menghitung, dan kalau kau berbohong aku akan tahu.

Liora menghitungnya. Tiga puluh tujuh pohon. Ia kembali, dan Tuan Putri bahkan tidak menanyakan hasilnya.

Lalu, pada suatu pagi di minggu keempat, ada buku di lantai tempat biasanya ia duduk.

Buku itu tipis, sampulnya kulit polos, dan di sebelahnya ada papan tulis anak-anak dengan sepotong arang.

“Ambil,” kata Tuan Putri tanpa menoleh dari mejanya.

Liora mengambilnya.

“Buka halaman pertama. Itu huruf-hurufnya. Kau hafalkan.”

“Kenapa?”

“Karena aku capek menyuruhmu mengambil buku bersampul hijau.”

Liora memandangi halaman itu. Deretan tanda yang tidak berarti apa-apa, dua puluh sekian baris, rapi sekali.

“Aku tidak bisa.”

“Belum bisa. Itu dua hal yang berbeda, dan hanya orang bodoh yang menyamakannya.” Tuan Putri membalik halaman di mejanya sendiri. “Satu baris sehari. Kalau kau tidak selesai dalam sebulan, aku akan menyuruhmu berdiri di taman setiap sore sampai kau selesai, dan taman itu berangin.”

“Kenapa kau mau aku bisa membaca?”

“Aku tidak mau kau bisa membaca. Aku tidak mau punya suruhan yang tidak bisa membaca. Dua hal yang berbeda juga.”

Maka Liora belajar membaca di lantai ruangan itu, satu baris sehari, dengan arang dan papan, sambil menunggu disuruh.

Pada minggu-minggu pertama ia melakukannya karena takut pada taman yang berangin. Pada bulan kedua ia melakukannya karena huruf-huruf itu mulai menempel satu sama lain dan membentuk kata, dan kata pertama yang berhasil ia baca sendiri, tanpa bantuan, adalah kata yang tertulis di punggung buku itu: [[kertas:plakat]]*Caelrath*.[[/kertas]]

Ia membacanya keras-keras. Tuan Putri tidak memujinya, tidak mengangkat kepala, dan tidak mengatakan apa pun selama sisa sore itu.

Tetapi keesokan harinya ada buku kedua di lantai, lebih tebal, dan tidak ada seorang pun di istana itu yang pernah menjelaskan dari mana buku-buku itu datang.

Cara mengajar Tuan Putri adalah cara yang tidak pernah mengaku sebagai cara mengajar.

Ia tidak pernah memeriksa papan tulis itu. Ia tidak pernah bertanya sudah sampai baris berapa. Kalau Liora salah membaca sebuah kata dengan suara keras, ia tidak membetulkannya; ia hanya akan memakai kata itu dalam kalimatnya sendiri dalam waktu setengah jam berikutnya, dengan pengucapan yang benar, seolah-olah kebetulan.

Pada hari kesembilan, Liora macet di satu huruf selama hampir dua jam.

Huruf itu berbunyi dua macam, tergantung huruf yang datang sesudahnya, dan tidak ada satu pun di halaman pertama yang menjelaskan hal itu. Liora mencobanya tiga puluh kali dengan arang di papan, menghapusnya dengan lengan bajunya, dan mencobanya lagi, dan pada akhirnya ia melempar arang itu ke lantai.

Ruangan itu diam.

“Pungut,” kata Tuan Putri dari belakang mejanya.

Liora memungutnya.

“Sekarang dengar, karena aku tidak akan mengulanginya.” Ia tidak mengangkat kepala sedikit pun. “Huruf itu memang dua bunyi. Yang menulis halaman itu malas. Semua orang yang belajar dari halaman itu berhenti di situ, termasuk aku, waktu umurku empat tahun, dan waktu itu aku juga melempar sesuatu.”

“Kau melempar apa?”

“Tidak penting.”

“Kau melempar apa?”

“Sebuah kendi,” kata Tuan Putri. “Ke kepala orang yang mengajariku. Sekarang kerjakan barisnya.”

Liora mengerjakan barisnya.

Enam puluh dua hari kemudian ia selesai dengan buku pertama, sebulan lebih lambat daripada batas yang disebutkan di awal, dan tidak ada yang menyuruhnya berdiri di taman, yang berarti batas sebulan itu memang tidak pernah berlaku, dan keduanya tahu hal itu tanpa pernah menyebutkannya.

Di istana, orang-orang mulai menyebutnya dengan sebutan yang diberikan di ruang berkubah itu. Anjing Tuan Putri. Mereka mengucapkannya tanpa kebencian khusus, cara orang menyebut alat: ambilkan itu dari anjingnya, suruh anjing itu yang bawa, awas, anjingnya lewat. Beberapa pelayan manusia bahkan memakainya juga, dan itu yang paling membuat Liora ingin menggigit sesuatu.

Ia tidak menggigit. Ia bekerja.

Di dapur bawah ia mulai punya tempat. Tidak ada yang menyukainya di sana. Ia hanya kuat untuk anak seusianya dan tidak pernah mengeluh soal mengangkat. Ia memindahkan karung, mengisi kendi, membawa kayu, dan sebagai balasannya tidak ada yang mengusirnya lagi dari bakul roti.

Tam, anak laki-laki yang mengisi ember, juga ada di sana.

[[tokoh:tam]]

Umurnya dua tahun lebih tua daripada Liora, tingginya sama, dan ia sudah empat tahun bekerja di dapur bawah, yang berarti ia masuk ke gedung itu pada umur delapan tahun. Ibunya mencuci di sayap selatan. Ayahnya tidak pernah disebut, dan Liora tidak pernah bertanya, karena di dapur bawah ada aturan tidak tertulis bahwa orang tidak menanyakan siapa pun yang tidak disebutkan lebih dulu.

Pada hari keempat Liora bekerja di dapur, Tam mengajaknya bicara lebih dulu. “Kalau kau angkat karung begitu, punggungmu habis dalam setahun. Tekuk lututmu.”

“Di desaku begini caranya.”

“Di desamu karungnya setengah ini.”

Liora menekuk lututnya.

Mereka tidak pernah menjadi teman dengan cara yang bisa disebut demikian. Mereka bekerja berdampingan selama sembilan tahun, bertukar kira-kira empat kalimat sehari, dan tidak pernah sekali pun duduk berhadapan untuk berbicara tentang apa pun.

Pada malam ketujuh belas Musim Luruh Tahun Perjanjian 10, Tam berumur dua puluh satu tahun dan sudah dipindahkan ke sayap selatan bersama seluruh orang yang berumur di bawah dua puluh lima tahun.

Itu satu-satunya keputusan di dalam seluruh urusan itu yang membuat Liora Haleth bersyukur, dan ia memerlukan waktu seratus tahun untuk menyadari siapa yang membuatnya.

Vera, perempuan berwajah lelah yang dulu mengantarnya ke kamar, sudah bekerja di istana itu lebih lama daripada yang mau ia hitung. Ia tidak ramah, tetapi ia menjelaskan hal-hal yang tidak dijelaskan orang lain, biasanya sambil mengerjakan sesuatu yang lain dan tanpa menoleh.

[[tokoh:vera]]

[[gambar:ruang-buku]]

“Jangan ke sayap barat,” katanya suatu kali, ketika Liora bertanya mengapa lorong di ujung barat selalu kosong.

“Kenapa?”

“Karena di sana tempat mereka makan.”

Liora berhenti mengangkat.

“Mereka makan di aula besar,” katanya. “Aku pernah lihat. Ada piring.”

“Itu untuk tamu.” Vera memindahkan panci. “Piring itu untuk tamu, Nak. Kau sudah lihat ada yang benar-benar makan dari piring itu?”

Liora memikirkannya. Ia belum pernah.

“Siapa yang di sayap barat?”

“Orang.”

“Orang siapa?”

Vera akhirnya menoleh. Tatapannya bukan tatapan marah. Itu tatapan orang yang sedang menghitung berapa banyak yang boleh diberikan tanpa membuat dirinya sendiri celaka.

“Orang yang tidak ada yang mencari,” katanya. “Sekarang angkat panci itu.”

Liora pernah sekali berjalan sampai ke mulut lorong sayap barat.

[[lokasi:sayap-barat]]

Ia tidak berniat masuk. Ia hanya ingin tahu, dan rasa ingin tahu itu membawanya sampai ke tempat ketika lantainya berubah dari batu berpola menjadi batu polos, dan ketika bau yang manis dan tipis itu berhenti menjadi samar.

Di mulut lorong itu, baunya bukan lagi samar.

Ia berdiri di sana selama tiga tarikan napas. Yang ia cium bukan hanya darah. Darah ia kenal, darah ada di dapur setiap hari, dari ayam dan dari rusa dan dari jarinya sendiri yang teriris. Yang ini punya lapisan lain di bawahnya: ketakutan yang sudah lama, keringat yang mengering di kain, dan sesuatu yang membuat perutnya naik, yaitu bau orang yang menunggu di satu tempat terlalu lama.

Ia berbalik dan berjalan kembali, dan ia berjalan biasa, tidak berlari, karena ada aturan soal tidak berlari.

Malam itu ia muntah di baskom seng dan tidak memberi tahu siapa-siapa.

Soal sandera sebelumnya, ia mendengarnya dari dua pelayan yang sedang mengupas sesuatu.

Mereka tidak sedang berbicara kepadanya. Itu kebiasaan baru yang Liora kembangkan: duduk di sudut dapur sambil mengerjakan sesuatu yang membuatnya tampak sibuk, dan membiarkan orang lupa bahwa ia ada.

“Yang dulu itu laki-laki, kan?”

“Yang dulu yang mana?”

“Yang sebelum anak ini. Dari kaum yang di utara.”

“Oh. Iya. Umurnya belasan.”

“Berapa lama dia di sini?”

“Dua tahun? Tiga?”

“Lalu dia pulang?”

Yang satu berhenti mengupas. Liora, di sudut, berhenti juga, tetapi tangannya tetap bergerak.

“Dia dipulangkan,” kata pelayan itu. “Ada upacaranya. Ada keretanya.”

“Nah, berarti pulang.”

“Keretanya kembali tiga hari kemudian. Kusirnya kembali. Keretanya dicuci.”

Sunyi sebentar.

“Jangan bicara begitu di sini,” kata yang satu lagi, pelan.

“Aku tidak bicara apa-apa. Aku bicara soal kereta.”

Mereka melanjutkan mengupas.

Ia menemukan barang itu pada malam yang sama.

Kamarnya di sayap pelayan punya satu papan lantai yang berbunyi, di dekat kaki ranjang, dan Liora sudah tiga minggu menghindarinya karena bunyinya membuatnya tidak bisa mendengar koridor. Malam itu ia mengangkatnya, karena orang yang tidak bisa tidur akan mengerjakan apa saja.

Di bawahnya ada ruang kosong selebar dua telapak tangan, penuh debu, dan di dalam ruang kosong itu ada satu benda.

Sepotong tali kulit, panjangnya kira-kira satu lengan, dengan simpul-simpul kecil di sepanjangnya. Simpulnya tidak rapi. Jaraknya tidak sama. Dan pada ujungnya ada satu simpul yang lebih besar daripada yang lain, diikat berkali-kali, seperti orang yang berhenti menghitung.

Liora menghitung simpulnya di bawah lampu minyak.

Tujuh ratus delapan puluh empat.

Ia duduk di lantai kamar itu dengan tali tersebut di pangkuannya sampai lampunya hampir habis, dan kemudian ia menghitung dengan cara yang lain, yaitu membagi tujuh ratus delapan puluh empat dengan tiga ratus enam puluh lima.

Dua tahun lebih dua bulan.

[[bukti:tali-784]]

Ia tidak pernah mengetahui namanya dari siapa pun di gedung itu. Vera tidak mau menyebutkannya. Pelayan di sudut dapur tidak mengingatnya. Nama itu akhirnya ia dapatkan seratus delapan tahun kemudian, dari sepucuk surat di dalam arsip yang disimpan menurut penerima, dan namanya Rowan, dari Kaum Ardwen, dan umurnya tiga belas tahun ketika kereta itu membawanya ke Vaernholm.

Malam itu Liora memasukkan tali tersebut ke dalam sepatunya.

Ia membawanya ke mana-mana selama sembilan tahun berikutnya, lalu selama lebih dari seratus tahun sesudahnya, dan tali itu masih berada di dalam peti di kamar ujung timur Dunhollow pada malam hari keenam Musim Kelam, Tahun Perjanjian 173.

Malam itu Liora tidak tidur, dan ia memakai waktunya untuk bekerja.

Ia mulai dari kamarnya dan menghitung ke luar. Pintu di ujung koridor pelayan: terkunci malam hari, tetapi engselnya di sisi dalam. Jendela di tangga dapur: terlalu kecil untuk orang dewasa, cukup untuk dirinya, tetapi di bawahnya ada halaman berpagar batu setinggi dua orang. Pintu samping dekat gudang kayu: dipakai pagi-pagi untuk memasukkan kayu, dan pada pagi itu ada waktu kira-kira selama dua puluh hitungan ketika tidak ada seorang pun di antara pintu itu dan pagar belakang.

Dari pagar belakang ke hutan: lapangan terbuka, kira-kira dua ratus langkah.

Dua ratus langkah terbuka di tempat yang dihuni orang-orang yang berjalan tanpa bunyi dan tidak punya jantung.

Ia menyusunnya sampai pagi. Ia tahu persis jam berapa, lewat pintu mana, dan dalam keadaan bagaimana rencana itu bisa berhasil, dan ia juga tahu, dengan ketenangan yang aneh untuk anak sepuluh tahun, bahwa ia tidak akan pernah memakainya.

Bukan karena takut. Ia sudah memikirkan bagian takut dan menyisihkannya.

Kalau ia lari dan berhasil, perjanjian itu batal. Kalau perjanjian batal, yang datang ke desanya bukan surat.

Jadi rencana itu ia simpan seperti orang menyimpan pisau yang tidak boleh dipakai: diasah, diperiksa sesekali, dan tidak pernah dikeluarkan. Ia memperbaruinya setiap beberapa bulan, selama bertahun-tahun, bahkan ketika ia sudah terlalu besar untuk melewati jendela tangga dapur.

Satu hal yang tidak masuk dalam hitungannya adalah Tuan Putri.

Pada suatu sore di minggu kelima, Liora sedang duduk di lantai ruangan penuh buku itu, menunggu disuruh, ketika Tuan Putri menutup bukunya dan berbicara tanpa pengantar.

“Kau pergi ke sayap barat.”

Liora mengangkat kepala.

“Aku tidak masuk.”

“Aku tidak bertanya apakah kau masuk. Aku bilang kau pergi ke sana.” Tuan Putri menatapnya lurus. Matanya berwarna gelap yang sulit dinamai dalam cahaya sore. “Sembilan hari yang lalu. Sore.”

“Siapa yang bilang?”

“Tidak ada yang bilang. Aku tidak perlu diberi tahu tentang apa yang terjadi di rumahku.”

Ada sesuatu dalam cara ia mengucapkan rumahku yang membuat Liora berhenti membantah.

“Dengar baik-baik, karena aku hanya mengatakan ini satu kali,” kata Tuan Putri. “Kalau kau ke sana lagi, kau tidak akan kembali. Bukan karena aku akan menghukummu. Aku tidak akan sempat tahu.”

“Kenapa kau peduli?”

Pertanyaan itu keluar sebelum Liora sempat menyaringnya, dan begitu keluar, ia tahu itu pertanyaan yang salah.

Tuan Putri memandangnya tanpa berkedip sekali pun.

“Aku tidak peduli,” katanya akhirnya. “Kau jaminan. Jaminan yang hilang di dalam rumahku sendiri akan membuat aku terlihat tidak becus. Aku tidak suka terlihat tidak becus.”

Ia membuka bukunya kembali.

“Dan berhenti bernapas lewat mulut. Bunyinya seperti kuda.”

Liora menutup mulutnya dan bernapas lewat hidung selama sisa sore itu, dan mendapati bahwa hal itu memang lebih sunyi, dan membenci kenyataan itu.

Malam itu, di ambang pintu kamarnya, ada roti lagi.

Liora duduk dan memakannya seperti biasa, dan sambil mengunyah ia mencoba menyusun dua hal yang tidak mau bertemu di kepalanya: ruangan di ujung lorong barat tempat orang-orang yang tidak dicari siapa pun menunggu, dan anak kecil bernoda tinta yang memberinya peringatan dengan nada orang yang sedang mengeluh soal perabot.

Ia menyerah, dan menyimpulkan yang paling masuk akal.

Kesimpulan itu tidak menjelaskan rotinya, dan ia mengetahui hal itu sambil menyusunnya, dan ia tetap menyimpannya karena kesimpulan yang tidak lengkap masih lebih bisa dipakai daripada tidak ada kesimpulan sama sekali.

Tuan Putri hanya tidak ingin mainannya rusak sebelum ia bosan.
`
  },
  {
    id: 4,
    label: "Chapter 4",
    judul: "Pengiring Tuan Putri",
    waktu: "Musim Tunas, Tahun Perjanjian 4",
    tempat: "Istana Vaernholm",
    sudut: "Ash kept by Liora",
    gambar: "ruang-buku",
    sisi: "vaernholm",
    cuaca: "debu",
    musik: "istana",
    latar: "lorong",
    teks: String.raw`
Pengumumannya dibacakan Nyonya Harwen di dapur bawah, bukan di aula, dan itu sudah mengatakan banyak hal.

[[tokoh:harwen]]

“Mulai hari ini, jaminan Haleth menjadi pengiring pribadi Tuan Putri,” katanya kepada ruangan yang penuh pelayan manusia. “Kamarnya dipindah ke lantai empat. Tugasnya ditentukan langsung oleh Tuan Putri, dan tidak ada satu pun dari kalian yang boleh menyuruhnya mengerjakan apa pun lagi.”

[[tokoh:evangeline]]

[[bukti:maklumat-pengiring]]

Tidak ada yang bertanya. Nyonya Harwen menutup buku catatannya dan pergi, dan selama beberapa saat sesudah itu dapur tetap diam.

Lalu seseorang mendengus.

“Peliharaan resmi,” katanya. “Selamat.”

Beberapa orang tertawa. Tam, yang sedang mengisi ember di sudut, tidak tertawa. Ia melihat Liora sekilas, lalu menunduk lagi ke embernya, dan di wajahnya ada sesuatu yang membuat Liora tidak yakin apakah itu iri atau kasihan.

[[tokoh:liora]]

Di istana, kabar itu menempuh jalannya sendiri. Pada sore hari, Liora sudah mendengar tiga versi: bahwa Tuan Putri bosan dan ingin mainan baru, bahwa Tuan Putri kalah bertaruh dengan seseorang, dan bahwa Tuan Putri memang sejak awal meminta sandera itu secara pribadi, dan bahwa permintaan itulah sebabnya Caelrath memilih anak sepuluh tahun, bukan orang dewasa.

Versi ketiga yang paling membuatnya tidak bisa tidur.

Yang tidak ada di dalam ketiga versi itu adalah akibatnya di dapur bawah.

Selama tiga tahun, Liora makan di meja panjang dekat tungku, di tempat kedua dari ujung, dan selama tiga tahun mangkuknya diambilkan oleh siapa pun yang kebetulan berdiri paling dekat dengan panci. Ia tidak pernah memikirkan hal itu, seperti orang tidak memikirkan lantai.

Pada malam pertama sesudah pengumuman itu, mangkuknya sudah disiapkan sebelum ia datang, diletakkan sendirian di ujung meja, dengan sendok di atasnya, seperti makanan yang disiapkan untuk tamu yang tidak diharapkan.

Tidak ada yang kasar kepadanya. Justru itu yang paling tidak enak. Mereka menggeser tempat duduk untuknya. Mereka berhenti berbicara ketika ia duduk, lalu melanjutkan pembicaraan tentang hal lain, yaitu cuaca, yang di dalam gedung tanpa jendela itu adalah bahan pembicaraan yang sangat bodoh.

Ia menghabiskan makanannya, mencuci mangkuknya sendiri, dan tidak kembali ke meja itu selama enam tahun berikutnya.

Vera yang membantunya pindah.

[[tokoh:vera]]

Barang Liora tidak banyak, hanya mantel, satu stel pakaian ganti, dan dua utas tali bersimpul yang tidak ia tunjukkan kepada siapa pun. Mereka menaiki tangga pelayan sampai lantai empat, dan Vera berhenti dua kali untuk mengatur napas, dan Liora berpura-pura tidak memperhatikan.

Kamar barunya lebih kecil daripada yang lama.

Tidak ada jendela sama sekali. Isinya ranjang sempit, satu peti, dan sebuah lampu minyak kecil di dinding. Udaranya kering dan tidak berbau apa-apa, dan letaknya tiga pintu dari pintu ganda besar yang Liora kenali sebagai pintu ruangan penuh buku itu.

[[lokasi:kamar-lantai-empat]]

“Tidak ada jendela,” kata Liora.

“Tidak ada.”

“Kamar lamaku ada.”

Vera meletakkan peti itu di lantai, berdiri tegak, dan memijat punggungnya sendiri dengan kepalan tangan.

“Pintunya ada selot,” katanya.

Liora menoleh ke pintu. Memang ada. Sebuah selot besi, baru dipasang, masih bersih dari karat, terpasang di sisi dalam.

“Kamar pelayan tidak boleh dipasangi selot,” kata Liora pelan. Itu salah satu aturan pertama yang ia hafalkan.

“Memang tidak boleh.”

“Lalu kenapa ada?”

Vera melihat ke arah pintu itu lebih lama daripada yang diperlukan untuk melihat sebuah selot. Lalu ia melakukan sesuatu yang belum pernah ia lakukan sebelumnya, yaitu duduk, di peti itu, di depan anak yang umurnya belum tiga belas tahun, seperti orang yang kakinya tidak mau lagi diajak berdiri.

“Minggu lalu ada yang hilang dari sayap pelayan,” katanya. “Perempuan. Baru dua bulan kerja di sini.”

“Hilang bagaimana?”

“Hilang begitu saja. Barangnya masih ada. Sepatunya masih di bawah ranjang.” Vera mengatakannya tanpa penekanan apa pun, cara orang menyebutkan harga garam. “Itu yang ketiga tahun ini. Semuanya dari sayap bawah, dan semuanya yang tidak punya keluarga di luar.”

Liora tidak bertanya lagi.

Ia duduk di ranjangnya yang baru, di kamar tanpa jendela, tiga pintu dari ruangan penuh buku, dan ia tidak berterima kasih kepada siapa pun karena tidak ada yang bisa ia tunjuk untuk diberi terima kasih. Yang ada hanya selot besi yang terlalu baru dan seorang anak kecil bergaun hitam yang menyebutnya anjing di depan tiga puluh orang.

Malam itu ia mengunci selotnya, lalu membukanya lagi, karena pintu yang terkunci membuatnya tidak bisa mendengar koridor.

Hari pertama sebagai pengiring dimulai sebelum matahari terbit dan tidak masuk akal sejak menit pertama.

“Kau bangun jam berapa?” tanya Tuan Putri, dari balik meja yang penuh kertas.

“Sebelum lonceng pertama.”

“Terlalu pagi. Kalau kau bangun sebelum lonceng pertama, kau akan mengantuk sebelum tengah malam, dan aku tidak mau punya pengiring yang menguap.” Ia menulis sesuatu. “Bangun di lonceng kedua. Itu perintah, bukan saran.”

“Di dapur, kerja dimulai sebelum lonceng pertama.”

“Kau bukan di dapur.”

Lalu daftar tugasnya dibacakan, dan daftar itu adalah daftar paling aneh yang pernah Liora dengar.

Membawa kotak tinta ketika Tuan Putri berpindah ruangan, walaupun kotak itu ringan dan Tuan Putri punya dua tangan yang sehat. Berdiri di sisi kanan, bukan kiri, karena sisi kiri untuk orang lain. Mencicipi air minum, yang ternyata bukan untuk mencari racun, karena menurut Tuan Putri air dari sumur timur rasanya seperti logam, dan ia tidak mau diberi air itu dua kali. Berjalan setengah langkah di belakang. Tidak berbicara kepada siapa pun di koridor tanpa izin, termasuk kepada pelayan manusia, terutama kepada pelayan manusia.

“Kenapa terutama pelayan manusia?”

“Karena mereka akan bertanya macam-macam kepadamu, dan kau akan menjawab, karena kau tidak bisa menahan mulutmu. Dan apa pun yang kaujawab akan sampai ke orang yang tidak kuinginkan tahu, dalam bentuk yang lebih bodoh daripada aslinya.”

“Aku bisa menahan mulutku.”

“Buktinya kau sedang tidak menahannya sekarang.”

Sepanjang pagi itu Liora membawa kotak tinta ke empat ruangan berbeda dan tidak satu kali pun kotak itu dibuka.

Pada lonceng kelima, Tuan Putri berhenti menulis dan melihat ke arahnya tanpa berkedip sampai Liora memeriksa bagian depan pakaiannya sendiri.

“Kau sudah makan?”

“Belum.”

“Kenapa belum?”

“Karena aku dipanggil sebelum lonceng kedua.”

Tuan Putri meletakkan penanya, menarik tali lonceng di dinding dua kali, dan kembali menulis. Delapan menit kemudian seorang pelayan datang membawa nampan berisi roti, mentega, dan sepotong daging dingin yang di dapur bawah hanya keluar pada hari besar.

“Di meja sudut,” kata Tuan Putri, tanpa mengangkat kepala. “Dan jangan berdiri sambil makan. Berdiri sambil makan itu kebiasaan orang dapur.”

Liora duduk di meja sudut dan makan, dan sepanjang waktu itu tidak ada satu kata pun yang diucapkan di ruangan itu.

Sesudah selesai, ia berdiri lagi di sisi kanan, setengah langkah di belakang, dan baru pada saat itu ia menyadari bahwa nampan tersebut berisi tiga potong roti, dan bahwa tidak ada seorang pun di ruangan itu yang memakan roti selain dirinya, dan bahwa pemilik ruangan itu sudah tidak bisa memakan roti sejak tahun kedelapan umurnya.

Ia menyimpan hal itu di dalam daftar yang tidak ia beri nama.

Daftar tersebut sudah berisi empat butir pada pagi itu, dan keempatnya adalah hal yang akan terdengar seperti karangan apabila diceritakan kepada siapa pun di dapur bawah.

Butir pertama, dari tahun pertamanya, mengenai anak tangga ketiga.

Butir kedua mengenai selot besi di pintu kamar tanpa jendela, yang menurut aturan rumah tangga Caelrath tidak boleh dipasang di kamar pelayan mana pun, dan yang dipasang di sana oleh seseorang yang tidak pernah mengaku.

Butir ketiga mengenai cara anak itu melarang orang lain menyentuhnya di depan tamu, dengan kalimat yang selalu disusun sedemikian rupa sehingga alasannya adalah hak milik dan bukan hal yang lain.

Dan butir keempat, yang baru ditambahkan pagi itu, mengenai makanan yang datang delapan menit sesudah tali lonceng ditarik dua kali, di ruangan tempat tidak ada penghuni yang memerlukan makanan.

Menjelang tengah hari ia diberi tugas pertamanya yang sesungguhnya.

“Bawa ini ke meja juru tulis di lantai dasar,” kata Tuan Putri, sambil menyodorkan sehelai kertas yang dilipat dua dan tidak disegel. “Serahkan kepada orang yang duduk paling kiri, bukan kepada yang lain. Tunggu sampai ia menuliskannya di buku, lalu kembali.”

Liora mengambil kertas itu.

“Jangan dibaca,” kata Tuan Putri.

“Aku tidak akan membacanya.”

“Aku tahu. Aku tetap mengatakannya.”

Turun empat lantai, menyeberangi koridor dapur, dan sampai di meja panjang tempat empat orang juru tulis duduk berjajar di bawah jendela tinggi. Yang paling kiri seorang laki-laki tua dengan jari yang hitam di tiga tempat.

[[gambar:lorong]]

Ia membaca kertas itu, mencatat sesuatu di bukunya, dan menyerahkan kertasnya kembali.

“Bilang kepada Tuan Putri bahwa jawabannya tiga minggu, bukan dua,” katanya. “Dan bilang bahwa saya yang bilang begitu, supaya beliau marahnya kepada saya.”

“Baik, Tuan.”

“Kau yang dari utara itu?”

“Iya.”

Laki-laki itu mengangguk dan kembali ke pekerjaannya, dan sesudah empat langkah ia memanggil lagi tanpa mengangkat kepala.

“Nak. Kalau beliau menyuruhmu membawa kertas yang tidak disegel, itu kertas yang boleh kaubaca. Yang tidak boleh dibaca selalu disegel.” Jarinya yang hitam menunjuk pintu. “Lantai empat lewat tangga kanan. Yang kiri lewat sayap barat, dan sayap barat bukan tempatmu.”

Liora naik lewat tangga kanan.

Enam tahun kemudian ia mengetahui bahwa laki-laki tua itu bernama Oben, bahwa ia bekerja di meja tersebut selama empat puluh satu tahun, dan bahwa pada malam ketujuh belas Musim Luruh Tahun Perjanjian 10 ia termasuk dua ratus tiga puluh satu orang yang berada di dalam aula.

Siangnya ada tamu dari luar istana.

Liora disuruh berdiri di belakang kursi Tuan Putri sambil memegang baki, dan di atas baki itu ada satu gelas kosong. Ia berdiri selama hampir tiga jam. Para tamu berbicara tentang perbatasan, tentang panen manusia di desa-desa selatan dengan cara yang membuat kata panen terdengar seperti urusan pajak, dan sesekali mereka melihat ke arah Liora dan tersenyum.

“Jadi itu yang dari Vren,” kata salah seorang dari mereka, seorang lelaki berjanggut rapi. “Boleh saya lihat giginya?”

“Tidak boleh,” kata Tuan Putri, tanpa menoleh.

“Saya cuma penasaran bentuknya.”

“Dan saya cuma tidak suka orang memasukkan tangan ke mulut barang saya. Nanti tangan Anda hilang, lalu saya yang disalahkan, lalu ada surat, lalu ada rapat. Saya benci rapat.”

Semua orang tertawa, termasuk lelaki berjanggut itu.

Liora berdiri di belakang kursi dengan baki dan gelas kosong, dan ia tidak tahu harus menyimpan kejadian itu di bagian mana dari kepalanya. Dirinya baru saja disebut barang, dan dirinya baru saja tidak jadi diperiksa giginya.

Sore harinya ia mengerti bahwa kedua hal itu tidak perlu dipisahkan.

Seorang pelayan manusia menjatuhkan sebuah piring kecil di koridor lantai tiga. Bukan pecahan yang besar. Piring itu memang sudah retak sebelumnya, dan Liora tahu persis karena ia yang mencuci piring itu dua minggu sebelumnya di dapur bawah.

Yang lewat pada saat itu adalah Tuan Putri, dengan Liora setengah langkah di belakangnya.

Pelayan itu langsung berlutut dan mulai memunguti pecahannya dengan tangan telanjang, cepat-cepat, sambil mengucapkan maaf berulang-ulang.

Tuan Putri berhenti. Ia melihat pecahan itu, lalu melihat tangan pelayan itu, lalu melihat lantainya.

“Darahmu di lantaiku,” katanya.

“Maaf, Tuan Putri. Maaf. Saya bersihkan sekarang juga.”

“Nyonya Harwen,” panggil Tuan Putri, tidak keras, tetapi Nyonya Harwen muncul dari tikungan dalam waktu yang membuat Liora menduga perempuan itu memang selalu ada di tikungan mana pun. “Dia menumpahkan darah di koridor. Urus.”

“Baik, Tuan Putri. Berapa?”

“Terserah. Jangan di depanku.”

Lalu ia melanjutkan jalannya, dan Liora harus ikut, setengah langkah di belakang, karena itu perintah pertama yang diberikan kepadanya pagi tadi.

Mereka berjalan lima belas langkah sebelum Liora berhenti.

“Dia cuma menjatuhkan piring.”

Tuan Putri terus berjalan dua langkah lagi, lalu berhenti juga, tetapi tidak menoleh.

“Piringnya sudah retak,” kata Liora. “Aku yang mencucinya. Retaknya dari dulu. Siapa pun yang membawanya hari ini pasti akan menjatuhkannya.”

“Dan?”

“Dan kau menghukum dia untuk sesuatu yang bukan salahnya.”

“Aku tidak menghukumnya karena piring.” Suaranya datar. “Aku menghukumnya karena berdarah di lantai, di depan orang. Kalau ia memungutnya dengan kain, tidak ada yang terjadi. Semua orang di rumah ini tahu aturan itu kecuali kau.”

“Itu aturan gila.”

“Itu aturan yang membuat rumah ini bisa menampung dua ratus orang berjantung tanpa ada yang mati setiap minggu.” Akhirnya ia menoleh. Wajahnya tidak marah, dan itu lebih buruk daripada marah. “Kau pikir darah di lantai cuma kotoran? Di koridor itu tadi ada sebelas pintu. Kalau yang keluar dari salah satunya sedang lapar dan kurang tidur, bukan aku yang bisa menghentikannya, dan pelayan itu tidak akan sempat berteriak.”

Liora membuka mulut, lalu menutupnya.

“Dua ratus orang berjantung,” kata Liora. “Kau hafal angkanya.”

“Aku hafal angka semua hal di rumah ini.”

“Termasuk berapa yang hilang setiap tahun?”

Tuan Putri tidak menjawab hal itu, dan tidak menoleh, dan berdiri di koridor lantai tiga itu selama kira-kira tiga hitungan tanpa melanjutkan langkahnya.

“Nah,” kata Tuan Putri. “Sekarang kau mengerti kenapa dia dihukum dan bukan dibunuh. Jalan.”

Mereka berjalan lagi.

Liora mencari tahu apa arti “urus” pada malam harinya, lewat Vera, karena ia tidak bisa tidur sebelum mengetahuinya.

Artinya upah dua minggu dipotong, dan tiga hari bekerja di gudang es, dan nama perempuan itu dicatat di halaman belakang buku Nyonya Harwen, yang menurut Vera adalah halaman yang sebaiknya tidak memuat nama siapa pun dua kali.

“Dia tidak dibunuh?”

“Tidak.”

“Di dapur orang bilang—”

“Di dapur orang bilang banyak hal.” Vera memasukkan kayu ke tungku. “Dengar. Di rumah ini ada dua macam hukuman. Yang ditulis di buku, dan yang tidak. Yang ditulis di buku itu berat, dan kau akan membencinya, dan kau akan selamat. Yang tidak ditulis di buku tidak pernah kaudengar, karena orangnya tidak ada lagi untuk menceritakannya.”

Liora duduk di bangku dapur itu dengan tangan di pangkuannya.

“Jadi dia menuliskannya di buku supaya—”

“Aku tidak bilang begitu,” kata Vera cepat. “Aku tidak pernah bilang begitu, dan kau tidak pernah mendengarnya dariku. Beliau menyuruh Nyonya Harwen mengurus seorang pelayan yang berdarah di koridornya. Itu saja yang terjadi, dan itu saja yang akan kukatakan kalau ada yang bertanya.”

Sisa sore itu berlangsung seperti biasa: kotak tinta, empat ruangan, gelas kosong, berdiri. Pada suatu saat Tuan Putri mengirimnya ke taman untuk menghitung sesuatu yang tidak perlu dihitung, dan Liora pergi, dan di halaman ia melewati jendela gudang tempat seseorang sedang menangis dengan cara orang dewasa yang berusaha tidak bersuara.

Ia berdiri di sana sebentar.

Lalu ia menghitung pohon, karena ia tidak punya hal lain yang bisa ia kerjakan dengan benar hari itu.

Ada dua puluh tujuh pohon di halaman belakang Vaernholm, dan sembilan di antaranya sudah mati di bagian atasnya, dan hal itu sudah berlangsung bertahun-tahun karena tidak ada satu pun pasal dalam anggaran rumah tangga gedung itu yang mengatur penebangan pohon mati di halaman belakang.

Ia menghitungnya dua kali dan mendapatkan angka yang sama dua kali, dan sesudahnya ia tetap berdiri di jendela itu, karena berdiri di jendela adalah satu-satunya bagian dari pekerjaannya hari itu yang tidak memerlukan keputusan apa pun.

Malamnya, di kamar tanpa jendela, Liora menyusun apa yang ia pelajari pada hari pertamanya sebagai pengiring, dan daftarnya pendek.

Tuan Putri bisa melarang orang menyentuhnya di depan tamu, dan pada jam yang sama bisa menyerahkan seorang perempuan untuk dihukum karena berdarah di lantai. Keduanya dilakukan dengan nada yang sama persis, dan tidak satu pun dilakukan untuk Liora.

Kedua hal itu terjadi di dalam satu hari yang sama, di gedung yang sama, oleh orang yang sama, dan tidak ada cara untuk menyusunnya sehingga keduanya cocok satu sama lain.

Ia menuliskannya di kepalanya seperti orang mencatat utang, dan isi catatan itu dua kalimat saja, yaitu bahwa anak tersebut bukan baik, melainkan hanya rapi.

Kesimpulan itu bertahan hampir seratus tahun, dan selama sembilan puluh sembilan tahun dari seratus tahun itu, kesimpulan itu memang benar.
`
  },
  {
    id: 5,
    label: "Chapter 5",
    judul: "Bangsawan yang Hilang",
    waktu: "Musim Terang sampai akhir Musim Kelam, Tahun Perjanjian 4",
    tempat: "Aula Jamuan, Istana Vaernholm",
    sudut: "Ash kept by Liora",
    gambar: "aula-jamuan",
    sisi: "vaernholm",
    cuaca: "debu",
    musik: "istana",
    latar: "lorong",
    teks: String.raw`
Tiga tahun kemudian, Liora sudah lebih tinggi daripada Tuan Putri, dan itu satu-satunya kemenangan yang ia punya.

[[tokoh:liora]]

[[tokoh:evangeline]]

[[lokasi:aula-jamuan]]

Selebihnya, hidupnya adalah lonceng kedua, kotak tinta, setengah langkah di belakang, dan taman yang harus dihitung isinya setiap kali ada yang perlu disingkirkan dari ruangan. Ia bisa membaca sekarang, cukup lancar untuk buku-buku yang dilempar ke lantai di dekatnya, dan ia sudah berhenti bertanya dari mana buku-buku itu datang.

Cara buku-buku itu sampai ke lantai sudah menjadi kebiasaan yang punya aturannya sendiri.

Tuan Putri tidak pernah menyerahkan buku. Buku jatuh. Buku tergeletak terbuka di meja dan ditinggalkan di sana selama empat jam. Buku terlempar ke arah dinding karena isinya bodoh, lalu tidak dipungut oleh siapa pun sampai keesokan harinya, dan selama malam itu ada orang di lantai empat yang membacanya di bawah lampu minyak kecil dengan jari di bawah baris, persis seperti cara yang ia tiru dari pemiliknya.

Pada tahun ketiga, Liora sudah membaca empat puluh satu buku dengan cara itu.

Di antaranya ada daftar wilayah Caelrath, dua buku hukum perjanjian, satu buku tentang penyakit kuda yang ternyata juga menjelaskan banyak hal tentang demam manusia, dan satu buku tipis berisi catatan perjalanan seorang bangsawan utara yang menulis bahwa kaum werewolf memakan anaknya sendiri apabila kelaparan.

Buku yang terakhir itu ia baca sampai habis dua kali, lalu ia kembalikan ke meja, dan keesokan harinya buku tersebut tidak ada lagi di ruangan itu.

Ia tidak pernah bertanya ke mana perginya.

Suatu sore pada tahun ketiga, Tuan Putri membacakan sebuah pasal perjanjian dengan suara keras, lalu berhenti, lalu membacanya lagi dari awal.

“Pasalnya salah tulis,” kata Liora dari sisi kanan.

“Pasal perjanjian tidak salah tulis.”

“Yang itu salah. Di baris kedua tertulis bahwa jaminan diserahkan oleh kaum kepada takhta. Di baris keenam tertulis bahwa jaminan diserahkan oleh takhta kepada kaum, padahal yang dimaksud orang yang sama.”

Ruangan itu diam selama tiga hitungan.

Lalu Tuan Putri tertawa. Bukan tawa yang ia pakai di aula, yang pendek dan dipotong di ujungnya, melainkan tawa yang membuatnya harus meletakkan bukunya di meja.

“Empat juru tulis menyalin pasal itu selama sepuluh tahun,” katanya akhirnya, “dan yang menemukan salahnya anjing dari utara yang tidak bisa membaca.”

“Aku memang tidak bisa membaca.”

“Tentu saja tidak.” Ia mengambil penanya dan membetulkan baris itu sendiri, di halaman resmi, dengan tinta, yang menurut aturan rumah itu hanya boleh dilakukan oleh kepala juru tulis. “Kalau ada yang bertanya, yang membetulkan ini aku, dan aku membetulkannya karena aku pintar.”

“Iya, Tuan Putri.”

“Dan jangan tersenyum. Kau jelek kalau tersenyum.”

Yang berubah pada tahun ketiga bukan hanya tingginya.

Vera yang pertama kali mengatakannya, dengan cara yang paling tidak enak, yaitu dengan cara praktis.

[[tokoh:vera]]

“Bawaanmu mulai keras,” katanya suatu pagi, sambil melipat kain. “Baumu.”

“Aku mandi.”

“Bukan kotor. Keras. Beda.” Vera menumpuk lipatannya. “Dulu kau bau anak kecil. Sekarang tidak.”

Liora tidak mengerti waktu itu, dan tidak ada yang menjelaskan, karena orang yang bisa menjelaskan ada di Dunhollow, empat hari perjalanan dan satu perjanjian jauhnya. Di Dataran Morrowyn, anak seusianya sudah mulai diajari hal-hal tertentu oleh orang tuanya: tentang bulan, tentang hitungan hari, tentang apa yang terjadi pada tubuh mereka menjelang usia empat belas, dan tentang mengapa seorang anak Haleth tidak boleh tidur sendirian di hutan pada minggu-minggu tertentu.

Liora hanya tahu bahwa ia mudah marah akhir-akhir ini, bahwa gusinya kadang sakit, dan bahwa pada malam-malam tertentu tidurnya terasa seperti berkelahi dengan selimut.

Ia juga tahu bahwa beberapa penghuni istana mulai melihat ke arahnya dengan cara yang berbeda.

Bukan cara Tuan Putri, yang melihat ke arahnya seperti orang melihat perabot yang kadang menjawab. Cara yang lain. Cara orang membaca daftar makanan.

Yang paling terang-terangan adalah Casimir Dren.

Rambutnya terang dan pakaiannya selalu rapi, dan umurnya, kalau dihitung dengan cara yang dipakai di istana itu, sembilan puluh tahun lebih. Ia berhenti tumbuh pada usia dua puluh, jauh sebelum ibu Liora lahir, dan wajahnya akan tetap seperti itu lama sesudah Liora tidak ada. Wangsa Dren memegang tiga wilayah di selatan dan satu suara di dewan, dan Casimir tidak pernah lupa menyebutkan keduanya.

Ia sudah tiga tahun berhenti dan tersenyum setiap kali berpapasan dengan Liora di koridor.

Dua minggu sebelum hal itu terjadi, jadwal Liora diubah tanpa penjelasan.

Tuan Putri memanggilnya pada suatu pagi dan membacakan daftar baru: kotak tinta diantar sebelum lonceng keempat, bukan sesudah; koridor lantai tiga tidak lagi dipakai, melainkan tangga timur; dan apabila Tuan Putri sedang berada di dewan, pengiringnya menunggu di ruangan penuh buku dan tidak berjalan ke mana pun.

“Kenapa diubah?”

“Karena aku yang mengatur jadwalmu dan aku sedang ingin mengubahnya.”

“Tangga timur lebih jauh enam puluh langkah.”

“Kau menghitungnya?”

“Tentu saja aku menghitungnya.”

“Enam puluh langkah tidak akan membunuhmu.” Tuan Putri kembali ke kertasnya. “Dan kalau kau melanggarnya, aku akan tahu, dan kau akan berdiri di taman menghitung pohon sampai tengah malam.”

Liora menuruti jadwal baru itu selama sebelas hari.

Pada hari kedua belas, ada kotak tinta yang harus diantar ke ruang kerja lantai tiga, dan tangga timur sedang dibersihkan dengan air sabun sehingga anak tangganya licin dan baunya menyengat, dan Liora memutuskan bahwa enam puluh langkah tidak sebanding dengan jatuh di tangga untuk kedua kalinya dalam satu tahun.

Ia lewat koridor lantai tiga.

Seratus tahun kemudian, di ruang arsip yang terbakar itu, ia menemukan selembar kertas berisi jadwal itu dengan tulisan tangan yang ia kenal, dan di pinggirnya ada satu baris yang ditulis belakangan dengan tinta berbeda: [[kertas:catatan evangeline]]*Dia tetap lewat sana. Tentu saja dia tetap lewat sana.*[[/kertas]]

[[bukti:jadwal-pengiring]]

Pada akhir musim dingin tahun itu, ia berhenti dan tidak hanya tersenyum.

Liora sedang membawa kotak tinta ke ruang kerja lantai tiga, sendirian, karena Tuan Putri sedang berada di dewan dan pengiring tidak dibawa ke dewan. Koridor lantai tiga pada jam itu selalu kosong. Liora tahu jam-jam kosong di seluruh bangunan ini, dan ia selalu memilih jam kosong, karena kosong berarti tidak ada yang melihat.

Pada hari itu, kosong berarti tidak ada yang melihat.

“Anjingnya Tuan Putri,” kata Casimir, muncul dari pintu ruang simpan. “Sendirian.”

“Permisi, Tuan.”

“Tentu, tentu.” Ia tidak bergeser. “Kau tahu, aku sudah lama penasaran. Tiga tahun. Itu lama sekali untuk penasaran.”

Liora menghitung jarak ke tangga. Dua belas langkah ke belakang, lalu kanan.

“Mereka bilang baunya berbeda,” kata Casimir. “Kaum kalian. Mereka bilang ada yang membuat kepala panas. Aku tidak pernah mencoba. Ayahku dulu pernah, sebelum perjanjian, dan ia bilang rasanya seperti minum air sungai sesudah bertahun-tahun minum air sumur.”

“Perjanjian melarangnya.”

“Perjanjian melarang membunuh jaminan.” Ia tersenyum, dan giginya tidak memperlihatkan apa pun yang tidak dimiliki manusia, dan entah mengapa hal itu lebih menakutkan. “Tidak ada satu kata pun di dalamnya soal mencicipi.”

Liora mundur satu langkah, dan Casimir maju dua.

Sesudah itu, semuanya berlangsung dalam waktu yang lebih singkat daripada yang pernah ia duga.

Tangan Casimir di rahangnya, mendorong kepalanya ke samping, dengan kekuatan yang tidak sepadan dengan lengan setipis itu. Kotak tinta jatuh. Liora meronta dan tidak bergerak sedikit pun, dan untuk satu detik penuh ia merasakan hal yang paling ia takuti sejak kereta hitam itu: bahwa tubuhnya sendiri tidak cukup.

Lalu tangan kirinya menemukan kendi tembaga di atas meja koridor.

Ia tidak mengayunkannya seperti anak-anak. Bram mengajarinya memasang perangkap untuk rubah, dan rubah mati karena sudut, bukan karena tenaga. Liora memukul ke atas, ke pangkal hidung, dengan bibir kendi, dan bunyi yang dihasilkannya adalah bunyi basah yang kemudian ia dengar lagi berkali-kali di dalam mimpinya selama bertahun-tahun.

Casimir melepaskannya dan mundur.

Darah vampir, ternyata, tidak berbeda warnanya. Itu yang Liora pikirkan ketika melihat tangan Casimir menutupi wajahnya, dan ketika ia menyadari bahwa dirinya masih memegang kendi itu dan masih bergerak maju, bukan mundur.

Pukulan kedua merobek pipi Casimir dari tulang pipi sampai ke rahang.

Ia juga merasakan sesuatu yang lain pada saat itu, sesuatu yang naik dari perut ke tengkuk, panas dan enak dan menjanjikan bahwa kalau ia membiarkannya sedikit lagi, kendi itu tidak akan diperlukan.

“Jangan berubah,” kata suara ayahnya di kepalanya. “Jangan pernah.”

Ia menjatuhkan kendi itu dan lari.

Sidangnya digelar keesokan paginya di ruang berkubah, dan yang hadir jauh lebih banyak daripada yang hadir pada hari penyerahannya dulu.

Casimir Dren duduk di kursi, wajahnya sudah bersih, dan luka di pipinya sudah menutup menjadi garis merah muda tipis yang akan hilang dalam dua hari. Itu bagian yang membuat Liora merasa paling tidak berdaya, karena ia sudah mengerahkan segalanya dan hasilnya adalah goresan yang sembuh sebelum lebam di rahangnya sendiri memudar.

[[gambar:istana]]

Nyonya Harwen membacakan laporannya. Di dalam laporan itu tidak ada satu kalimat pun tentang ruang simpan, tentang tangan di rahang, atau tentang kata mencicipi. Yang ada hanya: jaminan Haleth menyerang seorang bangsawan Wangsa Dren dengan benda tumpul di koridor lantai tiga, tanpa provokasi yang dapat dibuktikan.

[[tokoh:harwen]]

Tuan Putri duduk di kursinya yang terlalu besar, kakinya masih belum sampai lantai, dan mendengarkan semuanya tanpa ekspresi.

“Jaminan,” kata Nyonya Harwen kepada Liora, “apakah kau mengakui perbuatanmu?”

“Dia mencoba menggigitku.”

“Yang kutanya, apakah kau mengakuinya.”

“Dia mencoba menggigitku di ruang simpan lantai tiga. Aku memukulnya karena dia memegang kepalaku dan aku tidak bisa lepas.”

Di ruangan itu ada tiga puluh orang, dan tidak satu pun di antara mereka yang terkejut. Itu yang paling Liora ingat. Bukan tuduhan, bukan laporan palsu, melainkan tiga puluh wajah yang mendengar kalimat itu dan tidak menganggapnya penting.

“Tuan Dren,” kata Nyonya Harwen, “apakah Anda menyentuh jaminan ini?”

“Saya menyapanya di koridor,” kata Casimir. “Sesudah itu saya dipukul dua kali dengan kendi. Saya tidak tahu kebiasaan kaum mereka soal sapaan.”

Beberapa orang tertawa.

Lalu Tuan Putri berbicara untuk pertama kalinya, dan ruangan itu diam.

“Jaminan itu milik rumah ini,” katanya. “Kerusakan padanya adalah kerugian rumah ini, dan kerusakan yang dibuatnya adalah tanggung jawab rumah ini. Jadi aku yang memutuskan, dan bukan dewan, dan bukan Wangsa Dren.”

“Tuan Putri,” kata Casimir, “dengan hormat, wajah saya...”

“Wajah Anda sudah sembuh. Saya bisa melihatnya dari sini.” Ia bahkan tidak menoleh ke arah Casimir. “Dan Anda membual soal ayah Anda di koridor lantai tiga pada jam kosong, dengan suara yang cukup keras untuk didengar dua pelayan di ruang sebelah, yang keduanya sudah saya tanyai pagi tadi.”

Ruangan itu bergerak sedikit.

Untuk satu detik, Liora mengira semuanya akan berbalik.

Lalu Tuan Putri menoleh kepadanya.

“Dan kau,” katanya, “memukul seorang bangsawan di dalam rumahku dengan kendi tembaga, dua kali, dan yang kedua ketika ia sudah mundur. Yang pertama adalah membela diri. Yang kedua adalah kesenangan.”

Liora membuka mulut untuk membantah dan menyadari, dengan kaget, bahwa ia tidak bisa.

“Tiga hari di ruang bawah tanah,” kata Tuan Putri. “Tanpa makan. Dan sebelum turun, kau minta maaf kepada Tuan Dren di depan semua orang di ruangan ini, dengan suara yang jelas.”

Ruangan itu akhirnya mendapatkan apa yang ia tunggu sejak pagi.

Liora meminta maaf. Ia melakukannya dengan suara yang jelas, seperti yang diperintahkan, dan ia menatap lantai batu hitam di depan sepatu Casimir Dren sambil mengucapkannya, dan selama bertahun-tahun sesudahnya ia tidak pernah sanggup mengingat kalimat persisnya, hanya bunyi tawa yang pendek di barisan belakang.

Tiga hari di ruang bawah tanah terasa seperti sembilan.

Dua pelayan yang disebut Tuan Putri di ruang berkubah itu bernama Rell dan Mira, dan keduanya bekerja di ruang simpan lantai tiga.

Liora baru mengetahui nama mereka enam hari sesudah ia keluar dari ruang bawah tanah, dari Vera, yang mengatakannya dengan nada orang yang sedang membetulkan kesalahpahaman dan bukan dengan nada orang yang sedang memuji siapa pun.

“Mereka ditanyai pagi-pagi sekali,” kata Vera. “Sebelum sidangnya. Berdua, terpisah, di ruangan yang berbeda, oleh beliau sendiri, dan bukan oleh Nyonya Harwen.”

“Apa yang ditanyakan?”

“Apa yang mereka dengar dari ruang sebelah. Itu saja. Tidak ditanya siapa yang benar, tidak ditanya pendapat mereka.” Vera mengangkat bahu. “Dan sesudah sidang, keduanya dipindahkan ke sayap selatan pada hari yang sama. Jauh dari lantai tiga, jauh dari Wangsa Dren.”

Liora memikirkan hal itu di tangga dapur selama beberapa waktu.

“Jadi dia melindungi mereka.”

“Aku tidak bilang begitu.”

“Tapi—”

“Beliau memindahkan dua orang pelayan karena beliau sedang ingin memindahkan dua orang pelayan,” kata Vera, dan kali ini ia menoleh. “Nak, dengar aku sekali ini. Jangan susun cerita tentang orang di lantai atas. Siapa pun yang menyusun cerita tentang mereka akan mencintai ceritanya sendiri, dan cerita tidak pernah menolong siapa pun di rumah ini.”

Pada hari keempat ia keluar dan tidak ada yang membicarakan kejadian itu lagi. Tam menyelipkan sepotong daging kering ke tangannya di tangga dapur tanpa berkata apa-apa. Vera mengganti perban di tangannya dan mengomel soal luka yang dibiarkan kotor. Hidup di istana itu melanjutkan dirinya sendiri, seperti biasa.

Sembilan hari kemudian, Casimir Dren tidak ada.

Liora menyadarinya pada jamuan, karena kursi di sisi kiri meja panjang itu kosong, dan karena di istana ini kursi kosong selalu lebih berisik daripada kursi terisi. Pada hari-hari berikutnya ia mendengar dua keterangan, keduanya diucapkan sama ringannya.

Bahwa Tuan Dren pulang mendadak ke wilayahnya di selatan karena urusan keluarga.

Dan bahwa Wangsa Dren, tiga minggu sesudah itu, menyerahkan satu suaranya di dewan kepada takhta tanpa syarat.

Liora bertanya kepada Vera, sekali, dengan hati-hati.

“Jangan tanya soal kursi kosong,” kata Vera. “Di rumah ini, kursi kosong itu cuaca. Datang, pergi, tidak ada yang bikin.”

Yang Liora tahu dengan pasti hanya satu hal, yaitu bahwa pada malam ketujuh setelah ia keluar dari ruang bawah tanah, Tuan Putri tidak ada di ruangan penuh buku itu, dan juga tidak ada pada malam kedelapan, dan ketika ia kembali pada malam kesembilan, pita rambutnya warna lain.

Ada satu hal lagi yang ia simpan dari minggu-minggu tersebut, dan hal itu tidak cocok dengan kesimpulan mana pun yang ia susun, sehingga ia menyimpannya tanpa kesimpulan sama sekali.

Pada malam kesembilan, ketika Tuan Putri kembali ke ruangan penuh buku dengan pita rambut yang warnanya lain, ada bau di ruangan itu yang tidak seharusnya ada.

Bukan bau darah. Liora sudah hafal bau darah di gedung itu.

Bau tanah basah dan air sungai, jenis yang menempel di pakaian orang yang berada di luar gedung semalaman pada musim dingin, dan di bagian bawah gaun hitam itu ada lumpur kering yang sudah disikat tetapi tidak sampai bersih.

Liora tidak mengatakan apa-apa tentang hal itu.

Ia juga tidak menanyakan mengapa seseorang yang punya dua ratus orang berjantung di dalam gedungnya sendiri harus mengerjakan urusan semacam itu dengan kakinya sendiri, di luar, pada malam hari, pada musim dingin.

Ia mengambil kotak tinta, berdiri di sisi kanan, setengah langkah di belakang, dan menghitung pohon di taman ketika disuruh, dan pada malam itu ia membaca buku yang tergeletak terbuka di meja sampai lonceng kesebelas.

Liora menyusun kejadian itu dengan bahan yang ia punya, dan kesimpulannya masuk akal.

Bahan yang ia punya ada empat, dan keempatnya ia hafal sampai seratus tahun kemudian.

Seorang bangsawan selatan mempermalukan takhta dengan membual di koridor, lalu kehilangan satu suara di dewan, dan Tuan Putri mendapatkan apa yang ia inginkan dari Wangsa Dren.

Keempat bahan itu kelihatan cukup pada umur tiga belas tahun dan tidak cukup sama sekali pada umur seratus delapan belas tahun.

Yang tidak masuk akal di dalam kesimpulan itu hanya satu hal, yaitu lumpur kering di bagian bawah gaun hitam itu, karena urusan satu suara di dewan tidak memerlukan seorang pun berada di luar gedung semalaman pada musim dingin.

Ia menyimpan hal itu juga, di dalam daftar yang tidak ia beri nama, sebagai butir kelima.

Dirinya sendiri, dalam urusan itu, hanyalah kendi tembaga.
`
  },
  {
    id: 6,
    label: "Chapter 6",
    judul: "Dongeng tentang Abu",
    waktu: "Malam badai Musim Kelam, Tahun Perjanjian 4",
    tempat: "Kamar Tuan Putri, Istana Vaernholm",
    sudut: "Ash kept by Liora",
    gambar: "dongeng",
    sisi: "vaernholm",
    cuaca: "hujan",
    musik: "dongeng",
    latar: "hujan",
    teks: String.raw`
Musim dingin di Vaernholm tidak berbunyi.

Itu yang paling sulit dibiasakan. Di Dunhollow, musim dingin berarti kerja: memperbaiki atap sebelum salju berat, menghitung jatah, menambal kandang, tidur berdesakan di ruang tengah karena menghemat kayu lebih berguna daripada menjaga harga diri. Rumah itu penuh bunyi orang yang kedinginan bersama-sama.

Di istana ini, salju turun dan tidak ada yang berubah. Tidak ada perapian tambahan, karena sebagian besar penghuninya tidak merasa perlu. Tidak ada orang berkerumun. Koridor tetap sama dinginnya seperti bulan-bulan lain, dan satu-satunya tanda bahwa musim sudah berganti adalah jendela yang berembun dari dalam dan jumlah pelayan manusia yang batuk di dapur bawah.

Liora menghabiskan musim dingin keempatnya dengan dua lapis pakaian, tangan yang pecah-pecah, dan kemarahan yang sudah berubah bentuk.

[[tokoh:liora]]

Kemarahan tahun pertama adalah kemarahan yang ingin memukul sesuatu. Kemarahan tahun keempat lebih rapi. Ia mengerjakan tugasnya dengan baik, menjawab seperlunya, dan menyimpan hitungan di kepalanya: berapa hari sejak ia di sini, berapa kali ia dipanggil anjing hari itu, berapa bulan lagi sampai musim semi.

Pada minggu kedua musim itu, atap gudang samping bocor.

Liora mengetahuinya sebelum siapa pun di lantai atas, karena ia lewat halaman belakang setiap pagi dan karena bunyi air yang jatuh ke kayu berbeda dari bunyi air yang jatuh ke batu. Ia melaporkannya kepada Nyonya Harwen, yang mencatatnya, dan catatan itu masuk ke dalam daftar perbaikan yang akan dikerjakan pada musim semi, karena tukang kayu istana tidak bekerja di luar gedung pada Musim Kelam.

[[tokoh:harwen]]

Di dalam gudang samping itu ada enam karung tepung dan empat karung kacang kering, yang merupakan seluruh jatah dapur bawah untuk dua bulan berikutnya.

Liora memperbaikinya sendiri pada hari ketiga.

Ia mengerjakannya pada jam kosong, dengan papan sisa dari tumpukan kayu bakar dan paku yang ia pinjam dari ruang simpan tanpa bertanya kepada siapa pun, dan ia naik ke atap itu lewat tong air yang dibalik. Pekerjaannya jelek. Ayahnya akan membongkarnya dan menyuruhnya mengulang. Tetapi pekerjaan yang jelek pada atap yang bocor tetap lebih baik daripada daftar perbaikan musim semi.

Nyonya Harwen tidak pernah menyebutkannya.

Tam yang menyebutkannya, empat hari kemudian, di tangga dapur, dengan wajah yang tidak bisa dibaca.

[[tokoh:tam]]

“Tepungnya selamat,” katanya.

“Bagus.”

“Kau tahu kalau ketahuan, kau yang disalahkan karena memanjat gedung?”

“Iya.”

“Tapi kau tetap naik.” Tam mengangkat embernya. “Kau aneh, Haleth.”

“Kalau tepungnya habis, yang kena siapa?” kata Liora.

“Kami.”

“Nah.”

“Tapi yang dihukum karena memanjat gedung juga kami,” kata Tam. “Itu yang aku maksud. Di rumah ini dua-duanya kami.”

Liora memikirkan kalimat tersebut sepanjang sore itu dan tidak menemukan satu pun bagian di dalamnya yang salah.

Itu kalimat yang paling mendekati terima kasih yang pernah Liora terima di gedung itu selama empat tahun, dan ia menyimpannya.

Pada malam badai di pertengahan musim, hitungan itu terganggu.

Angin datang dari arah timur dan membawa salju yang menempel di jendela seperti pasir. Di lantai empat, bunyi anginnya seperti seseorang yang terus-menerus menggeser perabot berat di lantai atas. Liora sedang di ruangan penuh buku, duduk di lantai di tempat biasanya, menunggu disuruh, dan Tuan Putri sedang mengerjakan sesuatu yang sudah tiga malam ia kerjakan tanpa pernah menjelaskan apa.

[[tokoh:evangeline]]

[[lokasi:kamar-tuan-putri]]

Lalu lampu-lampu padam.

Bukan semuanya. Angin menemukan celah di salah satu jendela atas dan masuk ke ruangan itu dalam satu embusan panjang, dan delapan dari sebelas lilin mati sekaligus. Kertas-kertas beterbangan. Salah satu jendela membanting dirinya sendiri sampai kacanya retak di sudut.

Liora bangkit tanpa disuruh, menutup jendela itu, dan menahannya dengan bahunya sementara tangannya mencari kaitnya.

“Jangan dipaksa,” kata Tuan Putri di belakangnya. “Kaitnya sudah bengkok dari dulu. Ganjal dengan buku.”

“Buku yang mana?”

“Yang mana saja.”

“Nanti kaumarahi.”

“Aku tidak pernah marah soal buku.”

“Kau marah soal buku minggu lalu.”

“Aku marah soal kau menaruh buku di atas gelas. Itu berbeda.” Ada bunyi orang bangkit dari bantal. “Pakai yang paling tebal di tumpukan dekat kakimu. Isinya catatan pajak garam. Tidak ada yang akan menangis kalau dia basah.”

Liora mengganjal jendela itu dengan catatan pajak garam.

Ketika ia berbalik, ruangan itu tinggal punya tiga lilin, semuanya di dekat meja, dan sisanya gelap. Di luar, angin masih mendorong-dorong bangunan. Lampu minyak di koridor juga padam, yang berarti ia tidak bisa pulang ke kamarnya tanpa meraba dinding sepanjang jalan, dan meraba dinding di lantai empat pada malam hari adalah cara paling mudah untuk berpapasan dengan seseorang dalam gelap.

“Duduk,” kata Tuan Putri. “Kau tidak boleh keluar sampai lampu koridor dinyalakan lagi.”

“Aku bisa menghitung pintunya.”

“Aku tahu kau bisa menghitung pintunya. Aku tidak ingin menjelaskan kepada dewan kenapa jaminan perdamaian dimakan di koridorku sendiri karena aku terlalu malas melarangnya keluar.”

Maka Liora duduk kembali.

Untuk beberapa waktu tidak ada yang bicara. Tuan Putri tidak melanjutkan pekerjaannya; cahaya tiga lilin tidak cukup untuk membaca, bahkan untuk mata yang bisa melihat dalam gelap jauh lebih baik daripada mata Liora. Ia duduk bersandar ke kaki meja, di lantai, yang baru pertama kali Liora lihat.

“Di tempatmu, malam seperti ini bagaimana?” tanya Tuan Putri setelah beberapa waktu.

Liora mengangkat kepalanya. Pertanyaan itu tidak masuk ke dalam daftar pertanyaan yang biasa ia terima.

“Berisik.”

“Berisik?”

“Semua orang di ruang tengah. Perapian satu, jadi semua tidur di sana. Dua belas orang, kadang lima belas kalau ada keluarga dari lereng yang atapnya jebol.” Liora menatap lilin. “Pamanku mendengkur seperti gergaji. Anak-anak kecil menendang. Orang tua batuk. Dan sepanjang malam ada yang bangun untuk menambah kayu, lalu diomeli karena kayunya kebanyakan.”

“Kedengarannya mengerikan.”

“Iya.”

“Dan kau merindukannya.”

Liora tidak menjawab hal itu.

“Di sini juga pernah begitu,” kata Tuan Putri setelah jeda yang agak panjang. “Kata orang. Dulu sekali, waktu gedung ini masih punya seratus orang berjantung di dalamnya dan mereka tidur di aula pada musim dingin karena perapiannya cuma di sana.”

“Sekarang perapiannya ada di mana-mana dan tidak ada yang menyalakannya.”

“Karena tidak ada yang memerlukannya.”

“Aku memerlukannya.”

“Kau satu orang.”

“Pelayan dapur ada dua puluh enam orang,” kata Liora. “Penjaga manusia sebelas. Tukang kebun empat. Juru tulis empat. Semuanya berjantung, dan semuanya kedinginan sejak bulan lalu.”

Ruangan itu diam cukup lama sehingga Liora mengira ia sudah keterlaluan.

“Empat puluh lima,” kata Tuan Putri akhirnya.

“Apa?”

“Kau menyebut empat puluh lima orang. Aku cuma memeriksa apakah kau menghitungnya atau asal bicara.” Ia memutar lilin di tempatnya. “Kau menghitungnya.”

“Tentu saja aku menghitungnya.”

Dua minggu sesudah malam itu, perapian di dapur bawah dan di koridor pelayan dinyalakan setiap malam sampai akhir musim, atas perintah tertulis yang ditandatangani oleh seseorang yang menyebutkan alasannya sebagai pencegahan kerusakan pipa air.

Tidak ada pipa air di koridor pelayan.

“Kaummu punya cerita untuk malam seperti ini?” tanyanya tiba-tiba.

“Punya.”

“Ceritakan.”

“Kenapa?”

“Karena aku bosan, dan karena kalau kau tidak bercerita kau akan duduk di situ sambil menghitung sesuatu dengan bibirmu bergerak-gerak, dan itu mengganggu.”

Liora memilih cerita yang paling pendek, karena ia tidak percaya pada pertanyaan yang kelihatan ramah.

“Namanya cerita abu perapian,” katanya. “Yang membuat nama kaumku.”

“Kebetulan sekali.”

“Kau yang bertanya.” Liora memandang lilin yang paling dekat. “Dulu ada lembah yang terbakar habis. Tidak ada yang tersisa, tidak pohon, tidak rumah, tidak ternak. Orang-orang yang selamat mau pergi, karena tanah hangus tidak bisa dimakan. Tapi ada satu keluarga yang tinggal. Mereka mengumpulkan abu dari seluruh lembah, menimbunnya di satu tempat, dan tidur di atasnya supaya panasnya tidak habis semalaman.”

“Konyol. Abu tidak menyimpan panas selama itu.”

“Ini cerita.”

“Teruskan.”

“Pagi harinya mereka meniup timbunan itu dan masih ada baranya. Dari bara itu mereka menyalakan api lagi, dan dari api itu mereka memasak, dan dari masakan itu orang-orang yang tadinya mau pergi memutuskan tinggal.” Liora mengangkat bahu. “Haleth artinya abu yang ditimbun semalaman. Nenek-nenek di desaku memakainya untuk memuji anak yang pendiam.”

Tuan Putri tidak langsung menjawab.

“Jadi kaummu bangga pada orang yang tidur di atas abu,” katanya akhirnya.

“Kami bangga pada orang yang tidak pergi.”

“Itu kedengarannya seperti pujian untuk orang yang tidak punya tempat tujuan.”

“Bisa jadi,” kata Liora. “Kami tetap menamainya begitu.”

“Siapa yang menamainya?”

“Orang yang tidur di atas abu itu. Dia yang pertama memakainya, dan sesudah itu semua keturunannya memakainya, dan sekarang ada dua ratus orang di Dataran Morrowyn yang memakai nama itu tanpa pernah tidur di atas abu sama sekali.”

[[gambar:selimut]]

“Dan kau sekarang di sini.”

“Iya.”

“Jadi namamu salah.”

Liora tidak menjawabnya, karena jawaban yang benar adalah bahwa ia tidak pergi melainkan dibawa, dan karena mengucapkan hal itu di dalam gedung itu termasuk ke dalam daftar hal yang tidak ia izinkan keluar dari mulutnya sendiri.

Angin menggeser sesuatu di lantai atas.

“Rumah ini juga punya cerita tentang abu,” kata Tuan Putri. “Dan ceritanya lebih bagus daripada ceritamu.”

“Ceritakan.”

“Kau tidak bilang tolong.”

“Kau juga tidak.”

Untuk sesaat tidak ada apa-apa, lalu terdengar bunyi pendek yang mungkin dengusan dan mungkin tawa, dan Liora memutuskan untuk tidak memeriksanya.

“Kalau salah satu dari kami mati,” kata Tuan Putri, “yang tersisa cuma abu. Kau sudah tahu itu.”

Liora tahu. Semua anak di Dataran Morrowyn tahu, dan diajari menghitungnya sebagai keuntungan: mereka tidak meninggalkan mayat, jadi tidak ada yang bisa dikubur, jadi tidak ada yang bisa dihormati.

“Tapi yang tidak diceritakan orang luar,” lanjutnya, “adalah soal tetes terakhir. Ketika salah satu dari kami habis, ada satu tetes yang tidak ikut menjadi abu. Satu saja. Dongengnya bilang tetes itu tidak bisa mengering, tidak bisa busuk, dan tidak bisa dicuri.”

“Kenapa tidak bisa dicuri?”

“Karena dia tidak berguna di tangan orang yang salah.” Suara Tuan Putri berubah sedikit. Bukan lebih lembut. Lebih rata, seperti orang yang mengulang kalimat yang pernah ia dengar persis seperti itu. “Kalau tetes itu disimpan oleh orang yang tepat, cukup lama, yang punya abu itu bisa kembali.”

Liora menegakkan punggungnya.

Angin menekan jendela yang diganjal catatan pajak garam itu, dan kertas di bawah kaitnya bergeser sedikit, dan tidak ada satu pun di antara mereka berdua yang bangkit untuk membetulkannya.

Di lantai bawah ada suara pintu yang ditutup, lalu suara pintu yang ditutup lagi, jauh lebih pelan daripada yang pertama.

“Kembali bagaimana? Hidup?”

“Begitulah katanya.”

“Siapa yang tepat?”

Tuan Putri diam beberapa saat.

“Bukan yang paling sayang,” katanya. “Bukan yang paling kuat. Bukan yang paling banyak berutang budi.” Ia menarik napas yang sebenarnya tidak ia perlukan. “Dongengnya bilang, abu tidak bisa dipanggil pulang oleh orang yang ikhlas. Yang bisa menyimpannya cuma orang yang menolak melepaskan.”

Di luar, angin berhenti sebentar, seperti orang yang mengambil napas.

“Aku tidak mengerti,” kata Liora.

“Tentu saja tidak.”

“Jelaskan.”

“Orang yang ikhlas melepaskan, melepaskan. Mereka berkabung dengan benar, lalu selesai, lalu hidup lagi. Itu yang disuruh dilakukan semua orang, dan itu yang paling sehat.” Ia menggosok tepi lilin dengan kuku. “Dongengnya bilang orang seperti itu tidak bisa menyimpan tetes terakhir. Di tangan mereka, tetesnya mengering dalam semalam.”

“Jadi yang bisa cuma orang yang tidak mau menerima.”

“Yang bisa cuma orang yang salah,” kata Tuan Putri. “Yang keras kepala. Yang menyimpan barang orang mati dan marah kalau ada yang menyentuhnya. Yang tidak mau pindah kamar. Yang menunggu padahal sudah dikasih tahu tidak ada yang akan datang.” Ia berhenti. “Dongeng ini bukan dongeng yang bagus kalau dipikir baik-baik. Hadiahnya cuma untuk orang yang paling rusak.”

Liora memikirkannya, dan menemukan satu lubang.

“Berapa lama?”

“Apanya?”

“Cukup lama itu berapa lama? Setahun? Sepuluh? Dan di mana disimpannya? Dan apa yang harus dilakukan supaya dia benar-benar kembali, bukan cuma disimpan?”

Tuan Putri menoleh kepadanya, dan dalam cahaya tiga lilin itu Liora tidak bisa membaca wajahnya sama sekali.

“Kenapa kau mau tahu?”

“Karena kau menceritakan setengah.”

“Aku menceritakan yang kuingat.”

“Kau tidak pernah cuma ingat setengah.”

Itu bukan pujian, dan keduanya tahu itu bukan pujian. Tuan Putri bangkit dari lantai, merapikan gaunnya, dan berjalan ke meja.

“Pengasuhku yang menceritakannya,” katanya. “Dua kali. Sesudah itu aku tidak pernah melihatnya lagi.”

“Dia pergi?”

“Dia disuruh pergi. Di rumah ini, menceritakan dongeng itu kepada anak wangsa termasuk hal yang tidak dilakukan orang waras.” Ia menyalakan lilin keempat dari lilin ketiga, dan tangannya tidak bergetar sedikit pun. “Jadi tidak. Aku tidak akan menceritakan sisanya.”

“Kenapa?”

“Karena sisanya yang membuat orang mencoba.”

“Siapa namanya?” tanya Liora.

“Nama siapa?”

“Pengasuhmu.”

Tuan Putri berhenti dengan lilin keempat di tangannya.

Hal yang terjadi sesudah itu berlangsung tidak sampai empat hitungan, dan Liora memikirkannya berkali-kali selama seratus enam puluh sembilan tahun berikutnya tanpa pernah berhasil memutuskan apa yang sebenarnya ia lihat.

Anak itu membuka mulutnya untuk menjawab. Lalu berhenti. Lalu melihat ke arah meja, ke arah pintu, ke arah meja lagi, dengan cara orang yang sedang mencari sesuatu yang biasanya selalu ada di tempatnya.

“Aku tidak ingat,” katanya.

“Kau ingat kalimat dongengnya kata per kata.”

“Aku tahu.”

“Tapi tidak ingat namanya.”

“Aku berumur enam tahun,” kata Tuan Putri, dan nadanya sudah kembali seperti biasa, yaitu nada orang yang sedang menutup percakapan dengan cara menghina lawan bicaranya. “Kau ingat nama semua orang yang mengurusmu waktu kau berumur enam tahun?”

“Iya.”

“Semuanya?”

“Semuanya,” kata Liora. “Ada sebelas orang. Aku bisa menyebutkan urutannya.”

Tuan Putri meletakkan lilin keempat itu di meja dengan sangat hati-hati, seperti orang yang khawatir meletakkannya terlalu keras.

“Kalau begitu kau beruntung,” katanya.

Ia tidak berkata apa-apa lagi sesudah itu.

Lampu di koridor dinyalakan kembali tidak lama sesudah itu, dan Liora disuruh pergi tanpa basa-basi, seperti biasa.

Ia kembali ke kamarnya yang tanpa jendela, mengunci selot, lalu membukanya lagi, dan berbaring menghadap pintu.

Ia mengulangi kalimat terakhir dongeng itu di dalam kepalanya tiga kali sebelum tidur, bukan karena ia mempercayainya, melainkan supaya ia tidak lupa kata-katanya apabila suatu hari ada orang di Dunhollow yang bisa ia tanyai mengenai hal itu.

Cerita itu tidak ia simpan karena ia menganggapnya penting. Ia menyimpannya karena musim dingin masih dua bulan lagi, karena di kamar tanpa jendela tidak ada yang bisa dihitung, dan karena pada umur tiga belas tahun, satu-satunya hal menarik yang terjadi padanya dalam sebulan terakhir adalah seorang anak vampir yang duduk di lantai dan bercerita tentang tetes darah yang tidak mau mengering.

Ia menceritakannya sekali kepada Tam, pada musim semi berikutnya, di tangga dapur, sebagai bahan obrolan.

“Jadi kalau mereka mati, ada satu tetes yang tidak jadi abu,” kata Tam. “Dan kalau ada yang menyimpannya, mereka bisa balik.”

“Katanya begitu.”

“Bodoh.”

“Kenapa bodoh?”

“Karena yang mau menyimpannya pasti orang yang sayang,” kata Tam, sambil memindahkan embernya ke tangan yang satu lagi. “Dan orang yang sayang itu yang paling cepat menyerah, karena menyimpan barang orang mati itu sakit setiap hari. Yang kuat menyimpan barang orang mati bertahun-tahun cuma orang yang tidak terima. Dan orang yang tidak terima itu biasanya tidak waras.”

Liora tertawa waktu itu.

“Belum tentu,” kata Liora waktu itu. “Kau bisa menyimpan barang orang mati karena kesal juga.”

“Tidak ada yang menyimpan barang orang mati karena kesal selama bertahun-tahun.”

“Ada,” kata Liora, meskipun ia tidak bisa menyebutkan satu pun contohnya pada umur empat belas tahun, dan meskipun Tam sudah berjalan menjauh membawa embernya sebelum kalimat itu selesai.

Ia mengingat percakapan itu lagi pada tahun kedua puluh sesudah malam di jalan utara Dunhollow, di dalam sebuah kamar yang isinya satu peti kayu dan satu botol tanah liat, ketika tiga keluarga di desanya sudah mulai menyuruh anak-anak mereka memutar lewat lereng apabila hendak ke timur.

Bertahun-tahun kemudian, di sebuah ruang arsip, ia akan mencari dongeng itu dalam bentuk tertulis dan tidak menemukannya.

Kalimat itu tetap ia ingat, kata per kata.
`
  },
  {
    id: 7,
    label: "Chapter 7",
    judul: "Selimut dari Gudang",
    waktu: "Musim Kelam, Tahun Perjanjian 4",
    tempat: "Kamar Lantai Empat dan Gudang Bawah, Istana Vaernholm",
    sudut: "Ash kept by Liora",
    gambar: "selimut",
    sisi: "vaernholm",
    cuaca: "salju",
    musik: "dongeng",
    latar: "angin",
    teks: String.raw`
Tiga minggu sesudah badai itu, dapur bawah mulai kehilangan orang.

Bukan hilang seperti yang diceritakan Vera dulu. Hilang yang biasa: demam, batuk yang berbunyi basah, dan orang-orang yang tidak muncul di dapur selama empat hari lalu digantikan tanpa pengumuman. Musim dingin memang selalu begitu di mana pun, tetapi di Vaernholm tidak ada yang mengurusnya, karena yang mengatur rumah itu tidak pernah demam seumur hidup mereka dan menganggap demam sebagai kelalaian.

Tam termasuk yang batuk.

[[tokoh:tam]]

Liora menemukannya di tangga dapur, duduk di anak tangga keempat dengan ember di antara kedua kakinya, menunggu napasnya kembali.

[[tokoh:liora]]

“Kau harus tidur,” kata Liora.

“Kalau aku tidur, embernya tidak jalan sendiri.”

“Aku yang bawa.”

“Kau pengiring. Pengiring tidak bawa ember.” Tam mengatakannya tanpa iri, sebagai keterangan. “Nanti kau kena marah, lalu aku kena marah, lalu yang bawa ember besok dua orang lain yang juga batuk.”

Liora tetap membawa ember itu sampai ke atas, dan Tam tetap kena marah, dan keduanya menganggap urusan itu selesai.

Musim Kelam di Vaernholm dikerjakan oleh orang-orang yang tidak punya nama di dalam buku mana pun kecuali buku Nyonya Harwen, dan di dalam buku itu mereka ditulis menurut pekerjaannya, bukan menurut namanya.

[[tokoh:harwen]]

Liora sudah pernah melihat halaman itu satu kali, dari jarak dua langkah, ketika kotak tintanya diletakkan terlalu dekat. [[kertas:berkas juru]]*Dapur bawah, enam. Cuci, empat. Perapian lantai dua sampai empat, tiga.*[[/kertas]] Angka-angka itu berubah setiap minggu, dan yang berubah hanya angkanya.

Pada minggu kedua Musim Kelam, angka dapur bawah menjadi lima, dan tidak ada satu orang pun yang menjelaskan ke mana yang keenam pergi.

Liora bertanya kepada Tam di tangga dapur pada sore hari ketiga.

“Namanya Bettin,” kata Tam, sesudah batuk yang panjang. “Dari desa di seberang sungai. Demamnya naik empat hari lalu dan besoknya dia masih bekerja, dan lusanya dia tidak bangun.”

“Dia dikubur di mana?”

Tam memandangnya dengan wajah yang sudah tidak kaget pada pertanyaan semacam itu, tetapi juga tidak suka menjawabnya.

“Orang dapur tidak dikubur di tanah istana,” katanya. “Ada kereta dua minggu sekali. Jadi kalau ada yang mati sehari sesudah keretanya lewat, dia menunggu di gudang es sampai kereta berikutnya.”

Liora tidak bertanya lagi sesudah itu.

Ia menghafal namanya, karena menghafal nama adalah satu-satunya hal yang bisa ia kerjakan di gedung itu tanpa izin siapa pun, dan karena ia sudah mengerjakan hal itu sejak malam pertamanya, dan karena pada Musim Kelam Tahun Perjanjian 4 daftar nama di dalam kepalanya sudah berisi tiga puluh satu orang.

Ia menghafalnya dalam urutan tempat, bukan urutan abjad, karena urutan tempat lebih mudah diperiksa.

Dapur bawah dulu, dari tungku ke pintu belakang. Lalu ruang cuci. Lalu gudang es. Lalu sayap pelayan, kamar demi kamar, dan ia mengerjakannya setiap beberapa minggu dengan berjalan melewati tempat-tempat itu pada jam kosong dan menyebutkan nama-nama itu di dalam hatinya sambil lewat.

Ia mulai mengerjakannya pada tahun kedua, sesudah seorang tukang cuci bernama Pell tidak ada lagi di ruang cuci pada suatu pagi, dan sesudah Liora mendapati bahwa ia tidak bisa mengingat apakah nama tukang cuci itu Pell atau Dell, dan bahwa tidak ada satu orang pun di gedung itu yang bisa ia tanyai tanpa menimbulkan pertanyaan balik.

Di antara tiga puluh satu nama itu, sembilan belas sudah tidak ada lagi di gedung itu, dan ia tidak tahu ke mana dua belas dari sembilan belas itu pergi.

Tubuh Liora sendiri mulai salah pada hari keenam.

Ia mengenali urutannya sejak hari pertama: punggung yang pegal, kulit kepala yang perih kalau disentuh, dingin yang tidak bisa dihentikan dua lapis pakaian. Di Dunhollow, orang yang begini akan disuruh berbaring dekat tungku, diberi air panas dengan madu, dan diomeli sepanjang hari oleh seseorang yang mengaku hanya kebetulan lewat.

Di sini, ia punya kamar tanpa jendela dan selimut tipis yang sudah tiga tahun dipakai.

Maka ia melakukan satu-satunya hal yang terpikir olehnya: menyembunyikannya.

Ada alasan praktis untuk itu. Pertama, sandera yang sakit adalah sandera yang merepotkan, dan ia belum pernah melihat sesuatu yang merepotkan bertahan lama di istana itu. Kedua, orang sakit berbau berbeda, dan ia sudah belajar, dari cara beberapa penghuni atas melihat ke arahnya tahun ini, bahwa berbau berbeda bukan hal yang diinginkan di sini.

Selama empat hari ia berhasil.

Ia bangun di lonceng kedua. Ia membawa kotak tinta ke empat ruangan. Ia berdiri di sisi kanan, setengah langkah di belakang, mencicipi air, dan menghitung pohon di taman ketika disuruh. Ia melakukan semuanya dengan rapi, dan satu-satunya hal yang ia kurangi adalah bicara, dan tidak ada seorang pun di istana itu yang akan mengeluh karena anjing Tuan Putri lebih sedikit bicara.

[[tokoh:evangeline]]

Hari keempat hampir mengacaukan segalanya.

Sore itu ada pelajaran membaca, yang merupakan nama yang dipakai Liora di dalam kepalanya sendiri dan tidak pernah dipakai oleh siapa pun di ruangan itu. Secara resmi, yang terjadi di ruangan penuh buku pada lonceng keenam adalah Tuan Putri membaca untuk dirinya sendiri dengan suara keras, karena katanya ruangan yang terlalu sunyi membuatnya mengantuk, dan Liora kebetulan berdiri di sana memegang kotak tinta.

Secara tidak resmi, Tuan Putri membaca dengan jarinya di bawah baris, pelan, setiap kata, dan berhenti di akhir setiap baris sedikit lebih lama daripada yang diperlukan orang yang membaca untuk dirinya sendiri.

Sudah satu tahun lebih urusan itu berjalan, dan Liora sudah bisa membaca tiga perempat dari apa pun yang dibuka di meja itu, dan tidak ada satu orang pun di antara mereka berdua yang pernah menyebutkannya.

Sore itu buku yang terbuka adalah daftar wilayah, dan baris yang sedang dibaca menyebut nama sungai di sebelah utara Dataran Morrowyn, dan Liora mengucapkan nama sungai itu dengan suara keras sebelum Tuan Putri sampai ke sana.

Ruangan itu diam sebentar.

“Kau membaca dari situ?”

“Tidak,” kata Liora. “Aku tahu sungainya.”

Itu benar, dan itu juga bukan jawaban dari pertanyaannya, dan keduanya tahu hal itu.

Tuan Putri menutup bukunya dengan satu tangan, pelan, lalu menoleh.

Liora berdiri di sisi kanan, setengah langkah di belakang, sebagaimana ia selalu berdiri, dengan kotak tinta di dua tangan dan dengan punggung yang terasa seperti dipukul orang sejak pagi.

“Kemarilah.”

Liora melangkah dua langkah ke samping.

Tuan Putri memandangnya dari bawah ke atas, dari sepatu ke wajah, dengan cara yang sama seperti orang memeriksa kuda, dan Liora berdiri setegak yang ia bisa dan menahan napasnya supaya tidak terdengar.

“Hm,” kata Tuan Putri.

Lalu ia membuka bukunya lagi dan melanjutkan dari baris berikutnya, dan tidak mengatakan apa-apa lagi sampai lonceng kedelapan, dan ketika Liora keluar dari ruangan itu ia mengira bahwa ia sudah lolos.

Pada hari kelima, ia jatuh di tangga lantai tiga.

Bukan jatuh yang jauh. Empat anak tangga, dan ia menahan diri dengan siku di dinding, dan kotak tinta tidak terbuka. Ia berdiri lagi sebelum ada yang lewat. Siku kirinya memar, lututnya terbuka sedikit, dan ia membungkusnya dengan kain lap dari dapur, dan menurut hitungannya tidak ada seorang pun yang melihat.

Hitungannya salah.

Ada orang di ujung bawah tangga itu, berdiri di tempat yang tidak kena cahaya, dengan setumpuk kertas di satu tangan, dan orang itu sudah berada di sana cukup lama untuk melihat seluruhnya.

“Nona Haleth,” katanya.

Liora berdiri lebih tegak. “Tuan Ferrant.”

Laki-laki itu naik empat anak tangga sampai sejajar dengannya, melihat ke lutut yang terbuka, lalu ke kotak tinta yang tidak terbuka, dan mengangguk satu kali kepada kotak tinta tersebut, seolah-olah kotak itu yang baru saja mengerjakan sesuatu dengan baik.

“Kotaknya selamat.”

“Iya, Tuan.”

“Itu yang akan ditanyakan orang.” Ia mengeluarkan sapu tangan dari sakunya, melipatnya dua kali, dan menyerahkannya tanpa menyentuh tangan Liora. “Untuk lutut Anda. Jangan dikembalikan, saya tidak menghitung sapu tangan.”

Liora menerimanya karena menolaknya akan memakan waktu lebih lama.

Sapu tangan itu bersih, disetrika, dan di salah satu sudutnya ada huruf yang dijahit dengan benang yang warnanya hampir sama dengan kainnya, sehingga huruf itu hanya terlihat apabila kainnya dimiringkan ke arah cahaya.

“Boleh saya bertanya satu hal, Nona Haleth?”

“Boleh.”

“Berapa hari?”

Liora tidak menjawab.

“Lima, kalau saya menghitung dari hari Anda berhenti menjawab Nyonya Harwen dengan kalimat penuh,” kata Lucan Ferrant. “Empat, kalau dari hari Anda mulai memegang pagar tangga dengan dua jari. Saya tidak akan menuliskannya di mana pun. Saya hanya ingin Anda tahu bahwa di rumah ini, hal yang Anda kira tidak dilihat siapa pun biasanya dilihat oleh orang yang tidak menulis apa-apa.”

[[tokoh:lucan]]

[[gambar:dapur]]

“Mengapa Tuan memberi tahu saya?”

“Karena Anda akan lebih berguna hidup daripada mati,” katanya, persis seperti ketika ia melaporkan pembelian minyak lampu, “dan karena orang yang menyembunyikan demam di Vaernholm biasanya menyembunyikannya sampai selesai.”

Ia turun lagi ke bawah dan melanjutkan jalannya di koridor, dan Liora berdiri di tangga itu dengan sapu tangan terlipat di tangannya dan tidak bisa memutuskan apakah ia baru saja ditolong.

Sampai lama sesudahnya ia masih belum bisa memutuskannya.

Sapu tangan itu ia kembalikan dua hari kemudian, dicuci, dilipat, diletakkan di meja juru tulis lantai dasar tanpa satu kata pun, dan Lucan Ferrant tidak pernah menyebutkannya lagi seumur hidupnya.

Itu juga masuk ke dalam daftar yang tidak ia beri nama, di kolom yang berbeda.

Malam itu, Tuan Putri menyuruhnya pulang lebih awal.

“Kau sudah tidak berguna sejak sore,” katanya tanpa mengangkat kepala. “Pergi.”

“Aku masih bisa...”

“Kau menuangkan air ke sisi gelas, bukan ke dalamnya. Dua kali. Pergi.”

Liora pergi.

Di kamarnya, ia melepas pakaian luarnya, membungkus dirinya dengan selimut tipis itu dan mantel lamanya yang sekarang kekecilan, dan berbaring menghadap pintu. Demamnya naik sesudah lonceng kesembilan. Ia tahu demam naik karena bunyi di dalam telinganya berubah, dan karena dinding kamar mulai terasa jauh.

Ia tidak tidur. Ia menghitung.

Seribu dua ratus enam hari sejak kereta hitam itu. Empat musim dingin, kalau musim ini dihitung. Dua belas hari sejak terakhir kali ada yang memanggil namanya.

Hal itulah yang paling ia benci dari demam. Demam membuat hitungannya berubah sendiri menjadi hal-hal yang tidak ingin ia hitung.

Pintu dibuka pada suatu waktu menjelang tengah malam, tanpa ketukan.

Liora tahu siapa sebelum ia menoleh, karena di seluruh bangunan itu hanya ada satu orang yang membuka pintu kamar pelayan tanpa mengetuk dan tidak membawa lampu.

“Astaga,” kata Tuan Putri. “Di sini baunya seperti kandang.”

Liora mencoba bangkit dan tidak sampai duduk.

“Jangan,” kata suara itu. “Kalau kau pingsan di lantai, aku yang harus memanggil orang, dan aku tidak mau bicara dengan Nyonya Harwen malam ini.”

Ada bunyi sesuatu yang berat dilempar ke ranjang, jatuh menimpa kakinya.

“Pakai itu.”

Liora meraba. Wol. Kasar, tebal, ditenun rapat, dengan pinggiran yang sudah dijahit ulang entah berapa kali. Besarnya cukup untuk menutupi orang dewasa, dan beratnya cukup untuk membuat lututnya tertekan ke kasur.

“Ini apa?”

“Selimut. Kau tidak pernah lihat selimut?”

“Baunya kandang,” kata Tuan Putri, sebelum Liora sempat menjawab apa pun. “Jangan berterima kasih, aku tidak mencucinya.”

“Dari mana?”

[[bukti:selimut-kuda]]

“Gudang lantai dasar.” Tuan Putri berdiri di ambang pintu, tidak masuk lebih jauh. “Dulu dipakai untuk kuda di kereta musim dingin, sebelum keretanya diganti. Jadi jangan besar kepala. Itu memang untuk hewan.”

Liora menarik selimut itu sampai ke dada. Baunya debu, kayu, dan samar-samar bau kandang yang sudah lama kering, dan kehangatannya datang begitu cepat sampai matanya perih.

“Kenapa?” tanyanya.

“Kenapa apa?”

“Kenapa kau bawa sendiri? Kau bisa suruh pelayan.”

“Pelayan yang mana? Semuanya batuk. Kalau aku menyuruh mereka naik ke lantai empat malam-malam, besok dua orang lagi tidak masuk, dan sarapanku terlambat.” Jawabannya datang cepat, terlalu cepat, seperti jawaban yang sudah disiapkan di tangga. “Lagi pula aku memang mau lewat sini.”

“Kamarku di ujung koridor. Tidak ada yang mau lewat sini.”

“Kau selalu begini kalau demam? Banyak bicara dan sok tahu?”

“Iya.”

“Menyedihkan.”

Tuan Putri tidak pergi. Ia berdiri di ambang pintu itu tanpa berkata apa-apa, dan dari arah ranjang Liora hanya bisa melihat siluetnya di depan cahaya koridor, dan siluet itu kecil, tegak, serta tidak bergerak sama sekali, dengan cara yang tidak mungkin dilakukan tubuh manusia.

“Minum,” kata suara itu akhirnya. “Kendimu kosong. Aku bisa dengar dari sini.”

“Nanti.”

“Sekarang. Kalau kau mati kering di dalam rumahku karena malas mengisi kendi, aku yang akan ditanyai dewan, dan aku akan bilang jaminan itu mati karena bodoh, dan kaummu akan menuntut penjelasan, dan aku harus duduk di rapat selama empat jam. Empat jam, karena kau malas.”

Liora bangun untuk mengisi cangkirnya, mendapati kendi itu kosong, dan berdiri memegangnya.

Dari koridor terdengar bunyi langkah menjauh, lalu kembali, lalu sebuah kendi lain diletakkan di lantai di ambang pintu, agak keras, seperti orang meletakkan sesuatu untuk menunjukkan bahwa ia tidak senang meletakkannya.

“Itu dari kamarku,” kata Tuan Putri dari koridor. “Aku tidak minum air.”

Kendi itu kendi tanah liat biasa, dan Liora mengetahui pada pagi harinya bahwa kendi tanah liat biasa tidak pernah dipakai di lantai empat, karena seluruh lantai empat memakai kendi tembaga, dan karena satu-satunya tempat di gedung itu yang memakai kendi tanah liat adalah dapur bawah.

“Terima ka...”

“Jangan.” Suara itu memotong dengan cepat. “Jangan ucapkan itu. Kau tahu di rumah ini terima kasih artinya apa? Artinya kau mengaku berutang. Dan kalau kau berutang, nanti ada yang menagih, dan yang menagih belum tentu aku.”

Sunyi sebentar.

“Lagi pula aku tidak memberimu apa-apa,” kata suara itu. “Aku memindahkan kain kuda dan kendi bekas dari satu ruangan ke ruangan lain. Besok aku lupa.”

Lalu langkah itu pergi, dan kali ini tidak kembali.

Liora mengambil kendi itu dari ambang pintu, mengisi cangkirnya, meminumnya sampai habis, lalu mengisinya lagi, dan sesudah itu ia tidur sampai lonceng keenam untuk pertama kalinya sejak ia masuk ke gedung itu.

Pagi harinya, demamnya turun.

Nyonya Harwen menahannya di tangga sebelum lonceng kedua.

“Ada kain gudang di kamarmu,” katanya. “Inventaris lantai dasar.”

“Iya, Nyonya.”

“Siapa yang mengizinkan?”

Liora membuka mulut, dan sebelum ia sempat memilih antara berbohong dan tidak, sebuah suara dari ujung koridor menyelesaikannya untuk dia.

“Aku.”

Tuan Putri lewat tanpa berhenti, tanpa menoleh, dengan tangan penuh kertas.

“Jaminan itu demam dan baunya mengganggu,” katanya sambil berjalan. “Kalau dia mati, aku harus menulis surat. Catat kainnya sebagai rusak, Nyonya Harwen. Saya tidak mau namanya ada di inventaris.”

Lalu ia menghilang di tikungan.

Nyonya Harwen mencatat sesuatu di bukunya, menutupnya, dan berlalu tanpa memberi Liora satu kata pun.

Selimut itu tinggal di kaki ranjangnya selama enam tahun berikutnya, di kamar tanpa jendela itu, di lantai empat, tiga pintu dari ruangan penuh buku.

Liora memindahkannya ke ujung ranjang pada musim panas dan menariknya kembali setiap Musim Kelam, dan tidak satu kali pun ia memakai selimut lain selama enam tahun itu.

Setiap kali Tuan Putri melewati kamar itu dan pintunya kebetulan terbuka, ia mengeluh tentang baunya. Setiap kali. Anjing basah, katanya. Kandang. Kalau kau pakai itu terus, kata Tuan Putri suatu kali, suatu hari nanti kau akan menikah dan suamimu akan mengira dirinya menikahi kereta kuda.

Liora tidak pernah mencucinya dengan sabun wangi yang dipakai di lantai atas, meskipun ia bisa mencurinya kapan saja.

Ia mencucinya empat kali setahun, selalu pada hari yang sama dalam tiap musim, dan selalu pada jam kosong sesudah tengah hari supaya masih sempat kering sebelum gelap.

Pada tahun keempat, seorang tukang cuci bertanya mengapa ia tidak menitipkannya saja ke ruang cuci bersama kain yang lain, dan Liora menjawab bahwa kain gudang tidak terdaftar di inventaris ruang cuci, yang merupakan jawaban yang benar, dan yang bukan alasannya.

Ia mencucinya dengan air dan abu, seperti di Dunhollow.
`
  },
  {
    id: 8,
    label: "Chapter 8",
    judul: "Malam di Bawah Istana",
    waktu: "Malam Musim Tunas, Tahun Perjanjian 5",
    tempat: "Ruang Bawah, Istana Vaernholm",
    sudut: "Ash kept by Liora",
    gambar: "ruang-bawah",
    sisi: "vaernholm",
    cuaca: "debu",
    musik: "ancaman",
    latar: "lorong",
    teks: String.raw`
Musim semi tahun kelima datang terlambat, dan ketika akhirnya datang, tubuh Liora ikut berubah bersamanya dengan cara yang tidak ia mengerti sama sekali.

[[tokoh:liora]]

Mulanya ia mengira itu demam lagi. Gejalanya mirip: punggung pegal, tidur yang tidak menyembuhkan, dan rasa dingin yang muncul-hilang sendiri. Tetapi demam membuat orang lemas, dan ini kebalikannya. Ia tidak bisa duduk diam. Kakinya ingin berjalan sepanjang waktu, dan ketika ia berjalan, ia ingin berlari, dan ketika seseorang di koridor berbicara terlalu dekat dengan telinganya, ada sesuatu di dalam dadanya yang menyarankan agar orang itu dihentikan.

Penciumannya juga berubah. Bukan menjadi lebih tajam, karena penciumannya sudah tajam sejak lahir. Menjadi lebih jelas. Ia mulai bisa membedakan bau orang yang sedang takut dari bau orang yang sedang berbohong, dan ia mulai menyadari bahwa di istana ini, kedua bau itu ada di hampir setiap ruangan.

Ia bertanya kepada Vera, dengan cara yang paling tidak langsung yang bisa ia susun.

[[tokoh:vera]]

“Vera, kalau anak di sini umur empat belas, biasanya kenapa?”

“Kenapa apanya?”

“Badannya.”

Vera melihatnya dengan curiga. “Badanmu kenapa?”

“Tidak apa-apa.”

“Kalau tidak apa-apa, jangan tanya.” Vera melanjutkan melipat kain, lalu berhenti. “Dengar. Aku ini perempuan manusia yang bekerja di dapur selama empat puluh tahun. Aku tahu soal anak manusia. Tentang kaummu, aku tidak tahu apa-apa, dan aku tidak akan pura-pura tahu, karena kalau aku salah kasih tahu dan kau kenapa-kenapa, yang disalahkan aku.”

“Aku tidak akan bilang kau yang kasih tahu.”

“Nak,” kata Vera, “di rumah ini, tidak ada yang perlu kau bilang. Mereka cuma perlu mencium.”

Maka Liora berhenti bertanya, dan mengerjakan apa yang selalu ia kerjakan kalau tidak ada yang bisa ia tanyai: menghitung, mengamati, dan menunggu.

Yang ia catat dalam dua minggu itu:

Ia makan dua kali lipat dan masih lapar. Ia bisa mendengar percakapan di ujung koridor yang lain. Pada suatu sore ia mengangkat peti kayu yang biasanya diangkat dua orang, dan baru menyadari keanehan itu setelah peti tersebut berada di rak. Dan pada malam-malam tertentu, ketika ia berbaring di kamar tanpa jendela, ia bisa merasakan arah bulan dari balik dinding batu setebal dua lengan.

Hal yang paling memalukan dari seluruh urusan itu bukan tubuhnya.

Hal yang paling memalukan adalah bahwa ia harus mencari tahu tentang kaumnya sendiri dari buku milik orang yang menyebutnya anjing.

Di Dunhollow, anak berumur empat belas tahun sudah duduk dua kali dalam setahun bersama orang-orang tuanya untuk urusan ini. Ada hitungannya. Ada malam-malam tertentu ketika anak-anak tidak boleh tidur sendirian. Ada tempat khusus di luar desa, di balik lereng, yang dipakai oleh siapa pun yang untuk pertama kali kehilangan bentuknya, dan selalu ada dua orang dewasa yang menunggu di luar sepanjang malam dengan air dan kain.

Liora tidak tahu satu pun dari hitungan itu, karena pada umur sepuluh tahun hitungan tersebut belum diajarkan kepadanya.

Jadi ia mengerjakannya sendiri, di lantai ruangan penuh buku, dengan cara yang paling tidak bermartabat yang bisa dibayangkan, yaitu membaca almanak pertanian Caelrath.

Almanak itu disusun untuk desa-desa manusia di selatan, berisi tanggal tanam, tanggal panen, dan bentuk bulan untuk setiap malam dalam setahun, dicetak dalam lingkaran-lingkaran kecil berwarna hitam dan putih. Liora menyalin lingkaran-lingkaran itu ke papan tulis anak-anak miliknya selama empat sore berturut-turut, lalu mencocokkannya dengan malam-malam ketika punggungnya paling sakit.

Cocok.

Ia duduk di lantai ruangan itu dengan papan tulis di pangkuannya dan merasakan sesuatu yang kemudian ia kenali sebagai kemarahan yang tidak punya sasaran, karena yang membuatnya harus menghitung bulan dari buku pertanian bukan siapa pun di dalam gedung itu, melainkan sebuah perjanjian yang ditandatangani oleh ayahnya sendiri.

“Kau menyalin almanak,” kata Tuan Putri pada sore keempat, tanpa mengangkat kepala.

[[tokoh:evangeline]]

“Iya.”

“Untuk apa?”

“Untuk menghitung.”

“Menghitung apa?”

Liora tidak menjawab.

Anak itu membalik satu halaman, lalu satu halaman lagi, lalu berbicara seperti orang yang sedang membacakan harga minyak lampu.

“Almanak itu salah dua hari,” katanya. “Penyusunnya memakai pengamatan dari pesisir selatan, dan di sini bulannya naik lebih lambat. Kalau kau menghitung sesuatu yang penting, tambahkan dua hari.”

“Dari mana kau tahu?”

“Karena aku juga pernah menyalin almanak itu,” katanya, dan tidak menjelaskan apa-apa lagi sesudah itu.

Malam itu datang pada akhir minggu ketiga.

Ia sedang di ruangan penuh buku, di lantai, di tempatnya. Tuan Putri sedang menulis surat yang sudah tiga kali ia tulis ulang. Semuanya seperti biasa sampai Liora menyadari bahwa ia sudah beberapa menit tidak mendengar apa-apa kecuali bunyi pena, dan bahwa bunyi pena itu terasa seperti sesuatu yang menggores bagian dalam tengkoraknya.

Ia bangkit.

“Aku belum menyuruhmu...” Tuan Putri menoleh, dan berhenti di tengah kalimat.

Liora tidak tahu apa yang dilihatnya. Ia tidak pernah tahu, dan tidak pernah bertanya. Yang ia tahu hanya bahwa anak itu meletakkan penanya, berdiri dari bantalnya tanpa suara, dan berbicara dengan nada yang belum pernah Liora dengar sekali pun dalam empat tahun.

Nada orang yang sedang menghitung mundur.

“Keluar lewat pintu kecil di belakangmu,” katanya. “Jangan lewat koridor. Turun. Terus turun sampai habis tangganya. Sekarang.”

“Aku...”

[[lokasi:ruang-bawah]]

“Sekarang, Haleth.”

Bagian berikutnya tersimpan dalam potongan-potongan.

Tangga pelayan yang sempit dan gelap. Tangannya sendiri di dinding batu, dan dinding batu itu terasa basah dan terlalu hidup. Suara di belakangnya yang terus berbicara, kalimat demi kalimat, tanpa jeda, tentang hal-hal yang sama sekali tidak penting: bahwa langkahnya berisik, bahwa punggungnya bungkuk, bahwa ia bernapas lewat mulut lagi seperti kuda.

Lalu pintu besi, dan ruangan yang ia kenali dari tiga hari paling buruk dalam hidupnya, dan bau lembap yang sama.

Ada hal-hal di dalam ruangan itu yang tidak ada di sana pada musim dingin yang lalu, dan Liora baru menghitungnya keesokan paginya, ketika kepalanya sudah bisa menghitung lagi.

Jerami bersih di sudut, setinggi lutut, jenis yang dipakai untuk kandang kuda dan bukan untuk ruang bawah tanah.

Dua ember air, penuh, dengan gayung kayu.

Kain bersih yang dilipat di atas peti.

Palang pintu besi yang sudah diminyaki sampai tidak berbunyi sama sekali ketika digeser, padahal beberapa minggu sebelumnya palang yang sama berbunyi cukup keras untuk membangunkan orang di lantai atas.

Dan sebuah rak kayu tua yang digeser dari dinding kiri ke tengah ruangan, yang pada malam itu patah dua, dan yang letaknya sama sekali tidak bisa dijelaskan kecuali apabila seseorang memerlukan benda yang bisa dipatahkan terlebih dahulu sebelum benda lain di dalam ruangan itu dipatahkan.

Liora tidak pernah menanyakan siapa yang menyiapkan semua itu, atau kapan, atau atas perintah siapa.

Ia juga tidak pernah menemukan catatannya di dalam arsip mana pun, baik pada tahun kesembilan maupun seratus tahun sesudahnya, karena jerami, air, kain, dan satu kaleng minyak pelumas seluruhnya berharga di bawah dua keping perak.

Lalu rasa sakit itu.

Tidak ada yang pernah memberitahunya bahwa yang pertama kali patah adalah tulang-tulang kecil di telapak tangan. Tidak ada yang memberitahunya bahwa ia akan mendengar bunyinya dari dalam. Tidak ada yang memberitahunya bahwa pada suatu titik ia akan berhenti bisa menyusun kalimat dalam kepalanya, dan bahwa kehilangan kalimat itu jauh lebih menakutkan daripada rasa sakitnya.

Ia ingat berteriak, lalu tidak lagi berteriak dengan suara manusia.

Ia ingat bau darahnya sendiri, dan bau batu, dan satu bau lagi yang tidak seharusnya ada di dalam ruangan itu, yaitu bau anak perempuan bergaun hitam yang seharusnya sudah mengunci pintu dari luar dan pergi.

Pintu itu memang terkunci. Dari dalam.

“Kalau kau mati di sini, aku tidak akan membersihkannya,” kata suara itu dari sudut ruangan, jauh, lalu dekat, lalu jauh lagi, karena Liora tidak lagi bisa mengukur jarak. “Aku akan menyuruh orang lain. Dan mereka akan mengeluh sepanjang minggu, dan aku harus mendengarkan.”

Sesuatu di dalam diri Liora bergerak ke arah suara itu.

Ia tidak memutuskan untuk bergerak. Itu bagian yang tidak pernah bisa ia jelaskan kepada siapa pun, dan bagian yang di kemudian hari membuatnya berhenti menghakimi orang-orang kaumnya yang pernah kehilangan kendali. Yang bergerak bukan dirinya. Dirinya menonton dari suatu tempat di belakang mata.

Suara itu tidak mundur.

“Bagus,” katanya. “Begitu. Marah. Kau memang jelek kalau marah, tapi setidaknya kau masih di situ.”

Ada bunyi sesuatu yang pecah di dinding sebelah kiri. Rak. Kemudian ada rasa hangat dan asin di mulut Liora yang bukan darahnya sendiri.

Dan kemudian, di tengah semua itu, suara itu terus berbicara.

Tidak ada yang menenangkan di dalamnya. Tidak ada satu kata pun yang ramah. Suara itu menghina ukuran kakinya, bau napasnya, cara kaumnya makan, bentuk telinganya, kebiasaannya menghitung pintu, dan kebodohannya karena menyembunyikan demam dari orang yang bisa mencium demam dari dua ruangan. Kalimat-kalimat itu datang tanpa putus, satu demi satu, dari mulut yang tahu bahwa yang penting bukan isinya, melainkan bahwa suaranya tidak boleh berhenti.

[[gambar:istana]]

Liora berpegangan pada kalimat-kalimat itu seperti orang berpegangan pada tali di dalam air keruh.

Menjelang pagi, ia kembali.

Prosesnya terbalik dan lebih lambat, dan ia tidak akan pernah menceritakan bagian itu kepada siapa pun. Ketika ia akhirnya bisa menyusun kalimat lagi di dalam kepalanya, kalimat pertama yang berhasil ia susun adalah bahwa ia masih di sini.

Kalimat kedua, bahwa ia telanjang di lantai ruang bawah tanah.

Kalimat ketiga datang bersama bau besi.

Ia membuka matanya. Ruangan itu berantakan. Rak kayu di sisi kiri patah dua, lantainya penuh pecahan, dan di dinding ada goresan sedalam ruas jari yang jelas bukan dibuat oleh perkakas.

Tuan Putri duduk di lantai, bersandar ke pintu besi, dengan gaun yang sobek di bahu kanan.

Tangan kirinya dibalut kain yang jelas disobek dari gaunnya sendiri. Darah sudah menembus kain itu di dua tempat, dan tidak berhenti menembus, yang menurut semua yang pernah Liora dengar tentang kaum mereka seharusnya tidak mungkin terjadi.

“Gigitan kalian lambat sembuhnya,” kata Tuan Putri, memperhatikan arah pandangan Liora. “Itu satu-satunya hal yang menarik tentang kaummu.”

Liora menarik selimut kuda yang entah bagaimana ada di ruangan itu, yang berarti anak itu sempat naik empat lantai dan turun lagi di suatu waktu malam itu, dan menutupi dirinya.

“Aku menggigitmu.”

“Kau mencoba menggigit leherku. Kau dapat tangan. Kau payah.”

“Aku bisa membunuhmu.”

“Tidak bisa.” Jawabannya datar dan cepat. “Kau pikir aku akan mengunci diriku di ruangan ini kalau kau bisa membunuhku? Aku tidak sebodoh itu. Aku cuma tidak mau ada yang mendengarmu dari koridor.”

Mereka diam.

“Kenapa kau tidak pergi?” tanya Liora akhirnya. “Kau bisa mengunci dari luar.”

Tuan Putri menatap langit-langit ruangan itu, dan tidak menjawab secepat biasanya.

“Karena kalau kau kehilangan dirimu di dalam sini sendirian,” katanya, “besok pagi yang keluar dari pintu ini bukan jaminan perdamaian. Dan aku tidak punya waktu untuk mencari jaminan baru.”

“Itu tidak masuk akal.”

“Itu sangat masuk akal, dan kau sedang terlalu bodoh untuk mengerti karena kau baru saja patah tulang sendiri sepanjang malam.” Ia bangkit, memegangi tangannya yang dibalut. “Berdiri. Pakai pakaianmu. Yang masih ada.”

Liora mengingat sesuatu dari pertengahan malam itu, dan ingatannya tidak utuh.

“Aku bicara semalam.”

“Kau menggeram semalam. Itu bukan bicara.”

“Aku ingat mulutku bergerak.”

Tuan Putri berhenti di dekat pintu besi dan tidak langsung menjawab. Ketika ia menjawab, ia melakukannya sambil memeriksa kain di tangannya, bukan sambil menatap Liora.

“Kau memanggil namaku,” katanya. “Setengahnya. Dua suku kata pertama, berkali-kali, karena lidahmu sedang tidak berbentuk lidah dan sisanya tidak keluar.”

Liora merasakan panas naik ke telinganya.

“Maaf.”

“Untuk apa?”

“Nama lengkapmu tidak boleh dipakai sembarangan. Nyonya Harwen bilang begitu di minggu pertamaku.”

[[tokoh:harwen]]

“Nyonya Harwen bilang banyak hal.” Ia menggeser palang pintu. “Dan kau tetap akan salah menyebutnya seumur hidupmu, jadi tidak ada gunanya aku marah.”

Itu bukan izin. Liora tahu itu bukan izin, karena anak itu tidak pernah memberikan izin untuk apa pun.

Tetapi mulai malam itu, ketika hanya ada mereka berdua di ruangan dan tidak ada yang bisa mendengar, Liora memanggilnya Eva.

Pertama kali ia melakukannya dengan sengaja, di ruangan penuh buku, ia menunggu dimarahi selama tiga hari penuh.

Teguran itu tidak pernah datang. Yang datang hanya kebiasaan: di depan orang, Tuan Putri. Di ruangan tanpa orang lain, Eva. Dan selama lima tahun berikutnya, di seluruh Caelrath, tidak ada satu makhluk pun selain seorang jaminan werewolf dari Dunhollow yang memakai nama itu.

Di tangga, sebelum mereka berpisah, ia berhenti satu kali.

“Satu hal,” katanya tanpa menoleh. “Kalau ada yang bertanya soal bunyi semalam, kau tidak tahu apa-apa. Kalau Nyonya Harwen bertanya, kau tidak tahu apa-apa. Kalau ayahmu mengirim surat dan bertanya, kau tidak tahu apa-apa.”

“Kenapa?”

“Karena di Caelrath, kaummu dilarang berubah wujud di dalam tembok istana.” Suaranya rata. “Hukumannya bukan ruang bawah tanah.”

Nyonya Harwen memang bertanya, pada hari itu juga, di hadapan empat orang.

“Ada bunyi dari bawah tanah semalam.”

“Tikus,” kata Tuan Putri sambil membaca. “Besar sekali. Saya melatih anjing saya mengejarnya, dan ternyata anjing saya tidak berbakat. Raknya rusak. Catat sebagai kerusakan gudang.”

“Tangan Tuan Putri?”

“Raknya rusak,” ulang Tuan Putri, “dan saya yang bodoh karena memegangnya.”

Nyonya Harwen mencatat sesuatu di bukunya. Ia tidak percaya satu kata pun, dan semua orang di ruangan itu tahu ia tidak percaya, dan tidak ada yang bisa dilakukan siapa pun tentang itu.

Tangan itu sembuh dalam tiga puluh satu hari.

Liora menghitungnya, karena ia menghitung segalanya, dan karena pada hari kesebelas ia mulai mengerti bahwa angka itu adalah angka yang berbahaya.

Vampir yang tangannya robek hari ini tidak lagi punya luka pada hari lusa. Itu hal yang diketahui semua orang di Dataran Morrowyn, dan hal yang membuat kaum Liora berhenti berperang melawan mereka tiga ratus tahun sebelumnya.

Luka gigitan werewolf menutup dengan kecepatan luka manusia, kadang lebih lambat, dan meninggalkan bekas.

Selama tiga puluh satu hari itu, Tuan Putri memakai sarung tangan kulit tipis di tangan kiri, di dalam gedung, pada musim semi, dan tidak ada satu orang pun di seluruh Vaernholm yang berani menanyakannya.

Dan selama tiga puluh satu hari itu, ia berhenti memakai tangan kirinya untuk apa pun di depan umum. Ia mengambil gelas dengan tangan kanan. Ia membalik halaman dengan tangan kanan. Di jamuan, ia meletakkan tangan kirinya di pangkuannya di bawah meja selama empat jam penuh, yang menurut aturan rumah itu adalah hal yang tidak sopan, dan yang dikomentari oleh dua orang bangsawan di belakang punggungnya sebagai tanda bahwa anak itu mulai bersikap seperti raja.

Pada hari ketiga puluh dua, sarung tangan itu tidak dipakai lagi.

Di punggung tangan kiri Evangeline Veyra ada empat bekas yang bentuknya tidak bisa dibuat oleh rak kayu.

Bekas itu masih ada di sana pada malam hari kedua puluh enam Musim Tunas, Tahun Perjanjian 111, ketika tangan itu membuka telapak tangan Liora Haleth dengan dua jari di jalan utara Dunhollow.

Sesudah malam itu, setiap bulan, Liora turun sendiri ke ruang bawah tanah pada malam yang ia perhitungkan, mengunci pintu dari dalam, dan keluar pagi harinya.

Ia tidak pernah meminta siapa pun menemaninya, dan tidak pernah menyebutkan malam-malam itu kepada siapa pun di dapur bawah, dan pada tahun kedua ia berhenti menghitung hari menuju malam itu karena menghitungnya membuat hari-hari sebelumnya menjadi lebih buruk daripada seharusnya.

Selama lima tahun, tidak satu kali pun ada yang menemaninya lagi.

Tetapi setiap pagi sesudah malam-malam itu, selalu ada kendi berisi air yang penuh di ambang pintu kamarnya, dan selama lima tahun Liora tidak pernah sekali pun mengucapkan terima kasih, karena ia sudah diberi tahu apa arti kata itu di rumah ini.
`
  },
  {
    id: 9,
    label: "Chapter 9",
    judul: "Orang yang Dipercaya Tuan Putri",
    waktu: "Musim Terang, Tahun Perjanjian 7",
    tempat: "Istana Vaernholm",
    sudut: "Ash kept by Liora",
    gambar: "arsip",
    sisi: "vaernholm",
    cuaca: "salju",
    musik: "istana",
    latar: "lorong",
    teks: String.raw`
Pada tahun ketujuh, Liora enam belas tahun dan sudah tidak ada yang mencoba memeriksa giginya.

[[tokoh:liora]]

Ia tumbuh menjadi orang yang di Dunhollow akan disebut berguna: tinggi, bahunya lebar untuk perempuan seusianya, dan punya kebiasaan berdiri diam yang membuat orang lupa ada yang berdiri di situ. Di istana, perubahan itu diperlakukan sebagai urusan inventaris. Pakaiannya diganti dua kali, kamarnya tetap sama, dan sebutannya tidak pernah berubah sama sekali.

Tuan Putri empat belas tahun pada tahun itu, dan sudah duduk di dewan.

[[tokoh:evangeline]]

Itu perubahan yang lebih penting. Dulu ia dipanggil ke dewan untuk duduk diam di kursi yang disediakan untuk anak wangsa, supaya dewan bisa mengatakan bahwa takhta hadir. Sekarang ia berbicara, dan Liora bisa mengukur hasilnya dari hal-hal kecil: berapa lama orang berdiri di koridor setelah rapat, siapa yang menghindari siapa di jamuan, dan seberapa sering Nyonya Harwen datang ke ruangan penuh buku dengan buku catatan yang sudah terbuka.

[[tokoh:harwen]]

Pengiring tidak dibawa ke dewan, sehingga selama dua tahun pekerjaan Liora pada hari rapat adalah berdiri di koridor luar, di sebelah kanan pintu, dengan kotak tinta yang tidak akan dibuka, selama tiga sampai lima jam.

Pintu ruang dewan terbuat dari kayu tebal dan tidak menutup rapat di bagian bawah.

Ia tidak bisa mendengar kalimat utuh dari sana. Yang bisa ia dengar adalah bentuk percakapan: siapa yang berbicara lama, siapa yang dipotong, kapan ruangan itu diam, dan kapan ada dua orang yang berbicara sekaligus.

Pada tahun ketujuh, Liora sudah bisa membaca rapat tanpa mendengar isinya.

Rapat yang berjalan baik untuk takhta berbunyi seperti satu suara panjang dengan jeda pendek. Rapat yang buruk berbunyi seperti banyak suara pendek yang saling menimpa. Dan ada satu bunyi lagi, yang paling jarang, yaitu ketika satu suara berbicara dan seluruh ruangan diam sesudahnya selama lebih dari sepuluh hitungan.

Ia mendengar bunyi ketiga itu empat kali pada tahun ketujuh, dan tiga di antaranya terjadi sesudah suara yang paling tinggi di ruangan itu berbicara.

Sesudah rapat, anak itu akan keluar dari pintu tersebut dengan wajah yang tidak berubah sedikit pun, berjalan empat lantai ke atas tanpa berkata apa-apa, masuk ke ruangan penuh buku, dan duduk.

Lalu, biasanya pada hitungan kesepuluh atau kesebelas, ia akan mengeluhkan sesuatu yang kecil. Tinta yang terlalu encer. Jendela yang kotor. Pengiring yang berdiri seperti karung gandum.

Liora menganggapnya kebiasaan buruk orang kaya selama bertahun-tahun.

Ia baru mengerti jauh kemudian bahwa keluhan itu selalu datang pada hitungan yang sama, dan bahwa orang yang mengeluh pada hitungan yang sama setiap kali sebenarnya sedang mengerjakan hal lain.

Pada awal musim gugur tahun itu, Lucan Ferrant kembali ke Vaernholm.

[[tokoh:lucan]]

Liora hanya pernah berbicara dengannya satu kali, di tangga lantai tiga, dan sapu tangannya sudah ia kembalikan. Tidak lama sesudah itu laki-laki tersebut dikirim ke timur. Sekarang, dalam seminggu, namanya disebut di dapur bawah dengan cara yang tidak pernah dipakai untuk bangsawan mana pun.

“Ferrant itu bukan wangsa,” kata Vera, dan di dalam suaranya ada sesuatu yang mirip persetujuan, yang dalam tujuh tahun belum pernah Liora dengar dari perempuan itu mengenai siapa pun di lantai atas. “Nenek moyangnya pandai besi. Betul-betul pandai besi, bukan pandai besi yang punya tanah.”

[[tokoh:vera]]

“Lalu kenapa dia di dewan?”

“Dia bukan di dewan. Dia lebih tinggi daripada dewan dan tidak punya kursi, dan itu bikin mereka gila.” Vera memotong lobak. “Dulu dia yang mengurus perbatasan selatan waktu ada wabah. Dia yang menghitung, dia yang membagi, dia yang bilang ke wangsa-wangsa bahwa jatah mereka dipotong. Dan tidak ada yang mati kelaparan di desa manusia tahun itu. Satu-satunya tahun.”

“Kenapa dia pergi?”

“Dikirim ke timur. Urusan takhta.” Vera mengangkat bahu. “Kalau kau tanya aku, dia dikirim pergi karena ada yang tidak nyaman punya orang berguna di dekat kursi.”

Liora bertemu lagi dengannya tiga hari kemudian, di lapangan latihan di belakang istana.

Tuan Putri sedang belajar sesuatu yang melibatkan pisau pendek, dan Liora, seperti biasa, berdiri setengah langkah di belakang dengan kotak yang tidak perlu dibawa siapa pun. Lelaki itu berdiri di tengah lapangan: tinggi sedang, bahu agak turun, rambut cokelat yang dipotong tanpa gaya, dan pakaian bagus yang dipakai seperti pakaian kerja.

Yang baru kali itu Liora perhatikan adalah bahwa ia bergerak seperti orang yang pernah bekerja. Bukan seperti penghuni lantai atas.

“Lagi,” katanya kepada Tuan Putri. “Kau terlalu cepat membuka siku.”

“Aku mengenai sasarannya.”

“Kau mengenai sasaran yang diam. Sasaran yang diam itu teman, bukan lawan.”

Tuan Putri mengulanginya. Sebelas kali. Liora belum pernah melihat anak itu mengulang apa pun sebelas kali untuk siapa pun.

Pada pengulangan kedua belas, Lucan Ferrant mengangguk sekali, lalu menoleh ke arah Liora.

“Dan ini masih belum Anda perkenalkan dengan namanya,” katanya.

“Itu anjingku,” kata Tuan Putri, sambil memeriksa mata pisaunya.

“Saya tidak bertanya itu, Tuan Putri.”

Tuan Putri mengangkat kepala. Sesuatu lewat di wajahnya, sesuatu yang terlalu cepat untuk dibaca.

“Jaminan Perjanjian Vren,” katanya.

“Dan jaminan Perjanjian Vren punya nama.” Lelaki itu melangkah mendekat, dan berhenti pada jarak yang sopan, jarak yang orang pakai untuk berbicara dengan orang lain dan bukan dengan perabot. “Kita pernah bertemu di tangga, tetapi saya belum pernah memperkenalkan diri dengan pantas. Saya Lucan Ferrant. Saya bekerja untuk takhta.”

Liora tidak langsung menjawab, karena dalam tujuh tahun belum pernah ada penghuni atas yang memperkenalkan diri kepadanya lebih dulu.

“Liora Haleth.”

“Haleth.” Ia mengucapkannya dengan benar, dengan tekanan di suku kata yang tepat, yang bahkan tidak dilakukan Vera. “Dari Dunhollow?”

“Iya.”

“Saya pernah lewat sana. Dua puluh tahun lalu, mungkin lebih. Ada perempuan tua yang menjual roti gandum hitam di dekat sumur dan menolak menjualnya kepada saya.”

“Nenek Saray,” kata Liora, sebelum sempat memutuskan apakah ia ingin bicara. “Dia menolak menjual kepada semua orang yang pakai sepatu bagus.”

Lucan Ferrant tertawa. Tawa itu pendek dan sungguhan, dan Liora menyadari bahwa itu tawa pertama yang ia dengar di tempat ini yang tidak ditujukan kepada seseorang.

“Masuk akal,” katanya. “Rotinya enak, kalau itu menghibur.”

“Kami sudah selesai di sini,” kata Tuan Putri, menyarungkan pisaunya. “Haleth. Ikut.”

Mereka pergi. Di tangga, Tuan Putri tidak mengatakan apa pun selama empat lantai, dan ketika akhirnya berbicara, yang ia katakan adalah bahwa cara Liora berdiri hari itu seperti karung gandum yang disandarkan ke dinding.

Selama tiga tahun berikutnya, Lucan Ferrant adalah satu-satunya hal yang membuat istana itu bisa ditanggung.

Bukan karena ia baik kepada Liora. Ia tidak pernah secara khusus baik. Ia hanya memperlakukannya seperti orang, secara konsisten, di depan siapa pun, dan di tempat seperti Vaernholm konsistensi semacam itu terasa seperti perlindungan.

Ia memanggil Liora dengan namanya. Ketika orang lain di ruangan memakai sebutan yang lain, ia mengulangi kalimat mereka dengan nama yang benar, tanpa menegur, sampai orang itu ikut memakainya karena malu atau karena bosan. Ia bertanya tentang Dataran Morrowyn dan mendengarkan jawabannya. Ketika Liora salah menyebut nama sebuah wilayah dalam percakapan, ia mengoreksinya pelan-pelan dan tidak mengulangnya lagi di depan orang lain.

Dan ia bisa membuat Tuan Putri mendengarkan.

Hal itu yang paling sulit dipercaya. Liora pernah melihat seorang bangsawan senior dibuat berdiri selama empat puluh menit di ruangan penuh buku sampai Tuan Putri selesai membaca. Lucan Ferrant cukup berkata, “Saya rasa Anda salah, Tuan Putri,” dan anak itu akan meletakkan penanya dan bertanya di mana.

Lucan Ferrant yang mengajarinya membaca arsip.

Itu tidak pernah disebut pelajaran. Yang terjadi adalah bahwa pekerjaan di ruang arsip bawah selalu kekurangan tangan, dan bahwa ia tidak pernah menolak tangan mana pun yang bisa menghitung.

[[lokasi:ruang-arsip]]

“Arsip ini bukan kumpulan kertas,” katanya pada malam pertama. “Arsip ini bangunan. Kalau Anda tahu bangunannya, Anda bisa menemukan apa saja di dalamnya dalam waktu seperempat jam, termasuk hal yang sengaja disembunyikan orang.”

“Kenapa ada yang menyembunyikan sesuatu di dalam arsip?”

“Karena membakarnya lebih mencurigakan.”

Ia menunjukkan susunannya kepada Liora dalam tiga malam. Daftar rumah tangga disimpan menurut tahun, lalu menurut sayap gedung. Surat keluar disimpan menurut penerima. Surat masuk disimpan menurut tanggal terima, bukan tanggal tulis, yang menurutnya adalah kesalahan yang dibuat seorang kepala juru tulis delapan puluh tahun sebelumnya dan tidak pernah dibetulkan karena membetulkannya berarti menyentuh enam ribu lembar.

Dan pembelian disimpan menurut harga.

“Menurut harga?”

“Menurut harga. Di atas dua keping perak dicatat dengan nama pembelinya. Di bawah dua keping perak masuk ke anggaran rumah tangga tanpa nama.” Ia menepuk tumpukan yang paling tebal di ruangan itu. “Jadi kalau saya ingin mencuri sesuatu dari rumah ini tanpa ketahuan, saya akan mencuri sesuatu yang harganya satu keping perak.”

[[gambar:pelataran]]

Liora tertawa.

Seratus dua tahun kemudian, di ruangan yang sama, ia duduk di lantai dengan sebuah daftar anggaran rumah tangga di pangkuannya dan mencari satu barang seharga satu keping perak, dan ia menemukannya, dan ia muntah di lantai arsip itu sebelum sempat berdiri.

Pada suatu malam musim dingin tahun kedelapan, Liora bertanya kepadanya tentang hal itu.

Mereka sedang di ruang arsip bawah, memeriksa daftar jatah untuk desa-desa manusia di selatan. Pekerjaan itu seharusnya dikerjakan tiga juru tulis, dan juru tulisnya sedang tidak ada, dan Lucan Ferrant termasuk orang yang menganggap pekerjaan yang harus selesai lebih penting daripada siapa yang mengerjakannya. Liora diminta membantu membaca angka, dan ia bisa membaca angka, dan tidak ada seorang pun yang bertanya bagaimana seorang jaminan werewolf bisa membaca.

“Boleh saya bertanya sesuatu, Tuan?”

“Boleh. Dan jangan panggil saya Tuan, saya bukan apa-apa.”

“Kenapa dia mendengarkan Anda?”

Lucan Ferrant berhenti menulis.

“Karena saya tidak pernah menginginkan apa pun darinya,” katanya. “Itu saja. Semua orang di gedung ini menginginkan sesuatu dari anak itu: suara di dewan, tanah, nama, keamanan. Dia sudah bisa mencium keinginan sejak umur enam tahun, seperti kau mencium hujan.”

“Anda juga pasti menginginkan sesuatu.”

“Tentu. Saya ingin pekerjaan saya selesai dan desa-desa itu tidak kelaparan.” Ia tersenyum ke arah kertasnya. “Kebetulan untuk itu saya tidak membutuhkannya. Jadi dia percaya kepada saya. Itu bukan kebajikan saya, Liora. Itu kebetulan.”

Liora memikirkan itu sambil menyalin angka.

“Dia tidak percaya kepada siapa pun yang lain?”

“Tidak. Dan itu bukan kesalahannya.” Lucan Ferrant menumpuk kertasnya dengan rapi. “Anak itu dibesarkan di rumah tempat orang hilang dari sayap bawah dan tidak ada yang mencatatnya. Ia belajar sejak kecil bahwa semua orang di sekitarnya sedang menghitung berapa lama lagi ia berguna. Kalau kau tumbuh seperti itu, kau akan membangun dirimu supaya tidak pernah kelihatan membutuhkan apa pun. Dan orang yang tidak pernah kelihatan membutuhkan apa pun biasanya yang paling membutuhkan.”

“Dia tidak membutuhkan apa-apa.”

“Mungkin,” kata Lucan Ferrant. “Atau mungkin dia cuma lebih pintar daripada kita berdua dalam menyembunyikannya.”

Kalimat itu tinggal di kepala Liora selama bertahun-tahun, dan selama bertahun-tahun ia menganggapnya sebagai kebaikan.

Ada juga hal-hal yang ia tanyakan tentang Dataran Morrowyn, dan Liora menjawab semuanya.

Itu bagian yang tidak pernah bisa ia maafkan dari dirinya sendiri.

Pertanyaannya selalu wajar, dan selalu diajukan di tengah pekerjaan, dan selalu disusul oleh kalimat yang menjelaskan mengapa ia bertanya. Berapa jauh seekor werewolf bisa mencium orang di udara terbuka. Apakah hujan mengganggunya. Apakah angin dari depan berbeda dengan angin dari belakang. Apa yang terjadi kalau tanahnya basah, kalau tanahnya berbatu, kalau ada asap.

“Untuk laporan perbatasan,” katanya. “Setengah dari pasal perjanjian itu disusun oleh orang yang mengira kaum Anda bekerja seperti anjing berburu. Saya ingin pasalnya benar.”

Liora menjelaskan semuanya dengan senang hati, karena tidak ada seorang pun di gedung itu yang pernah menanyakan pekerjaan kaumnya tanpa menertawakannya lebih dulu.

Ia menjelaskan bahwa hujan tidak menghapus bau melainkan menurunkannya ke tanah. Bahwa asap kayu basah menutupi segalanya dalam radius dua puluh langkah. Bahwa yang paling sulit bukan tanah berbatu melainkan tempat yang baru dicuci dengan air sabun dan abu, karena abu mengangkat bau dari pori kayu dan batu, bukan menutupinya.

Dan bahwa seorang werewolf yang kehilangan penciumannya di dalam gelap adalah orang yang bertarung dengan mata.

Lucan Ferrant tidak menuliskan satu pun dari jawaban itu.

Liora memperhatikan hal itu pada malam itu juga, dan menganggapnya sopan santun, dan baru mengerti artinya seratus empat tahun kemudian, di sebuah jalan tanah yang tidak berbau apa-apa.

Ada satu percakapan lagi dari tahun itu yang akan ia putar ulang ratusan kali jauh kemudian, kata demi kata, mencari di bagian mana ia seharusnya mendengar bunyi yang salah.

Mereka sedang menutup arsip. Di luar sedang turun salju halus yang tidak menempel.

“Boleh saya bertanya sesuatu yang tidak sopan?” kata Lucan Ferrant.

“Silakan.”

“Kalau sesuatu terjadi padamu di sini, apa yang akan dilakukan kaummu?”

Liora meletakkan buku yang sedang ia pegang.

“Kenapa Anda bertanya?”

“Karena saya menulis laporan tentang perbatasan setiap tiga bulan, dan saya tidak suka menulis laporan tentang hal yang tidak saya pahami.” Ia mengatakannya seperti orang yang mengeluh soal pekerjaan rumah tangga. “Perjanjian Vren itu disusun oleh orang-orang yang tidak pernah ke Dataran Morrowyn. Saya ingin tahu apa yang sebenarnya akan terjadi, bukan apa yang tertulis di pasal.”

“Ayah saya akan menuntut penjelasan.”

“Dan kalau penjelasannya tidak memuaskan?”

“Dia tidak akan berperang,” kata Liora. “Kaum kami tidak cukup banyak. Dia akan menuntut ganti rugi, lalu menerima apa pun yang diberikan, lalu pulang dan tidak pernah membicarakannya lagi.”

Lucan Ferrant mengangguk pelan, dua kali, sebagaimana orang mengangguk atas jawaban yang sudah ia duga dan tetap kecewa karenanya.

“Itu yang saya khawatirkan,” katanya.

“Kenapa dikhawatirkan?”

“Karena perdamaian yang tidak akan dibalas oleh siapa pun bukan perdamaian, Liora. Itu kebiasaan.” Ia meniup lilin terakhir di meja. “Dan kebiasaan itu murah. Orang membuang yang murah tanpa rapat.”

Di tangga, ia mengucapkan selamat malam dengan nama Liora, seperti biasa.

Liora naik ke lantai empat, masuk ke kamarnya yang tanpa jendela, menarik selimut kuda itu sampai dagu, dan tidur dengan perasaan yang paling mendekati aman selama tujuh tahun terakhir.

Tuan Putri mengomentari kebiasaan itu satu kali saja, pada akhir tahun kedelapan.

“Ferrant memanggilmu Liora.”

“Iya.”

“Di depan orang.”

“Iya.”

Anak itu membalik halaman di hadapannya tanpa membacanya.

“Jangan biasakan,” katanya.

“Kenapa?”

“Karena di rumah ini, orang yang dipanggil dengan namanya di depan umum itu orang yang sudah diputuskan nasibnya.” Ia membalik halaman lagi. “Selama kau anjingku, kau barang. Barang tidak masuk ke dalam rapat. Begitu kau punya nama, kau masuk ke dalam rapat, dan di dalam rapat semua hal bisa ditukar.”

“Dia juru tulis,” kata Liora. “Juru tulis punya nama.”

“Juru tulis punya kegunaan. Namanya urusan dia sendiri.”

“Kau memakai nama Nyonya Harwen.”

“Nyonya Harwen sudah tujuh puluh tahun di sini dan akan tetap di sini sesudah aku bosan dengan setengah isi gedung ini,” kata Tuan Putri. “Itu berbeda.”

“Berbeda bagaimana?”

“Berbeda karena aku tidak perlu menghafal apa pun tentang dia,” kata Tuan Putri, dan kembali ke kertasnya.

Liora menyimpan kalimat itu juga, dan baru mengerti artinya seratus enam belas tahun kemudian, di dalam sebuah ruangan yang atapnya sudah jatuh ke lantai dua.

“Itu alasan paling aneh yang pernah kudengar untuk tidak memakai nama orang.”

“Kau boleh menganggapnya aneh.”

Liora berdiri di sisi kanan, setengah langkah di belakang, dan memutuskan bahwa anak itu sedang cemburu, karena itu penjelasan yang paling mudah dan karena penjelasan itu membuatnya merasa menang sedikit.

Pada malam ketujuh belas Musim Luruh Tahun Perjanjian 10, di aula besar, di hadapan dua ratus tiga puluh satu orang, Evangeline Veyra memanggilnya dengan namanya satu kali, di awal kalimat, sebelum semuanya.

Ia memikirkan kalimat tentang nama itu di sepanjang koridor lantai dua pada malam percakapan itu, sambil membawa kotak tinta yang tidak dibuka sepanjang hari, dan ia memikirkannya dengan perasaan yang pada umur tujuh belas tahun masih ia sebut sebagai kesal.

Pada umur seratus delapan belas tahun ia sudah punya nama yang lebih tepat untuk perasaan tersebut, dan ia tidak pernah mengucapkan nama itu kepada siapa pun.

Di seluruh Vaernholm, pikirnya, hanya ada satu orang yang memanggilnya dengan namanya.

Yang tidak ia perhitungkan pada malam itu adalah berapa lama hal itu akan bertahan sesudahnya.

Ia benar soal itu. Itulah satu-satunya bagian yang benar.
`
  },
  {
    id: 10,
    label: "Chapter 10",
    judul: "Nyawa yang Dihitung",
    waktu: "Akhir Musim Terang sampai Musim Luruh, Tahun Perjanjian 10",
    tempat: "Istana Vaernholm",
    sudut: "Ash kept by Liora",
    gambar: "hutan-vren",
    sisi: "vaernholm",
    cuaca: "kabut",
    musik: "ancaman",
    latar: "angin",
    teks: String.raw`
Kabar itu sampai ke Vaernholm pada hari ketujuh puluh delapan Musim Terang tahun kesepuluh, dan Liora mengetahuinya dari cara orang berhenti berbicara ketika ia masuk ke dapur bawah.

[[tokoh:liora]]

Dua vampir ditemukan mati di sisi utara Sungai Vren. Keduanya pemburu, keduanya dari wangsa kecil di perbatasan, dan keduanya mati dengan luka yang bentuknya tidak bisa dibuat oleh pisau, pedang, atau tombak.

[[lokasi:utara-vren]]

Luka cakar. Empat garis, dalam, dari bahu ke pinggang.

“Jangan ke lantai atas hari ini,” kata Vera, tanpa menoleh dari tungku. “Kalau dipanggil, pergi. Kalau tidak dipanggil, jangan.”

[[tokoh:vera]]

“Aku pengiring. Aku harus...”

“Kau harus hidup sampai besok. Itu dulu.”

Tam tidak bicara dengannya sama sekali hari itu. Bukan karena marah. Liora melihatnya di tangga dan Tam melihat ke arahnya, lalu melihat ke arah pelayan lain yang sedang memperhatikan mereka berdua, lalu mengangkat ember dan pergi. Pada sore hari, ketika koridor sudah sepi, Tam melewatinya dan berbicara tanpa menoleh, cepat, dengan suara yang hampir tidak ada.

[[tokoh:tam]]

“Dapur disuruh mencatat kalau kau mengambil makanan.”

Lalu ia terus berjalan.

Perintah semacam itu tidak pernah dikeluarkan untuk siapa pun di dapur bawah selama sembilan tahun, dan Liora mengetahui hal itu karena ia sendiri yang menghafal isi halaman inventaris makanan pada tahun ketiganya, dari jarak dua langkah, ketika kotak tintanya diletakkan terlalu dekat dengan buku Nyonya Harwen.

[[tokoh:harwen]]

Liora berdiri di koridor itu beberapa saat, dan baru pada sore itu, sesudah sembilan tahun, ia benar-benar merasakan bentuk tempat ini. Selama ini ia mengira dirinya hidup di sebuah gedung yang tidak menyukainya. Sore itu ia mengerti bahwa ia hidup di dalam sebuah perhitungan, dan bahwa angka-angkanya tidak pernah berhenti dihitung ulang.

Malam itu ada orang yang berdiri di koridor lantai empat.

Bukan penghuni atas. Liora mengenali baunya dari bawah pintu, dan baunya bau manusia yang takut dan sudah berdiri lama, dan ia mengenali pula bunyi sepatunya, yaitu sepatu penjaga manusia yang bertugas di gerbang belakang.

Ia tidak mengetuk dan tidak berbicara. Ia berdiri di sana sampai lonceng kesepuluh, lalu digantikan oleh orang kedua, yang berdiri sampai pagi.

Liora tidak tidur pada malam itu, dan ia menghabiskannya dengan mengerjakan satu-satunya hal yang bisa ia kerjakan, yaitu berpikir.

Ia tahu bentuk luka cakar. Ia sudah melihatnya pada kambing, pada anjing, pada dua orang Dunhollow yang berkelahi di tahun ketika ia berumur delapan tahun, dan satu kali pada seekor rusa yang mati di lereng Petak Atas.

Ia membuka telapak tangannya sendiri di bawah lampu minyak dan merentangkan jarinya selebar mungkin, lalu menekankannya ke debu di atas peti, lalu mengukur jarak antara bekas-bekas itu dengan ruas jarinya sendiri.

Angka di dalam laporan yang dibacakan Nyonya Harwen di dapur bawah pagi tadi lebih rapat daripada itu. Jauh lebih rapat. Serapat tangan anak berumur sepuluh tahun, atau serapat sesuatu yang dipegang orang dewasa di dalam satu genggaman.

Ia menyimpan hitungan itu, dan tidak pernah mengatakannya kepada siapa pun di gedung itu, karena ia sudah berumur sembilan belas tahun dan sudah cukup lama berada di sana untuk tahu bahwa seorang jaminan yang menjelaskan mengapa barang bukti terhadap dirinya tidak masuk akal akan terdengar persis seperti seorang jaminan yang bersalah.

Ia memeriksanya sekali lagi pada malam berikutnya, dengan tangan kanan dan tangan kiri, dan dengan jari yang dibuka selebar mungkin sampai kulit di antaranya terasa perih, dan hasilnya tetap sama.

Jarak antara cakar pertama dan cakar keempat pada tubuh werewolf dewasa tidak bisa dibuat lebih rapat daripada lebar telapak tangan orang dewasa, karena tulangnya yang menentukan dan bukan kemauan orangnya.

Angka di dalam laporan itu lebih rapat daripada lebar telapak tangan seorang anak berumur sembilan belas tahun.

Seratus tahun kemudian, di hadapan sebuah peti tembaga berisi dua benda, ia mengeluarkan hitungan itu lagi dari tempatnya dan mendapati bahwa hitungan itu benar sejak awal.

Ia tidak pernah mengatakannya kepada siapa pun di Dunhollow juga, sesudah ia pulang, karena di sana tidak ada satu orang pun yang bertanya, dan hitungan yang tidak ditanyakan terdengar seperti alasan.

Dewan bersidang keesokan paginya.

Ia tahu karena ia yang membawa kotak tinta ke pintu ruang dewan, dan karena di depan pintu itu Tuan Putri berhenti dan mengambil kotak itu dari tangannya, yang tidak pernah terjadi sebelumnya.

[[tokoh:evangeline]]

“Tunggu di sini,” katanya.

“Biasanya saya menunggu di tangga.”

“Hari ini di sini. Di depan pintu. Berdiri, jangan duduk, dan jangan ke mana-mana sampai aku keluar.” Ia berbicara cepat dan tidak menatapnya. “Kalau ada yang menyuruhmu ikut, siapa pun, kau bilang Tuan Putri melarang. Kalau mereka memaksa, kau berteriak.”

“Berteriak?”

“Kau dengar aku.”

Lalu pintu itu ditutup, dan Liora berdiri di depannya selama hampir tiga jam.

Dua jam pertama di depan pintu kayu setebal telapak tangan itu cukup untuk mendengar banyak hal dan tidak cukup untuk mengerti satu pun di antaranya.

Ia mendengar suara-suara yang naik dan turun, dan dua kali ada yang memukul meja, dan satu kali ada kursi yang digeser dengan kasar sampai kakinya berbunyi di lantai batu. Ia mendengar satu kata dengan jelas pada jam kedua, yaitu kata “perbatasan”, dan ia mendengar kata itu diucapkan oleh suara yang bukan suara Tuan Putri.

Pada dua jam pertama itu ia menghitung berapa kali suara Tuan Putri terdengar di antara suara-suara itu, dan hitungannya berhenti di angka empat, yang menurut hitungan mana pun adalah angka yang terlalu kecil untuk orang yang memimpin ruangan itu.

Dua orang lewat di koridor itu selama tiga jam tersebut.

Yang pertama seorang pelayan manusia yang membawa nampan kosong, yang berjalan merapat ke dinding seberang dan tidak mengangkat wajahnya sama sekali, dan yang Liora kenali sebagai perempuan yang dulu memungut pecahan piring dengan tangan telanjang di koridor lantai tiga.

Yang kedua Nyonya Harwen, yang keluar dari ruang dewan pada jam pertama untuk mengambil sesuatu dan kembali lagi.

Perempuan itu berhenti di depan Liora.

“Berdiri lurus,” katanya.

“Saya sudah berdiri lurus, Nyonya.”

“Bahumu turun sebelah.” Ia membetulkan letak kerah pakaian Liora dengan dua jari, cepat, seperti orang membetulkan letak buku di rak. “Di dalam sana ada dua belas orang yang sedang memutuskan sesuatu, dan pintu itu akan terbuka dua belas kali. Setiap kali terbuka, mereka akan melihat ke arah ini.”

“Nyonya,” kata Liora, sebelum perempuan itu sempat memegang gagang pintu. “Apakah saya keluar dari gedung ini hari ini?”

Nyonya Harwen berhenti dengan tangan di gagang pintu itu.

“Saya mengurus kain dan inventaris,” katanya. “Saya tidak mengurus hal semacam itu.”

“Saya tahu.”

“Berdiri lurus,” kata perempuan itu lagi, dan masuk ke dalam.

Pintunya ditutup.

Liora membetulkan letak kerahnya sendiri sesudah pintu itu tertutup, dengan dua jari, dengan cara yang sama persis, dan tetap berdiri di sana.

Itu kedua kalinya dalam sembilan tahun perempuan tersebut memberinya nasihat, dan pada kedua kali itu nasihatnya mengenai cara berdiri.

Pintu ruang dewan di Vaernholm dilapisi besi pada engselnya dan hanya menyisakan celah sempit di bagian bawah, dan untuk telinga manusia, pintu itu kedap.

Telinga Liora bukan telinga manusia.

Pada jam ketiga, orang-orang di dalam berhenti berbicara satu sama lain dan mulai berbicara kepada seluruh ruangan, dan sejak saat itu ia mendengar semuanya. Ia berharap, selama bertahun-tahun sesudahnya, bahwa ia tidak mendengarnya.

Yang pertama berbicara panjang adalah seseorang dari wangsa perbatasan, dan isinya tidak mengejutkan. Dua orang kerabatnya mati. Lukanya cakar. Perjanjian Vren menjamin keamanan pemburu di sisi utara. Jaminan ada di dalam istana ini, hidup, makan, dan berjalan di koridor seperti tamu.

“Saya tidak menuntut perang,” katanya. “Saya menuntut pasal dijalankan.”

“Pasal mana?” Itu suara Nyonya Harwen, datar seperti biasa.

“Pasal keempat belas. Jaminan dipegang untuk dijalankan, bukan untuk dipelihara.”

Ada suara-suara setuju. Liora menghitungnya tanpa bisa menahan diri: enam, mungkin tujuh, dari sekitar dua belas yang ada di dalam.

Lalu suara Lucan Ferrant, tenang dan jelas.

[[tokoh:lucan]]

“Sebelum pasal dijalankan, boleh saya tanyakan satu hal yang membosankan? Apakah ada yang sudah mengukur lukanya?”

“Lukanya cakar.”

“Saya tahu lukanya cakar. Saya bertanya apakah ada yang mengukurnya. Jarak antargaris, kedalaman, arah.” Kertas berbunyi. “Karena kalau jaraknya seperti yang ditulis di laporan ini, yang membuatnya bukan orang dewasa dari Dataran Morrowyn. Terlalu rapat. Itu ukuran anak-anak, atau ukuran sesuatu yang lain.”

“Atau ukuran perempuan,” kata seseorang.

“Atau ukuran beruang,” kata Lucan Ferrant. “Hutan di utara Vren penuh beruang. Saya pernah tinggal di sana.”

Perdebatan itu berputar hampir satu jam. Liora berdiri di luar, memegang tangannya sendiri di belakang punggung, dan mendengarkan orang-orang memperdebatkan jarak antargaris pada tubuh dua orang yang tidak pernah ia temui.

[[gambar:dewan]]

Lalu salah seorang bangsawan kehilangan kesabaran.

“Ini bukan soal luka,” katanya. “Ini soal apakah takhta ini masih punya gigi. Kalau jaminan dibunuh hari ini, seluruh Dataran Morrowyn akan tahu bahwa membunuh orang kita ada harganya. Kalau tidak, mereka akan tahu bahwa harganya tidak ada.”

“Dan kalau kita salah orang?” tanya Lucan Ferrant.

“Maka kita salah orang, dan perbatasan tetap tenang selama dua puluh tahun. Itu pertukaran yang akan saya tanda tangani tanpa membaca.”

Sesudah itu, untuk beberapa saat, tidak ada yang berbicara.

“Tuan Putri,” kata Nyonya Harwen akhirnya. “Jaminan itu ada di bawah tanggung jawab Anda.”

Liora memejamkan mata.

Ia tidak tahu apa yang ia harapkan. Bertahun-tahun kemudian, ketika ia memaksa dirinya jujur tentang hari itu, ia mengakui bahwa ia memang mengharapkan sesuatu. Bukan pembelaan. Bukan kebaikan. Sesuatu yang lebih kecil daripada itu, yaitu satu kalimat yang menunjukkan bahwa sembilan tahun bukan nol.

Yang ia dengar adalah suara yang paling dikenalnya di seluruh gedung itu, berbicara dengan nada yang biasa dipakainya untuk membicarakan jatah garam.

“Jaminan itu berumur sembilan belas tahun dan sudah sembilan tahun di sini,” kata Tuan Putri. “Mari kita hitung.”

Kertas digeser di atas meja.

“Mengganti jaminan memerlukan perundingan ulang. Perundingan ulang berarti delegasi, berarti enam minggu, berarti dua wangsa di selatan akan menuntut jaminan baru diserahkan kepada mereka, bukan kepada takhta. Itu berarti takhta kehilangan satu-satunya hal yang dipegangnya atas Dataran Morrowyn.” Jeda. “Jaminan yang ini sudah tahu aturan rumah ini. Sudah bisa membaca. Sudah tidak perlu diawasi. Jaminan baru berarti dua tahun kerja ulang untuk Nyonya Harwen.”

“Saya tidak keberatan bekerja, Tuan Putri.”

“Saya keberatan Anda bekerja untuk hal bodoh.”

“Dan harga dari tidak menjalankan pasal?” tanya bangsawan perbatasan itu.

“Harganya adalah Anda pulang dengan marah, dan saya tidak keberatan dengan itu.” Suaranya tidak naik sedikit pun. “Tuan, dua kerabat Anda mati di hutan yang penuh beruang, pada malam hari, tanpa saksi, dengan luka yang ukurannya tidak cocok. Kalau saya membunuh jaminan atas dasar itu dan tiga bulan lagi ada pemburu lain yang mati dengan luka yang sama, apa yang akan kita bunuh waktu itu? Kita sudah tidak punya apa-apa lagi untuk dibunuh.”

“Jadi Anda menolak.”

“Saya menunda. Satu bulan. Kalau dalam satu bulan ada bukti bahwa yang membunuh kerabat Anda datang dari Dataran Morrowyn, saya sendiri yang akan menjalankan pasal keempat belas di halaman depan, dan Anda boleh menonton dari barisan pertama.”

Di luar pintu, Liora berhenti bernapas sampai telinganya berdenging.

Sidang itu selesai tidak lama kemudian. Pintu dibuka. Orang-orang keluar satu per satu, dan sebagian besar melewati Liora tanpa melihatnya, dan dua orang melewatinya sambil melihat lebih lama daripada yang sopan.

Tuan Putri keluar paling akhir, dengan kotak tinta di tangan, dan menyerahkannya kembali kepada Liora seperti tidak terjadi apa-apa.

“Kau mendengar,” katanya. Bukan pertanyaan.

“Iya.”

“Bagus. Berarti aku tidak perlu menjelaskan.”

Mereka berjalan di koridor, dan Liora berjalan setengah langkah di belakang seperti sembilan tahun terakhir, dan di dalam dadanya ada sesuatu yang panas dan tidak punya tempat untuk keluar.

“Jadi aku dua tahun kerja ulang untuk Nyonya Harwen,” katanya.

“Kau dua tahun kerja ulang, satu perundingan, dan enam minggu delegasi.” Tuan Putri tidak memperlambat langkahnya. “Angka yang bagus. Lebih bagus daripada kebanyakan orang di rumah ini.”

“Itu saja?”

“Apa lagi yang kaumau?”

Liora berhenti berjalan.

“Sembilan tahun,” katanya.

Tuan Putri berhenti juga, tiga langkah di depannya, dan tidak berbalik.

“Sembilan tahun apa?”

“Sembilan tahun aku membawa kotak yang tidak perlu dibawa siapa pun. Sembilan tahun aku berdiri di sisi kanan. Dan ketika mereka menghitung apakah aku boleh hidup, yang kaupakai adalah enam minggu delegasi.”

Untuk beberapa detik, tidak ada yang bergerak di koridor itu.

“Ya,” kata Tuan Putri akhirnya.

“Ya?”

“Ya, itu yang kupakai. Karena itu satu-satunya hitungan yang mereka dengar.” Ia masih tidak berbalik. “Kalau aku berdiri di ruangan itu dan mengatakan hal lain, satu kalimat saja yang bukan angka, kau tidak akan sampai ke tangga hari ini.”

“Kenapa?”

“Pikir sendiri. Kau sudah bisa membaca sekarang.”

Lalu ia melanjutkan jalannya, dan karena perintah pertama yang pernah diberikan kepada Liora adalah berjalan setengah langkah di belakang, Liora mengikutinya.

Di dapur bawah, pencatatan itu benar-benar dijalankan.

Vera yang mengerjakannya, karena Vera yang memegang buku jatah, dan karena Vera memutuskan bahwa lebih baik dirinya sendiri yang menuliskan angka itu daripada orang lain.

“Satu mangkuk,” katanya sambil menulis, pada malam itu. “Roti satu. Air satu kendi.”

“Kenapa harus dicatat?”

“Supaya kalau ada yang bertanya, jawabannya sudah ada di kertas, dan tidak ada yang perlu mengarang.” Perempuan itu menutup bukunya. “Dan supaya kalau suatu hari kau tidak mengambil makanan selama tiga hari, ada kertas yang bisa kutunjukkan kepada orang yang bertanya ke mana kau pergi.”

Liora duduk di bangku dapur dengan mangkuknya.

“Vera.”

“Hm.”

“Kalau mereka memutuskan menjalankan pasal itu, berapa lama?”

“Jangan tanya aku soal itu.”

“Aku cuma ingin tahu apakah aku sempat menulis surat.”

Vera meletakkan sendok kayunya di tepi panci, dengan hati-hati, dengan cara orang yang perlu meletakkan sesuatu supaya tangannya punya pekerjaan.

“Kalau di halaman depan, pagi hari, dan ada yang menonton, biasanya diumumkan sehari sebelumnya,” katanya akhirnya, tanpa menoleh. “Jadi kau sempat. Tulis sekarang saja, Nak, dan titipkan padaku, dan kalau tidak jadi kita bakar sama-sama sambil tertawa.”

Liora menulis surat itu malam itu juga.

Isinya empat kalimat untuk ayahnya dan satu kalimat untuk pamannya, dan tidak satu pun dari kelima kalimat itu menyebut nama siapa pun di lantai atas.

Surat itu tetap berada di dalam kotak Vera sampai lama sesudah Vera meninggal, karena Vera menitipkannya kepada keponakannya, dan baik keponakannya maupun keturunannya tidak pernah berani membukanya, dan surat itu akhirnya sampai ke Dunhollow pada tahun yang sama ketika Liora Haleth berhenti mencari ke tujuh wilayah di luar Dataran Morrowyn.

Malam itu Lucan Ferrant menemukannya di tangga belakang.

“Saya dengar kau berdiri di depan pintu sepanjang sidang,” katanya. “Itu kejam.”

“Saya disuruh.”

“Saya tahu.” Ia duduk di anak tangga, dua tangga di bawahnya, yang membuat kepalanya lebih rendah daripada kepala Liora. Ia selalu melakukan hal-hal seperti itu, dan Liora tidak pernah tahu apakah itu disengaja. “Dia tidak harus menyuruhmu menunggu di situ. Ada tangga, ada ruang tunggu, ada taman.”

“Dia bilang supaya tidak ada yang membawa saya pergi.”

“Mungkin begitu.” Lucan Ferrant mengangguk pelan. “Atau mungkin dia ingin kau mendengar dirimu dihitung, supaya kau mengerti tempatmu. Saya tidak tahu. Saya tidak pernah bisa menebak anak itu, dan saya sudah mencoba sejak dia setinggi lutut saya.”

Liora tidak menjawab.

“Satu bulan,” kata Lucan Ferrant. “Saya akan pergi ke utara besok dan mengukur luka itu sendiri. Kalau memang beruang, saya akan membawa pulang tengkoraknya, dan mereka akan punya sesuatu untuk ditatap selain dirimu.”

“Kenapa Anda melakukan itu?”

Ia tersenyum, lelah dan ramah, dan berdiri sambil menepuk debu dari lututnya.

“Karena menghitung nyawa dengan enam minggu delegasi itu menjijikkan,” katanya, “dan seseorang di rumah ini harus punya alasan yang lebih baik.”

Ia berangkat ke utara pagi berikutnya.

Sembilan hari kemudian ia kembali dengan tengkorak beruang, dan bangsawan perbatasan itu pulang dengan marah, dan selama dua minggu berikutnya tidak ada seorang pun di Vaernholm yang membicarakan pasal keempat belas.

Pada minggu keempat, seseorang membicarakannya lagi.

Tetapi pada minggu keempat, yang membicarakannya tidak melakukannya di ruang dewan, dan Liora tidak berdiri di depan pintu.
`
  },
  {
    id: 11,
    label: "Chapter 11",
    judul: "Satu Malam untuk Memutuskan",
    waktu: "Malam keenam belas Musim Luruh, Tahun Perjanjian 10",
    tempat: "Istana Vaernholm",
    sudut: "Ash kept by Liora",
    gambar: "surat",
    sisi: "vaernholm",
    cuaca: "debu",
    musik: "duka",
    latar: "lorong",
    teks: String.raw`
Bukti itu muncul pada hari kedua puluh enam sesudah sidang.

Liora mendengarnya dari Vera, yang mendengarnya dari juru tulis yang mabuk, yang seharusnya tidak bicara: sepotong kain ditemukan tersangkut di semak di utara Vren, dua puluh langkah dari tempat kedua pemburu itu mati. Kain tenun kasar. Pola garis ganda di pinggirannya.

[[tokoh:vera]]

[[tokoh:liora]]

[[bukti:kain-garis-ganda]]

Pola garis ganda adalah pola Kaum Haleth. Setiap selendang di Dunhollow punya itu.

“Mereka bilang warnanya belum pudar,” kata Vera. Tangannya tidak berhenti bekerja, dan itu cara Vera menunjukkan bahwa ia sedang ketakutan. “Kain yang tersangkut di semak selama sebulan di utara Vren, hujan dua kali, dan warnanya belum pudar.”

“Itu tidak masuk akal.”

“Tidak ada yang perlu masuk akal, Nak. Yang perlu cuma ada.”

Liora tahu persis mengapa hal itu tidak masuk akal, dan ia tahu dengan cara yang tidak bisa dipakai di hadapan siapa pun di gedung itu.

Warna garis ganda kaum Haleth dibuat dari kulit akar yang direbus dua kali dan dikunci dengan air abu, dan hasilnya warna yang bagus selama kainnya kering. Di Dunhollow, selendang yang kehujanan dua kali akan kehilangan warnanya di bagian pinggir sampai tampak seperti dicuci dengan pasir. Ia sudah melihatnya terjadi pada selendang ibunya, pada selendang bibinya, dan pada selendangnya sendiri yang dulu ia tinggalkan di rumah karena warnanya sudah habis.

Kain yang tersangkut sebulan di semak di utara Vren, kehujanan dua kali, dan masih berwarna, berarti satu dari dua hal. Kain itu bukan buatan Dunhollow, atau kain itu baru diletakkan di sana.

Ia menyusun kalimat itu di dalam kepalanya sepanjang sore, dan kemudian membuangnya, karena untuk mengucapkannya ia harus menjelaskan kepada Dewan Tinggi Caelrath cara merebus kulit akar, dan karena di gedung itu tidak ada satu orang pun yang akan percaya kepada penjelasan werewolf mengenai barang bukti yang memberatkan werewolf.

“Kau diam,” kata Vera. “Biasanya kau bertanya.”

“Aku sedang menghitung.”

“Jangan hitung apa pun malam ini.” Perempuan itu meletakkan pisau pengupasnya. “Dan jangan kaubawa hitunganmu ke lantai atas. Orang di atas tidak suka diberi tahu bahwa mereka keliru. Orang di atas suka diberi tahu bahwa mereka benar, dan kalau ternyata keliru, suka diberi tahu bahwa yang keliru orang lain.”

Malam itu Liora menulis surat.

Ia menulisnya di kamarnya dengan tinta pinjaman dan sisa kertas dari kotak tinta, dan ia menulisnya dalam kalimat-kalimat pendek karena tangannya lebih bagus untuk kalimat pendek: bahwa ia sehat, bahwa ia tidak memerlukan apa pun, bahwa kain di utara Vren itu tidak mungkin datang dari Dunhollow, dan mengapa.

Ia menyerahkan surat itu ke meja juru tulis keesokan paginya, bersama kotak tinta, seperti ia menyerahkan empat belas surat lain selama sembilan tahun.

Ia menulis ulang pembukaannya empat kali.

Yang pertama ia buang karena terdengar seperti anak yang ketakutan. Yang kedua ia buang karena terdengar seperti tuduhan, dan tuduhan dari seorang jaminan perdamaian terhadap tuan rumahnya adalah hal yang bisa dipakai oleh siapa pun di gedung itu untuk urusan apa pun. Yang ketiga ia buang karena di dalamnya ada kata “tolong”.

Yang keempat ia tulis sebagaimana ayahnya dulu menulis laporan pagar, yaitu tanpa satu pun kata yang tidak diperlukan.

Ia menuliskan nama tanaman akarnya. Ia menuliskan bahwa perebusannya dua kali dan penguncinya air abu. Ia menuliskan berapa lama warnanya bertahan di bawah hujan, dan ia menuliskannya dalam hari, bukan dalam musim, karena ayahnya selalu mengatakan bahwa orang yang melapor dalam musim sedang menyembunyikan sesuatu. Ia tidak menuliskan satu pun nama orang di gedung itu.

Di baris terakhir ia menuliskan bahwa ia sehat dan bahwa ia tidak memerlukan apa-apa, dan kedua keterangan itu adalah satu-satunya kebohongan di dalam seluruh surat itu.

[[bukti:surat-keempat]]

Surat itu tidak pernah sampai ke Dunhollow.

Ia baru mengetahuinya seratus tahun kemudian, di ruang arsip yang sama, dari sebuah kotak tembaga berisi empat puluh satu surat yang tidak pernah dikirim, disusun menurut tanggal, dengan rapi, oleh seseorang yang menyimpan segalanya.

Tuan Putri tidak memanggilnya hari itu.

[[tokoh:evangeline]]

Itu yang pertama kali membuat Liora tahu bahwa keadaannya berubah. Dalam sembilan tahun, panggilan itu tidak pernah absen dua hari berturut-turut, bahkan pada hari-hari ketika Tuan Putri sedang tidak mau bicara dengan siapa pun dan hanya menyuruhnya duduk di lantai. Hari itu tidak ada panggilan. Hari berikutnya juga tidak.

Pada malam hari kedua puluh delapan, Vaernholm tidak tidur.

Liora menghitung pintu-pintu yang dibanting malam itu. Sebelas. Di sebuah gedung tempat tidak ada seorang pun yang membanting pintu, sebelas adalah angka yang sangat besar.

Sore sebelumnya, Nyonya Harwen memanggilnya ke ruang kain.

[[tokoh:harwen]]

Itu sendiri sudah ganjil, karena dalam sembilan tahun Liora hanya dua kali dipanggil ke ruang tersebut, dan kedua kali itu untuk diberi pakaian pengiring yang baru ketika pakaian yang lama sudah tidak muat.

Perempuan itu mengukur bahunya dengan tali bersimpul, lalu panjang lengannya, lalu jarak dari bahu ke lantai, dan mencatat ketiganya di buku kecilnya tanpa mengatakan apa pun.

“Untuk apa, Nyonya?”

“Untuk besok malam.”

“Apa yang ada besok malam?”

Nyonya Harwen menutup bukunya. Ia sudah tujuh puluh tahun bekerja di gedung itu dan sudah mengurus empat jaminan sebelum Liora, dan selama sembilan tahun ia tidak pernah sekali pun berbicara kepada Liora dengan nada yang bisa disebut ramah, dan sore itu pun tidak.

“Berdiri tegak besok,” katanya. “Dan jangan pakai kain gudang itu di bawah pakaianmu. Saya akan tahu.”

Lalu ia pergi, dan itu nasihat ketiga dan terakhir yang pernah Liora terima darinya, dan Liora baru lama sesudahnya mengerti artinya, yaitu bahwa perempuan itu sudah tahu apa yang akan terjadi di aula dan tidak punya cara lain untuk mengatakannya.

Ia mendengar langkah di koridor lantai empat lebih sering daripada biasanya, dan sebagian besar langkah itu bergerak cepat ke arah yang sama, yaitu ke arah sayap barat. Sayap barat adalah tempat Raja Aldric Veyra tinggal, dan Raja Aldric Veyra sudah dua puluh tahun tidak keluar dari sana, dan di seluruh istana itu tidak ada satu orang pun yang pernah menyebut alasannya di depan Liora.

Menjelang tengah malam, Vera datang ke kamarnya.

Ia tidak mengetuk. Ia masuk, menutup pintu di belakangnya, dan berdiri bersandar ke pintu itu dengan napas yang pendek-pendek karena empat lantai.

“Kemasi barangmu,” katanya.

“Barang yang mana?”

“Barangmu. Yang bisa kaubawa dengan satu tangan.”

Liora bangkit dari ranjang. “Vera, apa yang terjadi?”

“Aku tidak tahu.”

“Vera.”

“Aku tidak tahu!” Itu pertama kalinya dalam sembilan tahun ia mendengar perempuan itu meninggikan suara. Vera menutup matanya sebentar, lalu melanjutkan dengan suara biasa, lebih pelan daripada sebelumnya. “Yang kutahu cuma begini. Nyonya Harwen menyuruh dapur menyiapkan jamuan untuk besok malam, dan jamuan yang mendadak begini cuma disiapkan kalau ada yang akan ditonton.”

Ruangan itu terasa berubah bentuk.

“Ditonton,” kata Liora.

“Dan Tam dipindahkan ke sayap selatan tadi sore. Semua orang di bawah dua puluh lima tahun dipindahkan ke sayap selatan tadi sore.” Vera menatapnya lurus. “Mereka memindahkan yang muda-muda, Liora.”

Sesudah Vera pergi, Liora duduk di tepi ranjangnya dan tidak mengemasi apa pun.

Bukan karena berani. Ia memikirkannya dengan jujur malam itu, berjam-jam, dan kejujurannya sederhana: tidak ada ke mana. Ia sudah menyusun rencana keluar dari gedung ini sejak minggu pertamanya di sini dan memperbaruinya setiap beberapa bulan selama sembilan tahun, dan rencana itu selalu berhenti di tempat yang sama, yaitu dua ratus langkah lapangan terbuka antara pagar belakang dan hutan.

Rencana itu ada tujuh versi. Ia masih hafal semuanya pada umur seratus delapan belas tahun.

Versi pertama, dari minggu pertamanya, adalah lewat gerbang depan pada siang hari sambil membawa ember, karena anak berumur sepuluh tahun yang membawa ember bisa pergi ke mana saja di gedung mana pun. Versi itu berhenti pada hari ia mengetahui bahwa gerbang depan dijaga dua orang yang tidak pernah berkedip pada siang hari dan tidak pernah tidur pada malam hari.

Versi ketiga lewat kereta kain kotor yang keluar setiap tujuh hari. Versi itu berhenti pada hari ia mengetahui bahwa kereta itu diperiksa di pagar, bukan di gudang.

Versi keenam lewat saluran air di bawah dapur, yang sudah ia ukur dengan tangannya sendiri pada umur dua belas tahun, dan yang lebarnya cukup untuk badannya pada umur dua belas tahun dan tidak lagi cukup pada umur empat belas.

[[gambar:lorong]]

Versi ketujuh, yang terakhir, adalah pagar belakang.

Dua ratus langkah itu mungkin bagi anak sepuluh tahun yang dikejar manusia.

Tidak mungkin bagi siapa pun yang dikejar penghuni rumah ini.

Ia memikirkan ketujuh versi tersebut satu per satu malam itu, dan kemudian mendapati bahwa ia sudah memikirkannya bukan untuk mencari jalan keluar, melainkan untuk mengerjakan sesuatu dengan kepalanya supaya kepalanya tidak mengerjakan hal yang lain.

Kaumnya mengirimkan kabar dua kali setahun, selalu lewat juru tulis gedung ini, selalu dengan kalimat yang sama, dan Liora sudah lama berhenti memeriksa apakah kalimat yang sama itu memang ditulis oleh orang yang berbeda setiap kalinya.

Sesudah besok malam, siapa pun yang mengirimkan kabar itu tidak akan punya siapa-siapa untuk dikirimi kabar.

Maka ia melakukan hal lain. Ia menyalakan lampu minyak kecil di dindingnya, duduk, dan mulai menghitung apa yang akan ia katakan.

Ia menghitungnya dengan jujur, dan hitungannya pendek sekali.

Ia akan kehilangan Vera, yang bukan siapa-siapa baginya menurut aturan mana pun dan yang menyimpankan sepotong roti untuknya setiap malam selama sembilan tahun tanpa satu kali pun menyebutkannya. Ia akan kehilangan Tam, yang baru belajar menulis namanya sendiri pada musim lalu. Ia akan kehilangan tali bersimpul di dalam sepatunya, karena orang yang mati di halaman depan tidak dikuburkan dengan sepatunya.

Dan ia akan kehilangan hal yang tidak ia izinkan dirinya hitung sampai lewat tengah malam, yaitu satu-satunya orang di gedung itu yang pernah duduk di lantai batu di sebelahnya tanpa alasan, dan yang sudah dua hari tidak memanggilnya.

Hitungan itu selesai sekitar lonceng kedua, dan sesudahnya tidak ada lagi yang bisa dihitung.

Maka ia mengerjakan hal yang paling tidak berguna yang bisa dikerjakan orang pada malam semacam itu, yaitu memeriksa seluruh barangnya satu per satu di bawah lampu minyak kecil itu, bukan untuk mengemasinya, melainkan untuk mengetahui dengan tepat apa saja yang akan tertinggal di kamar tanpa jendela itu besok malam.

Mantel. Satu stel pakaian ganti. Selimut wol kasar di kaki ranjang. Kendi tanah liat yang diletakkan di ambang pintu pada suatu malam enam tahun yang lalu, yang tidak pernah ia kembalikan, dan yang menurut inventaris lantai empat tidak pernah ada.

Itu yang ia putuskan malam itu, dan itulah satu-satunya hal yang bisa ia putuskan, yaitu bahwa ia tidak akan memohon. Tidak kepada Nyonya Harwen, tidak kepada dewan, tidak kepada wangsa perbatasan, dan terutama tidak kepada anak perempuan bergaun hitam yang sembilan tahun lalu menyebutnya anjing di depan tiga puluh orang.

Kalau mereka membunuhnya besok malam di halaman depan, mereka akan melakukannya tanpa mendapat apa pun darinya.

Sekitar lonceng ketiga, langkah-langkah di koridor berhenti.

Lalu, tidak lama sesudah itu, pintunya dibuka tanpa diketuk.

Tuan Putri berdiri di ambang pintu, dan dalam sembilan tahun Liora belum pernah melihat penampilannya berantakan sampai malam itu.

Bukan berantakan karena berkelahi. Berantakan karena sudah berjam-jam tidak memeriksa dirinya sendiri, karena kepangnya lepas di satu sisi, ada noda tinta di jari dan di lengan, dan gaunnya basah di bagian bawah, yang berarti ia pernah berada di luar gedung malam itu.

Mereka saling memandang beberapa saat.

“Kau belum tidur,” kata Tuan Putri.

“Kau juga.”

“Aku tidak perlu tidur.”

“Kau tidur setiap tiga hari. Aku tahu, karena aku yang menunggu di lantai.”

Tuan Putri tidak membalas. Itu sendiri sudah cukup aneh untuk membuat Liora berdiri.

“Apa yang terjadi besok malam?” tanyanya.

“Besok malam ada jamuan.”

“Untuk apa?”

“Untuk tamu dari perbatasan.”

“Dan sesudah jamuan?”

Tuan Putri melihat ke arah selimut kuda di kaki ranjang, cukup lama, seperti orang yang sedang membaca sesuatu di sana.

“Sesudah jamuan,” katanya, “kau akan berdiri di aula dan aku akan berbicara, dan apa pun yang kudengar, apa pun yang kaudengar, kau tidak akan menjawab. Tidak satu kata pun. Kau mengerti?”

“Tidak.”

“Bagus, memang tidak perlu mengerti. Perlu menurut.”

“Aku sudah menurut selama sembilan tahun.”

“Dan besok adalah satu-satunya hari yang penting.” Suaranya naik sedikit pada kalimat itu, lalu turun lagi secepat ia naik. “Sekali ini saja, Haleth. Diam, dan jangan menatap siapa pun, dan jangan menangis, dan kalau kau merasa ingin berkata sesuatu yang benar, jangan.”

Liora menyadari, pada saat itu, bahwa tangan anak itu bergetar.

Ia belum pernah melihat itu. Tidak di sidang Casimir Dren, tidak di ruang bawah tanah pada malam ia menggigit tangannya sampai menembus kain, tidak di dewan.

“Mereka akan membunuhku,” kata Liora pelan.

“Tidak.”

“Vera bilang yang muda-muda dipindahkan.”

“Vera terlalu banyak bicara, dan besok malam Vera akan berada di dapur selatan, jauh dari aula, dan itu juga sudah kuurus.” Ia menarik napas. “Dengar. Aku tidak akan menjelaskan apa pun malam ini, karena kalau aku menjelaskan, kau akan berpikir, dan kalau kau berpikir, kau akan membantah di saat yang paling tidak tepat. Kau selalu begitu. Sembilan tahun, selalu.”

“Kalau aku akan mati besok, aku berhak tahu.”

“Kau tidak akan mati besok,” kata Tuan Putri.

Lalu ia menambahkan sesuatu, pelan sekali, dengan nada yang tidak Liora kenali, dan kalimat itu adalah kalimat yang akan ia putar ulang selama seratus tahun tanpa pernah berhasil menerjemahkannya.

“Besok kau akan membenciku,” katanya. “Itu bagian dari rencananya.”

“Apa maksudmu?”

Tuan Putri sudah berbalik.

“Tunggu,” kata Liora.

Langkah di koridor itu berhenti, tetapi tidak kembali.

“Kalau besok aku membencimu,” kata Liora, “berarti kau sudah tahu apa yang akan kaukerjakan besok.”

“Selamat malam, Haleth.”

Lalu, sesudah beberapa langkah, “Jangan tidur dengan selot terbuka malam ini,” katanya dari koridor. “Sekali ini saja, kunci pintumu.”

Pintu ditutup.

Langkah itu menjauh di koridor, dan tidak berhenti lagi, dan sesudah tikungan keempat Liora tidak bisa menghitungnya lagi.

Liora berdiri di tengah kamarnya untuk waktu yang lama, lalu berjalan ke pintu dan menggeser selot besi itu sampai bunyi, dan duduk di lantai dengan punggung menempel ke pintu, menghadap kamar yang kosong.

Ia tidak tidur sedikit pun.

Menjelang pagi, ketika langit di balik dinding batu mulai berubah dan lonceng pertama berbunyi di suatu tempat jauh di bawah, ia menyadari bahwa ia sudah berhenti menyiapkan kalimat untuk dewan, untuk Nyonya Harwen, dan untuk wangsa perbatasan.

Ia sudah berhenti menyusun kalimat untuk dewan sekitar lonceng keempat, karena dewan tidak akan mendengarkan kalimat dari jaminan perdamaian mana pun, dan karena pasal kesembilan perjanjian itu tidak mengatur satu pun hak bicara bagi orang yang dijaminkan.

Ia juga sudah berhenti menyusun kalimat untuk Nyonya Harwen, karena perempuan itu mengurus kain dan inventaris.

Ia juga sudah berhenti menyusun kalimat untuk Lucan Ferrant, dan ia tidak pernah bisa menjelaskan kepada dirinya sendiri, bahkan seratus tahun sesudahnya, mengapa ia pernah menyusun satu pun kalimat untuk orang tersebut pada malam itu.

Satu-satunya kalimat yang terus ia susun ulang di kepalanya adalah kalimat untuk anak perempuan itu.

Kalimat itu ada tiga versi menjelang pagi, dan ketiganya pendek.

Yang pertama pertanyaan. Yang kedua tuduhan. Dan yang ketiga, yang ia susun paling akhir dan yang paling ia percayai, bukan pertanyaan maupun tuduhan, melainkan satu keterangan mengenai sembilan tahun, yang disusun dengan kalimat yang sependek laporan pagar.

Ia tidak pernah sempat mengucapkannya.
`
  },
  {
    id: 12,
    label: "Chapter 12",
    judul: "Pergi dan Jangan Kembali",
    waktu: "Malam ketujuh belas Musim Luruh, Tahun Perjanjian 10",
    tempat: "Aula Besar dan Pelataran Dalam, Istana Vaernholm",
    sudut: "Ash kept by Liora",
    gambar: "gerbang",
    sisi: "vaernholm",
    cuaca: "daun",
    musik: "duka",
    latar: "angin",
    teks: String.raw`
Hari itu tidak memberi aba-aba apa pun.

Lonceng kedua berbunyi seperti biasa. Air di kendinya masih setengah. Di luar, di suatu tempat di bawah, ada pelayan yang membuka daun jendela satu per satu, dan bunyinya sama seperti ribuan pagi sebelumnya.

Tidak ada yang memanggilnya sepanjang hari itu. Ketika gelap turun, Liora mencuci muka, memakai pakaian yang paling tidak lusuh di antara dua stel yang ia punya, dan menyisir rambutnya dengan jari.

[[tokoh:liora]]

Lalu ia duduk di tepi ranjang dan menunggu dijemput, dan sambil menunggu ia melipat selimut kuda itu dan meletakkannya kembali di kaki ranjang, rapi, karena ia tidak ingin kamar itu ditemukan berantakan oleh siapa pun yang datang sesudahnya.

Nyonya Harwen yang datang, bersama dua pengawal.

[[tokoh:harwen]]

“Ikut,” katanya.

Di aula, jamuan sudah selesai dan meja-meja sudah digeser ke dinding.

Mereka semua ada di sana. Dewan, hampir lengkap. Wangsa perbatasan, enam orang, berdiri di sisi kiri dengan pakaian berkabung yang masih baru. Bangsawan-bangsawan yang biasanya tidak pernah datang ke jamuan yang diumumkan mendadak. Para pelayan manusia berdiri di belakang, di sepanjang dinding, dengan kepala tertunduk, dan Liora mencari Vera di antara mereka dan tidak menemukannya, dan mengingat bahwa itu sudah diurus.

Di ujung ruangan ada kursi yang terlalu besar, dan di kursi itu duduk Tuan Putri Evangeline Veyra.

[[tokoh:evangeline]]

Gaunnya hitam, kepangnya rapi, dan tidak ada noda tinta di tangannya. Ia duduk dengan punggung tegak dan kaki yang sekarang sudah sampai lantai, dan wajahnya adalah wajah yang dipakainya di sidang Casimir Dren: tidak ada apa-apa di sana.

Liora dibawa sampai sepuluh langkah dari kursi itu.

Nyonya Harwen mulai membacakan sesuatu dari bukunya. Perjanjian Vren, pasal keempat belas, hasil pemeriksaan perbatasan, temuan kain tenun bergaris ganda, keputusan sementara Dewan Tinggi tertanggal hari itu juga.

Liora mendengarkan setengahnya.

Setengahnya lagi ia pakai untuk memperhatikan hal-hal yang tidak penting, karena kepalanya memutuskan sendiri bahwa itu yang akan ia bawa: bahwa ada retak kecil di lantai batu dekat kaki kursi itu, bahwa salah seorang wangsa perbatasan memakai sepatu yang terlalu baru, bahwa di aula sebesar ini napas orang sebanyak itu terdengar seperti angin pelan.

“...sehingga pelaksanaan pasal diserahkan kepada pemegang tanggung jawab jaminan,” kata Nyonya Harwen, dan menutup bukunya.

Semua kepala berpaling ke kursi itu.

Tuan Putri tidak langsung berbicara. Ia membiarkan ruangan itu menunggu, lebih dari yang diperlukan siapa pun untuk menarik napas, cukup untuk membuat seseorang di barisan belakang berdeham, dan ketika ia akhirnya bicara, suaranya jernih dan menembus seluruh aula tanpa perlu dikeraskan, persis seperti sembilan tahun yang lalu.

“Sebelum pasal dijalankan,” katanya, “saya ingin kalian semua melihat dulu apa yang akan kalian bunuh.”

Ia bangkit dari kursinya.

“Haleth. Berdiri yang tegak. Mereka membayar sembilan tahun untuk ini.”

Liora berdiri tegak.

Tuan Putri berjalan mengelilinginya satu kali, pelan, dengan cara orang memeriksa kuda yang hendak dijual, dan berhenti di sisi kanan, tempat yang selama sembilan tahun ditempati Liora.

“Lihat baik-baik,” katanya kepada ruangan. “Sembilan tahun, dan tidak ada apa pun di sana.”

Tidak ada yang bersuara.

“Saya mengambilnya karena saya delapan tahun dan saya bosan, dan karena di rumah ini tidak ada apa pun yang bisa ditertawakan,” lanjutnya. “Saya menyuruhnya membawa kotak tinta yang bisa saya bawa sendiri. Saya menyuruhnya menghitung pohon. Saya mengajarinya membaca supaya lelucon saya lebih rumit. Itu seluruh isi sembilan tahun itu, dan saya mengakuinya di depan kalian semua karena hari ini saya sudah tidak punya kesabaran untuk berpura-pura bahwa saya pernah punya alasan yang lebih baik.”

Suaranya tidak bergetar. Tidak sekali pun, sepanjang malam itu.

“Dan sekarang kalian ingin saya menjalankan pasal keempat belas atas sepotong kain.” Ia berbalik menghadap wangsa perbatasan. “Tuan-tuan, saya ingin kalian memikirkan apa yang kalian minta. Kalian minta takhta Caelrath berdiri di halaman depan, di depan tamu, dan memenggal seorang perempuan sembilan belas tahun yang kerjanya membawa kotak tinta. Untuk apa? Supaya Dataran Morrowyn takut? Mereka tidak akan takut. Mereka akan mengirim ganti rugi dan permintaan maaf dan jaminan baru dalam dua bulan, dan kita akan duduk di ruangan ini lagi, dan kalian akan tetap tidak punya kerabat.”

“Itu pasal, Tuan Putri,” kata seseorang.

“Itu pasal yang bodoh, dan saya tidak akan menjalankannya dengan nama saya.” Ia berhenti. “Jadi saya akan melakukan sesuatu yang lain, dan kalian tidak akan menyukainya, dan kalian akan menulis surat tentangnya, dan saya akan membacanya dengan senang hati.” Matanya kembali kepada wangsa perbatasan. “Kalian mendapat cambuknya malam ini, di pelataran, di depan mata kalian sendiri. Kalian tidak mendapat kepalanya.”

Ia menoleh kepada Nyonya Harwen.

“Catat. Malam ini, pemegang tanggung jawab jaminan Perjanjian Vren menolak jaminan itu.”

Ada bunyi yang bergerak melewati aula itu, bunyi dua ratus orang yang menarik napas tidak pada waktu yang sama.

“Menolak, Tuan Putri?”

“Menolak. Saya mengembalikannya. Rusak, tidak terawat, dan tidak sepadan dengan biaya pemeliharaannya selama sembilan tahun.” Suaranya rata. “Begitu cambuk itu selesai, perempuan itu bukan jaminan Caelrath. Dia bukan apa-apa di rumah ini. Pasal keempat belas tidak punya orang untuk dijalankan, dan siapa pun yang menyentuhnya di dalam tembok saya sesudah itu sedang membunuh orang asing di dalam rumah saya tanpa izin saya, dan saya akan menanganinya sebagai urusan pribadi.”

Seseorang mulai memprotes. Tuan Putri mengangkat satu tangan, dan protes itu berhenti di tengah kata.

“Dan karena saya tahu kalian akan bertanya,” katanya, “tidak, Dewan Tinggi tidak bisa membatalkan ini. Jaminan adalah tanggung jawab pribadi, bukan tanggung jawab dewan. Kalian sendiri yang menulis pasal itu seperti itu, sembilan tahun lalu, supaya kalau jaminan mati, yang disalahkan satu orang dan bukan kalian semua.”

[[bukti:penolakan-jaminan]]

Lalu ia berbalik menghadap Liora, dan sejak saat itu sampai akhir, ia tidak berhenti menatapnya.

“Berlutut,” katanya.

Liora berlutut. Lututnya mengenali lantai batu itu lebih dulu daripada kepalanya.

“Dengar,” katanya. “Kau tinggal di rumahku karena aku membiarkanmu. Sembilan tahun kau makan dari dapurku, dan kau tidak menghasilkan apa pun selain bau. Kau hidup sampai malam ini karena aku bosan, dan kebosanan itu ternyata lebih panjang daripada yang kuduga.”

Liora tidak menjawab. Ia sudah berjanji akan diam, dan ia menepatinya, dan untuk beberapa menit ia berhasil.

“Orang bertanya mengapa aku menahanmu selama itu,” lanjut Tuan Putri. “Kasihan. Itu saja. Dan rasa kasihan ternyata melelahkan. Ayahmu menukarmu dengan tanah, dan kau seharusnya berterima kasih karena masih ada yang menganggapmu sebanding dengan tanah.”

“Dan sekarang aku bosan pada kebosananku sendiri.” Tuan Putri menaikkan sedikit suaranya, cukup untuk barisan paling belakang. “Kau tidak pintar. Kau tidak lucu. Kau menghitung pintu seperti orang tolol, kau bernapas lewat mulut seperti kuda, dan selama sembilan tahun satu-satunya hal yang membuatmu menarik adalah bahwa kau akan marah kalau aku menyebutmu anjing, dan sekarang kau bahkan tidak marah lagi.”

Ruangan itu tertawa. Tidak semuanya. Cukup banyak.

“Kalau kau mati malam ini, aku harus menulis surat, duduk di rapat, dan mendengarkan Nyonya Harwen selama empat jam. Jadi tidak. Kau tidak cukup penting untuk dibunuh.”

Ia mundur satu langkah.

“Keluar dari rumahku,” katanya. “Gerbang depan dibuka sampai lonceng tengah malam. Kau boleh membawa apa yang ada di kamarmu dan tidak satu benda pun yang lain, dan kalau kau kembali ke tanah Caelrath setelah hari ini, perjanjian tidak akan melindungimu, karena kau bukan jaminan lagi. Yang kuhalangi hari ini, aku tidak akan menghalanginya dua kali.”

Lalu ia menoleh kepada dua pengawal di sisi aula.

“Biarkan dia mengambil barangnya,” katanya. “Sesudah itu, pelataran.”

Dua pengawal itu mengantar Liora naik ke lantai empat, dan berhenti di depan pintunya.

Ia diberi waktu setengah jam dan tidak membutuhkan sepuluh menit. Mantel lamanya sudah tidak muat, jadi ia tinggalkan. Pakaian gantinya ia gulung. Tali bersimpul Bram, yang sudah sembilan tahun berpindah dari sepatu ke jahitan mantel ke bawah kasur jerami, ia masukkan ke saku bersama tali dari bawah papan lantai itu.

Lalu ia berdiri menghadap kaki ranjang, lebih lama daripada yang ia rencanakan.

Selimut kuda itu terlipat rapi di tempatnya, seperti yang ia tinggalkan tadi. Wol kasar, pinggiran yang sudah dijahit ulang tiga kali, bagian tengah yang menipis. Kain untuk hewan, dari gudang lantai dasar, yang namanya sudah dihapus dari inventaris enam tahun lalu atas perintah seseorang yang malam ini mengatakan bahwa tidak ada apa pun di sana.

Ia mengambilnya.

Ia tidak bisa menjelaskan alasannya kepada dirinya sendiri waktu itu, dan ketika ia mencoba menjelaskannya, penjelasan yang ia pakai adalah bahwa musim dingin di Dataran Morrowyn lebih buruk daripada di sini dan bahwa orang yang membuang kain tebal adalah orang bodoh.

Ia turun lewat tangga kanan, dengan dua pengawal itu beberapa langkah di belakangnya.

Di lantai dasar, koridor dapur sudah dikosongkan, yang berarti ada yang memerintahkan pengosongan, dan Liora berjalan melewati tiga puluh langkah lantai batu tanpa berpapasan dengan satu orang pun.

Di ujung koridor itu, di meja panjang di bawah jendela tinggi, ada satu orang yang tidak ikut dikosongkan.

Oben tidak mengangkat kepalanya ketika Liora lewat. Ia menulis sesuatu, membalik halaman, dan berkata dengan suara orang yang sedang membacakan angka kepada dirinya sendiri.

“Jalan selatan lewat Harrowfield lebih pendek dua hari daripada jalan sungai,” katanya. “Tetapi di Harrowfield ada pos pemeriksaan, dan pos pemeriksaan akan menanyakan surat jalan, dan Anda tidak punya surat jalan. Jadi ambil jalan sungai.”

Liora berhenti.

“Terima kasih, Tuan.”

“Jangan,” kata Oben, masih tanpa mengangkat kepala. “Saya tidak mengatakan apa-apa kepada siapa pun, dan Anda tidak berhenti di meja ini.”

Pelataran dalam diterangi obor.

Di dekat gerbang ada kuda-kuda rombongan perbatasan, dan di ujungnya ada satu kuda lagi, tua, dengan pelana yang sudah retak, yang tidak dikatakan milik siapa.

Tuan Putri sendiri yang membuka pintu dari aula ke pelataran. Ia tidak memegang cambuknya. Yang memegangnya seorang pengawal, dan wangsa perbatasan berdiri di barisan pertama, dan Tuan Putri berdiri di ambang pintu dan tidak memalingkan muka.

Dua pengawal itu mengikat pergelangan tangan Liora ke tiang pompa, setinggi dahinya, dengan tali yang biasa dipakai untuk kuda. Tidak ada yang menyuruhnya menanggalkan baju. Batu di bawah kakinya basah, dan besi pompa itu dingin di pipinya.

Yang pertama ia dengar lebih dulu daripada ia rasakan. Ada bunyi udara yang dibelah, lalu bunyi kain basah yang dibanting ke batu, lalu tidak ada apa-apa selama satu tarikan napas, dan ia sempat mengira bahwa ia akan sanggup. Kemudian panasnya datang, dari bahu kiri sampai ke pinggang kanan, dan seluruh udara keluar dari dadanya tanpa bunyi.

Liora menghitung, karena menghitung adalah satu-satunya hal yang masih bisa ia kerjakan.

Dua. Tiga. Bajunya bertahan sampai yang ketiga. Sesudah itu tidak ada lagi kain di antara cambuk itu dan kulitnya, dan pengawal itu bekerja dengan rapi, dari atas ke bawah, dengan jarak yang sama di antara satu cambukan dan cambukan berikutnya, cukup panjang supaya tubuhnya setiap kali sempat mengira bahwa itu yang terakhir.

[[gambar:aula-takhta]]

Pada yang kelima, sesuatu yang hangat mengalir sampai ke ikat pinggangnya. Bau darahnya sendiri naik di udara dingin, dan di barisan pertama ada beberapa orang yang berhenti berpura-pura bernapas, dan tidak satu pun dari mereka berani melangkah.

Pada yang keenam, tubuhnya mencoba berubah.

Ia merasakannya di tulang bahu dan di akar giginya, sesuatu yang jauh lebih tua daripada dirinya dan yang tidak mau diikat di tiang mana pun. Kaumnya dilarang berubah wujud di dalam tembok itu, dan hukumannya bukan ruang bawah tanah, dan seekor serigala di pelataran malam itu akan memberi wangsa perbatasan persis apa yang mereka minta. Jangan berubah di dalam sana, kata ayahnya. Jangan pernah. Liora menekan dahinya ke besi pompa itu sampai sakitnya pindah ke sana, dan menahannya, dan menahannya ternyata lebih berat daripada cambuknya.

Tujuh.

Di suatu tempat sesudah tujuh ia kehilangan hitungannya. Lututnya berhenti menahan apa pun, dan yang membuatnya tetap berdiri hanya tali di pergelangan tangannya. Ia menggigit bagian dalam pipinya sampai mulutnya terasa seperti logam, dan ketika akhirnya ada bunyi yang keluar, bunyi itu kecil dan bukan kata.

Ia tidak memohon. Itu yang ia putuskan malam sebelumnya, dan itu satu-satunya keputusan malam itu yang masih miliknya.

Satu kali, dari sela lengannya sendiri, ia melihat ambang pintu itu. Tuan Putri masih berdiri di sana, dengan punggung tegak dan wajah yang tidak ada apa-apa di atasnya, dan ia melihat semuanya, dan ia tidak berkedip. Kedua tangannya ada di belakang punggungnya. Liora menyimpan wajah itu selama seratus tahun, dan tidak pernah sekali pun memikirkan tangannya.

“Cukup,” kata Tuan Putri.

“Belum selesai, Tuan Putri,” kata seseorang dari wangsa perbatasan.

“Sudah. Saya tidak mau pelataran saya dicuci dua kali.”

Tali itu dilepas. Liora jatuh ke lututnya, untuk kedua kalinya malam itu, dan kali ini tidak ada yang menyuruhnya. Ia bangkit sendiri, dengan satu tangan di tiang pompa, karena di antara dua ratus orang itu tidak ada satu pun yang akan mengulurkan tangan.

Seseorang memasukkan tali kekang kuda tua itu ke dalam tangannya, dan Tuan Putri melintasi pelataran dan berhenti di depan kuda-kuda.

Kalimat yang terakhir ia ucapkan dengan suara yang lebih pelan, yang hanya terdengar jelas oleh orang-orang di barisan pertama dan oleh seseorang yang pendengarannya bukan pendengaran manusia.

“Pergi, anjing. Jangan menoleh, dan jangan pernah kembali.”

Liora melanggar janjinya di situ.

Ia melanggarnya dengan satu kalimat, dan ia mengucapkannya dengan suara pelan, dan ia tahu persis siapa yang bisa mendengarnya dan siapa yang tidak.

“Aku dulu mengira kau lebih baik daripada mereka.”

Sesuatu bergerak di wajah Tuan Putri. Sepersekian detik, dan Liora yang sudah sembilan tahun membaca wajah itu tidak sempat menamainya.

“Kau selalu bodoh soal itu,” kata Tuan Putri.

Lalu ia berbalik, dan mulai berbicara dengan Nyonya Harwen tentang jadwal pekan depan, dengan nada yang biasa dipakainya untuk membicarakan jatah garam, dan tidak melihat ke arah Liora lagi sama sekali.

Di sepanjang dinding sayap selatan ada jendela-jendela lantai dua, dan di salah satu jendela itu ada orang yang berdiri dan tidak bergerak.

Liora tidak sempat memastikan siapa. Jaraknya terlalu jauh untuk wajah, dan ia sudah diberi perintah untuk tidak menoleh, dan ia tidak menoleh. Yang bisa ia cium dari jarak itu hanya air cucian, asap dapur, dan seseorang yang sudah lama berdiri di satu tempat.

Sembilan puluh tahun kemudian, seorang perempuan tua di sebuah desa manusia di pesisir selatan menceritakan kepadanya bahwa ibunya dulu bekerja mencuci di sayap selatan Vaernholm, dan bahwa pada malam ketika jaminan werewolf itu diusir, semua orang di sayap itu dikurung di dalam ruangan dan satu-satunya yang berani berdiri di jendela adalah pemuda pengangkat ember, yang kemudian kena pukul karenanya.

Di gerbang depan, dua pengawal membuka pintu kecil di sisi kanan, bukan gerbang besar.

Tidak ada yang mengantar. Tidak ada upacara. Tidak ada kereta, hitam atau bukan.

Liora memerlukan tiga kali percobaan untuk naik ke pelana. Ia keluar dari Istana Vaernholm di punggung kuda tua itu sebelum lonceng tengah malam, membawa satu gulungan pakaian, dua utas tali bersimpul, dan selimut kuda dari gudang lantai dasar, dan ia tidak menoleh, karena ia disuruh tidak menoleh dan karena pada malam itu, untuk terakhir kalinya, ia masih menurut.

[[lokasi:pelataran-dalam]]

Perjalanan pulang memakan waktu sembilan hari dengan kuda.

Ia mengambil jalan sungai.

Empat hari pertama ia berkuda dari terang sampai gelap, dengan punggung terbuka yang menempel ke kain bajunya setiap kali ia berhenti, dan tidur tengkurap di tempat yang tidak ia pilih dengan baik, karena ia belum pernah tidur di luar seumur hidupnya tanpa ada orang dewasa yang memutuskan tempatnya. Pada malam kedua ia terbangun karena hujan. Pada malam ketiga ia memutuskan bahwa selimut wol kasar yang berbau kandang adalah benda paling berguna yang pernah dimilikinya, dan ia tidak menyelesaikan pikiran itu sampai habis.

Pada hari kelima ia berhenti menangis.

Ia tidak memutuskan untuk berhenti. Hal itu terjadi seperti cuaca. Pagi hari kelima ia duduk di tepi sungai untuk mengisi kantong airnya, dan mendapati bahwa dadanya sudah tidak melakukan apa-apa lagi, dan bahwa ia bisa memikirkan kalimat-kalimat yang diucapkan di aula itu satu per satu, dari awal sampai akhir, tanpa ada yang terjadi pada tubuhnya.

Itu bertahan seratus tahun.

Pada hari ketujuh ia melewati dua orang pedagang manusia yang membawa kuda beban, dan keduanya menyapanya dengan sopan, dan salah satunya menawarkan roti.

Liora menolak roti itu.

Kudanya berjalan empat ratus langkah lagi sebelum ia menyadari mengapa ia menolaknya, dan sesudah menyadarinya ia berhenti di tengah jalan sungai itu dan tertawa sendirian, satu kali, dengan bunyi yang membuat seekor burung terbang dari semak di seberang.

Alasannya adalah bahwa menerima roti berarti mengaku berutang.

Ia tiba di Dunhollow pada sore hari, dan orang pertama yang melihatnya adalah seorang anak yang tidak mengenalinya dan berlari memanggil orang dewasa. Ibunya menangis di pelataran selama hampir satu jam, di depan semua orang, dan Liora berdiri di sana dan membiarkannya dan tidak ikut menangis, karena ia sudah berhenti bisa melakukan itu di suatu tempat sekitar hari kelima perjalanan.

Ayahnya datang dari kandang, berhenti tiga langkah darinya, dan memeriksanya dari atas ke bawah seperti orang memeriksa pagar yang dilaporkan roboh.

“Kau diusir,” kata Garrick Haleth.

“Iya.”

“Kenapa?”

Liora membuka mulut, dan menutupnya, karena jawaban yang jujur adalah bahwa ia tidak tahu.

“Mereka menuduh kaum kita membunuh dua pemburu,” katanya akhirnya. “Lalu Tuan Putri menolak jaminannya. Dia mengembalikanku.”

Ayahnya diam, dan diamnya lebih panjang daripada pertanyaannya.

“Apa yang kaulakukan sampai dia menolak?”

Itu pertanyaannya. Bukan apakah kau terluka, walaupun kain di punggungnya sudah cokelat dan kaku, bukan sembilan tahun itu bagaimana, bukan syukurlah kau pulang.

“Tidak ada,” kata Liora.

“Pasti ada.”

“Tidak ada, Ayah.”

Garrick Haleth mengangguk sekali, dengan cara yang tidak berarti ia percaya, dan pergi menyelesaikan urusannya di kandang.

Dewan kaum Haleth bersidang tiga hari kemudian, dan Liora tidak diizinkan masuk.

Ia menunggu di luar, di beranda, di sebelah kanan pintu, berdiri, karena berdiri di sebelah kanan pintu selama berjam-jam adalah satu-satunya keahlian yang ia bawa pulang dari sembilan tahun itu.

Dinding rumah dewan di Dunhollow terbuat dari papan, dan papan tidak menahan suara sama sekali.

Yang ia dengar dari sana, selama dua jam, adalah orang-orang kaumnya sendiri membahas apakah pengembalian jaminan merupakan penghinaan terhadap kaum Haleth, berapa besar ganti rugi yang pantas dituntut, dan apakah tuduhan pembunuhan dua pemburu di utara Vren sebaiknya dijawab dengan surat atau didiamkan saja sampai dilupakan orang.

Ia tidak mendengar namanya disebut satu kali pun selama dua jam itu.

Pada akhirnya mereka memutuskan untuk mengirim surat, menuntut ganti rugi, menerima apa pun yang diberikan, dan tidak membicarakannya lagi.

Itu persis apa yang ia katakan kepada Lucan Ferrant di ruang arsip bawah pada suatu malam bersalju, dua tahun sebelumnya, ketika ia ditanya apa yang akan dilakukan kaumnya apabila sesuatu terjadi padanya.

Sesudah hari itu, tidak ada satu orang pun di Dunhollow yang bertanya kepadanya tentang sembilan tahun itu, bahkan ibunya, yang selama lima minggu mengganti kain di punggungnya setiap malam sampai lukanya menutup.

Bukan karena tidak peduli. Liora baru mengerti hal itu ketika ia sendiri menjadi orang yang harus memutuskan hal semacam itu untuk orang lain. Mereka tidak bertanya karena tidak ada satu orang pun di desa itu yang tahu pertanyaan mana yang aman, dan karena ayahnya sudah mengajukan satu-satunya pertanyaan yang berani ia ajukan di pelataran pada sore hari ia pulang, dan jawabannya tidak memuaskan siapa pun.

Malam itu Liora tidur di rumahnya sendiri, di ruang tengah yang hangat, di antara orang-orang yang bernapas dan berdengkur dan batuk, dan ia tidak bisa tidur sama sekali karena bunyinya terlalu banyak.

Menjelang pagi ia bangun, mengambil selimut wol kasar dari gulungan barangnya, dan membentangkannya di atas selimutnya sendiri.

Baunya masih debu, kayu, dan kandang yang sudah lama kering.

Ia berbaring tengkurap di bawah dua selimut itu sampai terang, di antara dua belas orang yang bernapas, di rumah yang selalu ia sebut rumahnya selama sembilan tahun, dan mendapati bahwa dirinya tetap tidak bisa tidur.

Itu malam terakhir selama seratus tahun ketika ia mengizinkan dirinya mengingat nama panggilan yang hanya dipakai satu orang di seluruh dunia, dan sesudah malam itu ia mengubur kata itu bersama sembilan tahun yang lain, dan tidak mengucapkannya lagi sampai seorang vampir yang kehilangan segalanya tidur di rumahnya seratus tahun kemudian dan mengeluh tentang bau selimut.
`
  },
  {
    id: 13,
    label: "Chapter 13",
    judul: "Abu di Tanah Netral",
    waktu: "Hari kelima belas Musim Terang, Tahun Perjanjian 109",
    tempat: "Dunhollow dan tanah netral di tepi Sungai Vren",
    sudut: "Ash kept by Liora",
    gambar: "abu",
    sisi: "abu",
    cuaca: "abu",
    musik: "ancaman",
    latar: "malam",
    teks: String.raw`
### Seratus tahun kemudian

Yang paling sering ditanyakan orang muda kepada Liora Haleth adalah bagaimana rasanya hidup selama itu, dan jawabannya selalu mengecewakan mereka.

[[tokoh:liora]]

Rasanya seperti pagar.

Pagar harus diperiksa setiap musim. Kayunya diganti sedikit demi sedikit, satu tiang pada satu waktu, sampai pada suatu hari kau menyadari tidak ada bagian dari pagar itu yang sama dengan pagar yang dulu kaupasang, dan pagarnya masih pagar yang sama, dan tanah yang dikelilinginya masih tanah yang sama.

Dunhollow pada tahun itu punya empat ratus tiga puluh jiwa, dua kali lipat dari jumlah yang ia tinggalkan dulu. Ada jalan batu sekarang, dibangun enam puluh tahun lalu. Ada lumbung kedua. Rumah orang tuanya masih berdiri dan dipakai oleh adiknya, lalu oleh anak adiknya, dan sekarang oleh cucu adiknya, yang umurnya belum lima puluh tahun dan sudah mengeluh soal pinggangnya kepada Liora dengan cara yang tidak pernah ia biasakan.

Ada satu hal yang tidak diceritakan orang tentang kaum werewolf. Mereka tidak abadi. Mereka tumbuh kira-kira secepat manusia, lalu menua dengan sangat lambat, sehingga pada umur dua ratus tahun tenaga mereka masih setara dengan tenaga manusia berumur tiga puluh, dan yang mati karena tua biasanya sudah melewati enam ratus. Tetapi tidak banyak yang sampai ke sana. Selalu ada banjir, musim dingin, demam, dan perbatasan, dan akibatnya bukan keabadian, melainkan urutan pemakaman yang salah.

Garrick Haleth meninggal tujuh puluh satu tahun lalu, pada Musim Luruh, jauh sebelum waktunya, karena jantungnya berhenti di kandang.

Di hari pemakamannya, dewan kaum memilih Liora. Ia tidak mencalonkan diri dan tidak menolak, dan selama tujuh puluh satu tahun sesudahnya ia mengerjakan pekerjaan yang sama yang dulu dikerjakan ayahnya: memeriksa pagar, menengahi pertengkaran yang sudah lebih tua daripada orang yang bertengkar, dan membagi jatah di musim yang buruk.

Ia berumur seratus delapan belas tahun. Wajahnya wajah perempuan manusia yang sehat di akhir dua puluhan, rambutnya masih hitam, dan ada garis-garis halus di sudut matanya yang baru muncul tiga puluh tahun terakhir.

Orang-orang memanggilnya dengan sebutan untuk orang yang memutuskan.

Tidak ada seorang pun di Dataran Morrowyn yang memanggilnya Liora, kecuali cucu adiknya itu, dan itu pun hanya ketika mereka berdua saja.

Pekerjaan hari itu ada tiga.

Yang pertama, dua keluarga di Petak Bawah yang sama-sama mengaku berhak atas satu mata air kecil, dan yang sebenarnya sudah sepakat sejak musim lalu tetapi ingin kesepakatan itu diucapkan oleh orang yang memutuskan supaya tidak ada yang bisa mengubahnya nanti. Liora mengucapkannya. Keduanya pulang.

Yang kedua, jatah garam.

Yang ketiga adalah seorang perempuan yang datang membawa anak laki-laki berumur sebelas tahun dan meminta agar anak itu tidak usah ikut giliran jaga perbatasan sampai umurnya enam belas.

“Dia takut,” kata perempuan itu.

“Semua takut.”

“Dia bermimpi soal gigi. Tiga malam berturut-turut.”

Liora melihat anak itu, yang berdiri di belakang ibunya dan berusaha keras terlihat seperti orang yang tidak sedang dibicarakan.

“Siapa yang menceritakan soal gigi kepadanya?”

Perempuan itu diam.

“Bukan Anda,” kata Liora. “Orang tua-tua di lumbung. Mereka suka bercerita menjelang musim dingin, dan ceritanya selalu sama, dan selalu ada bagian soal anak yang dibawa ke seberang sungai dan tidak pernah pulang.”

“Bukan cerita yang salah.”

“Bukan,” kata Liora. “Tetapi anak yang dibawa ke seberang sungai itu pulang.”

Ia tidak menambahkan apa-apa lagi, dan perempuan itu tidak bertanya, dan anak itu tetap dibebaskan dari giliran jaga sampai umurnya empat belas, yang merupakan separuh dari yang diminta.

Itulah pekerjaan pemegang keputusan, dan Liora mengerjakannya dengan cara yang sama setiap hari selama tujuh puluh satu tahun, dan satu-satunya bagian dari pekerjaan itu yang tidak pernah ia biasakan adalah bagian ketika seseorang di Dunhollow memerlukan sesuatu yang hanya bisa diberikan oleh orang yang pernah tinggal di dalam rumah vampir.

Salinan Perjanjian Vren disimpan di rumahnya, di peti yang sama dengan arsip pagar, karena ia satu-satunya di Dataran Morrowyn yang bisa membaca pasal-pasalnya tanpa bertanya kepada siapa pun, dan karena tidak ada seorang pun di kaumnya yang pernah menanyakan di mana ia belajar membaca.

Kabar dari Hutan Blackmere datang pada hari kelima belas Musim Terang, dibawa oleh dua pemuda yang berlari sepanjang malam dan tiba dengan kaki berdarah.

[[lokasi:blackmere]]

“Ada mayat vampir di tanah netral,” kata yang pertama, sebelum napasnya kembali.

Liora sedang mengukur tiang lumbung ketika mereka datang. Ia meletakkan tali ukurnya, dan selama dua detik yang tidak dilihat siapa pun, tangannya diam di udara.

“Siapa yang menemukan?”

“Rombongan Oren. Mereka memasang jerat di sisi timur.”

[[tokoh:oren]]

“Mereka menyentuhnya?”

Kedua pemuda itu saling pandang, dan dari cara mereka saling pandang, Liora sudah tahu jawabannya sebelum dijawab.

Liora mengerjakan tiga hal sebelum berangkat.

Ia menyuruh menarik semua anak dari petak gembalaan di sisi timur, dengan alasan rombongan pemburu asing. Ia menyuruh Oren menyiapkan enam orang, dan menyebutkan nama keenamnya sendiri, dan dua dari enam nama itu adalah dua pemuda yang belum pernah melihat vampir, karena kaum yang tidak pernah melihat sesuatu akan selalu mengarangnya sendiri.

Dan ia mengganti sepatunya.

Sepatu kerja ditinggal, sepatu jalan dipakai. Itu kebiasaan yang ia bawa dari rumah lain, dari lorong lain, dari seseorang yang dulu berkata kepadanya bahwa orang yang berangkat dengan sepatu yang salah akan mengambil keputusan yang salah pada hari ketiga.

Ia berangkat pagi itu juga dengan enam orang.

Perjalanan ke tepi Hutan Blackmere memakan waktu satu setengah hari. Mereka tidak bicara banyak di jalan. Dua dari enam orang itu lahir setelah Perjanjian Vren ditandatangani ulang untuk ketiga kalinya dan belum pernah melihat vampir seumur hidup mereka, dan Liora bisa mencium kegugupan keduanya dari jarak sepuluh langkah, dan membiarkannya, karena gugup membuat orang berhati-hati.

Jalannya naik terus sejak tengah hari pertama, dan pada ketinggian itu bau Dataran Morrowyn berhenti dan bau hutan mulai, dan di antara keduanya ada pita selebar beberapa ratus langkah yang tidak berbau apa-apa sama sekali.

Dua dari enam orang itu terus bertanya sepanjang jalan, dan keduanya bertanya hal yang sama dengan cara berbeda.

“Benar mereka tidak bisa masuk rumah kalau tidak diundang?”

“Tidak benar.”

“Kata orang tua-tua—”

“Orang tua-tua kalian belum pernah melihat satu pun seumur hidupnya,” kata Liora. “Mereka masuk ke mana saja. Mereka cuma jarang perlu, karena biasanya yang di dalam yang keluar.”

“Bagaimana cara membunuhnya?” tanya yang satunya.

“Jangan.”

“Maksud saya kalau terpaksa.”

“Kalau terpaksa, kau sudah kalah sebelum mulai, karena yang menentukan jarak bukan kau.” Liora berhenti dan menoleh kepada keduanya. “Dengar. Jangan lari, karena lari membuat mereka memutuskan lebih cepat. Jangan menatap matanya terlalu lama. Matanya tidak melakukan apa-apa. Mereka yang membaca orang dari mata, dan kau akan memberi tahu mereka lebih banyak daripada yang kaumau. Dan jangan sekali-kali memukul duluan di depan orang banyak, karena kalau mereka harus memilih antara membunuhmu dan dipermalukan, mereka akan selalu memilih membunuhmu.”

Kedua pemuda itu diam cukup lama sesudahnya.

“Anda pernah melihat mereka marah?” tanya yang pertama akhirnya.

“Saya pernah melihat mereka tersinggung,” kata Liora. “Itu lebih buruk.”

Rombongan Oren menunggu di tempat terbuka di dekat batas, tiga puluh langkah dari tubuh itu, dan tidak satu pun dari mereka duduk membelakanginya.

Oren Vance adalah wakilnya sejak dua puluh tahun lalu, seorang laki-laki pendek dan berdada lebar yang punya kebiasaan menjawab pertanyaan sebelum pertanyaannya selesai diucapkan.

“Sejak kapan di situ?” tanya Liora.

“Tiga hari. Mungkin empat. Jeratnya kami pasang lima hari lalu dan waktu itu belum ada apa-apa.”

“Anda menyentuhnya?”

“Saya menyentuh bahunya,” kata Oren. “Sekali. Dengan tongkat.”

“Dan?”

“Dan sebaiknya Anda lihat sendiri.”

Tubuh itu terbaring telentang di antara dua akar besar, dan dari jauh, tubuh itu utuh.

Seorang lelaki muda, dua puluhan menurut penampilannya, yang artinya bisa berumur tiga ratus tahun. Pakaiannya bagus, potongan Caelrath, dengan dua lapis kain di bagian dada yang hanya dipakai bangsawan kecil. Sepatunya tidak rusak. Rambutnya masih tertata.

Di mana pun di seluruh tubuh itu tidak ada luka.

Liora berjongkok di sampingnya, dan pada jarak satu lengan, ia mengerti apa yang Oren maksud.

Wajah itu masuk sedikit ke dalam.

Bukan seperti wajah orang mati yang mengering. Lebih seperti kantong kain yang isinya sudah dikeluarkan dan bentuk luarnya belum sempat runtuh. Ketika Liora menggerakkan tangannya di atas dada mayat itu, kain pakaiannya naik mengikuti udara, terlalu ringan, dan di bawah kain itu tidak ada yang mengangkat kain.

[[gambar:blackmere]]

Ia menyentuh bahunya dengan dua jari.

Bahu itu turun.

Tidak pecah, tidak hancur, hanya turun, dan dari leher baju itu keluar sedikit debu kelabu yang tidak beterbangan melainkan merayap turun seperti pasir basah.

Liora menarik tangannya dan berdiri. Ia memaksa dirinya tidak mundur, karena ada tiga belas orang yang sedang memperhatikan apakah ia mundur.

“Abu,” kata Oren. “Seluruh isinya.”

“Saya tahu.”

“Kalau vampir mati, mereka memang jadi abu. Itu yang selalu dibilang.”

“Iya. Dan abunya hilang.” Liora menunjuk tanah di sekeliling tubuh itu dengan dagunya. “Kalau yang ini mati seperti vampir mati, pakaian ini akan kosong dan abunya sudah ditiup angin tiga hari lalu. Yang ini masih berbentuk orang.”

“Jadi?”

“Jadi dia tidak mati seperti vampir mati.”

Ia berjalan mengelilingi tubuh itu dua kali, pelan, dan memaksa hidungnya bekerja, meskipun seluruh tubuhnya menyuruh berhenti.

Tidak ada bau darah.

Itu yang salah. Bahkan vampir yang mati karena api meninggalkan bau darah di tanah, karena mereka selalu baru saja minum, karena mereka harus. Di sini tidak ada. Tidak di pakaian, tidak di tanah, tidak di daun-daun di bawah punggungnya. Yang ada hanya bau abu dingin, bau hutan, dan sesuatu yang manis dan tipis di bagian bawah, di tempat yang biasanya ditempati bau besi.

Bau manis itu ia kenali, dan perlu beberapa saat sebelum ia mau mengakui dari mana ia mengenalinya.

Ia mengenalinya dari koridor-koridor Vaernholm.

“Ada yang aneh lagi,” kata Oren. “Tanahnya.”

Ia benar. Di sekeliling tubuh itu, dalam lingkaran selebar dua lengan, rumput dan lumut mati. Bukan terbakar, bukan terinjak. Mati dan kering, dengan batas yang terlalu rapi untuk dibuat oleh apa pun yang Liora kenal.

“Apa yang kita lakukan?” tanya Oren.

“Kita tidak menyentuhnya lagi, dan kita tidak memindahkannya.”

“Kalau kita biarkan di situ, mereka akan bilang kita membiarkan kerabat mereka membusuk di tanah netral.”

“Dan kalau kita bawa pulang, mereka akan bilang kita menyembunyikan bukti di rumah kita sendiri.” Liora melepas selendangnya dan menutupkan kain itu ke wajah mayat tersebut. “Jaga dari jarak tiga puluh langkah. Dua orang bergantian. Jangan ada yang menyentuh, termasuk Anda.”

“Anda akan mengabari mereka?”

“Mereka sudah tahu,” kata Liora.

Ia tidak menjelaskan bagaimana ia tahu bahwa mereka sudah tahu. Tidak ada gunanya menjelaskan kepada orang yang belum pernah tinggal sembilan tahun di dalam rumah itu bahwa Caelrath selalu tahu lebih dulu, dan bahwa kalau Caelrath belum mengirim utusan setelah tiga hari, itu bukan tanda bahwa mereka belum tahu, melainkan tanda bahwa mereka sedang memilih cara mengirimnya.

Malam itu ia mengirim empat surat.

Satu ke Kaum Ardwen di utara, satu ke Kaum Dale di hilir, satu ke dua kaum kecil di lereng barat yang sudah sepuluh tahun tidak menjawab surat siapa pun. Isinya sama, pendek, dan tidak menyebutkan satu pun kata yang bisa dipakai melawan Dunhollow apabila suratnya jatuh ke tangan yang salah.

Ada yang ditemukan mati di tanah netral. Cara matinya tidak dikenal. Jangan memasang jerat di sisi timur sampai ada kabar berikutnya, dan jangan menyentuh apa pun yang kalian temukan.

Oren membaca salah satunya sebelum disegel.

“Anda tidak bilang itu vampir.”

“Tidak.”

“Kenapa?”

“Karena Kaum Dale punya tiga orang yang akan merayakannya,” kata Liora, “dan perayaan itu akan sampai ke seberang sungai sebelum surat saya sampai ke lereng barat.”

Oren menyegel surat itu sendiri sesudahnya, tanpa berkomentar lagi.

Tiga hari berikutnya adalah tiga hari menunggu, dan menunggu dikerjakan dengan cara yang sama seperti pekerjaan lain. Pagar sisi timur diperiksa. Jatah garam dibagi. Anak-anak dilarang ke hutan dengan alasan yang bisa dipercaya dan tidak menakutkan, yaitu bahwa ada rombongan pemburu asing di sana.

Pada malam ketiga, Liora naik ke Petak Atas dan duduk di batu besar yang menghadap ke arah selatan, ke arah garis gelap di kejauhan yang pada siang hari adalah pegunungan dan pada malam hari tidak adalah apa-apa.

[[lokasi:petak-atas]]

Ia duduk di sana sampai dini hari.

Bukan karena ia takut pada apa yang membunuh orang itu.

Ia duduk di sana karena pada jarak satu setengah hari dari tanah netral, dengan bau manis dan tipis itu masih tertinggal di dalam hidungnya, ia sudah tahu bahwa surat berikutnya yang datang ke Dunhollow akan membawa segel takhta, dan bahwa pada suatu hari dalam waktu dekat ia akan berdiri di depan seseorang yang sudah seratus tahun tidak ingin ia lihat lagi.

Utusan itu tiba keesokan sorenya.

Bukan utusan. Dua belas penunggang kuda dengan lambang takhta di pelana, berhenti di sisi mereka di perbatasan, dan satu orang maju membawa gulungan.

Isinya tiga kalimat. Liora masih bisa mengulangnya puluhan tahun kemudian, karena kalimat ketiganya disusun oleh seseorang yang tahu persis apa yang sedang ia lakukan.

[[kertas:gulungan juru mahkota]]

Bahwa seorang warga Caelrath ditemukan mati di tanah netral. Bahwa Dataran Morrowyn bertanggung jawab atas keamanan tanah netral di sisi utara berdasarkan Perjanjian Vren yang telah diperbarui. Dan bahwa takhta menuntut penjelasan dari pemegang keputusan Kaum Haleth secara langsung, di tempat, dalam waktu tujuh hari.

[[/kertas]]

Tidak ada nama di bagian bawah gulungan itu. Hanya segel.

[[bukti:gulungan-takhta]]

Dewan kaum bersidang dua malam kemudian di lumbung, sesudah Liora kembali ke Dunhollow, dan sidang itu berlangsung sampai pagi.

Oren berbicara paling keras, dan Oren benar dalam banyak hal, dan itu yang membuat malam itu melelahkan.

“Tujuh hari,” katanya. “Mereka tidak bertanya. Mereka memanggil.”

“Iya.”

“Dan Anda akan datang?”

“Saya belum bilang begitu.”

“Anda selalu datang.” Oren menoleh ke seluruh lumbung, ke empat puluh kepala keluarga yang duduk di jerami. “Dalam dua puluh tahun saya jadi wakilnya, setiap kali ada gulungan dengan segel itu, dia datang. Dia berunding. Dia pulang dengan perjanjian yang isinya kita memberi dan mereka mengizinkan. Dan setiap kali dia pulang, yang dia bawa adalah kita tetap hidup.”

“Itu bukan hal kecil,” kata seseorang dari sudut.

“Saya tidak bilang itu kecil. Saya bilang itu bukan perdamaian.” Oren berbalik lagi kepada Liora. “Ada yang mati dengan cara yang tidak pernah kita lihat, di tanah yang bukan tanah kita, dan sekarang kita yang harus menjelaskan. Kenapa selalu kita yang menjelaskan?”

Lumbung itu riuh selama beberapa saat.

Liora membiarkannya riuh. Ia sudah tujuh puluh satu tahun melakukan pekerjaan ini, dan salah satu dari sedikit hal yang ia pelajari adalah bahwa orang yang baru saja melihat mayat yang runtuh dari dalam perlu berteriak dulu sebelum bisa berpikir.

Ketika lumbung itu tenang, ia berdiri.

“Saya akan pergi,” katanya. “Dengan empat orang, tidak lebih. Oren memegang Dunhollow sampai saya kembali.”

“Dan kalau mereka menahan Anda?”

“Mereka tidak akan menahan saya.”

“Kenapa Anda begitu yakin?”

Liora melihat ke arah pintu lumbung dan tidak menjawab pertanyaan itu dengan jujur, karena jawaban yang jujur akan membuat separuh ruangan itu bertanya hal-hal yang sudah seratus tahun tidak ada yang berani tanyakan kepadanya.

Jawaban yang jujur adalah bahwa menahan seseorang berarti mengakui orang itu berharga, dan Caelrath tidak akan pernah mengakui itu tentang dirinya.

“Karena saya terlalu merepotkan untuk ditahan,” katanya. “Pulang. Tidur. Besok pagar sisi timur tetap harus diperiksa.”

Mereka pulang. Lumbung itu kosong sebelum lonceng kedua, kalau Dunhollow punya lonceng.

Liora berjalan pulang sendiri melewati jalan batu yang dibangun enam puluh tahun lalu, masuk ke rumahnya, dan duduk di kursi tanpa menyalakan apa pun.

Di peti kayu di sudut ruangan itu, di bawah dua lapis kain yang lebih baru dan lebih bagus, ada selimut wol kasar dengan pinggiran yang sudah dijahit ulang lima kali sekarang, bukan tiga.

Ia tidak membukanya malam itu.

Ia hanya duduk di dalam gelap, mengingat bau manis dan tipis di tanah netral, dan menghitung tujuh hari.
`
  },
  {
    id: 14,
    label: "Chapter 14",
    judul: "Seratus Tahun Tanpa Nama",
    waktu: "Pagi hari kedua puluh sembilan Musim Terang, Tahun Perjanjian 109",
    tempat: "Batu Perbatasan, Sungai Vren",
    sudut: "Ash kept by Liora",
    gambar: "batu-rebah",
    sisi: "morrowyn",
    cuaca: "kabut",
    musik: "dataran",
    latar: "sungai",
    teks: String.raw`
Dari malam sidang di lumbung sampai pagi perundingan ada lima malam, dan Liora menghabiskan empat malam pertama dengan menyusun kalimat.

[[tokoh:liora]]

Bukan kalimat untuk perundingan. Kalimat untuk perundingan sudah selesai pada malam pertama, karena perundingan selalu sama, dan karena pasal-pasal Perjanjian Vren yang akan dipakai Caelrath hanya ada empat dan ia hafal keempatnya.

Yang ia susun berulang-ulang selama empat malam adalah kalimat untuk sesuatu yang tidak ada dalam pasal mana pun.

Pada malam keempat ia membuang semuanya.

Pagi perundingan, di cekungan terakhir sebelum sungai, salah satu dari empat orangnya menawarkan agar ia mengenakan mantel yang bagus, yang dibawa khusus untuk urusan seperti ini, dengan jahitan biru di pinggir dan kerah yang tidak pernah dipakai siapa pun di Dunhollow untuk bekerja.

“Tidak usah.”

“Mereka akan datang dengan pakaian terbaik mereka.”

“Iya.”

“Dan kita datang dengan pakaian kerja.”

“Kita datang sebagai orang yang menjaga tanah,” kata Liora, “dan orang yang menjaga tanah memang berpakaian begini. Kalau aku datang dengan kerah bagus, mereka akan tahu aku sedang berusaha, dan mereka menghitung usaha sebagai pengakuan.”

Ia tetap mencuci wajahnya di sungai sebelum naik, dan ia tidak menyebutkan hal itu kepada siapa pun.

Mereka bertemu di batu perbatasan, di dekat jalan yang sama yang dilewati Liora ketika ia diserahkan seratus delapan tahun yang lalu.

Itu bukan kebetulan. Perjanjian Vren menyebut tempat perundingan dengan jarak dan arah, bukan dengan nama, dan selama seratus tahun tidak ada yang menganggap perlu mengubahnya. Batu tanda batas yang dulu miring sekarang sudah rebah, setengah tertutup lumut, dan tidak ada yang membetulkan.

Liora datang dengan empat orang. Ia menyuruh mereka berhenti dua puluh langkah di belakang.

Rombongan Caelrath sudah di sana sejak sebelum fajar.

Mereka selalu melakukan itu. Datang lebih dulu, berdiri tanpa bergerak, dan membiarkan pihak lain berjalan mendekat dengan bunyi kaki sendiri sebagai satu-satunya suara di tempat itu. Dulu Liora mengira itu kebetulan. Sekarang ia tahu itu dilatih.

Ada dua belas orang. Delapan pengawal, dua juru tulis, satu orang berjubah abu-abu yang berdiri terlalu diam bahkan untuk ukuran mereka.

Dan di depan semuanya, dengan tangan di belakang punggung, berdiri seseorang bergaun hitam.

Liora sudah menyiapkan dirinya untuk ini selama tujuh hari, dan persiapan itu ternyata tidak berguna sama sekali.

Bukan karena wajah itu tidak berubah. Ia memang sudah tahu wajah itu tidak akan berubah.

Yang tidak ia perhitungkan adalah bahwa wajah itu sudah selesai tumbuh.

Terakhir kali Liora melihatnya, Tuan Putri Caelrath berumur tujuh belas tahun, masih lebih pendek daripadanya, dengan bahu anak-anak dan kepang yang selalu lepas di satu sisi. Yang berdiri di batu perbatasan pagi itu sudah dewasa, setinggi Liora dan bahkan mungkin satu jari lebih tinggi, dengan rahang dan bahu orang berumur dua puluh tahun. Rambutnya tidak dikepang. Gaunnya hitam dengan jahitan perak di lengan, potongannya sederhana dan mahal, dan tidak ada satu pun noda tinta di jarinya.

[[tokoh:evangeline]]

Seratus tahun, dan yang pertama kali melintas di kepala Liora adalah bahwa ia melewatkan tiga tahun terakhir pertumbuhan anak itu.

Ia membenci dirinya sendiri karena memikirkan itu.

“Pemegang keputusan Kaum Haleth,” kata perempuan itu. Suaranya persis sama. “Terima kasih sudah datang dalam tujuh hari.”

“Surat Anda tidak memberi pilihan lain.”

“Surat saya memberi tujuh hari. Dalam urusan ini, itu kemurahan hati.”

Juru tulis membuka gulungan. Perundingan dimulai, dan selama empat puluh menit pertama, isinya adalah pekerjaan.

Perundingan di bawah Perjanjian Vren punya bentuk yang tidak boleh diubah, dan bentuk itu disusun lebih dari seratus tahun lalu oleh orang-orang yang sebagian besar sudah mati, kecuali di satu pihak.

Pihak yang menuntut berbicara lebih dulu. Pihak yang dituntut menjawab tanpa dipotong. Juru tulis kedua belah pihak mencatat, dan apabila catatan keduanya berbeda, yang berlaku adalah catatan pihak yang menuntut, dan pasal itulah satu-satunya pasal yang pernah coba diubah oleh Dataran Morrowyn, empat puluh tahun lalu, dalam surat yang tidak pernah dijawab.

Dataran Morrowyn tidak membawa juru tulis.

Mereka tidak pernah membawa juru tulis, karena selama empat puluh tahun pertama Perjanjian Vren hampir tidak ada orang di Dataran Morrowyn yang bisa menulis lebih dari laporan pagar, dan sesudah ada, kebiasaan itu sudah telanjur menjadi bagian dari bentuk.

Liora menghitung di dalam kepalanya sementara juru tulis Caelrath menulis. Jumlah penunggang. Jarak antara barisan pengawal dan orang yang berbicara. Arah matahari, yang jatuh di punggung rombongan Caelrath dan di wajahnya, dan yang tidak mungkin kebetulan karena tempat berdiri dipilih oleh pihak yang datang lebih dulu.

Liora menyampaikan temuannya dengan urutan yang sudah ia susun di perjalanan. Posisi tubuh. Tidak ada luka. Pakaian yang utuh. Isi yang menjadi abu tanpa pakaiannya terbakar. Tanah mati dalam lingkaran selebar dua lengan. Tidak ada bau darah di mana pun, tidak di tanah, tidak di daun, tidak di kain.

Di tengah penyampaian itu, salah seorang bangsawan Caelrath memotong untuk menyebutkan pasal.

“Perjanjian Vren, pasal keempat. Pihak yang menjaga sisi utara tanah netral bertanggung jawab atas keamanan siapa pun yang berada di sana.”

“Pasal keempat berbunyi, pihak yang menjaga bertanggung jawab atas keamanan dari gangguan yang berasal dari wilayahnya sendiri,” kata Liora. “Delapan kata terakhir itu ada di dalam kalimatnya. Saya bisa menyebutkan pasal itu seluruhnya kalau Anda mau.”

Bangsawan itu menoleh kepada juru tulisnya.

Juru tulis itu membuka gulungan salinan, membaca, dan tidak mengatakan apa-apa, dan tidak mengatakan apa-apa itu adalah jawaban yang cukup bagi semua orang yang berdiri di sana.

“Teruskan,” kata perempuan bergaun hitam itu.

Liora meneruskan, dan selama ia meneruskan, ia memperhatikan bahwa tidak satu pun dari dua belas orang di seberangnya terkejut bahwa seorang werewolf dari Dataran Morrowyn baru saja mengutip pasal perjanjian dengan lebih tepat daripada juru tulis mereka.

Satu-satunya orang di padang itu yang tahu persis di ruangan mana ia belajar membaca sedang berdiri enam langkah di depannya dan tidak mengangkat wajahnya dari peta.

Ketika ia sampai di bagian terakhir, salah satu juru tulis berhenti menulis.

“Ulangi yang terakhir,” kata perempuan bergaun hitam itu.

“Tidak ada bau darah.”

“Bukan itu. Sebelumnya.”

“Isinya abu, dan abunya tidak beterbangan. Masih berbentuk orang di dalam pakaiannya.”

Untuk sepersekian detik, tidak ada yang bergerak di sisi Caelrath.

Liora melihatnya. Ia sudah sembilan tahun hidup di dalam satu ruangan dengan wajah itu, dan meskipun sudah seratus tahun berlalu, ada hal-hal yang tidak dilupakan tubuh. Sesuatu lewat di wajah itu, dan sesuatu itu bukan kaget.

Itu pengenalan.

“Anda pernah melihat yang seperti ini,” kata Liora.

“Saya tidak mengatakan itu.”

“Anda tidak perlu mengatakannya.”

“Dan Anda tidak perlu menebak-nebak isi kepala saya, karena Anda tidak pernah pandai melakukannya.” Nadanya tidak berubah sedikit pun. “Pertanyaan saya sederhana. Apakah Kaum Haleth, atau kaum mana pun di Dataran Morrowyn, memiliki cara membunuh yang meninggalkan abu di dalam pakaian?”

“Tidak.”

“Apakah Anda yakin? Seratus tahun itu lama. Orang menemukan hal baru.”

“Kami menemukan jalan batu dan lumbung kedua,” kata Liora. “Kami tidak menemukan cara membakar isi orang tanpa membakar bajunya.”

Salah seorang bangsawan di barisan Caelrath mendengus. Perempuan bergaun hitam itu mengangkat satu jari, dan dengusan itu berhenti.

“Baik. Kalau begitu saya minta akses.”

“Akses apa?”

“Tubuhnya. Tanahnya. Dan dua orang Anda yang pertama kali menemukannya, untuk saya tanyai sendiri.”

Di situlah perundingan itu berhenti menjadi pekerjaan.

“Tidak,” kata Liora.

“Saya belum selesai.”

“Saya sudah. Tubuhnya di tanah netral, dan Anda boleh memeriksanya kapan pun Anda mau, dengan dua puluh orang kalau Anda suka. Tanahnya sama. Orang saya tidak.”

“Mereka saksi.”

“Mereka orang saya, dan saya tahu apa artinya ditanyai sendiri oleh Caelrath.”

Kalimat itu keluar lebih cepat daripada yang ia rencanakan, dan begitu keluar, udara di tempat itu berubah.

Perempuan bergaun hitam itu memiringkan kepalanya. Gerakan kecil, dan Liora pernah melihat gerakan itu ribuan kali, dan tubuhnya mengenali gerakan itu lebih cepat daripada kepalanya.

“Apakah ini akan menjadi perundingan,” katanya, “atau akan menjadi daftar keluhan?”

“Anda yang bertanya soal cara membunuh.”

“Dan Anda yang membawa-bawa urusan seratus tahun lalu ke dalam urusan mayat minggu ini.”

“Saya tidak membawa apa pun.”

“Anda baru saja melakukannya dua kalimat yang lalu.” Ia melangkah satu langkah maju, dan delapan pengawal di belakangnya tidak ikut melangkah, yang berarti langkah itu bukan ancaman melainkan kebiasaan. “Dengarkan saya baik-baik, Pemegang Keputusan. Ada sesuatu yang membunuh warga saya dengan cara yang tidak dikenal di tanah yang Anda jaga. Saya tidak punya waktu untuk duduk di padang rumput sambil mendengarkan seseorang yang masih tersinggung soal masa kecilnya.”

[[gambar:hutan-vren]]

Liora merasakan sesuatu naik di tengkuknya, panas dan lama, dan ia harus benar-benar menahannya dengan cara yang sudah puluhan tahun tidak perlu ia pakai.

“Masa kecil saya,” katanya pelan.

“Itu yang saya katakan.”

“Sembilan tahun di rumah Anda, berdiri di sisi kanan, membawa kotak yang tidak perlu dibawa siapa pun, dan diusir di depan dua ratus orang. Anda menyebut itu masa kecil saya.”

“Saya menyebutnya urusan yang sudah selesai.”

“Untuk Anda, semuanya selalu selesai.”

“Untuk saya, semuanya selalu punya harga, dan harga urusan itu sudah dibayar seratus tahun lalu oleh orang yang tidak pernah bertanya berapa.” Suaranya naik sedikit, lalu turun lagi sebelum ada yang sempat memastikan bahwa suaranya naik. “Anda hidup. Anda jadi pemegang keputusan. Kaum Anda dua kali lipat jumlahnya. Apa persisnya yang masih kurang?”

“Satu kalimat,” kata Liora.

“Apa?”

“Satu kalimat yang bukan hitungan. Seratus tahun lalu saya memintanya dan tidak diberi, dan sekarang saya tidak meminta apa-apa lagi.” Ia menegakkan punggungnya. “Jadi mari kita selesaikan urusan mayat ini dan pulang, Tuan Putri.”

Untuk beberapa saat tidak ada yang bicara di batu perbatasan itu.

Angin bergerak di rumput. Di belakang Liora, salah satu dari empat orangnya memindahkan berat badan dan ranting di bawah sepatunya patah, dan bunyi itu terdengar seperti sesuatu yang jauh lebih besar.

“Jadi begitu,” kata perempuan bergaun hitam itu akhirnya.

“Begitu apa?”

“Tidak ada. Saya sedang mencatat.” Ia berbalik kepada juru tulisnya. “Tulis. Dataran Morrowyn menyangkal keterlibatan dan menolak penyerahan saksi. Caelrath akan memeriksa tanah netral dengan tim sendiri dalam tiga hari, dan Dataran Morrowyn tidak akan menghalangi. Perjanjian Vren tetap berlaku sampai ada keputusan lain.”

“Dan tuduhan?” tanya salah satu bangsawan.

“Tidak ada tuduhan,” kata perempuan itu. “Belum.”

Rombongan Caelrath mulai bergerak. Pengawal naik ke kuda, juru tulis menggulung kertas, dan orang berjubah abu-abu yang sejak tadi berdiri terlalu diam akhirnya ikut bergerak dan ternyata berjalan dengan pincang di kaki kiri.

Liora sudah berbalik ketika suara itu memanggilnya sekali lagi, cukup pelan untuk tidak tercatat oleh juru tulis.

“Satu pertanyaan, di luar perundingan.”

Liora berhenti.

“Abu di dalam pakaian itu,” kata perempuan bergaun hitam itu. “Anda memeriksanya sampai ke dalam?”

“Sejauh yang bisa saya periksa tanpa memindahkannya.”

“Dan apa yang Anda cari?”

Pertanyaan itu disusun dengan hati-hati, dan Liora mengenali kehati-hatian itu, dan karena itu ia memutuskan untuk menjawab dengan jujur dan melihat apa yang terjadi.

“Saya mencari tetes terakhir,” katanya.

Udara di antara mereka berubah untuk kedua kalinya pagi itu.

“Dan?”

“Tidak ada,” kata Liora. “Tidak ada setetes pun di dalam pakaian itu, dan tidak ada di tanah, dan tidak ada di mana-mana. Isinya abu kering seluruhnya.”

Perempuan bergaun hitam itu tidak menjawab.

Ia berdiri di sana selama tiga tarikan napas Liora, dan dalam tiga tarikan napas itu Liora melihat sesuatu yang belum pernah ia lihat pada wajah itu dalam sembilan tahun, termasuk pada malam ketika rak kayu di ruang bawah tanah patah dua.

Ia melihat orang yang sedang berhitung dan mendapat angka yang salah.

“Dari mana Anda tahu soal tetes terakhir?” tanya perempuan itu.

Liora memandangnya.

Seratus tahun, pikirnya. Seratus tahun, dan kau sungguh-sungguh tidak ingat malam badai itu, dan aku masih ingat seluruh kalimatnya.

“Dari dongeng,” katanya. “Orang-orang bercerita.”

“Dongeng yang mana?”

“Yang tidak penting, Tuan Putri. Katanya hanya omong kosong pengasuh.”

Ia tidak menunggu jawaban. Ia berbalik, berjalan ke arah empat orangnya, dan tidak menoleh sekali pun sepanjang dua ratus langkah pertama, karena seratus tahun yang lalu ia disuruh tidak menoleh dan ternyata perintah itu masih berlaku di tubuhnya.

Dua ratus langkah pertama itu menurun, dan di bagian bawahnya ada air dangkal yang harus diseberangi dengan kaki, dan Liora menyeberanginya tanpa mencari batu pijakan.

Di seberang, keempat orangnya menunggu dengan wajah orang yang sudah menonton sesuatu yang tidak mereka pahami selama satu jam penuh.

“Kita dituduh?”

“Belum.”

“Dia bilang belum.”

“Iya,” kata Liora. “Dia selalu memilih kata dengan benar. Kalau dia bilang belum, artinya catatan itu akan dibuka lagi.”

“Jadi kita harus bagaimana?”

“Kita harus mencari tahu lebih dulu daripada mereka.”

Kalimat itu keluar sebelum ia memeriksanya, dan sesudah keluar, ia membiarkannya berdiri, karena ternyata kalimat itu benar dan ternyata ia sudah memutuskannya di suatu tempat di sepanjang dua ratus langkah tadi.

Salah satu dari keempat orang itu, yang paling muda, bertanya apakah mereka akan memberi tahu Oren.

“Tentu.”

“Semuanya?”

“Semua yang perlu dia ketahui untuk menjaga Dunhollow,” kata Liora, dan pemuda itu cukup pandai untuk tidak menanyakan sisanya.

Di perjalanan pulang, salah seorang dari empat orang itu memberanikan diri bertanya.

“Dia benar-benar seperti itu?”

“Seperti apa?”

“Seperti yang diceritakan orang tua-tua. Tidak berkedip. Tidak bernapas kalau sedang berpikir.”

“Dia bernapas,” kata Liora. “Dia cuma tidak perlu.”

Mereka berhenti di tepi air pada sore hari untuk mengisi kantong.

Salah seorang dari keempat orangnya, yang paling tua, menunggu sampai yang lain menjauh sebelum berbicara.

“Pemegang Keputusan. Boleh saya bertanya sesuatu yang bukan urusan saya?”

“Kalau Anda sudah menyebutnya begitu, Anda sudah memutuskan untuk bertanya.”

“Di padang tadi, dia memanggil Anda dengan sebutan.”

“Iya.”

“Semua orangnya juga. Juru tulisnya menuliskannya. Bangsawannya mengucapkannya.” Laki-laki itu mengisi kantongnya dan tidak mengangkat kepala. “Di Dunhollow ada yang bilang mereka memanggil kita dengan kata lain.”

“Mereka memang memakai kata lain.”

“Tetapi tidak hari ini.”

“Tidak hari ini,” kata Liora.

Laki-laki itu mengangguk dan tidak bertanya lagi, dan Liora membiarkan percakapan itu berhenti di situ, karena jawaban yang sebenarnya memerlukan penjelasan tentang bagaimana kata itu dipakai di dalam sebuah rumah selama sembilan tahun, oleh siapa, dan pada hari-hari yang mana.

Ia memikirkannya sepanjang sisa perjalanan sore itu.

Di padang tadi tidak ada satu orang pun dari dua belas orang itu yang memakai kata tersebut. Tidak sekali pun, bahkan ketika ia menolak menyerahkan saksi, bahkan ketika bangsawan di barisan belakang mendengus.

Itu bukan kebetulan, karena tidak ada apa pun yang dikerjakan rombongan Caelrath yang merupakan kebetulan.

Maka ada yang melarangnya, dan larangan itu hanya bisa datang dari satu orang, dan orang tersebut pagi itu juga menyebutkan urusan seratus tahun lalu sebagai masa kecil yang sudah selesai.

Mereka berkemah malam itu di cekungan yang sama tempat ia pernah berkemah seratus delapan tahun lalu bersama ayahnya, dan Liora tidak memberitahukan itu kepada siapa pun.

Ia berbaring menghadap arah pulang, bukan menghadap perbatasan, dan menghitung apa yang ia dapat hari itu.

Satu, Caelrath tidak tahu siapa pembunuhnya, dan Caelrath takut. Dua, cara mati itu bukan hal baru bagi perempuan bergaun hitam itu. Tiga, pertanyaan terakhirnya bukan pertanyaan perundingan.

Dan empat, yang ini ia catat paling akhir dan paling tidak ingin ia catat.

Selama seratus tahun ia menjaga satu hal dengan sangat baik, lebih baik daripada pagar, lebih baik daripada perjanjian, lebih baik daripada rumahnya sendiri.

Ia memeriksa hal itu dengan jujur, seperti ia memeriksa pagar.

Seratus tahun adalah waktu yang cukup untuk melapukkan apa saja. Kemarahan ayahnya terhadap Caelrath sudah habis sebelum ayahnya mati. Kemarahan kaumnya terhadap perjanjian berganti menjadi keluhan, lalu menjadi kebiasaan mengeluh, lalu menjadi bahan cerita di lumbung menjelang musim dingin.

Milik Liora tidak melapuk sedikit pun, dan pagi itu ia mengetahui alasannya.

Ia tidak pernah membiarkannya dipakai. Benda yang disimpan di dalam peti dan tidak pernah dikeluarkan tidak akan pernah menipis, dan tidak akan pernah pula menghangatkan siapa pun.

Kebenciannya masih utuh. Tidak satu pun bagiannya perlu diganti.
`
  },
  {
    id: 15,
    label: "Chapter 15",
    judul: "Kematian di Meja Jamuan",
    waktu: "Malam ketiga puluh enam Musim Terang, Tahun Perjanjian 109",
    tempat: "Aula Jamuan, Istana Vaernholm",
    sudut: "Ash kept by Evangeline",
    gambar: "aula-jamuan",
    sisi: "vaernholm",
    cuaca: "abu",
    musik: "ancaman",
    latar: "lorong",
    teks: String.raw`
Jamuan malam itu diadakan untuk alasan yang sudah tidak diingat siapa pun.

Evangeline tahu alasannya, karena ia yang menandatangani perintahnya, tetapi alasan itu ada di lembar ketiga sebuah berkas tentang hak air di tepi timur dan tidak menarik bagi siapa pun termasuk dirinya sendiri. Yang penting adalah bahwa empat puluh enam bangsawan Caelrath duduk di satu ruangan, dan selama mereka duduk di satu ruangan, mereka tidak sedang menulis surat kepada satu sama lain.

[[tokoh:evangeline]]

Ia duduk di ujung meja panjang, di kursi yang dulu kursi ayahnya, dan menghitung.

Menghitung adalah kebiasaan lama. Empat puluh enam kepala, sebelas di antaranya pernah menandatangani petisi menuntut perwalian ketika ia berumur tujuh belas, tujuh di antaranya masih menganggap dirinya anak yang kebetulan berumur panjang, dan tiga di antaranya akan menjual kuku jari mereka sendiri untuk kursi di Dewan Tinggi. Angka-angka itu berubah setiap dua puluh tahun, dan selama seratus tahun terakhir ia selalu tahu angkanya.

“Tuan Putri tidak minum,” kata Nyonya Serine Ovain dari kursi ketiga di sebelah kiri.

“Saya minum tadi.”

“Saya tidak melihatnya.”

“Nyonya Ovain, kalau saya harus melakukan semua hal di depan Anda supaya hal itu terjadi, saya tidak akan sempat memerintah.”

Tawa kecil bergerak di sepanjang meja, jenis tawa yang dikeluarkan orang karena posisi duduk mereka mengharuskannya. Serine Ovain tersenyum dengan mulut saja dan kembali pada cawannya.

Di seberang meja, Halvard Kesh sedang menceritakan perburuan rusa di Blackmere untuk ketiga kalinya malam itu, dan dua orang yang terpaksa mendengarkannya sudah mencapai tahap mengangguk tanpa menyimak.

Evangeline memperhatikan pintu, pelayan, dan jarak antara dirinya dan jendela terdekat, seperti ia memperhatikan ketiganya di setiap ruangan sejak umur delapan tahun.

Lalu Halvard Kesh berhenti bicara di tengah kalimat.

Bukan berhenti seperti orang yang kehilangan kata. Berhenti seperti orang yang mendengar sesuatu di lantai atas.

Ia menoleh ke kanan, ke arah tempat duduk kosong, dan Evangeline mengikuti arah pandangnya, dan tempat duduk itu tidak kosong.

Tuan Bercel Thorne masih duduk di sana dengan punggung tegak dan tangan di atas meja. Kepalanya tertunduk sedikit, seolah-olah ia sedang membaca sesuatu di taplak. Pakaiannya rapi. Rambutnya rapi. Cawannya masih penuh.

Dan wajahnya abu.

Bukan pucat. Bukan kering. Abu, abu-abu muda yang berbutir halus, mempertahankan bentuk hidung dan tulang pipi dan bibir selama satu tarikan napas lebih lama daripada yang wajar, lalu pelan-pelan melesak ke dalam kerah bajunya sendiri.

Seseorang di ujung meja menjatuhkan piring.

Dan pada saat yang hampir sama, di sisi ruangan yang lain, Nyonya Serine Ovain mengeluarkan bunyi pendek di tenggorokannya dan tidak mengeluarkan bunyi apa pun lagi sesudah itu.

Evangeline berdiri sebelum cawan Serine menyentuh lantai.

“Tutup pintunya.”

Tidak ada yang bergerak.

“Tutup pintunya,” katanya lagi, dan kali ini suaranya mengenai dinding belakang ruangan, dan dua pengawal di pintu utara menutup daun pintu dengan bunyi yang terdengar sampai ke lorong.

Ruangan itu mulai bergerak dengan cara yang paling tidak ia inginkan. Kursi terdorong ke belakang. Seseorang berteriak nama orang lain. Seorang bangsawan tua berdiri dan mundur sampai punggungnya menempel di permadani dinding, dan dari arah meja kedua ada yang mulai mengucapkan kata racun berulang kali, karena kata itu rupanya satu-satunya yang masih tersisa padanya.

“Duduk,” kata Evangeline.

Separuh ruangan duduk.

“Saya bilang duduk.”

Separuhnya lagi duduk.

Ia berjalan menyusuri meja panjang itu dengan langkah yang sengaja tidak dipercepat, dan setiap orang yang ia lewati memundurkan kursinya sedikit, dan ia mencatat siapa saja yang tidak.

Di kursi Bercel Thorne, ia berhenti.

Abu itu sudah turun seluruhnya ke dalam pakaian. Yang tersisa di atas kerah hanya bentuk cekung, seperti kantong yang isinya diambil. Di depan tempat duduk itu, bunga-bunga di jambangan perak sudah mengering dan menghitam di tepinya, dan kayu meja di sekitar piringnya berubah pucat dalam lingkaran selebar dua telapak tangan.

Ia mengulurkan tangan ke cawan Bercel dan memiringkannya.

Isinya tidak tumpah.

Darah di dalam cawan itu sudah menjadi serbuk kering yang menempel di dasar perak, dan ketika ia memiringkannya lebih jauh, serbuk itu bergerak seperti pasir.

Di belakangnya, seseorang bertanya, “Apa yang Tuan Putri lihat?”

“Mundur tiga langkah,” jawabnya tanpa menoleh.

Suara langkah mundur. Lebih dari tiga langkah.

Pintu selatan terbuka, dan Lucan masuk.

[[tokoh:lucan]]

Ia masuk dengan cara yang sudah ia kerjakan selama seratus tahun, yaitu tanpa tergesa, dengan satu tangan masih memegang berkas yang jelas tidak ada hubungannya dengan apa pun di ruangan itu, sehingga seluruh ruangan mendapat kesan bahwa keadaan belum cukup buruk untuk membuatnya meletakkan berkasnya.

Ia berhenti di samping kursi Serine Ovain, melihat ke dalam kerah gaun yang sudah kosong, lalu menyeberangi ruangan dan berdiri di sisi kiri Evangeline, selangkah di belakang, tempat yang sama dengan tempat yang selalu ia tempati.

“Dua,” katanya pelan.

“Dua, dalam waktu kurang dari sepuluh detik, di dua sisi ruangan yang berbeda.”

“Mereka makan dari tempat yang sama?”

“Tidak. Ovain dari kendi kedua. Thorne dari kendi keempat. Delapan orang lain minum dari kendi yang sama dengan mereka dan delapan orang itu masih duduk di sini sambil memandangi saya.”

Lucan diam sebentar.

“Racun darah masih mungkin,” katanya. “Ada racun yang dimasukkan ke tubuh dan menunggu. Bukan ke dalam kendi, ke dalam orangnya. Minggu lalu, bulan lalu. Dan matinya diatur.”

“Diatur bagaimana?”

“Belum tahu. Tapi kalau itu racun, itu racun yang bisa dibawa pulang ke rumah masing-masing oleh empat puluh empat orang di ruangan ini, dan itu yang akan mereka pikirkan sebelum tengah malam.” Ia menurunkan suaranya lagi. “Tuan Putri, mereka perlu mendengar sesuatu sekarang. Apa saja, asal terdengar seperti seseorang sudah tahu harus berbuat apa.”

Evangeline menegakkan punggung dan berbalik menghadap meja panjang itu.

Empat puluh empat wajah. Sebelas penanda tangan petisi. Tujuh yang masih menganggapnya anak-anak. Semuanya, malam itu, memandanginya dengan cara yang sama, dan cara itu adalah cara orang memandangi satu-satunya pintu di ruangan yang terbakar.

“Dengarkan baik-baik,” katanya. “Tidak ada yang meninggalkan Vaernholm malam ini. Bukan karena saya mencurigai Anda sekalian, melainkan karena saya tidak mau ada dua puluh versi cerita berangkat ke dua puluh wilayah sebelum saya tahu versi yang benar.”

“Dan besok?” tanya seseorang.

“Besok Anda pulang dengan surat dari saya yang menyatakan bahwa Tuan Thorne dan Nyonya Ovain meninggal karena racun darah yang sedang ditangani.”

“Apakah itu benar?”

“Itu yang akan tertulis di surat.”

Ruangan itu mengerti, dan yang paling tua di antara mereka mengerti paling cepat, dan tidak ada yang bertanya lagi.

“Satu hal lagi.” Ia menunjuk dua kursi itu bergantian. “Siapa pun yang menulis kata abu di luar tembok istana ini akan saya anggap sedang bekerja untuk orang yang melakukannya. Saya tidak akan membuktikan apa pun sebelum menghukumnya. Itu bukan ancaman, itu pemberitahuan tentang cara saya bekerja.”

Seseorang di meja kedua, seorang bangsawan tua dari pesisir, mengangkat tangannya seperti orang di ruang sidang.

“Tuan Putri. Apakah ini akan terjadi lagi?”

Empat puluh empat wajah menunggu jawaban itu, dan Evangeline tahu persis jawaban mana yang mereka inginkan, dan tahu juga bahwa jawaban itu akan diuji dalam waktu kurang dari sebulan oleh kenyataan.

“Iya,” katanya.

Ruangan itu bergerak.

“Saya bisa mengatakan tidak, dan Anda sekalian akan pulang dengan tenang, dan orang berikutnya yang mati akan membuat seluruh Caelrath berhenti memercayai satu kata pun yang keluar dari mulut saya,” katanya. “Jadi iya. Ini akan terjadi lagi. Dan ketika itu terjadi, saya akan tahu lebih banyak daripada yang saya ketahui malam ini, dan itulah satu-satunya hal yang bisa saya janjikan kepada Anda sekalian.”

Tidak ada yang bertepuk tangan dan tidak ada yang berterima kasih, tetapi tidak ada pula yang mencoba berbicara sesudahnya, dan bagi Evangeline keduanya sama nilainya.

Ia menunggu tiga detik, lalu menyerahkan ruangan itu kepada Lucan dan keluar lewat pintu samping.

Malam itu Vaernholm menampung empat puluh empat tamu yang tidak seorang pun ingin menginap.

Evangeline menempatkan mereka di sayap timur, dua orang satu kamar, dan pasangannya ia tentukan sendiri dari daftar di kepalanya. Penanda tangan petisi dipasangkan dengan orang yang akan melaporkan apa pun yang mereka katakan. Tiga yang menginginkan kursi Dewan Tinggi dipasangkan dengan satu sama lain, karena ketiganya akan lebih sibuk saling mengawasi daripada menulis surat.

Dua orang mencoba pergi sebelum tengah malam.

Yang pertama, seorang bangsawan dari wilayah barat, berhenti di gerbang ketika diberi tahu bahwa kudanya sedang diperiksa tapal dan akan selesai pagi hari. Ia mengerti, kembali ke kamarnya, dan tidak mencoba lagi.

Yang kedua tidak lewat gerbang. Ia lewat dinding pekarangan belakang, yang tingginya dua kali tinggi orang dewasa dan tidak dijaga karena tidak perlu dijaga, dan ia sudah berada tiga ratus langkah di luar tembok ketika dua pengawal menyusulnya.

[[gambar:cangkir]]

Evangeline menemuinya di ruang bawah, satu jam kemudian.

“Saya tidak melarikan diri,” katanya. “Saya punya empat anak di Lereng Bakau.”

“Saya tahu berapa anak Anda. Saya yang menandatangani izin pernikahan yang kedua.”

“Kalau ini racun yang dibawa pulang, saya tidak mau membawanya pulang ke rumah saya sendiri.”

“Itu alasan yang masuk akal,” kata Evangeline, “dan itu alasan yang persis sama dengan alasan orang yang memang sedang melarikan diri. Jadi Anda tidak bisa memakainya.”

Ia menahan orang itu di Vaernholm selama sebelas hari sesudahnya, dan pada hari kedua belas ia melepaskannya dengan surat jalan dan dua pengawal, dan tidak pernah menjelaskan kepada siapa pun mengapa sebelas hari dan bukan dua belas atau sepuluh.

Alasannya adalah bahwa sebelas hari merupakan jarak terpendek yang pernah tercatat antara dua kematian di daftar Lucan, dan ia ingin tahu apakah orang itu akan tetap hidup selama jarak tersebut.

Mereka memindahkan kedua pakaian itu ke ruang kecil di belakang dapur, di atas meja batu yang biasa dipakai untuk membersihkan ikan.

Evangeline mengusir semua orang kecuali dua pelayan yang keluarganya sudah bekerja di sana sejak sebelum ia lahir, lalu mengenakan sarung tangan kulit dan membuka pakaian Bercel Thorne lapis demi lapis.

Abu itu kering sampai ke dasar. Tidak ada gumpalan, tidak ada bagian yang lebih lembap, tidak ada bau apa pun selain bau batu dan kain. Ia menuangkan sebagian ke piring tembaga dan menyisirnya dengan pisau tipis, dan di antara butiran itu tidak ada serpih tulang.

Tulang pun tidak tersisa. Itu bagian yang paling tidak masuk akal.

Ia menimbang abu itu.

Timbangan dapur yang dipakai untuk rempah hanya sampai dua kati, jadi ia menyuruh mengambil timbangan gandum dari lumbung, dan menimbang seluruh isi pakaian Bercel Thorne di atas kain terpal, dan menuliskan angkanya di tepi kertas yang sama dengan daftar kendi.

Delapan kati empat ons.

Bercel Thorne semasa hidup beratnya kira-kira lima belas kali itu.

“Tuan Putri mau yang satunya ditimbang juga?” tanya Vera.

“Iya.”

Nyonya Serine Ovain, yang semasa hidup jauh lebih kecil daripada Bercel Thorne, menghasilkan tujuh kati satu ons.

Evangeline berdiri cukup lama di depan kedua angka itu.

Perbedaan berat badan keduanya semasa hidup sekurang-kurangnya tiga puluh kati. Perbedaan abu yang mereka tinggalkan satu kati tiga ons.

Itu berarti yang menjadi abu bukan tubuh mereka.

Yang menjadi abu adalah bagian tubuh mereka yang jumlahnya kira-kira sama pada siapa pun, apa pun ukurannya, dan hanya ada satu bagian tubuh vampir yang memenuhi syarat tersebut, dan bagian itu bukan bagian yang biasanya menjadi abu.

Ia menuliskan kesimpulan itu di kertas yang sama, lalu membakar kertas tersebut di lampu meja, dan menyimpan angkanya di kepala.

Kemudian ia melakukan hal yang ia tunda sejak di meja jamuan.

Ia mengangkat kain bagian dada, bagian yang paling dekat dengan jantung, dan memeriksanya di bawah lampu.

Kain itu kering. Bersih. Tidak ada noda, tidak ada bekas lembap yang mengering, tidak ada satu titik pun yang lebih gelap daripada bagian lain.

Salah satu pelayan tua di sudut ruangan membuat tanda di dadanya dengan ibu jari.

“Vera,” kata Evangeline tanpa berpaling. “Apa itu?”

“Tidak apa-apa, Tuan Putri.”

“Anda membuat tanda.”

Perempuan itu menunduk. “Kebiasaan orang kampung saya.”

“Untuk apa?”

“Untuk orang yang mati tanpa meninggalkan apa-apa.” Suaranya pelan dan datar, suara orang yang sudah lama belajar menjawab tanpa menambah. “Kalau tidak ada yang tertinggal, tidak ada yang bisa disimpan. Begitu kata orang tua-tua di tempat saya.”

Evangeline meletakkan pisau tipis itu di tepi meja batu.

Ia berdiri di sana tanpa melanjutkan apa pun, dengan tangan bersarung yang berdebu abu, dan untuk sesaat ada kalimat lain yang hampir naik ke permukaan, kalimat dari ruangan lain di istana yang sama, dari malam yang jauh lebih tenang, dengan badai di luar jendela dan seorang anak berumur tiga belas tahun yang tidak bisa tidur.

Ia tidak menyelesaikan kalimat itu di kepalanya.

Ia tidak pernah menyelesaikan kalimat-kalimat yang berasal dari ruangan itu. Itu keputusan yang ia ambil seratus tahun lalu, dan keputusan itu sudah jauh lebih tua daripada alasannya, dan ia tidak melihat gunanya meninjau ulang sesuatu yang berjalan baik.

“Buang airnya ke saluran luar, bukan ke sumur,” katanya. “Dan jangan bicara dengan siapa pun tentang tanda itu.”

“Baik, Tuan Putri.”

Di kamarnya, menjelang pagi, Lucan datang membawa daftar.

“Dua puluh sembilan dalam empat bulan,” katanya. “Itu yang sampai ke meja kita. Dua puluh satu di wilayah luar, enam di jalan, dan sekarang dua di dalam istana. Semuanya dengan cara yang sama, Tuan Putri, dan tidak satu pun dari kedua puluh sembilan itu meninggalkan setetes pun.”

“Siapa lagi yang tahu angka itu?”

“Saya, Anda, dan dua juru tulis yang tidak tahu angkanya, karena saya memecah daftarnya menjadi tiga bagian.”

“Bagus.”

Lucan meletakkan daftar itu, lalu tidak langsung pergi.

“Boleh saya mengatakan sesuatu yang tidak akan Anda sukai?”

“Anda selalu meminta izin, dan Anda tidak pernah menunggu jawabannya.”

“Perundingan di perbatasan pekan lalu,” katanya. “Saya membaca catatan juru tulis. Tuan Putri bertanya kepada pemegang keputusan Kaum Haleth tentang hal yang bahkan tidak diketahui Dewan Tinggi.”

“Saya bertanya tentang mayat di tanah netral.”

“Anda bertanya tentang tetes terakhir.” Lucan tidak menaikkan suaranya. Ia tidak pernah menaikkan suaranya; itu salah satu alasan Evangeline memilihnya lebih dari semua orang yang pernah berdiri di sisi kirinya. “Dan dia tahu istilah itu. Seorang werewolf dari Dataran Morrowyn tahu istilah yang kita simpan di dalam tembok. Itu bisa berarti dua hal, dan yang satu jauh lebih buruk daripada yang lain.”

“Dia bilang dia mendengarnya dari dongeng.”

“Dan Tuan Putri memercayai itu?”

Evangeline memandangi daftar di mejanya, dua puluh sembilan baris dengan tulisan tangan yang rapi, dan tidak menjawab selama beberapa saat.

“Tidak,” katanya akhirnya. “Saya tidak memercayai itu.”

“Jadi?”

“Jadi saya akan mencari tahu dari mana dia mendengarnya.” Ia menarik secarik kertas dan mulai menulis. “Dan Anda akan membawa dua belas orang ke tanah netral besok lusa, memeriksa tanah di sekitar mayat itu, dan menghitung berapa jauh rumput yang mati dari pusatnya. Saya mau angkanya, bukan kesan Anda.”

“Dan kalau pihak Morrowyn menghalangi?”

“Mereka tidak akan menghalangi. Dia sudah menyetujuinya di depan dua juru tulis, dan orang itu punya banyak kekurangan, tetapi tidak satu pun di antaranya adalah melanggar kesepakatan yang sudah ia ucapkan.”

Lucan mengangguk dan mengambil berkasnya.

Di pintu, ia berhenti sekali lagi.

“Tuan Putri sudah berapa lama tidak tidur?”

“Saya tidak perlu tidur.”

“Saya tidak menanyakan itu.”

“Memang tidak.”

Pintu tertutup.

Evangeline menyelesaikan suratnya, membubuhkan segel, dan menyadari bahwa abu masih tertinggal di bawah kuku tangan kirinya meskipun ia sudah mencucinya dua kali.

Ia mencucinya untuk ketiga kalinya, pelan-pelan, dan selama mencuci itu ia menyusun daftarnya sendiri di kepala, daftar yang tidak ia bagikan kepada siapa pun karena tidak ada siapa pun untuk dibagi.

Dua puluh sembilan orang mati. Tidak ada tulang, tidak ada darah, tidak ada yang tertinggal.

Seseorang mengambil sesuatu dari kaumnya, satu per satu, dan sudah melakukannya selama empat bulan tanpa ada yang menyadarinya.

Dan di seluruh Caelrath, dari empat puluh enam bangsawan yang duduk di meja panjang itu, hanya ada satu orang yang bisa ia perintahkan untuk benar-benar mengerjakan sesuatu.

Ia mengeringkan tangannya dan memadamkan lampu.

Air di baskom itu, keesokan paginya, ditemukan pelayan sudah mengering seluruhnya, padahal tidak ada yang membuangnya.
`
  },
  {
    id: 16,
    label: "Chapter 16",
    judul: "Dewan yang Menuntut Perang",
    waktu: "Hari keempat puluh Musim Terang, Tahun Perjanjian 109",
    tempat: "Lumbung Kedua, Dunhollow",
    sudut: "Ash kept by Liora",
    gambar: "lumbung",
    sisi: "morrowyn",
    cuaca: "debu",
    musik: "dataran",
    latar: "api",
    teks: String.raw`
Dewan kaum dipanggil dengan cara yang sama sejak sebelum Liora lahir.

[[tokoh:liora]]

[[lokasi:lumbung-kedua]]

Seorang anak berlari ke tujuh rumah terjauh. Tujuh rumah itu mengirim anak masing-masing ke tiga rumah berikutnya. Pada petang hari kedua, empat puluh satu kepala keluarga sudah tahu, dan pada petang hari ketiga mereka sudah tahu juga apa yang akan dibicarakan, karena tidak ada hal di Dunhollow yang bisa dirahasiakan selama tiga hari.

Oren Vance tidak menunggu sampai hari ketiga.

[[tokoh:oren]]

Dalam sebelas hari sejak perundingan di batu perbatasan, ia pergi ke Petak Bawah dua kali, ke penyeberangan Vren tiga kali, dan ke rumah Ilsa Rennet sekali. Liora mengetahui semuanya, karena Dunhollow punya empat ratus tiga puluh jiwa dan sekurang-kurangnya seratus di antaranya suka bercerita.

Ia tidak melarang satu pun kunjungan itu.

Melarang akan berarti mengakui bahwa kunjungan itu berbahaya, dan Oren Vance belum melakukan satu hal pun yang salah. Ia mengunjungi orang. Ia mendengarkan keluhan. Ia menjanjikan bahwa keluhan itu akan dibacakan. Itu persis pekerjaan seorang wakil, dan Liora sendiri yang mengajarinya mengerjakannya begitu, dua puluh tahun yang lalu, pada tahun pertama Oren memegang jabatan itu.

Dewan Kaum Haleth berkumpul di lumbung kedua, karena balai lama sudah tidak muat sejak dua puluh tahun lalu dan tidak ada yang pernah sempat membangun yang baru.

Empat puluh satu kepala keluarga duduk di atas bangku panjang dan tumpukan karung gandum, dan hawa di dalam sana sudah panas sebelum siapa pun mulai bicara. Liora berdiri di dekat pintu, bukan di depan. Ayahnya dulu selalu berdiri di depan. Liora menemukan sejak tahun-tahun pertamanya bahwa orang mengatakan hal yang lebih jujur apabila pemegang keputusan berdiri di antara mereka dan jalan keluar.

Oren Vance yang membuka.

“Dua belas vampir bersenjata masuk ke tanah netral kemarin pagi,” katanya. “Mereka mengukur tanah selama enam jam. Mereka memasang patok. Mereka menghitung rumput yang mati dan menulisnya di kertas.”

“Mereka datang dengan izin saya,” kata Liora.

“Saya tahu. Itu bagian yang ingin saya bicarakan.”

Ruangan itu bergerak sedikit. Bukan ke arah Oren, belum, tetapi ke arah kemungkinan Oren.

Oren Vance bukan orang jahat, dan itu yang membuat segalanya lebih sulit. Ia lima puluh tahun lebih muda daripada Liora dan sudah dua kali membawa pulang orang dari banjir Vren dengan tangannya sendiri, dan kalau ia berkata bahwa ia mencemaskan kaumnya, ia memang sedang mencemaskan kaumnya.

“Teruskan,” kata Liora.

“Dalam empat bulan terakhir, pihak Caelrath memanggil kita ke perbatasan dua kali, mengirim surat tujuh hari, dan sekarang mengirim dua belas orang bersenjata ke tanah yang menurut perjanjian tidak boleh dimasuki senjata.” Oren mengangkat satu jari setiap kali. “Mereka tidak menuduh kita secara terbuka. Mereka juga tidak membantah tuduhan itu ketika Nyonya Serine Ovain dari pihak mereka mati di meja makan mereka sendiri dan kabar yang sampai ke pedagang di Blackmere adalah racun dari luar istana. Dari luar. Siapa yang mereka maksud dengan luar?”

“Itu tebakan pedagang.”

“Tebakan pedagang adalah cara perang dimulai dua kali dalam sejarah kita.” Oren berdiri. “Saya tidak suka mendahului. Tapi saya lebih tidak suka menunggu sampai kita tidak bisa mendahului. Mereka tiga kali lebih cepat daripada kita dan tidak bisa mati karena umur. Satu-satunya hal yang pernah kita miliki melawan mereka adalah waktu untuk bersiap, dan mereka sedang menghabiskan waktu itu di depan mata kita dengan patok dan kertas.”

Separuh ruangan menggumamkan persetujuan.

“Jadi usul Anda apa?” tanya Liora.

“Tutup penyeberangan. Tarik semua gembala dari tepi utara. Panggil kaum Ardwen dan kaum Teyr untuk bicara soal tiga kaum sekaligus, bukan satu-satu. Dan,” ia berhenti, “bakar jembatan kayu di Vren bawah sebelum mereka yang memakainya.”

“Itu bukan bersiap. Itu pernyataan.”

“Itu jembatan kita.”

“Itu jembatan yang dipakai delapan puluh keluarga untuk membawa wol ke pasar selatan, Oren, dan kalau saya membakarnya, saya mengurung kaum saya sendiri lebih dulu daripada yang bisa dilakukan Caelrath.”

“Delapan puluh keluarga masih hidup untuk mengeluh.”

“Dan akan tetap hidup untuk mengeluh kalau saya tidak memberi Caelrath satu pun alasan yang bisa mereka bacakan di Dewan Tinggi mereka.” Liora melangkah ke tengah lumbung untuk pertama kalinya malam itu. “Dengar. Saya akan mengatakan sesuatu yang tidak akan menyenangkan, dan saya minta Anda sekalian mendengarkannya sampai habis sebelum menjawab.”

Ruangan itu diam.

“Caelrath tidak sedang bersiap menyerang kita,” katanya. “Caelrath sedang ketakutan.”

Seseorang di barisan belakang tertawa pendek.

“Saya berdiri tiga langkah dari pemegang kekuasaan mereka sebelas hari yang lalu,” lanjut Liora. “Saya melihat wajahnya ketika saya menyebutkan bagaimana orangnya mati. Saya tahu wajah itu dengan sangat baik dan saya tahu apa artinya, dan artinya adalah mereka tidak tahu siapa yang membunuh orang mereka sendiri. Dua belas orang di tanah netral kemarin bukan tentara pengintai. Itu orang yang sedang mencari sesuatu dan tidak menemukannya.”

“Dan kalau Tuan Putri mereka berbohong?” tanya Oren.

“Dia pandai berbohong,” kata Liora. “Tapi tidak dengan cara itu.”

Di situlah ruangan itu berubah, dan Liora merasakan perubahannya seperti perubahan arah angin.

Seorang perempuan di bangku kedua, Ilsa Rennet, yang suaminya dua tahun lalu ikut memperbaiki pagar rumah Liora tanpa diminta, mengangkat kepalanya dan bertanya dengan suara biasa, suara yang justru membuat pertanyaannya lebih buruk.

“Bagaimana Anda tahu dia pandai berbohong?”

“Karena saya tinggal sembilan tahun di rumahnya.”

“Ya,” kata Ilsa Rennet. “Itu yang saya pikirkan juga.”

Tidak ada yang menambahkan apa pun pada kalimat itu. Tidak perlu. Kalimat itu sudah ada di lumbung bersama mereka sejak Liora pertama kali duduk di kursi ayahnya tujuh puluh satu tahun lalu, dan setiap beberapa dasawarsa kalimat itu keluar sekali, dan setiap kali keluar ia tidak pernah diucapkan dengan marah. Itu bagian terburuknya. Mereka mengucapkannya seperti orang menyebutkan cuaca.

“Saya pulang dengan punggung berdarah dan tidak pernah kembali ke sana,” kata Liora.

“Saya tidak mengatakan Anda tidak setia.”

“Anda mengatakan saya mengenal mereka.”

“Saya mengatakan,” kata Ilsa Rennet pelan, “bahwa ketika Anda berkata dia tidak berbohong, saya tidak tahu siapa yang sedang bicara. Pemegang keputusan kami, atau anak yang dulu membawakan kotaknya.”

Liora membiarkan kalimat itu berdiri di udara sampai semua orang di ruangan itu mendengarnya dengan jelas, karena mencoba menghapusnya hanya akan membuatnya lebih besar.

“Keduanya,” katanya akhirnya. “Dan kebetulan keduanya sampai pada kesimpulan yang sama.”

Mereka memberinya suara malam itu. Empat belas berbanding dua puluh tujuh, dan dua puluh tujuh itu memilih menunggu.

Tetapi Liora sudah cukup lama memegang kursi itu untuk tahu bahwa yang penting bukan angkanya. Tujuh puluh tahun lalu, angka seperti itu akan jadi empat berbanding tiga puluh tujuh.

Jawaban atas keempat suratnya datang dalam sepuluh hari berikutnya.

Kaum Ardwen di utara menjawab dengan tiga baris, menyatakan bahwa mereka tidak akan memasang jerat di sisi timur, dan menanyakan apakah Kaum Haleth memerlukan orang. Itu jawaban yang baik, dan Liora membalasnya dengan ucapan terima kasih dan penolakan.

Kaum Dale di hilir menjawab dengan satu halaman penuh, yang seluruhnya tentang hak penggembalaan di tepi barat dan tidak satu kata pun tentang mayat di tanah netral.

Kedua kaum kecil di lereng barat tidak menjawab.

Liora membaca kedua surat itu di meja dapurnya pada malam yang sama, dan menyusunnya menjadi satu kesimpulan yang ia simpan untuk dirinya sendiri, yaitu bahwa apabila perang benar-benar datang, Dataran Morrowyn akan memasukinya sebagai beberapa kaum yang bertetangga, bukan sebagai satu dataran.

Sesudah itu, selama dua pekan, tidak terjadi apa-apa.

Hari itulah yang kemudian ia ingat paling jelas. Pagar diperiksa. Panen awal masuk. Dua belas orang Caelrath sudah lama pulang dari tanah netral dan tidak kembali, dan tubuh di antara dua akar besar itu akhirnya dibawa pergi oleh pihak mereka sendiri dengan peti yang dilapisi timah.

Selama dua pekan tersebut, Liora hampir percaya bahwa urusan itu akan berhenti dengan sendirinya.

Joss Maret ditemukan pada akhir pekan kedua itu, di penyeberangan batu di Vren bawah, dengan leher patah.

Liora sampai di rumah itu sebelum tengah hari.

Rumah keluarga Maret kecil, dua ruang, dengan atap yang baru diganti musim lalu dan tali jemuran yang masih penuh. Ada sebelas orang berdiri di pelataran ketika Liora datang, dan delapan dari sebelas orang itu tidak bergerak untuk memberinya jalan.

Ia berhenti dan menunggu sampai mereka memberinya jalan sendiri.

Di dalam, Maret duduk di lantai di samping anaknya. Umur anak itu empat belas tahun manusia, yang berarti baru satu atau dua kali berubah bentuk dalam hidupnya, mungkin belum sekali pun.

“Saya turut berduka,” kata Liora.

Maret tidak menjawab.

Liora berjongkok di sisi lain tubuh itu. Ia tidak menyentuh apa pun. Ia melihat.

Leher patah ke arah dalam, bukan ke samping. Lecet panjang di tulang kering kanan, dengan arah yang naik, bukan turun. Kuku jari penuh lumut batu. Satu sepatu hilang, dan kaki yang kehilangan sepatu itu bersih sementara kaki yang lain berlumpur sampai mata kaki.

[[gambar:dunhollow]]

Tidak ada luka di leher. Tidak ada luka di mana pun selain yang dibuat batu.

“Vampir,” kata seseorang di ambang pintu. “Penyeberangan itu empat ratus langkah dari tanah netral.”

“Bukan vampir,” kata Liora.

Ruangan kecil itu menjadi sangat sunyi.

“Anak ini memanjat,” katanya. “Lecet di kakinya naik ke atas, bukan turun. Sepatunya tersangkut di bawah dan ia terus naik tanpa sepatu, dan di atas batu itu ada lumut setelah hujan dua malam lalu. Lehernya patah ke arah dalam karena ia jatuh ke depan dari ketinggian, bukan ditarik dari belakang.”

“Dan dari mana Anda tahu vampir menarik dari belakang?”

Liora mengangkat kepalanya dan mencari wajah yang bertanya, dan wajah itu adalah wajah pemuda yang bahkan belum lahir ketika ia mulai memegang kursi ayahnya.

“Karena saya pernah melihat orang yang mereka bunuh,” katanya. “Mereka tidak membuat lecet yang naik ke atas, dan mereka tidak meninggalkan darah sebanyak ini di batu. Mereka tidak meninggalkan darah sama sekali.”

“Jadi anak saya memanjat batu,” kata Maret.

Suaranya serak dan tidak keras.

“Ya.”

“Untuk apa?”

Liora memandang anak itu lagi. Kuku penuh lumut. Satu sepatu hilang. Dan di saku depannya, menonjol sedikit di balik kain, ada ujung tali kulit yang dibelit dengan simpul rapat setiap satu jari.

Ia mengenali simpul itu. Bram sudah mati enam puluh tahun yang lalu, tetapi anak-anak Dunhollow masih saling mengajarkan simpulnya, dan masih memakainya untuk hal yang sama, yaitu menghitung hari sampai sesuatu yang mereka tunggu.

“Dia sedang menghitung sesuatu,” kata Liora. “Tanyakan kepada teman-temannya apa yang ada di atas batu itu. Mungkin sarang. Mungkin taruhan. Saya tidak tahu, dan saya tidak akan mengarangnya untuk Anda.”

Maret menunduk lebih dalam.

“Oren Vance datang pagi tadi,” katanya. “Sebelum Anda. Dia bilang anak saya korban pertama.”

“Oren salah.”

“Dia bilang kalau saya mengizinkan, nama anak saya akan dibacakan di dewan berikutnya.”

Liora menahan diri selama dua tarikan napas.

“Dan Anda mau nama anak Anda dibacakan di dewan?” tanyanya.

Maret akhirnya mengangkat wajahnya, dan matanya merah dan kering dan sama sekali tidak bingung.

“Saya mau anak saya kembali,” katanya. “Karena itu tidak mungkin, saya mau dia berarti sesuatu. Dan Anda baru saja memberitahu saya bahwa dia memanjat batu licin tanpa sepatu karena alasan bodoh, dan dengan begitu dia tidak berarti apa-apa bagi siapa pun kecuali saya.”

Liora tidak punya jawaban untuk itu.

Ia duduk di lantai tanah rumah itu sampai sore, tidak bicara, karena satu-satunya hal yang bisa ia tawarkan adalah tetap berada di sana lebih lama daripada orang yang datang untuk mengambil sesuatu.

Menjelang malam ia pulang berjalan kaki.

Oren Vance menunggunya di jalan setapak di luar pagar, dengan tangan di belakang punggung, dan Liora melihat dari jarak tiga puluh langkah bahwa ia sudah menyiapkan kalimatnya.

“Anda membantah saya di depan keluarga itu,” kata Oren.

“Saya membantah kekeliruan di depan keluarga itu.”

“Anak itu mati empat ratus langkah dari tanah netral, kurang dari sebulan setelah dua belas vampir bersenjata ada di sana, dan pemegang keputusan kami berdiri di rumah ibunya dan menjelaskan dengan sangat terperinci bahwa vampir tidak melakukannya.” Oren tidak marah. Itu yang paling mengkhawatirkan. “Apa menurut Anda yang didengar sebelas orang di pelataran itu?”

“Mereka mendengar kebenaran.”

“Mereka mendengar Anda membela mereka.”

“Saya tidak membela siapa pun. Saya menolak membunuh delapan puluh keluarga demi satu anak yang jatuh dari batu.”

“Dan di situlah kita berbeda,” kata Oren. “Anda menghitung delapan puluh keluarga. Saya menghitung satu anak. Kaum kita lebih mudah mengikuti orang yang menghitung satu anak, Liora. Saya pikir Anda sudah cukup lama di kursi itu untuk tahu.”

Ia tidak menunggu jawaban. Ia menunduk sedikit, dengan sopan dan sungguh-sungguh, lalu berjalan pulang.

Liora tetap berdiri sendirian di jalan setapak itu sampai bunyi langkah Oren hilang di tanjakan.

Di jalan pulang itu ia melewati rumah Maret sekali lagi.

Lampu di dalamnya masih menyala, dan di pelataran masih ada enam atau tujuh orang yang duduk di tanah tanpa mengerjakan apa pun, sebagaimana orang duduk di pelataran rumah duka pada malam pertama.

Ia tidak masuk.

Ia berhenti di luar pagar selama beberapa saat, dan kemudian meneruskan jalannya, dan selama sisa jalan itu ia menyusun apa yang akan ia katakan apabila Maret datang kepadanya besok dan meminta agar nama anaknya tetap dibacakan di dewan.

Ia menyusun tiga jawaban, dan ketiganya jujur, dan ketiganya akan terdengar seperti penolakan.

Maret tidak pernah datang.

Yang datang, tiga hari kemudian, adalah dua anak laki-laki dari Petak Bawah, dengan diantar ayah salah satunya.

Keduanya berumur tiga belas dan empat belas tahun, dan keduanya menangis sebelum ditanya apa pun.

Di atas batu penyeberangan itu, pada ketinggian kira-kira dua kali tinggi orang dewasa, ada sarang burung elang gunung. Ada tiga butir telur di dalamnya. Taruhannya satu pisau lipat, dan Joss Maret sudah menghitung hari sejak sebelas hari sebelumnya, menunggu sampai induknya pergi berburu cukup lama.

“Kami melihat dia naik,” kata yang lebih tua. “Kami tidak melihat dia jatuh. Kami lari waktu induknya datang.”

Liora menanyakan satu hal lagi, yaitu apakah ada yang memaksanya, dan keduanya menjawab tidak, dan keduanya jelas sedang mengatakan yang sebenarnya.

Ia mengantar keduanya sendiri ke rumah Maret sore itu juga, dan berdiri di pelataran sementara keduanya masuk, dan tidak ikut masuk.

Apa yang dikatakan di dalam rumah itu bukan urusannya.

Yang menjadi urusannya adalah bahwa sejak sore itu, nama Joss Maret tidak pernah lagi disebutkan di dewan mana pun, dan bahwa Oren Vance tidak pernah menyinggung soal pisau lipat dan telur elang kepada siapa pun selama sisa hidupnya, meskipun ia tahu.

Tetapi pada malam sesudah percakapan dengan Oren itu ia belum tahu apa pun tentang telur elang. Di rumah, ia menyalakan satu lampu dan duduk di meja tanpa makan.

Ada tiga hal yang ia tahu malam itu, dan ketiganya tidak cocok satu sama lain.

Pertama, Caelrath tidak membunuh Joss Maret, dan Caelrath juga tidak membunuh warganya sendiri, dan karena itu ada sesuatu di luar kedua kaum ini yang sedang bekerja dan belum punya nama.

Kedua, kaumnya sendiri akan berperang dalam waktu kurang dari dua tahun apabila tidak ada yang berubah, dan yang akan memimpin perang itu bukan dirinya.

Dan ketiga, yang ia catat paling akhir karena ia tidak suka mencatatnya, satu-satunya orang di dunia ini yang sedang mengejar pertanyaan yang sama dengan pertanyaannya tinggal di Vaernholm, duduk di kursi yang dulu kursi ayahnya, dan sudah mengusirnya sekali dari sana di depan dua ratus orang.

Ia mengambil kertas dan menghitung satu hal lagi sebelum memadamkan lampu.

Empat ratus tiga puluh jiwa. Delapan puluh dua di antaranya anak-anak di bawah umur lima belas tahun. Seratus sembilan belas laki-laki dan perempuan yang akan diminta berdiri di barisan apabila dewan memutuskan perang, dan dari seratus sembilan belas itu, tiga puluh empat orang berumur di bawah tiga puluh tahun dan belum pernah mengerjakan apa pun yang lebih berbahaya daripada banjir Vren.

Di seberang sungai ada empat puluh enam wilayah.

Ia tidak tahu jumlah penduduk satu pun dari keempat puluh enam wilayah itu, dan itulah seluruh persoalannya. Ia menghabiskan sembilan tahun di dalam rumah mereka dan pulang dengan pengetahuan tentang kapur gosok, pasal perjanjian, dan cara seseorang memiringkan kepala, dan tanpa satu pun angka yang berguna untuk sebuah peperangan.

Ia membakar kertas itu.

Ia meniup lampunya dan tidak tidur sampai pagi.

Peti kayu di sudut ruangan tetap tertutup. Ia tidak membukanya malam itu, dan tidak pula pada malam-malam berikutnya, tetapi ia tahu persis apa yang ada di dalamnya, seperti orang selalu tahu persis isi satu-satunya benda di rumahnya yang tidak pernah ia sentuh.
`
  },
  {
    id: 17,
    label: "Chapter 17",
    judul: "Cara Tuan Putri Bertanya",
    waktu: "Akhir Musim Terang sampai awal Musim Luruh, Tahun Perjanjian 109",
    tempat: "Ruang Bawah dan Pelataran Dalam, Istana Vaernholm",
    sudut: "Ash kept by Evangeline",
    gambar: "kursi",
    sisi: "vaernholm",
    cuaca: "debu",
    musik: "ancaman",
    latar: "lorong",
    teks: String.raw`
Mereka menangkap kurir itu di jalan selatan, delapan hari setelah jamuan, tanpa ribut-ribut.

Namanya Tobin Reyl. Umurnya seratus enam puluh tahun, yang di Caelrath berarti cukup tua untuk dipercaya membawa surat dan terlalu muda untuk punya nama keluarga yang melindunginya. Ia bekerja untuk tiga wilayah sekaligus, dan itulah sebabnya daftar Lucan menempatkan namanya di baris paling atas.

[[tokoh:lucan]]

“Tiga dari dua puluh sembilan,” kata Lucan di tangga menuju ruang bawah. “Dia ada di desa yang sama, pada minggu yang sama, untuk tiga nama di daftar. Yang pertama di Hollen, yang keenam di Marrowbridge, dan yang kesembilan belas di jalan antara keduanya.”

[[lokasi:hollen]]

“Berapa banyak kurir lain yang lewat ketiga tempat itu?”

“Empat. Dua di antaranya sudah mati sebelum kematian kesembilan belas, dan satu lagi perempuan tua yang tidak bisa berjalan tanpa tongkat sejak dua puluh tahun lalu.”

“Jadi tinggal dua.”

“Tinggal dia,” kata Lucan, “dan seorang pedagang kain dari Vren hulu yang sedang saya cari.”

Ruang bawah Vaernholm bukan penjara. Vaernholm tidak punya penjara, karena kaum yang tidak mati karena umur tidak melihat gunanya menyimpan orang. Yang ada adalah empat ruangan tanpa jendela di bawah dapur lama, dengan pintu besi dan satu kursi, dan ruangan-ruangan itu dipakai untuk satu hal saja.

Evangeline masuk sendirian.

[[tokoh:evangeline]]

Ia tidak membawa alat. Ia tidak pernah membawa alat. Alat adalah cara orang yang tidak sabar, dan ketidaksabaran adalah satu-satunya hal yang tidak pernah ia miliki.

Tobin Reyl duduk di kursi itu dengan tangan terikat di belakang, dan ketika pintu terbuka, ia melakukan hal yang dilakukan hampir semua orang di kursi itu, yaitu mulai bicara sebelum ditanya.

“Tuan Putri, saya bersumpah demi—”

“Jangan bersumpah. Itu membuang waktu kita berdua.” Ia berdiri bersandar di dinding seberang, dengan tangan di belakang punggung. “Saya akan memberitahu Anda cara kerja ruangan ini supaya Anda tidak perlu menebak-nebak. Saya akan bertanya. Anda akan menjawab. Kalau jawaban Anda tidak berguna, saya akan pergi, dan pintu ini tidak akan terbuka lagi sampai saya ingin membukanya.”

“Saya akan menjawab apa pun.”

“Semua orang mengatakan itu di jam pertama.”

Ia bertanya selama satu jam. Rute. Tanggal. Siapa yang menyerahkan surat, siapa yang menerimanya, di rumah siapa ia bermalam, berapa lama ia berhenti di Marrowbridge dan mengapa. Tobin Reyl menjawab semuanya, cepat dan banyak, dan sembilan puluh persen jawabannya cocok dengan catatan di tangan Lucan.

Itu bukan hal baik baginya. Evangeline sudah lama tahu bahwa orang yang jujur dan orang yang sudah menyiapkan ceritanya memberikan jawaban yang sama rapinya.

Lalu ia pergi, dan pintu besi itu ditutup.

Dua hari berikutnya berjalan seperti dua hari mana pun.

Ia menerima utusan dari dua wilayah pada pagi hari pertama, menyelesaikan sengketa batas tembaga yang sudah berjalan enam tahun, dan menandatangani sebelas surat. Pada sore harinya ia memeriksa daftar pengeluaran rumah tangga, seperti ia memeriksanya setiap sepuluh hari sejak umur tujuh belas tahun, dan menemukan dua baris yang tidak masuk akal, dan keduanya ternyata memang tidak masuk akal, dan juru tulis yang bertanggung jawab atas keduanya dipindahkan ke lumbung.

Pada hari kedua ia menerima tiga pemohon, menolak dua, dan mengabulkan satu.

Tidak sekali pun selama dua hari itu ia menyebutkan ruang bawah kepada siapa pun, dan tidak sekali pun ada yang menanyakannya, dan itulah sebabnya cara itu berhasil. Di Vaernholm, orang yang masuk ke ruang bawah berhenti dibicarakan pada hari yang sama. Tidak ada larangan mengenai hal itu. Tidak ada seorang pun yang ingin menjadi orang yang terakhir kali menyebut nama itu dengan suara keras.

Empat ruangan di bawah dapur lama itu dibangun oleh kakeknya.

Ayahnya memakai keempatnya secara bersamaan satu kali, pada tahun kesembilan puluh pemerintahannya, untuk urusan yang sampai sekarang tidak tertulis di arsip mana pun. Evangeline sendiri, dalam seratus tahun, memakainya sembilan belas kali, dan dari sembilan belas kali itu, dua belas orang keluar hidup-hidup.

Ia tahu angka itu karena ia menghitungnya, dan ia menghitungnya karena ia pernah mendengar ayahnya berkata bahwa penguasa yang berhenti menghitung ruangan bawahnya sendiri akan segera memerlukan ruangan kelima.

Ia kembali pada hari ketiga.

Tobin Reyl masih di kursi itu. Dalam tiga hari, tidak ada yang masuk ke ruangan itu, dan tidak ada apa pun yang diberikan kepadanya.

Itu seluruh metodenya. Kaum mereka tidak bisa mati karena lapar. Mereka hanya bisa menjadi lapar, dan terus menjadi lapar, sampai lapar itu menjadi satu-satunya penghuni di dalam kepala mereka.

“Mari kita mulai lagi dari Marrowbridge,” kata Evangeline.

Ia bertanya persis seperti pada hari pertama. Ia selalu memakai nada yang sama. Perubahan nada memberi orang sesuatu untuk dibaca, dan orang yang punya sesuatu untuk dibaca punya sesuatu untuk dipegang.

Pada hari kelima, Tobin Reyl mulai menangis di tengah jawabannya sendiri, dan jawaban-jawabannya mulai berubah di bagian-bagian kecil. Rumah tempat ia bermalam berpindah satu jalan. Jam keberangkatan maju dua jam.

Pada hari ketujuh, ia memberikan sebuah nama.

“Maelis Corr,” katanya. Suaranya sudah tidak utuh. “Nyonya Maelis Corr, dari Hollen. Dia yang menyuruh saya. Dia yang memberi saya kotak-kotak itu.”

“Kotak apa?”

“Kotak kecil. Saya tidak pernah membukanya. Saya bersumpah saya tidak pernah—”

“Jangan bersumpah.” Evangeline melangkah mendekat untuk pertama kalinya dalam tujuh hari. “Berapa banyak kotak?”

“Empat. Lima. Tuan Putri, saya mohon—”

“Empat atau lima?”

“Lima.”

“Dan Anda mengantarkannya ke mana?”

Tobin Reyl menyebutkan tiga desa, dan dua dari tiga desa itu ada di daftar Lucan, dan satu lagi tidak.

Evangeline berdiri di sana beberapa saat.

Satu desa yang tidak ada di daftar. Itu janggal. Orang yang mengarang nama di hari ketujuh biasanya mengarang hal-hal yang sudah ia dengar di hari pertama, dan ia tidak pernah menyebut desa itu di hari pertama.

Tetapi ada hal lain yang juga janggal, dan yang kedua ini ia catat dan kemudian letakkan.

Maelis Corr sudah mengirim permohonan tertulis ke Vaernholm dua bulan yang lalu, meminta perlindungan untuk wilayahnya karena warganya mulai mati. Permohonan itu ada di meja Evangeline. Ia yang membacanya sendiri.

Orang yang membunuh warganya sendiri biasanya tidak menulis surat meminta tolong tentang warganya sendiri.

Biasanya. Tidak selalu. Ia pernah melihat orang melakukan hal yang jauh lebih rumit daripada itu untuk terlihat bersih.

“Beri dia makan,” katanya kepada penjaga di luar pintu. “Satu cangkir. Jangan lebih.”

Di atas, Lucan sudah menunggu dengan berkas wilayah Hollen.

“Nyonya Maelis Corr,” kata Evangeline. “Apa yang kita punya?”

“Tiga ratus dua puluh tahun. Wilayah kecil, delapan desa, pendapatan dari tembaga. Tidak punya tempat di Dewan Tinggi dan sudah dua kali meminta satu.” Lucan membalik satu lembar. “Dan ini yang akan Anda tanyakan berikutnya, jadi saya dahului. Kematian pertama dalam daftar kita terjadi di wilayahnya. Dari dua puluh sembilan nama, sebelas berasal dari Hollen atau dari desa yang berbatasan dengan Hollen.”

“Sebelas dari dua puluh sembilan.”

“Ya.”

“Dan surat permohonannya?”

Lucan menunda jawabannya satu ketukan.

“Surat itu bisa dibaca dengan dua cara, Tuan Putri. Dan saya tidak akan memilihkan cara untuk Anda.”

Evangeline menatap berkas itu, lalu menutupnya.

“Bawa dia ke sini,” katanya. “Dengan seluruh isi rumahnya.”

Perintah penangkapan itu ia tulis sendiri, dan ia menulisnya dua kali.

Yang pertama ia robek karena di dalamnya ada kata diduga, dan kata diduga di dalam perintah penangkapan terhadap pemegang wilayah akan dibaca oleh empat puluh lima pemegang wilayah lain sebagai pengakuan bahwa takhta sedang menebak.

Yang kedua tidak memakai kata itu.

Lucan membacanya sebelum disegel, seperti ia membaca semua yang keluar dari meja itu.

“Tuan Putri menghapus satu kata.”

“Saya tahu kata apa yang saya hapus.”

“Saya tidak mempersoalkan penghapusannya,” kata Lucan. “Saya hanya mencatat bahwa perintah ini sekarang berbunyi seolah-olah perkaranya sudah selesai, padahal yang sudah selesai baru satu nama dari satu kurir pada hari ketujuh.”

“Dan apa usul Anda?”

“Tidak ada,” katanya. “Tidak ada perintah yang bisa ditulis malam ini yang tidak akan menyesatkan seseorang. Saya hanya ingin Anda tahu bahwa saya sudah mengatakannya, supaya kalau nanti terbukti keliru, Anda tidak perlu mencari siapa yang menyetujuinya.”

Evangeline memandangnya sebentar, lalu membubuhkan segel.

“Dicatat,” katanya.

Ia mengingat percakapan itu juga, dan yang paling lama ia pikirkan bukan isinya, melainkan kenyataan bahwa Lucan Ferrant telah memastikan dirinya tercatat sebagai satu-satunya orang di Vaernholm yang pernah memperingatkan takhta bahwa perkara Maelis Corr belum selesai.

Mereka membawa Maelis Corr pada malam keempat belas, bersama dua puluh enam orang dari rumahnya, termasuk tujuh pelayan manusia yang menangis sepanjang perjalanan karena tidak ada yang menjelaskan apa pun kepada mereka.

Maelis Corr tidak melawan, dan tidak meminta pengacara wilayah, dan tidak menyebut hak-haknya menurut tiga pasal yang biasanya disebut orang dalam keadaan seperti itu.

Ia hanya mengatakan satu hal, berulang kali, dengan cara yang semakin lama semakin tenang, dan ketenangan itu yang paling diingat orang-orang di ruangan itu sesudahnya.

“Saya menulis surat kepada Anda,” katanya. “Saya menulis surat kepada Anda dan Anda membacanya. Kalau saya yang melakukannya, mengapa saya menulis surat kepada Anda?”

“Untuk alasan itu persis,” kata Evangeline.

“Itu bukan alasan. Itu tuduhan yang dibalik supaya tidak bisa dijawab.”

“Nyonya Corr, sebelas dari dua puluh sembilan warga saya yang mati, mati di tanah Anda. Kurir Anda sendiri menyebut nama Anda. Kotak-kotak itu berangkat dari rumah Anda.”

“Kurir mana? Saya memakai empat kurir. Yang mana?”

Evangeline tidak menjawab pertanyaan itu, dan sesudahnya, ketika ia memikirkan kembali seluruh malam itu, yang ia ingat paling jelas bukan jawaban-jawaban Maelis Corr, melainkan kenyataan bahwa ia sendiri memilih untuk tidak menjawab pertanyaan yang satu itu.

[[gambar:pelataran]]

Persidangan berlangsung dua hari. Menurut hukum Caelrath, persidangan untuk pemegang wilayah adalah hak, dan Evangeline memberikan hak itu seluruhnya. Dua puluh satu saksi. Catatan tembaga, catatan rute, catatan pemakaman. Satu hari penuh pembelaan yang disusun dengan baik oleh seseorang yang jelas sudah lama bekerja untuk keluarga Corr.

Saksi kedelapan belas adalah seorang perempuan manusia berumur lima puluh tahun yang bekerja di dapur Hollen sejak masih gadis.

Ia dipanggil untuk menerangkan soal kotak-kotak itu, dan ia menerangkannya: bahwa kotak-kotak kecil memang keluar dari rumah itu, bahwa jumlahnya bukan lima melainkan jauh lebih banyak, dan bahwa isinya tembaga contoh untuk pembeli di tiga wilayah, dan bahwa ia sendiri yang membungkus sebagian besar di antaranya.

“Berapa berat satu kotak?” tanya Evangeline.

“Seperempat kati, Tuan Putri. Kadang setengah.”

“Dan yang terakhir Anda bungkus, kapan?”

Perempuan itu menyebutkan satu tanggal, dan tanggal tersebut jatuh dua hari sesudah kematian kesembilan belas dalam daftar Lucan.

Pembela keluarga Corr memakai keterangan itu selama dua puluh menit penuh, dan memakainya dengan baik.

Yang tidak bisa ia lakukan adalah menerangkan mengapa sebelas dari dua puluh sembilan nama berasal dari tanah tuannya, dan mengapa kurir tuannya menyebutkan nama tuannya sendiri pada hari ketujuh, dan siapa lagi di seluruh Caelrath yang bisa diajukan sebagai gantinya.

Pertanyaan terakhir itu tidak pernah diucapkan di dalam ruangan tersebut, dan pertanyaan itulah yang sebenarnya sedang disidangkan.

Pada akhir hari kedua, bukti terhadap Maelis Corr masih satu-satunya bukti yang mereka miliki terhadap siapa pun, dan itu adalah satu-satunya pertimbangan yang benar-benar berbobot dalam ruangan itu.

Evangeline menjatuhkan hukuman mati, dan melaksanakannya sendiri pada pagi berikutnya di pelataran dalam, di depan tiga puluh orang.

Ia melakukannya sendiri karena menyerahkan pelaksanaan kepada orang lain akan membuat orang mengira ia ragu, dan orang yang mengira pemegang kekuasaan ragu akan mulai menghitung berapa lama lagi kekuasaan itu bertahan. Ia menjelaskan alasan itu kepada dirinya sendiri sambil berjalan ke pelataran, dengan jernih, satu kalimat demi satu kalimat, dengan cara yang ia pakai untuk memeriksa barisan angka.

Maelis Corr tidak berteriak. Ia menoleh satu kali, ke arah tujuh pelayan manusianya yang berdiri di barisan belakang, dan apa pun yang ia lihat di sana rupanya cukup, karena sesudah itu ia tidak menoleh lagi.

Abunya ditampung di kotak tembaga dari wilayahnya sendiri. Itu adat Caelrath untuk pemegang wilayah, dan Evangeline tidak melihat alasan untuk melanggarnya hanya karena orang itu pengkhianat.

Sembilan belas orang dari rumah Corr ditahan, dan tujuh pelayan manusianya dipulangkan dengan uang satu tahun. Lucan yang mengurus bagian itu. Ia selalu mengurus bagian-bagian seperti itu, dan selalu dengan lebih baik daripada yang diharapkan siapa pun.

Lucan mengurus ketujuh pelayan manusia itu sendiri, dan ia mengurusnya dengan cara yang membuat dua juru tulis bertanya-tanya mengapa ia repot.

Ia membayar mereka satu tahun penuh di muka, dengan perak, bukan dengan surat tagih ke wilayah, karena surat tagih ke wilayah yang pemegangnya baru saja dihukum mati tidak akan pernah dibayar oleh siapa pun. Ia menyewakan dua kereta. Ia menuliskan nama dan desa asal ketujuh orang itu di atas kertas, satu per satu, dan menanyakan ejaannya kepada masing-masing, termasuk kepada perempuan tua yang tidak bisa menyebutkan nama desanya sendiri dengan jelas karena sudah enam puluh tahun tidak pulang.

Evangeline melihat sebagian dari urusan itu dari galeri lantai dua.

“Mengapa Anda tanyakan ejaannya?” tanyanya kemudian.

“Karena kalau ejaannya salah, uangnya tidak akan sampai ke ahli waris mereka apabila mereka mati di jalan,” kata Lucan.

“Mereka tidak akan mati di jalan.”

“Tidak,” katanya. “Tetapi mereka manusia, Tuan Putri, dan manusia selalu mati di suatu tempat, dan biasanya tidak ada yang menuliskan namanya dengan benar ketika itu terjadi.”

Evangeline tidak menjawab apa-apa waktu itu.

Ia mengingat percakapan itu dua kali sesudahnya dalam hidupnya. Yang pertama, bertahun-tahun kemudian, ketika ia mengetahui siapa ibu Lucan Ferrant dan di dapur siapa perempuan itu bekerja. Dan yang kedua, pada malam terakhirnya, ketika ia sudah tahu segalanya dan sudah terlambat untuk menanyakan apa pun.

Surat berangkat ke empat puluh enam wilayah pada sore harinya. Isinya tiga kalimat. Pengkhianat sudah ditemukan, pengkhianat sudah dihukum, dan Caelrath akan terus memeriksa jaringan yang ia tinggalkan.

Pada malam itu, untuk pertama kalinya dalam empat bulan, tidak ada surat yang datang dari wilayah mana pun.

Evangeline pulang ke kamarnya, melepaskan sarung tangannya, dan menyerahkan gaun pelataran kepada pelayan untuk dibakar sebagaimana adat.

Ia mencuci tangannya satu kali.

Kemudian ia tidur, dan tidurnya nyenyak, selama sembilan jam penuh, tanpa terbangun sekali pun.

Ia bangun dalam keadaan yang paling baik sejak musim panas, memeriksa tiga berkas sebelum tengah hari, dan memerintahkan agar jatah tembaga Hollen dialihkan ke wilayah tetangga supaya delapan desa itu tidak kehilangan penghasilan.

Sebelas hari kemudian, seorang pemuda mati di Marrowbridge, di dalam pakaiannya, dengan rumput mati selebar dua lengan di sekeliling tubuhnya.

[[lokasi:marrowbridge]]

Lucan membawa kabar itu sendiri, dan menunggu di pintu lebih lama daripada biasanya sebelum berbicara.

“Mungkin jaringan yang ia tinggalkan,” katanya.

“Mungkin,” kata Evangeline.

Ia menandatangani perintah untuk memeriksa sembilan belas orang dari rumah Corr dengan cara yang sama seperti ia memeriksa Tobin Reyl, dan tangannya tidak bergetar sedikit pun ketika menuliskannya.

Sembilan belas orang itu diperiksa selama tiga pekan, satu per satu, dan Evangeline tidak mengerjakan satu pun di antaranya sendiri.

Itu pengakuan yang ia berikan kepada dirinya sendiri tanpa pernah menyebutnya begitu. Seseorang yang yakin bahwa pengkhianatnya sudah mati tidak perlu duduk di ruang bawah selama tiga pekan. Ia menyerahkannya kepada dua orang yang cakap, menerima laporan setiap tiga hari, dan membaca laporan itu di mejanya sendiri pada malam hari.

Sembilan belas orang itu tidak memberikan satu pun nama baru.

Tiga di antaranya mengaku atas hal-hal yang tidak mungkin mereka lakukan, sebagaimana orang selalu mengaku pada pekan kedua. Sebelas di antaranya menyebutkan nama Maelis Corr sebagai orang yang menyuruh mereka mengerjakan berbagai hal, dan seluruh hal yang disebutkan itu adalah pekerjaan rumah tangga biasa.

Sisanya diam.

Pada pekan keempat, Evangeline menghentikan pemeriksaan itu dan memerintahkan agar kesembilan belas orang itu ditahan di sayap timur tanpa dibebaskan dan tanpa diperiksa lagi, dan perintah tersebut berlaku sampai urusan itu selesai.

Mereka masih di sana, kesembilan belasnya, pada malam ketika istana itu jatuh.

Kotak tembaga berisi abu Maelis Corr dikirim ke Hollen minggu itu juga, bersama satu baris surat pengantar yang ditulis juru tulis dan ditandatangani Evangeline tanpa dibaca ulang.
`
  },
  {
    id: 18,
    label: "Chapter 18",
    judul: "Dua Versi Malam Itu",
    waktu: "Hari kesembilan Musim Luruh, Tahun Perjanjian 109",
    tempat: "Lumbung Tua di tepi Sungai Vren",
    sudut: "Ash kept by Liora",
    gambar: "lumbung-luar",
    sisi: "morrowyn",
    cuaca: "kabut",
    musik: "dataran",
    latar: "sungai",
    teks: String.raw`
Perundingan kedua diminta oleh Caelrath, dan kali ini Liora yang menentukan tempatnya.

[[tokoh:liora]]

Ia memilih lumbung tua di tepi Vren, di sisi Morrowyn, empat ratus langkah dari air. Alasannya sederhana dan ia tidak menyembunyikannya ketika ditanya. Di padang terbuka, pihak Caelrath selalu datang lebih dulu dan berdiri diam seperti deretan tiang. Di dalam lumbung, mereka harus masuk lewat satu pintu, satu per satu, dan harus menunggu sampai mata mereka menyesuaikan diri dengan gelap seperti orang biasa.

[[lokasi:lumbung-tua]]

Itu bukan keuntungan yang besar. Liora tidak punya keuntungan yang besar, jadi ia mengumpulkan yang kecil-kecil.

Oren Vance menentang pilihan tempat itu selama dua hari.

[[tokoh:oren]]

“Lumbung itu punya satu pintu.”

“Saya tahu.”

“Satu pintu untuk mereka berarti satu pintu untuk kita juga.”

“Juga saya tahu.”

“Dan atapnya rendah,” kata Oren. “Kalau terjadi sesuatu di dalam sana, tidak satu pun dari kita bisa berubah bentuk dengan benar.”

Itu keberatan yang sungguh-sungguh, dan Liora menjawabnya dengan sungguh-sungguh.

“Kalau terjadi sesuatu di dalam sana, berubah bentuk tidak akan menolong siapa pun,” katanya. “Ada tujuh dari mereka dan lima dari kita, dan salah satu dari tujuh itu bisa menghabisi seisi lumbung sebelum orang pertama kita selesai berubah. Satu-satunya hal yang menjaga kita di dalam sana adalah bahwa mereka memerlukan sesuatu dari saya.”

“Dan kalau mereka berhenti memerlukannya?”

“Maka tidak ada bedanya apakah kita di dalam lumbung atau di padang terbuka.”

Ia tetap menyuruh membersihkan lumbung itu selama satu hari penuh. Jerami lama dikeluarkan, lantai disapu, dan bangku panjang dipindahkan sehingga pihak yang masuk harus berjalan tujuh langkah di dalam gelap sebelum sampai di tempat duduknya.

Tujuh langkah bukan sesuatu yang bisa dituliskan dalam perjanjian, dan karena itu tidak ada yang bisa mengeluhkannya.

Mereka datang bertujuh. Evangeline, Lucan, dua pengawal, dua juru tulis, dan orang berjubah abu-abu yang pincang di kaki kiri, yang kali ini membawa kotak kayu dan tidak melepaskannya sepanjang pertemuan.

[[tokoh:lucan]]

[[tokoh:evangeline]]

“Lumbung,” kata Evangeline begitu masuk. Ia melihat berkeliling sekali, lalu duduk di bangku yang disediakan untuknya tanpa diminta dua kali. “Saya anggap ini kemajuan. Terakhir kali kita berdiri di rumput selama dua jam.”

“Anda yang memilih rumput.”

“Saya memilih yang tertulis di perjanjian. Rumput itu bukan selera saya.”

Juru tulis membuka gulungan. Pekerjaan dimulai, dan selama satu jam pertama, pekerjaan itu berjalan.

Caelrath menyampaikan hasil pengukuran di tanah netral: rumput mati selebar dua lengan dan empat jari, tanah kering sampai kedalaman satu jengkal, dan tidak ada jejak kaki selain jejak orang Morrowyn yang menemukan mayat itu. Liora menyampaikan daftarnya sendiri, yaitu tujuh penyeberangan yang ia jaga, dua belas gembala yang ia tarik dari tepi utara, dan satu anak laki-laki yang jatuh dari batu dan hampir dijadikan alasan perang.

“Jadi kaum Anda menuntut perang,” kata Evangeline.

“Sebagian.”

“Berapa bagian?”

“Cukup banyak untuk membuat pertanyaan Anda tidak sopan.”

“Saya tidak bertanya untuk sopan. Saya bertanya karena kalau kaum Anda bergerak, saya harus membalas, dan kalau saya membalas, saya kehilangan tiga bulan yang saya perlukan untuk mengurus hal yang sebenarnya sedang membunuhi orang saya.” Evangeline menyandarkan punggungnya. “Jadi mari kita bertukar.”

“Bertukar apa?”

“Saya menarik dua belas orang saya dari tanah netral dan menulis surat kepada Dewan Tinggi yang menyatakan bahwa Dataran Morrowyn tidak terlibat. Surat itu dibacakan terbuka. Kaum Anda akan mendengarnya dalam dua minggu, dan orang yang menuntut perang di dewan Anda akan kehilangan alasan terbaiknya.”

Liora menunggu.

“Dan sebagai gantinya,” kata Evangeline, “saya mendapat hak lintas untuk dua puluh orang di sepanjang Vren bawah sampai Hollen, selama satu tahun, tanpa diperiksa di penyeberangan.”

“Tidak.”

“Anda belum menghitungnya.”

“Saya sudah menghitungnya sebelum Anda sampai di pintu,” kata Liora. “Surat Anda bernilai dua minggu ketenangan. Hak lintas tanpa pemeriksaan bernilai satu tahun jalan terbuka ke dalam wilayah saya. Kalau saya menerima itu, saya tidak perlu digulingkan dewan. Mereka tinggal menunjukkan perjanjiannya.”

“Maka perkecil angkanya. Sepuluh orang. Enam bulan. Diperiksa di dua penyeberangan dari tujuh.”

“Diperiksa di tujuh dari tujuh, dan orang Anda berjalan tanpa senjata panjang.”

“Dua puluh sembilan orang saya mati, Pemegang Keputusan. Tiga puluh sekarang. Anda menyuruh saya mengirim orang mencari pembunuh mereka dengan tangan kosong.”

“Saya menyuruh Anda mengirim orang mencari pembunuh mereka dengan pisau pendek, seperti orang yang mencari, bukan seperti orang yang berburu.”

Evangeline memandangnya lama.

“Anda belajar menawar,” katanya.

“Saya belajar dari orang yang menawar nyawa saya sendiri di depan saya.”

Kalimat itu keluar sebelum Liora memutuskan untuk mengeluarkannya.

Ia tidak merencanakannya. Ia merencanakan banyak hal untuk pertemuan itu, termasuk urutan angka dan urutan penyeberangan, dan tidak satu pun dari rencana itu mencakup kalimat tersebut.

Di sisi Caelrath, Lucan mengangkat wajahnya dari berkas.

Evangeline tidak mengangkat wajahnya sama sekali. Ia sedang melihat peta di meja, dan ia terus melihat peta itu ketika menjawab.

“Keluarkan juru tulis,” katanya.

“Tuan Putri—”

“Keluarkan keduanya. Pengawal juga. Tuan Ferrant, tunggu di luar pintu.”

Liora menoleh kepada empat orangnya dan mengangguk sekali, dan mereka keluar tanpa bertanya, dan untuk itu ia berutang kepada mereka lebih daripada yang akan pernah ia katakan.

Di luar, keempat orangnya berdiri di sisi utara lumbung, dan kedua juru tulis Caelrath berdiri di sisi selatan, dan Lucan Ferrant berdiri sendirian di depan pintu dengan punggung menghadap papan.

Tidak ada yang bisa mendengar apa pun dari luar. Liora memastikan hal itu sebelum pertemuan dimulai, dengan menyuruh salah seorang berteriak dari dalam sementara ia berdiri di luar, dan teriakan itu terdengar sebagai bunyi saja, tanpa kata.

Ia memikirkan hal itu di detik-detik pertama sesudah pintu tertutup, dan menyadari bahwa ia sudah menyiapkan ruangan itu untuk percakapan yang baru saja terjadi tanpa pernah mengakuinya kepada dirinya sendiri.

Pintu lumbung tertutup. Debu jerami bergerak di satu-satunya garis cahaya yang masuk dari celah atap.

“Baik,” kata Evangeline. “Silakan.”

“Saya tidak minta ruangan ini dikosongkan.”

“Tidak. Tapi Anda sudah membawa malam itu ke dalam dua perundingan berturut-turut, dan saya lebih suka Anda menghabiskannya sekarang daripada menyimpannya untuk perundingan ketiga.” Evangeline akhirnya mengangkat wajahnya. “Jadi habiskan. Saya mendengarkan.”

Liora berdiri di sisi meja itu dan menyadari bahwa ia sudah menyusun kalimat-kalimat ini selama seratus tahun, dan bahwa menyusunnya ternyata tidak membuatnya lebih mudah diucapkan.

“Anda menyuruh saya berlutut di lantai aula,” katanya.

“Ya.”

“Di depan dua ratus orang.”

“Dua ratus tiga puluh satu. Saya tahu angkanya.”

“Anda mengatakan kepada mereka bahwa saya sudah sembilan tahun makan dari dapur Anda dan tidak menghasilkan apa pun selain bau.”

“Saya mengatakan itu.”

“Anda mengatakan bahwa Anda menahan saya selama ini karena kasihan, dan bahwa rasa kasihan itu melelahkan.”

“Juga benar.”

“Anda mengatakan bahwa ayah saya menukar saya dengan tanah dan bahwa saya seharusnya berterima kasih karena masih dianggap sebanding dengan tanah.”

“Saya ingat kalimat itu,” kata Evangeline. “Saya menyusunnya dua hari sebelumnya.”

Liora berhenti.

“Dua hari sebelumnya.”

“Anda mengira saya mengarangnya di tempat?” Evangeline mengangkat satu alis. “Saya tidak pernah mengarang apa pun yang penting di tempat. Saya menyusun seluruh kalimat malam itu, seluruhnya, dan saya menyusunnya dengan baik. Kalau tidak, orang akan mengira saya membuang Anda karena marah, dan orang yang membuang sesuatu karena marah bisa dibujuk mengambilnya kembali.”

“Dan Anda tidak mau dibujuk.”

“Saya tidak mau ada yang mencoba.”

Liora merasakan sesuatu yang panas naik di dadanya, dan untuk sesaat ia tidak yakin apakah itu kemarahan atau sesuatu yang lebih buruk dan lebih tua.

“Dan yang terakhir,” katanya. “Di pelataran, di depan kuda-kuda. Anda bilang, pergi, anjing. Jangan menoleh, dan jangan pernah kembali.”

Udara di lumbung itu tidak bergerak.

“Ya,” kata Evangeline.

“Itu saja?”

“Apa lagi yang Anda harapkan? Anda baru saja mengutip saya dengan tepat. Saya tidak akan membantah kutipan yang tepat.”

“Saya mengharapkan,” kata Liora, dan suaranya pecah di tengah untuk pertama kalinya sejak ia duduk di kursi ayahnya, “satu kalimat. Satu saja. Apa pun. Bahwa Anda sedang sakit malam itu. Bahwa ayah Anda memaksa. Bahwa Dewan mengancam. Apa saja yang menjelaskan mengapa orang yang mengajari saya membaca, dengan jari di bawah setiap kata supaya saya tidak kehilangan barisnya, berdiri di aula dan membacakan kalimat yang sudah ia susun dua hari sebelumnya.”

Dan untuk satu saat, satu saat yang sangat pendek, ada sesuatu di wajah itu.

Liora melihatnya. Ia yakin melihatnya. Sepanjang sisa hidupnya ia tidak pernah betul-betul yakin apakah ia melihatnya atau menyusunnya sendiri dari keinginan, dan ketidakpastian itu adalah salah satu hal terburuk yang pernah ia bawa.

[[gambar:surat]]

“Tidak ada yang memaksa saya,” kata Evangeline.

“Jangan.”

“Anda minta satu kalimat. Itu kalimatnya, dan kebetulan kalimat itu benar.” Ia berdiri dari bangku, dan berdiri itu membuat jarak di antara mereka menjadi empat langkah dan bukan enam. “Saya berumur tujuh belas tahun dan saya sedang menghitung berapa banyak orang di aula itu yang akan menuruti saya dua puluh tahun kemudian. Anda ada di kolom yang salah. Itu seluruh perkaranya. Saya menyusun kalimat yang paling cepat menyelesaikan urusan dan saya membacakannya, dan sembilan hari kemudian saya sudah mengurus hal lain.”

“Punggung saya terbuka selama lima minggu.”

“Saya bukan yang memegang cambuknya.”

“Anda yang membuka pintunya.”

“Ya,” kata Evangeline. “Saya yang membuka pintunya.”

Liora menatapnya, dan menemukan yang sama dengan yang selalu ia temukan, yaitu wajah yang tidak bergerak dan mata yang tidak berkedip dan tidak satu pun celah di mana pun.

“Aku dulu mengira kau lebih baik daripada mereka,” katanya.

Ia tidak sadar bahwa ia sudah berhenti memakai bentuk hormat.

Evangeline sadar. Liora melihat ia menyadarinya, karena untuk satu detik sesuatu berubah di sudut mulutnya, dan Liora membenci dirinya sendiri karena masih bisa membaca sudut mulut itu setelah seratus tahun.

“Kau selalu bodoh soal itu,” kata Evangeline.

Kalimat yang sama. Urutan kata yang sama, tekanan yang sama, bahkan jeda yang sama di antara kata ketiga dan keempat.

Seratus tahun, dan jawabannya tidak berubah satu huruf pun.

Liora merasakan sesuatu di dalam dirinya berhenti bekerja. Bukan patah. Berhenti, seperti mesin yang dimatikan seseorang dari ruangan lain.

“Pisau pendek,” katanya. Suaranya sudah rata lagi. “Sepuluh orang. Enam bulan. Diperiksa di tujuh dari tujuh penyeberangan. Surat Anda dibacakan terbuka di Dewan Tinggi dalam dua minggu, bukan tiga. Dan orang Anda tidak masuk ke desa mana pun tanpa dua orang saya berjalan di depan mereka.”

Evangeline memandangnya sebentar.

“Setuju,” katanya.

“Panggil juru tulis Anda.”

“Setuju,” kata Evangeline lagi, lalu berjalan ke pintu dan membukanya sendiri, dan tidak menoleh ketika keluar.

Juru tulis masuk kembali, dan bersama mereka masuk pula bentuk yang sudah ditentukan.

Pembacaan pertama dikerjakan oleh juru tulis Caelrath, keras-keras, pasal demi pasal. Liora mendengarkan seluruhnya dan menghentikannya dua kali.

Yang pertama pada pasal tentang pemeriksaan di penyeberangan, karena kalimatnya berbunyi diperiksa apabila diperlukan, dan dua kata terakhir itu tidak pernah disebutkan di dalam ruangan.

Yang kedua pada pasal tentang pendamping, karena kalimatnya menyebut dua orang Morrowyn berjalan bersama rombongan, sedangkan yang disepakati adalah berjalan di depan rombongan.

Juru tulis itu menoleh kepada Tuan Putrinya setelah keberatan yang kedua.

“Betulkan keduanya,” kata Evangeline, tanpa memandang siapa pun. “Dan jangan membuat saya mengulang hal ini di perundingan berikutnya.”

Kalimat terakhir itu ditujukan kepada juru tulisnya sendiri, dan seluruh orang di luar lumbung mendengarnya, dan Liora mencatat bahwa teguran itu diberikan di depan pihak lawan, yang merupakan hal yang tidak pernah dilakukan oleh pemegang kekuasaan mana pun yang pernah ia dengar.

Pembacaan kedua berjalan tanpa keberatan.

Mereka menandatangani di luar, di bawah langit sore, dengan dua juru tulis yang menulis cepat dan satu salinan untuk masing-masing pihak. Seluruhnya berlangsung dua puluh menit. Ketika selesai, rombongan Caelrath naik ke kuda tanpa upacara, dan orang berjubah abu-abu itu masih memeluk kotak kayunya seperti sejak awal.

Ketika yang lain sudah di atas pelana, Lucan Ferrant menghampirinya dengan salinan kedua di tangan.

“Pemegang Keputusan. Satu hal di luar catatan.”

“Silakan.”

“Anda memperhatikan rekan saya yang membawa kotak.” Ia mengatakannya tanpa menoleh ke arah orang berjubah abu-abu itu. “Dua kali hari ini. Saya hanya ingin memastikan Anda tidak membuang waktu memikirkannya.”

“Apa isinya?”

“Tanah,” kata Lucan. “Dari tanah netral. Tuan Putri menyuruh mengambil contoh dari pusat lingkaran dan dari tepinya, dan rekan saya ditugasi menjaganya karena rekan saya tidak bisa berlari, sehingga tidak akan tergoda meninggalkan kotaknya.”

Itu jawaban yang lengkap, wajar, dan diberikan tanpa diminta.

Liora mengucapkan terima kasih dan menyimpan jawaban itu, dan kelak, ketika ia menyusun ulang seluruh urusan ini dari awal, ia menyadari bahwa pada hari itu ia telah menerima satu-satunya keterangan di seluruh perundingan itu yang tidak pernah ia periksa kebenarannya.

“Boleh saya menambahkan sesuatu?” kata Lucan.

“Silakan.”

“Tuan Putri jarang mengosongkan ruangan,” katanya. “Dalam seratus tahun saya bekerja untuk beliau, saya dapat menghitungnya dengan satu tangan. Saya tidak tahu apa yang dibicarakan di dalam lumbung tadi, dan saya tidak akan menanyakannya. Saya hanya menyarankan agar Anda tidak menyimpulkan terlalu banyak dari kenyataan bahwa beliau menolak menjelaskan apa pun. Beliau juga tidak pernah menjelaskan apa pun kepada saya.”

“Dan Anda tetap di sana.”

“Saya tetap di sana,” kata Lucan Ferrant, dan tersenyum dengan cara yang sopan, dan naik ke kudanya.

Liora berdiri memegang salinannya sampai mereka hilang di balik tanjakan.

Ia memberikan gulungan itu kepada orangnya, mengatakan bahwa ia akan menyusul, dan berjalan ke balik lumbung.

Di sana, di antara dinding papan dan tumpukan jerami basah, ia muntah sampai tidak ada apa pun lagi yang keluar.

Ia berpegangan pada papan dinding dengan kedua tangan dan muntah lagi, dan sesudah itu ia tetap di sana dengan kepala tertunduk dan napas yang tidak mau teratur, sampai bayangan lumbung itu sampai ke kakinya.

Ia berumur seratus delapan belas tahun. Ia sudah menguburkan ayahnya, ibunya, dan sembilan puluh tujuh orang kaumnya. Ia pernah berdiri selama enam jam di air banjir Vren dengan tangan mematahkan pintu untuk mengeluarkan satu keluarga.

Dan yang akhirnya membuatnya berlutut di tanah adalah satu kalimat yang sudah ia dengar seratus tahun yang lalu, diucapkan untuk kedua kalinya oleh orang yang sama dengan jeda yang sama persis.

Ia membasuh mulutnya dengan air dari kantongnya sendiri, dua kali, dan membuang sisanya ke tanah di balik jerami supaya tidak ada yang melihat bahwa kantongnya berkurang.

Lalu ia berdiri di sana satu menit lagi, bukan untuk memulihkan diri, melainkan untuk memastikan bahwa ia sudah selesai, karena berjalan keluar terlalu cepat berarti harus kembali lagi.

Satu-satunya hal yang ia pikirkan selama satu menit itu adalah bahwa kedua orang yang berdiri di luar pintu lumbung tadi, Lucan Ferrant dan juru tulis Caelrath, berdiri di sisi selatan, dan bahwa angin sore itu bertiup dari selatan ke utara.

Jadi tidak ada yang mencium apa pun.

Ia memeriksa hal itu lebih dulu sebelum ia mengizinkan dirinya sendiri sakit.

Ketika ia keluar dari balik lumbung, wajahnya sudah bersih dan punggungnya sudah tegak, dan tidak satu pun dari empat orangnya bertanya apa pun.

Dalam perjalanan pulang, Oren Vance menyusul di jalan setapak dan meminta laporan.

“Sepuluh orang, enam bulan, diperiksa di semua penyeberangan,” kata Liora. “Dan surat dari mereka yang menyatakan kita tidak terlibat, dibacakan terbuka, dua minggu.”

Oren berpikir sebentar.

“Itu tawaran yang baik,” katanya, dan terdengar jujur ketika mengatakannya. “Jauh lebih baik daripada yang saya duga akan Anda bawa pulang.”

“Ya.”

“Apa yang Anda berikan untuk itu?”

Liora terus berjalan beberapa langkah sebelum menjawab.

“Saya akan menuliskan laporannya untuk dewan malam ini,” katanya. “Seluruh pasalnya, dengan angkanya, supaya siapa pun boleh membacanya.”

“Bukan itu yang saya tanyakan.”

“Bukan.”

Oren berjalan di sampingnya selama tiga puluh langkah berikutnya tanpa mendesak, dan Liora mencatat bahwa ia tidak mendesak, dan mencatat pula bahwa ia sanggup mendesak kalau ia mau.

“Tidak ada yang bisa dituliskan di perjanjian,” katanya.
`
  },
  {
    id: 19,
    label: "Chapter 19",
    judul: "Kebaikan yang Salah Dibaca",
    waktu: "Hari kelima belas Musim Luruh, Tahun Perjanjian 109",
    tempat: "Dunhollow",
    sudut: "Ash kept by Liora",
    gambar: "dunhollow",
    sisi: "morrowyn",
    cuaca: "daun",
    musik: "dataran",
    latar: "api",
    teks: String.raw`
Dunhollow bangun sebelum matahari, dan selalu dengan urutan yang sama.

Pertama anjing-anjing, yang berisik tanpa alasan. Lalu perapian di rumah-rumah di sisi timur, karena sisi timur mendapat angin dan harus menyalakan api lebih dulu. Lalu bunyi ember di sumur tengah, lalu bunyi pintu lumbung kedua, lalu suara seseorang memanggil nama anaknya dengan nada yang berarti anak itu sudah dipanggil dua kali sebelumnya.

[[lokasi:sumur-tengah]]

Liora sudah mendengar urutan itu selama tujuh puluh satu tahun dan masih bangun di bunyi ember.

[[tokoh:liora]]

Pagi itu ia mengerjakan hal-hal yang menjadi pekerjaan sebenarnya dari memegang keputusan, dan tidak satu pun di antaranya berhubungan dengan vampir.

Ia mendengarkan dua bersaudara bertengkar soal pagar yang bergeser dua jengkal, berjalan sendiri ke pagar itu, melihat bahwa yang bergeser bukan pagar melainkan batu penanda karena tanahnya turun setelah banjir, dan memutuskan bahwa keduanya salah dan keduanya harus memperbaiki pagar itu bersama. Keduanya pulang sama-sama tidak puas, yang menurut pengalaman Liora adalah tanda keputusan yang benar.

Ia menghitung wol bersama tiga orang di gudang selatan. Angkanya kurang sebelas karung dari tahun lalu, dan sebelas karung itu adalah sebelas karung yang tidak pernah berangkat ke pasar selatan karena jembatan Vren bawah ditutup selama perundingan.

Di gudang selatan itu juga, seorang pemuda menunggunya sampai penghitungan selesai.

Umurnya dua puluh lima tahun, yang di Morrowyn berarti ia baru akan dianggap dewasa penuh sekitar dua puluh tahun lagi, dan ia meminta izin pergi ke selatan.

“Ke pasar?”

“Ke kotanya, Nyonya. Untuk tinggal.”

Liora meletakkan papan hitungannya.

“Di sana manusia semua.”

“Saya tahu.”

“Dan Anda tidak boleh berubah bentuk, tidak boleh sakit di depan tabib mereka, tidak boleh menua terlalu lambat di depan tetangga yang sama selama empat puluh tahun. Anda harus pindah setiap sepuluh tahun. Setiap kali pindah, Anda meninggalkan semua orang yang mengenal Anda.”

“Saya tahu itu juga.”

“Kalau begitu Anda tahu lebih banyak daripada tujuh orang terakhir yang pergi,” kata Liora. “Empat dari tujuh itu pulang dalam dua tahun.”

“Dan tiga tidak.”

Itu benar, dan Liora tidak membantahnya.

Ia memberikan izin itu, karena izin semacam itu memang diberikan, dan karena menahan orang di dataran ini tidak pernah berhasil untuk siapa pun. Lalu ia menuliskan nama pemuda itu di daftar yang ia simpan sendiri, daftar orang Morrowyn yang tinggal di luar, yang pada tahun itu berisi tiga puluh satu nama.

Dua puluh dua dari tiga puluh satu nama di daftar itu sudah ia coret, dan ia mencoret setiap nama dengan tanggalnya.

Ia naik ke atap rumah Maret dan mengganti enam sirap, karena rumah itu kehilangan satu-satunya orang yang biasa naik ke atapnya, dan karena tidak ada yang akan menyebut-nyebut hal itu apabila pemegang keputusan yang mengerjakannya sendiri.

Di bawah, ketika ia turun, ada seorang anak perempuan menunggu dengan tangan di belakang punggung.

Umurnya mungkin delapan tahun. Namanya Senna, dan ia cucu Ilsa Rennet, yang berarti ia cucu dari perempuan yang bertanya di lumbung bagaimana Liora bisa tahu bahwa Tuan Putri Caelrath pandai berbohong.

“Mau bertanya?” kata Liora.

Anak itu mengangguk.

“Tanyakan.”

“Vampir itu bau atau tidak?”

Liora duduk di bangku batu di samping pintu supaya tingginya tidak lebih dari tinggi anak itu.

“Tidak,” katanya. “Mereka tidak berbau apa-apa. Itu yang paling aneh dari mereka. Semua yang hidup punya bau. Mereka tidak.”

“Nenek bilang mereka bau darah.”

“Nenekmu belum pernah berdiri di dekat mereka.”

Senna berpikir sebentar.

“Mereka makan anak-anak?”

“Tidak.”

“Nenek bilang—”

“Nenekmu benar bahwa mereka berbahaya, dan keliru tentang caranya.” Liora meletakkan tangannya di lutut. “Mereka tidak makan anak-anak. Mereka minum darah dari cawan, di meja, dengan serbet di pangkuan, seperti orang minum sup. Yang berbahaya dari mereka bukan giginya. Yang berbahaya adalah mereka hidup sangat lama, jadi mereka sabar, dan orang yang sabar bisa menunggu sampai kita lelah.”

“Apa Anda pernah dekat sekali dengan satu?”

“Sembilan tahun.”

Mata anak itu membesar sedikit, dan Liora melihat bahwa bagian ini belum pernah diceritakan kepadanya, atau sudah diceritakan dengan cara yang membuatnya tidak percaya.

“Apa Anda takut?”

Liora menimbang pertanyaan itu jauh lebih serius daripada yang pantas diterima anak delapan tahun.

“Dua tahun pertama, setiap hari,” katanya. “Sesudah itu tidak lagi, dan itu kesalahan terbesar yang pernah saya buat.”

Senna tidak mengerti bagian terakhir, dan Liora tidak berusaha menjelaskannya. Anak itu pamit dan berlari ke arah sumur, dan di tengah jalan ia berhenti, berbalik, dan bertanya satu hal lagi dengan suara keras dari jarak dua puluh langkah.

“Vampir bisa baik, tidak?”

“Mereka bisa membuat sesuatu yang kelihatan seperti baik,” kata Liora.

Ia duduk di bangku batu itu beberapa saat setelah anak itu pergi.

Kalimat yang ia berikan kepada Senna adalah kalimat yang ia susun bertahun-tahun yang lalu, dan ia sudah mengucapkannya cukup sering sehingga tidak perlu lagi memikirkannya. Tetapi mengucapkannya di pagi yang tenang, dengan bunyi ember dan anjing dan palu dari atap rumah tetangga, selalu membawa serta sesuatu yang lain.

Roti, misalnya.

Ia berumur sepuluh tahun waktu itu, di tahun pertamanya, dan dapur istana mempunyai aturan bahwa sandera tidak mendapat jatah di luar dua kali makan yang sudah ditentukan. Selama sepuluh hari ia lapar dengan cara yang membuatnya tidak bisa tidur, dan pada malam kesebelas ia menemukan sepotong roti di ambang pintu kamarnya, dan sepotong lagi beberapa hari sesudahnya, dan begitu seterusnya, dua kali seminggu, selama hampir satu tahun.

Lama sekali ia tidak tahu siapa yang meletakkannya. Lalu pada suatu pagi, Evangeline melewatinya di lorong dan berkata tanpa berhenti berjalan, “Kalau kau menjatuhkan remah di karpet lagi, aku berhenti.”

Itu saja. Satu kalimat, tanpa menoleh, seperti orang yang menyebutkan harga.

Liora sudah memikirkan kalimat itu ribuan kali, dan sekarang ia tahu persis bagaimana membacanya.

Seseorang yang memberi makan anjing akan mengatakannya dengan cara itu persis. Bukan kemurahan hati. Pemeliharaan. Orang memelihara apa yang ia miliki, dan orang berhenti memelihara apa yang sudah tidak berguna, dan pada tahun kesembilan ia memang berhenti.

Lalu ada urusan dengan juru masak kedua.

Tahun kelima, dapur bawah, soal kendi yang pecah. Juru masak kedua itu laki-laki besar yang sudah bekerja di Vaernholm selama delapan puluh tahun, dan yang punya kebiasaan mengangkat tangan lebih dulu dan bertanya sesudahnya, dan pada hari itu tangannya sudah terangkat ketika pintu dapur terbuka.

Evangeline berdiri di ambang pintu dan tidak berkata apa-apa selama beberapa saat.

Lalu ia berkata, “Kalau kau merusaknya, kau yang mengganti.”

Juru masak itu menurunkan tangannya, dan tidak pernah mengangkatnya lagi terhadap Liora selama lima tahun berikutnya, dan Liora menghabiskan puluhan tahun mengira bahwa kalimat itu berarti sesuatu.

Sekarang ia tahu persis apa arti kalimat itu, dan artinya ada di kata merusak. Orang tidak mengatakan merusak tentang orang lain. Orang mengatakan merusak tentang kendi, tentang pintu, tentang pagar, tentang barang yang terdaftar di dalam rumah dan harus diganti apabila hilang.

Itu bukan perlindungan. Itu pemberitahuan kepada seorang pekerja mengenai status sebuah benda.

Begitu juga dengan membaca.

Evangeline mengajarinya membaca di ruangan penuh buku, dengan jari di bawah setiap kata supaya ia tidak kehilangan barisnya, selama dua musim dingin berturut-turut. Dulu Liora mengira itu hadiah. Sekarang ia tahu bahwa seorang pelayan yang bisa membaca jauh lebih berguna daripada pelayan yang tidak bisa, karena pelayan yang bisa membaca dapat disuruh mengambil berkas tanpa perlu dijelaskan berkasnya yang mana.

Lalu ada peta.

Musim dingin keenam, di ruang baca lantai dua, Evangeline menyuruhnya membawa empat gulungan ke atas dan kemudian menyuruhnya tinggal.

“Buka yang ketiga.”

Liora membukanya di atas meja. Itu peta Dataran Morrowyn, digambar oleh juru ukur Caelrath, dengan sungai dan punggung bukit dan tujuh puluh satu tanda kecil yang masing-masing berarti satu permukiman.

“Tunjukkan rumahmu.”

Ia mencari cukup lama, karena peta itu digambar dengan utara di bawah, dan karena tidak ada nama yang tertulis dalam bahasa yang ia kenal.

[[bukti:peta-utara-di-bawah]]

Ia menemukannya akhirnya, di lekukan di sebelah kiri atas, di tempat sungai bercabang dua.

“Di sini.”

“Berapa hari dari sini?”

“Sembilan hari, Tuan Putri. Dengan kuda.”

“Dan berjalan kaki?”

“Sebelas.”

“Kau sudah menghitungnya.”

“Sudah.”

Evangeline menggulung peta itu dan menyuruhnya turun, dan tidak pernah menyebut peta itu lagi.

Selama bertahun-tahun, Liora memperlakukan sore itu sebagai satu-satunya sore dalam sembilan tahun ketika ada orang di dalam rumah itu yang menanyakan di mana rumahnya.

Sekarang ia tahu dua hal tentang sore itu.

Yang pertama, pertanyaan itu bukan satu pertanyaan, melainkan dua, dan pertanyaan yang kedua adalah pertanyaan yang sebenarnya. Berapa hari dari sini. Berjalan kaki berapa. Kau sudah menghitungnya.

Orang yang menanyakan hal itu kepada seorang sandera sedang mengukur satu hal saja, yaitu seberapa dekat sandera itu dengan mencoba.

Yang kedua, dan ini yang paling lama ia pahami, adalah bahwa ia menjawab dengan jujur.

Ia menyebutkan angka yang benar, kedua-duanya, kepada orang yang sedang mengukur apakah ia berniat lari. Dan sesudah sore itu, tidak pernah sekali pun ada yang menambah penjagaan di lorong kamarnya.

Dulu ia mengira itu berarti dirinya dipercaya.

Sekarang ia mengerti bahwa penjagaan tidak perlu ditambah terhadap seseorang yang sudah menunjukkan bahwa ia menghitung jarak pulang tetapi tetap tinggal, karena orang semacam itu sudah menjaga dirinya sendiri dengan jauh lebih murah daripada dua pengawal.

[[gambar:perapian]]

Dan selimut kuda itu.

Musim dingin keempat, ketika ia demam dan mengira tidak ada yang tahu, Evangeline membuka pintunya tanpa mengetuk dan melemparkan selimut kuda dari gudang bawah ke atas ranjangnya. Wol kasar, berbau kandang, dengan tepi yang menggesek leher sampai merah.

Evangeline mengeluhkan bau selimut itu setiap kali melewati kamarnya selama enam tahun berikutnya. Satu kali Liora berkata bahwa tepinya kasar, dan Evangeline menjawab bahwa anjing tidak berhak memilih alasnya.

Sekarang pun ia masih bisa mendengar nada kalimat itu.

Selimut dari gudang. Bukan dari lemari kain, bukan dari sisa gudang atas, bukan satu pun dari empat puluh selimut wol halus yang disimpan di lantai dua untuk tamu. Selimut kuda, dari gudang bawah, untuk anak yang sudah dipanggil anjing sejak hari kesebelas.

Itu bukan kebaikan. Itu lelucon yang dibiarkan berjalan enam tahun.

Anak itu, di kejauhan, sudah sampai di sumur dan sedang bertengkar dengan dua anak lain soal urutan menimba.

Liora memperhatikannya sebentar dari bangku batu itu.

Delapan tahun. Umur yang sama dengan umur seseorang yang dulu duduk di kursi yang terlalu besar dan menyebutnya anjing di depan tiga puluh orang.

Itu bukan perbandingan yang adil terhadap anak di sumur itu, dan Liora tahu bahwa perbandingan tersebut tidak adil, dan ia tetap membuatnya.

Liora bangkit dari bangku batu itu dan pulang.

Sore harinya ia membakar sesuatu.

Ia tidak merencanakannya. Ia sedang mencari tali untuk mengikat sirap sisa, dan tali itu ada di peti kayu di sudut ruangan, dan untuk mengambilnya ia harus membuka peti itu untuk pertama kalinya dalam entah berapa tahun.

[[lokasi:rumah-liora]]

Di dalam peti itu ada empat benda.

Tali yang ia cari. Sabuk kulit ayahnya. Selembar kain panjang berwarna abu kebiruan dengan jahitan perak di ujungnya, yaitu selempang yang harus dipakai pengiring Tuan Putri Caelrath di dalam istana. Dan, di dasar, terlipat rapi, selimut kuda itu.

Ia mengeluarkan tali dan selempang, lalu menutup peti itu kembali.

Ia membawa selempang itu ke perapian dan memasukkannya ke dalam api.

Wol kebiruan itu terbakar lambat dan berbau menyengat, dan jahitan peraknya menghitam lebih dulu daripada kainnya, dan Liora berdiri di depan perapian sampai seluruhnya habis karena ia tidak mau ada yang menemukan sisa kain itu dan bertanya.

Ia tidak merasa lebih baik sesudahnya, dan ia juga tidak mengharapkan merasa lebih baik.

Sesudah selempang itu habis, ia mengerjakan pekerjaan sore seperti biasa.

Ia membawa sirap sisa ke gudang. Ia memeriksa tali jemuran di rumah Maret, yang talinya kendur dan sudah dua minggu tidak dikencangkan oleh siapa pun. Ia duduk sebentar dengan dua perempuan tua di bangku sumur dan mendengarkan keluhan mereka tentang harga garam, yang sudah sama selama empat tahun dan tetap dikeluhkan setiap bulan, dan yang keluhannya sebetulnya bukan tentang garam.

Menjelang petang, seseorang menanyakan bau terbakar dari cerobongnya pada siang hari bolong.

“Kain lama,” kata Liora.

“Bau wol.”

“Memang wol.”

“Wol yang masih bagus?”

“Wol yang tidak dipakai siapa-siapa,” katanya, dan orang itu mengangguk dengan wajah tidak puas, karena di Dunhollow membakar kain yang masih bisa dipakai adalah hal yang pantas dipertanyakan, dan karena orang itu tidak akan pernah mendapatkan jawaban yang lebih panjang.

Malam harinya ia memeriksa daftar jatah untuk musim dingin, dan mendapati bahwa jatah untuk rumah Rennet tertulis empat orang, padahal seharusnya lima.

Ia membetulkannya menjadi lima, dan empat hari kemudian ia harus membetulkannya kembali menjadi empat.

Malam itu Oren Vance datang membawa kabar bahwa surat dari Caelrath sudah dibacakan terbuka di Dewan Tinggi mereka, delapan hari lebih cepat daripada yang dijanjikan, dan bahwa isinya menyebutkan Dataran Morrowyn tidak terlibat dengan kalimat yang jauh lebih kuat daripada yang disepakati di lumbung.

[[tokoh:oren]]

“Saya akan berterus terang,” kata Oren di ambang pintu. “Saya tidak suka ini.”

“Anda tidak suka kita dibebaskan dari tuduhan?”

“Saya tidak suka orang memberi lebih dari yang dijanjikan tanpa diminta. Orang yang memberi lebih sedang menyiapkan permintaan.”

Liora memikirkan itu setelah Oren pergi.

Kesimpulannya sama dengan kesimpulan Oren, dan ia mencapainya dengan jalan yang sama sekali berbeda. Oren sampai di sana dari pengalaman menawar wol. Liora sampai di sana dari sembilan tahun hidup di dalam satu rumah dengan orang yang tidak pernah memberikan apa pun tanpa alasan, termasuk roti di ambang pintu, termasuk huruf-huruf di ruangan penuh buku, termasuk selimut dari gudang bawah.

Sebelum tidur ia mengerjakan satu hal lagi, dan hal itu bukan pekerjaan pemegang keputusan.

Ia mengambil kertas dan menuliskan daftarnya sendiri, tanpa niat menyimpannya.

[[kertas:catatan liora]]Roti di ambang pintu. Huruf-huruf di ruangan penuh buku. Kendi yang pecah di dapur bawah. Peta dengan utara di bawah. Selimut dari gudang bawah. Perapian yang menyala di lorong tanpa pipa pada musim dingin keempat.[[/kertas]] Dan satu hal lagi yang ia tulis paling akhir, yaitu bahwa dalam sembilan tahun tidak ada satu orang pun di rumah itu yang pernah memukul wajahnya, padahal punggung dan tangan dan tengkuk adalah urusan lain.

Tujuh baris.

[[bukti:daftar-tujuh-baris]]

Ia duduk memandanginya dan mengerjakan ketujuhnya satu per satu, dan ketujuhnya bisa dijelaskan dengan cara yang sama, yaitu bahwa orang memelihara apa yang ia miliki dan menjaga wajah barang yang mungkin harus ia tunjukkan kepada orang lain.

Penjelasan itu cukup untuk ketujuh baris tersebut.

Itulah yang membuat penjelasan itu sulit ditinggalkan. Penjelasan yang cocok dengan segalanya tidak pernah bisa dibuktikan salah oleh apa pun, dan Liora sudah cukup lama membaca pasal-pasal perjanjian untuk tahu bahwa kalimat yang tidak bisa dibuktikan salah oleh apa pun biasanya bukan kalimat yang paling benar, melainkan kalimat yang paling aman.

Ia tetap memakainya.

Ia membakar kertas itu sebelum pergi tidur, bersama kertas-kertas lain yang memang harus dibakar, supaya tidak ada yang menemukannya dan bertanya.

Ia memadamkan lampu dan berbaring.

Peti kayu itu ada di sudut ruangan, dua langkah dari tempat tidurnya, tertutup.

Ada dua benda di dalamnya sekarang. Ia sudah menghitungnya, dan ia tidak perlu menghitungnya lagi untuk tahu bahwa yang paling bawah masih ada di sana, terlipat rapi, dengan tepi kasar yang dulu menggesek lehernya sampai merah.

Ia tidak pernah bisa menjelaskan kepada dirinya sendiri mengapa benda itu ikut pulang bersamanya dalam perjalanan sembilan hari dengan punggung terbuka, dan mengapa ia tidak pernah membakarnya bersama selempang itu sore tadi.

Penjelasan yang paling sederhana adalah bahwa benda itu hangat, dan bahwa musim dingin di Morrowyn panjang, dan bahwa orang tidak membuang kain yang masih bisa dipakai.

Penjelasan kedua, yang tidak pernah ia ucapkan bahkan di dalam kepalanya sendiri, adalah bahwa benda itu satu-satunya barang di seluruh dunia yang pernah diberikan kepadanya oleh seseorang yang tidak pernah mengaku memberikannya.

Penjelasan pertama jauh lebih mudah dipakai.

Ia tidak pernah memakainya sekali pun, dan ia tetap menjahit ulang tepinya setiap kali benangnya lepas, dan sampai malam itu sudah lima kali.
`
  },
  {
    id: 20,
    label: "Chapter 20",
    judul: "Anak yang Menjadi Abu",
    waktu: "Malam kesembilan belas Musim Luruh, Tahun Perjanjian 109",
    tempat: "Petak Atas, Dunhollow",
    sudut: "Ash kept by Liora",
    gambar: "petak-atas",
    sisi: "morrowyn",
    cuaca: "abu",
    musik: "duka",
    latar: "malam",
    teks: String.raw`
Senna Rennet hilang pada hari kesembilan belas bulan itu, antara sore dan petang, di jarak yang lebih dekat ke rumahnya daripada jarak sumur ke lumbung.

Ilsa Rennet datang ke rumah Liora sendiri, tidak berlari, karena perempuan itu tidak pernah berlari seumur hidupnya.

[[tokoh:liora]]

“Cucu saya belum pulang,” katanya di ambang pintu. “Dia menggembala di petak atas. Kambingnya sudah pulang sendiri.”

Liora sudah berdiri sebelum kalimat kedua selesai.

Di Dunhollow, mencari anak hilang bukan pekerjaan yang perlu diatur. Orang keluar dari rumah masing-masing dengan lentera dan tongkat, menyebar menurut pembagian yang sudah mereka hafal sejak kecil, dan dalam waktu kurang dari seperempat jam ada enam puluh orang di lereng.

Delapan di antaranya berubah bentuk.

Itu bagian yang seharusnya menyelesaikan segalanya. Seekor serigala Morrowyn dewasa dapat menemukan seorang anak yang bersembunyi di bawah tumpukan jerami dari jarak empat ratus langkah, menembus hujan, menembus asap. Bau anak di petak gembalaan terbuka seharusnya sama jelasnya dengan jalan setapak di siang hari.

Liora berubah bersama mereka, dan di menit pertama setelah ia berubah, ia tahu ada sesuatu yang salah.

Jejak bau Senna naik dari rumahnya, menyeberangi pagar batu, berbelok ke petak atas, berjalan dua ratus langkah di sepanjang garis pagar.

Lalu berhenti.

Bukan melemah. Bukan tertutup air atau angin. Berhenti, di satu titik, sebagaimana tulisan berhenti di tepi kertas yang disobek.

Ia berdiri di titik itu cukup lama sehingga dua orang lain datang mendekat dan berdiri di sampingnya. Keduanya menurunkan kepala, mencium tanah, lalu mengangkat kepala, dan Liora melihat pada cara mereka mengangkat kepala bahwa mereka tidak mengerti apa yang sedang mereka hadapi.

Mereka mengerjakan titik itu selama dua jam.

Delapan serigala bekerja melingkar keluar dari tempat jejak itu berhenti, dengan jarak yang melebar setiap putaran, seperti orang Morrowyn mengerjakan lereng sejak sebelum ada perjanjian mana pun. Enam puluh orang dengan lentera mengerjakan petak demi petak di bawah mereka.

Di dalam bentuk serigala, dunia adalah lapisan.

Kambing di petak sebelah, tiga lapis dalam. Hujan dua hari lalu, satu lapis, hampir habis. Tangan orang dewasa di pagar batu, sore tadi, dua lapis. Besi lentera, minyak, dan enam puluh orang kaumnya sendiri yang masing-masing punya bau yang ia kenal sejak mereka lahir.

Dan di tengah semua itu, satu tempat yang tidak punya lapisan sama sekali.

Bukan bau yang asing. Bukan bau yang terhalang. Tempat yang tidak berbau apa-apa, seperti lubang yang digunting di tengah kain, dan Liora sudah pernah berdiri sekali di tempat yang seperti itu, di tanah netral, tiga bulan yang lalu.

Dua dari delapan serigala itu menolak masuk ke dalamnya.

Itu bukan pembangkangan. Tubuh mereka berhenti di tepi tempat itu dengan cara yang sama seperti kaki orang berhenti di tepi tebing yang tidak ia lihat sampai satu langkah sebelumnya.

Liora masuk, dan mengerjakan tempat itu sendirian sampai habis, dan tidak menemukan apa pun, karena memang tidak ada apa pun untuk ditemukan.

Mereka menemukan Senna delapan puluh langkah dari situ, di cekungan dangkal di balik pagar batu, menjelang tengah malam.

Pakaiannya utuh.

Itu yang dilihat orang pertama kali, dan itu yang membuat tiga orang dewasa berhenti di tempat dan tidak mau lebih dekat. Baju wol cokelat, rok tebal, dan sepatu kulit kecil yang masih terikat talinya dengan simpul ganda yang jelas dikerjakan oleh tangan orang dewasa pada pagi harinya.

[[bukti:sepatu-senna]]

Di dalam pakaian itu tidak ada anak.

Ada abu. Abu-abu muda, berbutir halus, mengisi baju dan rok sampai ke tepi kain, mempertahankan bentuk bahu dan punggung yang kecil sampai seseorang yang tidak tahu apa-apa menyentuh lengan bajunya dan bentuk itu melesak ke dalam.

Di sekeliling tubuh itu, rumput mati dalam lingkaran selebar dua lengan dan beberapa jari.

Liora kembali ke bentuk manusianya dan berjalan masuk ke dalam lingkaran itu sendirian.

Ia melakukan apa yang ia lakukan di tanah netral tiga bulan lalu, dengan urutan yang sama, karena urutan adalah satu-satunya benda yang tersisa untuk dipegang. Ia memeriksa tanah di sekitar kain. Ia memeriksa kerah. Ia memeriksa bagian dada, bagian yang paling dekat dengan jantung, di bawah lentera yang dipegangkan seseorang dengan tangan bergetar.

Kain itu kering sampai ke seratnya.

Tidak ada setetes pun.

“Mundur semua,” kata Liora. “Jangan ada yang menyentuh rumputnya.”

“Dia baru delapan tahun,” kata seseorang dari belakang.

“Saya tahu berapa umurnya. Mundur.”

Ilsa Rennet tidak mundur. Ia berjalan masuk ke dalam lingkaran rumput mati itu dan duduk di tanah di samping pakaian cucunya dan meletakkan satu tangan di atas sepatu kecil yang masih terikat talinya, dan tidak ada seorang pun di lereng itu yang berani menyuruhnya pergi, Liora termasuk.

Mereka membawa pulang pakaian itu dengan kain terpal, empat orang memegang keempat sudutnya, berjalan setengah jam menuruni lereng tanpa ada yang bicara.

Abu itu tidak boleh diguncang. Liora yang memberikan perintah itu, dan baru sesudahnya ia menyadari bahwa perintahnya berbunyi persis seperti perintah untuk membawa orang yang masih bisa terluka.

Seluruh Dunhollow tidak tidur malam itu.

Di rumah Rennet, orang datang dan pergi sampai subuh, dan Liora ada di sana selama tiga jam dari waktu itu.

Pakaian itu diletakkan di meja panjang di ruang depan, masih di atas terpal, tidak dibuka. Ilsa Rennet duduk di sisinya. Ayah dan ibu Senna, yang tinggal di Petak Bawah dan datang berlari sejauh dua ribu langkah, duduk di sisi yang lain dan tidak satu pun dari keduanya berbicara sepanjang malam itu.

Lewat tengah malam, ibu anak itu bertanya kepada Liora apakah anaknya merasakan sesuatu.

Itu pertanyaan yang tidak bisa dijawab oleh siapa pun di dunia ini.

“Jejak kakinya tidak berubah,” kata Liora. “Dari pagar batu sampai titik tempat baunya berhenti, langkahnya tetap sama jauhnya satu sama lain. Dia tidak berlari, dan dia tidak berhenti, dan dia tidak berbalik.”

“Jadi dia tidak tahu.”

“Dia tidak sempat tahu.”

Perempuan itu mengangguk, satu kali, dan Liora menyadari bahwa ia baru saja memberikan satu-satunya hal yang bisa ia berikan malam itu, dan bahwa hal itu kebetulan juga benar.

Ia tidak menambahkan bagian yang lain, yaitu bahwa jarak langkah yang tetap sama berarti anak itu berjalan menuju sesuatu yang tidak ia anggap sebagai bahaya, dan bahwa anak-anak Dunhollow dilatih sejak umur empat tahun untuk mengenali bahaya dari baunya.

Menjelang subuh, Oren Vance berdiri di pelataran rumah Liora bersama sembilan orang, dan Liora keluar menemui mereka karena ia tahu apa yang akan diminta dan tahu bahwa menundanya hanya akan memperburuk.

[[tokoh:oren]]

“Katakan,” kata Liora.

“Saya tidak datang untuk menuntut perang,” kata Oren.

Itu bukan kalimat yang ia siapkan untuk dijawab.

“Teruskan.”

“Saya datang untuk bertanya satu hal, dan saya ingin jawaban Anda di depan sembilan orang ini, bukan di dalam rumah.” Wajah Oren kelihatan lebih tua daripada kemarin. “Apakah anak itu mati dengan cara yang sama dengan cara vampir-vampir itu mati?”

“Ya.”

“Persis sama?”

“Persis sama. Pakaian utuh, abu di dalamnya, rumput mati dua lengan, dan tidak ada darah sama sekali. Saya sudah melihat yang di tanah netral dengan mata saya sendiri, dan saya baru saja melihat yang ini. Tidak ada satu pun perbedaan.”

Oren Vance diam sampai orang di belakangnya mulai gelisah.

“Kalau begitu saya keliru,” katanya akhirnya. “Selama empat bulan saya keliru di dewan, dan kemarin malam saya masih keliru.”

“Oren—”

“Jangan. Saya tidak sedang meminta Anda membuat saya merasa lebih baik.” Ia menggeleng pelan. “Saya menuntut kita menyerang sesuatu yang membunuh mereka juga. Kalau dewan menuruti saya empat bulan lalu, kita akan berperang melawan kaum yang sedang dibunuh oleh hal yang sama dengan yang membunuh anak itu, dan tidak satu pun dari kita yang akan mencari tahu apa hal itu sampai separuh kita habis.”

Salah seorang dari sembilan orang di belakangnya mulai menangis, pelan, tanpa menutupi wajahnya.

Liora melihat ke lereng, ke arah petak atas yang masih gelap.

Selama tiga bulan ia memegang satu kesimpulan dan merasa dirinya pintar karena memegangnya. Kesimpulan itu berbunyi bahwa ada sesuatu yang memburu vampir, dan bahwa karena sesuatu itu memburu vampir, kaumnya punya waktu, dan bahwa tugasnya adalah menjaga agar kaumnya tidak membuang waktu itu dengan perang.

Ia sudah menyampaikan kesimpulan itu di dewan. Ia sudah menyampaikannya kepada Oren di jalan setapak. Ia sudah menyampaikannya kepada seorang anak berumur delapan tahun yang duduk di bangku batu dan bertanya apakah vampir itu bau atau tidak.

[[gambar:dunhollow-malam]]

Dan kesimpulan itu salah di bagian yang paling penting.

Yang membunuh tidak sedang memihak siapa pun. Yang membunuh tidak membedakan antara kaum yang tidak bisa mati karena umur dan anak gembala berumur delapan tahun di petak atas. Yang membunuh mengambil hal yang sama dari keduanya, meninggalkan hal yang sama pada keduanya, dan sekarang sudah melakukannya di dua sisi Sungai Vren.

“Oren,” katanya. “Kumpulkan dewan nanti sore. Bukan di lumbung kedua, di lereng, supaya semua orang bisa datang dan bukan hanya kepala keluarga.”

“Apa yang akan Anda katakan kepada mereka?”

“Bahwa tidak ada pihak dalam urusan ini,” kata Liora. “Dan bahwa saya akan bekerja sama dengan Caelrath.”

Oren mengangkat wajahnya.

“Itu akan membunuh posisi Anda.”

“Mungkin.”

“Bukan mungkin. Separuh kaum masih menganggap Anda terlalu dekat dengan mereka, dan Anda akan berdiri di lereng dan membenarkan separuh kaum itu dengan mulut Anda sendiri.”

“Saya tahu.”

“Dan Anda tetap akan melakukannya?”

“Ilsa Rennet sedang duduk di lantai rumahnya dengan sepatu cucunya di pangkuannya,” kata Liora. “Kalau posisi saya adalah harga untuk membuat hal itu berhenti, saya tidak sedang membayar sesuatu yang mahal.”

Ia menulis suratnya sendiri pagi itu juga, dengan tangannya sendiri, tanpa juru tulis.

Ia menulis delapan kali. Tujuh yang pertama ia bakar.

Yang pertama terlalu panjang. Yang kedua berisi kalimat tentang anak itu yang membuatnya berhenti menulis selama seperempat jam. Yang ketiga sampai keenam adalah berbagai cara untuk mengatakan hal yang sama tanpa terdengar seperti orang yang meminta tolong, dan ia membakar keempatnya karena pada akhirnya ia memang sedang meminta tolong, dan berpura-pura sebaliknya hanya akan membuang waktu orang yang paling tidak sabar yang pernah ia kenal.

Yang ketujuh dimulai dengan kata “Eva”.

Ia membakar yang itu lebih cepat daripada yang lain, dan tidak memandangi apinya.

Yang kedelapan berbunyi begini.

[[kertas:surat liora haleth]]

*Kepada Tuan Putri Caelrath.*

*Kemarin malam, seorang anak kaum saya berumur delapan tahun mati di petak gembalaan empat ratus langkah dari rumahnya. Pakaiannya utuh. Abunya ada di dalam pakaian itu. Rumput mati dua lengan dan empat jari di sekeliling tubuhnya. Tidak ada setetes pun di kainnya, di tanahnya, atau di mana pun.*

*Jejak baunya berhenti di satu titik, delapan puluh langkah sebelum tempat ia ditemukan, dengan cara yang tidak pernah kami lihat sebelumnya.*

*Ini kematian pertama di kaum saya dengan cara itu. Saya tidak tahu apakah ini yang pertama di seluruh Dataran Morrowyn, dan saya sedang mencari tahu.*

*Yang Anda cari tidak memihak kaum Anda atau kaum saya.*

*Saya menawarkan hal-hal berikut. Lintas tanpa batas jumlah untuk orang Anda di seluruh wilayah saya selama urusan ini berlangsung. Dua saksi yang Anda minta dalam perundingan pertama, untuk Anda tanyai, dengan syarat saya hadir di ruangan yang sama. Seluruh catatan kematian kaum saya selama empat bulan terakhir, termasuk yang saya anggap bukan bagian dari ini.*

*Saya meminta dua hal. Pertama, seluruh daftar Anda, dengan tanggal dan tempat, bukan ringkasannya. Kedua, nama hal yang Anda cari, apabila Anda sudah memilikinya.*

*Saya tahu Anda sudah menghukum seseorang bulan lalu. Saya juga tahu orang mati lagi empat hari sesudahnya.*

*Tempat dan waktu terserah Anda. Saya akan datang ke mana pun, termasuk ke dalam tembok Anda.*

*Liora Haleth, pemegang keputusan Kaum Haleth.*

[[/kertas]]

Ia membaca ulang kalimat terakhir sebelum menyegelnya.

Seratus tahun lalu ia berjanji kepada dirinya sendiri di punggung kuda, dengan punggung terbuka dan sembilan hari perjalanan di depannya, bahwa ia tidak akan pernah melewati gerbang itu lagi selama ia hidup.

Ia menulis janji itu di kepalanya dengan sangat hati-hati waktu itu, seperti orang menandatangani sesuatu.

Ia membubuhkan segel di atas surat itu dan menyerahkannya kepada penunggang tercepat yang dimiliki Dunhollow.

[[bukti:surat-untuk-caelrath]]

“Berapa lama?” tanyanya.

“Empat hari, kalau penyeberangan di Vren bawah masih terbuka.”

“Buat tiga.”

Penunggang itu berangkat sebelum matahari naik sepenuhnya.

Dewan berkumpul di lereng pada sore harinya, dan yang datang bukan empat puluh satu kepala keluarga, melainkan hampir seluruh desa.

Liora berdiri di tanah yang lebih rendah daripada orang-orang yang mendengarkan. Itu disengaja. Ayahnya selalu berdiri di tempat yang lebih tinggi, dan ayahnya memang perlu, karena ayahnya menyampaikan hal-hal yang akan dilaksanakan. Liora hendak menyampaikan hal yang akan ditolak.

Ia menyampaikannya dalam tujuh kalimat, tanpa pengantar.

Bahwa yang membunuh Senna Rennet adalah hal yang sama dengan yang membunuh warga Caelrath. Bahwa ia sudah melihat keduanya dengan matanya sendiri dan tidak menemukan satu pun perbedaan. Bahwa hal itu tidak memihak kaum mana pun. Bahwa ia akan bekerja sama dengan Caelrath untuk mencarinya. Bahwa kerja sama itu berarti orang Caelrath akan berjalan di wilayah Morrowyn dan orang Morrowyn akan menyerahkan catatan kepada Caelrath. Bahwa ia tahu persis bagaimana keputusan itu akan terdengar apabila diucapkan oleh dirinya. Dan bahwa ia tetap mengambilnya.

Lereng itu diam kira-kira selama lima tarikan napas.

Lalu seorang laki-laki di barisan tengah, yang Liora kenal sejak laki-laki itu masih digendong, bertanya dengan suara yang jelas terdengar sampai ke belakang.

“Kalau yang mati kemarin malam cucu orang lain, bukan cucu Ilsa Rennet, apakah Anda tetap mengambil keputusan ini?”

“Iya.”

“Kalau yang mati anak Anda sendiri?”

“Saya tidak punya anak,” kata Liora. “Dan kalau punya, jawabannya tetap iya, dan Anda tidak akan memercayai saya, dan Anda berhak tidak memercayai saya.”

Seseorang di belakang berseru bahwa Dunhollow sudah pernah menyerahkan seorang anak kepada mereka, dan bahwa anak itu dikembalikan dengan punggung terbuka, dan bahwa sekarang orang yang sama hendak menyerahkan seluruh dataran.

Liora membiarkan seruan itu selesai.

“Benar,” katanya. “Saya anak itu. Saya berdiri di sini dengan bekas yang sama. Dan kalau ada satu orang di lereng ini yang punya alasan lebih baik daripada saya untuk tidak pernah melewati gerbang itu lagi, saya minta orang tersebut maju sekarang dan menyebutkan namanya.”

Tidak ada yang maju.

Itu bukan kemenangan, dan Liora tidak memperlakukannya sebagai kemenangan. Ia tahu persis apa yang terjadi di lereng itu. Mereka tidak menyetujuinya. Mereka hanya belum punya orang lain untuk menggantikannya, dan Oren Vance, yang pada sore itu sebenarnya bisa berdiri dan mengambil alih seluruh dataran dengan tiga kalimat, memilih berdiri diam di samping bangku Ilsa Rennet dan tidak mengatakan apa-apa sampai pertemuan itu bubar.

Liora tidak pernah melupakan bahwa ia berutang kepadanya untuk sore itu.

Menjelang petang mereka mengantar abu Senna Rennet ke lereng utara menurut adat Morrowyn, dan seluruh desa berdiri di sana, dan Ilsa Rennet tidak melepaskan sepatu kecil itu dari tangannya sepanjang upacara.

[[lokasi:lereng-utara]]

Menurut adat Morrowyn, abu orang mati dibawa ke lereng utara oleh keluarganya, dan apabila keluarganya tidak sanggup, oleh siapa pun yang mengajukan diri.

Ilsa Rennet sanggup.

Ia berjalan di depan, sendirian, membawa kendi tanah berisi apa yang bisa dikumpulkan dari dalam pakaian itu tanpa diguncang, dan tidak satu pun orang di Dunhollow mencoba membantunya membawakan kendi tersebut, karena menawarkan bantuan pada saat itu akan berarti mengatakan bahwa ia terlalu lemah, dan tidak ada orang yang cukup berani untuk mengatakan hal itu kepadanya.

Pakaian Senna sendiri tidak ikut dibakar.

Liora yang memutuskan itu, atas permintaan Ilsa Rennet, dan keputusan itu melanggar adat di satu bagian kecil, dan tidak ada yang mempersoalkannya.

Liora berdiri di barisan paling belakang, karena pemegang keputusan berdiri di belakang pada pemakaman, supaya seluruh kaum lewat di depannya dan ia melihat wajah mereka satu per satu.

Enam puluh empat wajah.

Ia menghitungnya tanpa bermaksud menghitungnya, dan baru menyadari bahwa ia sedang menghitung ketika sudah sampai di angka empat puluh, dan kesadaran itu membuatnya berdiri sangat diam sampai upacara selesai.

Ia tahu persis dari siapa ia mempelajari kebiasaan itu.
`
  },
  {
    id: 21,
    label: "Chapter 21",
    judul: "Jejak yang Mengarah Pulang",
    waktu: "Malam kedua puluh dua sampai hari kedua puluh delapan Musim Luruh, Tahun Perjanjian 109",
    tempat: "Petak Atas dan rumah Liora, Dunhollow",
    sudut: "Ash kept by Liora",
    gambar: "batu-pipih",
    sisi: "morrowyn",
    cuaca: "abu",
    musik: "ancaman",
    latar: "malam",
    teks: String.raw`
Tiga malam setelah pemakaman, Liora kembali ke petak atas sendirian.

[[tokoh:liora]]

Ia tidak memberitahu siapa pun. Pemegang keputusan tidak berjalan sendirian ke tempat orang mati pada tengah malam, dan apabila ada yang melihatnya, akan ada yang bertanya, dan ia belum punya jawaban yang mau ia berikan.

Lingkaran rumput mati itu masih di sana. Dalam tiga hari, tepinya tidak melebar sejengkal pun, dan bagian dalamnya tidak menumbuhkan apa pun.

Ia berubah bentuk di balik pagar batu dan mulai bekerja.

Cara mencari dengan penciuman bukan seperti yang dibayangkan orang yang tidak bisa melakukannya. Bau tidak menunjuk arah. Bau menumpuk, berlapis-lapis, dengan umur yang berbeda-beda, dan yang dikerjakan seekor serigala Morrowyn bukan mengikuti satu garis melainkan menyingkirkan lapisan-lapisan yang sudah ia kenal sampai yang tersisa hanya lapisan yang tidak ia kenal.

Malam itu ia menyingkirkan banyak sekali lapisan.

Enam puluh empat orang kaumnya, karena seluruh desa pernah berdiri di lereng itu. Dua belas ekor kambing. Terpal. Minyak lentera. Darah tikus di bawah pagar dari dua minggu yang lalu. Ilsa Rennet, yang baunya ada di mana-mana dalam lingkaran itu dan yang paling sulit ia singkirkan karena setiap kali ia menyingkirkannya, tangannya sendiri mengingat lagi bentuk sepatu kecil berikat ganda itu.

Ia bekerja memutar, dalam lingkaran-lingkaran yang makin lebar, dengan jarak selangkah tiap putaran.

[[lokasi:batu-pipih]]

Pada putaran kedua puluh sembilan, tiga puluh langkah dari pusat, di atas batu pipih yang menonjol dari rumput setinggi lutut, ia berhenti.

Ada sesuatu di sana yang tidak termasuk ke mana pun.

Baunya tipis dan tajam, mineral, agak pahit di belakang hidung, dan sama sekali tidak ada hubungannya dengan padang gembalaan, dengan ternak, dengan orang Morrowyn, atau dengan apa pun yang pernah berada di lereng itu sepanjang tujuh puluh satu tahun terakhir.

Liora kembali ke bentuk manusianya di samping batu itu dan duduk di tanah dengan lutut di rumput basah, karena kakinya tidak lagi bisa diandalkan selama beberapa saat.

Ia mengenali bau itu.

Ia mengenalinya dengan jenis pengenalan yang tidak melewati kepala sama sekali, jenis yang langsung sampai di tangan, dan tangannya pada saat itu mengingat gerakan memutar di atas permukaan logam, delapan jam sehari, selama musim dingin ketiganya di Vaernholm, ketika kepala pelayan menghukumnya dengan pekerjaan dapur karena hal yang bahkan tidak ia lakukan.

Kapur gosok.

Bubuk abu-abu kehijauan untuk menggosok perak, digali dari satu tambang di punggung bukit di belakang Vaernholm, dan diayak tiga kali sebelum dipakai karena butiran kasar akan menggores pinggan.

Ia pernah menggosok seratus delapan puluh enam keping perak dengan benda itu dalam satu musim dingin. Ia menghitungnya waktu itu, karena menghitung adalah satu-satunya hiburan yang tersedia, dan karena ia sedang belajar menghitung dari seseorang yang menghitung segalanya.

Tangannya pecah-pecah selama berminggu-minggu. Baunya tidak mau hilang dari kuku selama berbulan-bulan. Dan sembilan puluh sembilan tahun kemudian, di lereng di Dunhollow, di atas batu pipih tiga puluh langkah dari tempat seorang anak berumur delapan tahun menjadi abu di dalam pakaiannya, bau yang sama ada di sana dalam jumlah yang mungkin tidak lebih besar daripada sejumput.

Ia duduk di tanah itu cukup lama sampai embun mulai turun ke punggung tangannya.

Ada satu hal yang harus ia kerjakan lebih dulu, dan hal itu adalah memastikan bahwa ia tidak sedang mengarang. Maka ia berdiri, berjalan tiga puluh langkah menjauh, berbalik, dan kembali ke batu itu dari arah yang berbeda, dengan hidung yang sudah ia bersihkan dengan udara dingin selama dua ratus langkah.

Baunya masih di sana, di tempat yang sama, dengan ketajaman yang sama.

Liora menyalakan lentera kecilnya dan memeriksa permukaan batu itu dengan sangat dekat.

Ada sedikit sekali. Mungkin empat atau lima butir, menempel di cekungan dangkal di permukaan batu, dengan warna abu-abu yang sedikit lebih hijau daripada batunya sendiri. Orang biasa tidak akan pernah menemukannya. Anjing tidak akan menemukannya. Delapan orang kaumnya yang berubah bentuk malam itu berdiri di jarak sepuluh langkah dari batu itu dan tidak satu pun dari mereka pernah mencium kapur gosok Vaernholm seumur hidup mereka, jadi bagi mereka benda itu hanyalah satu lapisan lagi di antara lapisan-lapisan lain yang tidak berarti apa-apa.

Ia mengeluarkan saputangannya, membasahi ujungnya dengan ludah, dan mengangkat butiran-butiran itu satu per satu dengan ujung kain, dan membungkusnya, dan menyimpannya di dalam sakunya.

Lalu ia duduk di samping batu itu sampai menjelang subuh, dan selama berjam-jam itu ia mengerjakan satu-satunya pekerjaan yang tersisa, yaitu berpikir.

[[bukti:kapur-gosok]]

Pertama, hal-hal yang ia ketahui.

Kapur gosok itu digali dari satu tempat saja. Ia tahu itu karena ia pernah mendengar kepala pelayan memarahi seseorang yang memecahkan satu guci kapur, dan isi omelan itu adalah bahwa kiriman berikutnya baru datang enam minggu lagi dari tambang punggung bukit, dan bahwa tidak ada yang bisa membelinya di pasar mana pun karena seluruh hasil tambang itu masuk ke istana.

Seluruh hasil tambang itu masuk ke istana.

Kedua, hal-hal yang mungkin.

Dalam seratus tahun, aturan bisa berubah. Tambang bisa dijual. Kapur itu mungkin sekarang beredar di tiga puluh pasar dari Hollen sampai pesisir, dan mungkin ada pedagang kain yang memakainya untuk menggosok gesper, dan mungkin pedagang kain itu berjalan melewati lereng di Dunhollow pada suatu sore dan duduk di atas batu pipih untuk melepas lelah.

Ia menimbang kemungkinan itu dengan jujur, dan memberinya bobot sebesar yang pantas, dan bobot itu kecil.

Ketiga, hal yang sebenarnya menjadi persoalan.

Seseorang dari Vaernholm berada di lereng itu.

Bukan di tanah netral, bukan di perbatasan, bukan di penyeberangan yang sudah disepakati dengan sepuluh orang dan pisau pendek. Di lereng di atas Dunhollow, tiga puluh langkah dari tempat Senna Rennet berdiri pada sore terakhir hidupnya.

Dan surat Liora sudah berangkat empat hari yang lalu, dengan tangannya sendiri, menawarkan lintas tanpa batas jumlah ke seluruh wilayahnya.

Ia tertawa satu kali di lereng itu, pendek dan tidak menyenangkan, pada diri sendiri.

Paginya ia pergi ke rumah Ilsa Rennet.

Rumah itu penuh orang, sebagaimana rumah orang yang kehilangan selalu penuh orang selama dua minggu pertama dan kosong sesudahnya. Dua perempuan sedang memasak di dapur belakang untuk keluarga yang tidak sedang lapar. Seseorang sudah memperbaiki engsel pintu depan tanpa diminta.

Ilsa Rennet duduk di kursi yang sama dengan kursi tempat ia duduk pada malam ketika ia datang mengatakan bahwa cucunya belum pulang.

“Saya akan pergi ke Vaernholm,” kata Liora.

“Saya dengar.”

“Saya ingin Anda mendengarnya dari saya, bukan dari orang di sumur.”

Ilsa Rennet mengangguk sekali, pelan, dan selama beberapa saat tidak mengatakan apa-apa lagi. Di pangkuannya ada sepatu kulit kecil yang talinya masih terikat dengan simpul ganda.

“Di lumbung dulu saya bertanya kepada Anda bagaimana Anda bisa tahu dia pandai berbohong,” katanya akhirnya.

“Saya ingat.”

“Saya tidak menarik pertanyaan itu.”

“Saya tidak meminta Anda menariknya.”

“Baik.” Perempuan itu memandang ke arah pintu, ke arah lereng yang tidak kelihatan dari dalam rumah. “Cucu saya bertanya kepada Anda apakah vampir bisa baik.”

“Iya.”

“Dia menceritakannya kepada saya sore itu juga. Dia bilang Anda menjawab bahwa mereka bisa membuat sesuatu yang kelihatan seperti baik.” Ilsa Rennet mengangkat wajahnya. “Saya ingin Anda ingat jawaban Anda sendiri selama Anda berada di dalam tembok itu.”

“Saya akan mengingatnya.”

“Dan satu hal lagi.” Suaranya tidak berubah sama sekali. “Kalau Anda menemukan siapa yang melakukannya, saya tidak mau diberi tahu lebih dulu. Saya mau mendengarnya bersama seluruh desa, di lereng, seperti yang lain. Saya tidak mau diberi apa pun lebih dulu karena cucu saya mati duluan.”

Liora keluar dari rumah itu dan berdiri di pelataran beberapa saat sebelum berjalan pulang.

Penunggang itu pulang dua hari kemudian dengan jawaban.

Jawaban itu pendek, ditulis dengan tangan yang Liora kenali dari sembilan tahun melihat daftar belanja dapur dikoreksi di pinggirnya.

[[kertas:surat evangeline mahkota]]

*Empat belas hari dari sekarang. Vaernholm, bukan perbatasan, karena yang perlu Anda lihat tidak bisa dipindahkan. Bawa dua orang. Perjanjian Vren pasal keenam berlaku untuk Anda sepanjang Anda berada di dalam tembok, dan saya menuliskannya di sini supaya Anda bisa menunjukkan kertas ini kepada dewan Anda.*

*Daftar yang Anda minta ada bersama surat ini. Tiga puluh satu nama sekarang.*

*Saya belum punya nama untuk hal yang kita cari. Siapa pun yang mengatakan sudah punya, sedang berbohong kepada Anda.*

[[/kertas]]

[[bukti:balasan-caelrath]]

Tidak ada kalimat tentang anak itu.

Liora membaca ulang surat itu tiga kali untuk memastikan, dan memang tidak ada. Tidak ada belasungkawa, tidak ada kalimat kosong, tidak ada apa pun.

Ia tidak tahu apa yang ia harapkan, dan ia tidak tahu mengapa ketiadaan itu terasa seperti sesuatu yang dicabut, padahal ia sendiri yang akan paling membenci kalimat belasungkawa dari mulut itu.

Daftar itu ia baca lebih dulu, dari atas sampai bawah, dua kali.

Tiga puluh satu nama. Tanggal di kolom kiri, tempat di kolom kanan, dan di kolom paling kanan ada satu huruf yang berganti-ganti antara empat huruf yang berbeda, dan Liora memerlukan waktu seperempat jam untuk mengerti bahwa huruf-huruf itu menandakan siapa yang melaporkan kematian itu ke Vaernholm.

[[gambar:surat]]

Sebelas nama berasal dari Hollen dan desa-desa di sekitarnya.

Yang kedua belas, ketiga belas, dan keempat belas terjadi sesudah pemegang wilayah Hollen dihukum mati.

Ia mencatat satu hal lagi yang tidak disebutkan di mana pun dalam surat itu. Dari tiga puluh satu nama, dua puluh delapan berada dalam jarak kurang dari satu hari perjalanan dari sebuah jalan utama, dan ketiga sisanya berada di tempat yang bahkan tidak dilewati jalan setapak.

Orang yang membunuh di dekat jalan utama sedang bepergian.

Ia menuliskan kesimpulan itu di balik daftar tersebut dengan pensil tukang kayu, karena tintanya sudah habis untuk delapan surat, dan kemudian menghapusnya dengan ujung jari sampai tidak terbaca lagi.

Malam itu ia duduk di meja dengan tiga benda di depannya.

Surat dari Vaernholm. Daftar tiga puluh satu nama dengan tanggal dan tempat. Dan saputangan terlipat dengan lima butir kapur gosok di dalamnya.

Pertanyaannya sederhana, dan ia sudah tahu jawabannya sebelum mulai menimbang, dan ia tetap menimbangnya sampai lampu hampir habis karena ia ingin jawaban itu datang dari pertimbangan dan bukan dari perutnya.

Apabila ia menyerahkan kapur itu di Vaernholm, ia menyerahkannya kepada satu orang.

Satu orang yang memerintah tempat asal benda itu. Satu orang yang menghukum mati seorang pemegang wilayah atas bukti yang jauh lebih tipis daripada lima butir kapur, dan yang tidur nyenyak sesudahnya, karena Liora sudah cukup mengenal wajah itu untuk tahu bahwa wajah itu tidur nyenyak sesudahnya. Satu orang yang, apabila ternyata ada hubungannya dengan ini, akan mendapat kesempatan untuk menghilangkan satu-satunya benda yang menghubungkan istananya dengan lereng di Dunhollow, dan akan mendapatkannya dari tangan Liora sendiri, di dalam temboknya sendiri, dengan dua orang pengiring sebagai satu-satunya saksi.

Ia memikirkan juga kemungkinan yang lain, dan memikirkannya dengan sungguh-sungguh.

Bahwa benda itu sampai ke sana lewat orang lain. Bahwa ada dua puluh, lima puluh, seratus orang di Vaernholm yang bisa mengambil segenggam kapur gosok dari gudang dapur tanpa ada yang mencatat. Bahwa menyembunyikan bukti dari satu-satunya pihak yang sedang mengerjakan persoalan yang sama adalah cara paling cepat untuk membuat keduanya gagal.

Semua itu benar.

Dan tetap saja, pada akhirnya, yang menentukan adalah satu kalimat yang pernah diucapkan kepadanya di dalam lumbung di tepi Vren, dengan nada yang sudah disusun dua hari sebelumnya.

Saya menyusun kalimat yang paling cepat menyelesaikan urusan dan saya membacakannya.

Orang yang mengatakan hal seperti itu tentang dirinya sendiri sudah memberi tahu kita cara ia bekerja, dan hanya orang bodoh yang kemudian menyerahkan kepadanya satu-satunya benda yang bisa menyulitkannya.

Liora melipat saputangan itu sekali lagi, dengan hati-hati, supaya tidak ada butiran yang jatuh.

Ia menimbang satu kemungkinan terakhir sebelum memutuskan, dan kemungkinan itu adalah menyerahkan kapur tersebut kepada Lucan Ferrant dan bukan kepada Tuan Putrinya.

Ia membuangnya dalam waktu kurang dari semenit.

Orang yang berdiri selangkah di belakang sisi kiri seseorang selama seratus tahun tidak menyimpan apa pun dari orang itu, dan setiap benda yang diserahkan kepadanya akan sampai di meja yang sama pada malam yang sama.

Ia berdiri, membuka peti kayu di sudut ruangan, dan meletakkan bungkusan itu di dalamnya.

Ia tidak menyingkirkan apa pun untuk memberinya tempat. Ia meletakkannya begitu saja di atas kain terlipat yang ada di dasar peti, dan menutup tutupnya, dan duduk kembali di mejanya untuk menulis balasan yang hanya berisi tiga baris, menyatakan bahwa ia menerima tempat dan waktu itu dan akan datang dengan dua orang.

Ia tidak menulis sepatah kata pun tentang kapur gosok.

Empat hari kemudian ia berangkat ke Vaernholm, karena perjalanannya sembilan hari dan ia tidak mau sampai di gerbang itu dalam keadaan tergesa, dan Oren Vance berdiri di jalan setapak untuk melepasnya, dan menyerahkan sesuatu kepadanya tanpa penjelasan.

[[tokoh:oren]]

Sebelum itu, Oren berdiri di jalan setapak tersebut selama beberapa saat tanpa mengatakan apa-apa.

“Saya akan menjaga dewan,” katanya akhirnya. “Sampai urusan Anda di sana selesai. Saya tidak janji lebih dari itu.”

“Itu cukup.”

“Dan kalau Anda tidak pulang pada waktunya, saya akan datang menjemput Anda dengan seratus orang, dan saya tidak akan menunggu izin dewan untuk itu.”

“Itu akan membunuh seratus orang.”

“Iya,” kata Oren. “Makanya pulang.”

Ia mengeluarkan sesuatu dari balik ikat pinggangnya dan menyerahkannya tanpa penjelasan.

Itu pisau pendek, pisau wol tua, dengan gagang yang sudah diperbaiki dua kali.

“Itu bukan untuk melawan mereka,” kata Oren. “Tidak ada gunanya melawan mereka dengan itu.”

“Lalu untuk apa?”

“Supaya ada sesuatu dari sini di dalam saku Anda,” katanya. “Selama sembilan hari perjalanan ke sana.”

Liora memasukkannya ke saku kiri, di mana ia tidak akan bersentuhan dengan apa pun yang lain, dan berangkat.

Perjalanan sembilan hari itu ia kerjakan dengan cara yang sama seperti ia mengerjakan perjalanan seratus tahun yang lalu, yaitu dengan menghafal.

Waktu itu ia menghafal jalan pulang. Kali ini ia menghafal jalan masuk.

Hari pertama sampai ketiga, Dataran Morrowyn, tanah yang ia kenal sampai ke nama setiap cekungan. Hari keempat, penyeberangan Vren bawah, yang airnya memang naik dan yang penjaganya sudah menerima kabar dari seberang bahwa rombongan tiga orang akan lewat. Hari kelima dan keenam, jalan sungai, dengan dua desa manusia yang penduduknya menatap kuda mereka lebih lama daripada menatap mereka.

Pada hari ketujuh, tanahnya berubah.

Bukan pemandangannya. Baunya. Di sepanjang hari ketujuh, bau ternak berkurang, lalu bau kayu bakar berkurang, dan menjelang sore satu-satunya yang tersisa adalah tanah, batu, dan air, dan sesekali bau manis dan tipis itu, yang datang dari arah mana pun angin datang dan tidak pernah bisa dilacak ke satu titik.

Kedua orangnya mulai tidur bergiliran pada malam ketujuh, tanpa diperintah.

Pada hari kedelapan mereka melewati sebuah desa manusia yang seluruh penduduknya berada di pekarangan masing-masing dan tidak satu pun dari mereka bekerja. Tidak ada yang menyapa. Seorang perempuan menarik anaknya masuk ketika mereka lewat, dan menutup pintunya, dan tidak membukanya lagi selama rombongan itu masih kelihatan di jalan.

“Mereka tahu apa yang ada di balik bukit itu?” tanya salah satu orangnya.

“Tidak,” kata Liora.

“Lalu kenapa begitu?”

“Karena mereka membayar pajak kepada seseorang yang tidak pernah mereka lihat, dan karena setiap beberapa tahun ada orang dari desa ini yang pergi bekerja ke balik bukit itu dan tidak pulang, dan karena tidak ada seorang pun yang pernah menerangkan kepada mereka mengapa.”

Ia tidak menambahkan bagian yang sebenarnya, yaitu bahwa ia pernah menjadi salah satu nama di dalam daftar seperti itu, dan bahwa di desa ini mungkin masih ada cucu dari orang yang dulu menatap kudanya dengan cara yang sama ketika ia lewat pada arah sebaliknya, sembilan hari setelah aula itu.

Pada hari kesembilan, pada tanjakan terakhir, Vaernholm kelihatan.

Liora menghentikan kudanya satu kali di sana, selama kira-kira sepuluh tarikan napas, dan tidak ada satu pun dari kedua orangnya yang bertanya mengapa.

Lalu ia menurunkan tangannya dari pelana, dan mereka turun ke lembah.
`
  },
  {
    id: 22,
    label: "Chapter 22",
    judul: "Kesepakatan Dua Musuh",
    waktu: "Sore hari ketiga puluh delapan Musim Luruh, Tahun Perjanjian 109",
    tempat: "Istana Vaernholm",
    sudut: "Ash kept by Liora",
    gambar: "gerbang-senja",
    sisi: "vaernholm",
    cuaca: "daun",
    musik: "istana",
    latar: "angin",
    teks: String.raw`
Gerbang Vaernholm tidak berubah sama sekali, dan itu hal pertama yang membuat Liora marah.

[[tokoh:liora]]

Ia sudah menyiapkan dirinya untuk banyak hal. Ia tidak menyiapkan dirinya untuk menemukan bahwa besi di daun gerbang itu masih berkarat di tempat yang sama persis, di sudut kanan bawah, setinggi lutut orang dewasa, tempat yang dulu selalu ia lihat setiap kali ia menunduk ketika rombongan Tuan Putri keluar.

[[tokoh:evangeline]]

Seratus tahun. Dan mereka bahkan tidak mengecat gerbangnya.

Mereka masuk pada sore hari, bertiga, dengan kuda yang dituntun karena menurut adat Caelrath tidak ada yang berkuda di pelataran dalam kecuali keluarga penguasa. Liora membiarkan dirinya memperhatikan satu hal pada satu waktu, karena memperhatikan segalanya sekaligus akan membuatnya berhenti berjalan.

Pelataran dalam. Tiga puluh dua langkah dari gerbang ke tangga aula, dan ia tahu angkanya tanpa menghitung lagi.

Dua orangnya berjalan di belakangnya, rapat, dengan wajah yang sudah mereka latih sepanjang sembilan hari perjalanan.

Evangeline menunggu di kepala tangga, dengan Lucan selangkah di belakang sisi kirinya, dan tidak turun satu anak tangga pun untuk menyambut.

[[tokoh:lucan]]

“Pemegang Keputusan,” katanya.

“Tuan Putri.”

“Anda terlambat setengah hari.”

“Penyeberangan di Vren bawah tutup karena air naik.”

“Saya tahu. Saya yang mengirim kabar supaya dibuka lagi untuk Anda.” Evangeline berbalik tanpa menunggu tanggapan. “Ikut. Hari sudah sore dan ada tiga tempat yang harus Anda lihat sebelum gelap.”

Ia menghitung di sepanjang tiga puluh dua langkah itu.

Delapan pelayan di pelataran, berhenti bekerja dan tidak memandang. Enam pengawal di tangga. Dua anak laki-laki pengangkat ember di dekat pompa, yang keduanya memandang terang-terangan karena belum cukup umur untuk tahu bahwa memandang itu berbahaya. Liora tidak memandang pompanya.

Dan di lantai dua sayap selatan, di jendela ketiga dari ujung, ada tirai yang bergerak dan tidak ada angin.

Bau tempat itu sama persis.

Hal itu tidak bisa ia siapkan sebelumnya. Batu basah di sisi utara pelataran, tempat matahari tidak pernah sampai. Minyak lampu. Kapur gosok dari arah dapur, tipis, di bawah segalanya. Dan di atas semuanya, bau manis dan tipis yang tidak berasal dari satu titik mana pun dan yang selama sembilan tahun pernah menjadi bau rumahnya.

Tubuhnya mengenali seluruh susunan itu sebelum kepalanya sempat memutuskan apa pun, dan pada langkah kedua puluh satu, tanpa ia perintahkan, bahunya turun sedikit dan kepalanya menunduk tiga jari.

Ia menyadarinya pada langkah kedua puluh dua, dan menegakkan punggungnya kembali, dan sisa sepuluh langkah itu ia kerjakan dengan punggung yang terlalu tegak untuk terlihat wajar.

Evangeline memperhatikan seluruh tiga puluh dua langkah itu dari kepala tangga, dan tidak mengatakan apa-apa tentangnya, baik pada hari itu maupun pada hari mana pun sesudahnya.

Tempat pertama adalah aula jamuan.

Meja panjang itu masih di sana, dan di dua tempat di permukaannya ada lingkaran kayu yang pucat, selebar dua telapak tangan, dengan tepi yang tidak tajam dan tidak kabur.

“Kami sudah mencoba menggantinya,” kata Evangeline. “Dua tukang kayu memotong bagian itu dan memasang kayu baru. Dalam sembilan hari, kayu baru itu ikut memucat dalam ukuran yang sama persis. Jadi kami berhenti mencoba, dan itu sebabnya saya menyuruh Anda datang ke sini dan bukan sebaliknya.”

Liora mendekat ke meja itu dan membungkuk sampai wajahnya hampir menyentuh permukaan kayu.

Tidak ada apa-apa.

Bukan tidak ada bau asing. Tidak ada bau sama sekali. Kayu meja yang sudah dipakai ratusan tahun, yang seharusnya penuh lapisan lilin dan anggur dan tangan, menjadi kosong seluruhnya di dalam lingkaran itu, dan kekosongan itu berhenti di tepi lingkaran dengan ketegasan yang tidak dimiliki apa pun di alam.

“Nah,” kata Evangeline, yang jelas sedang memperhatikan wajahnya. “Apa yang Anda dapat?”

“Tidak ada.”

“Itu jawaban yang tidak berguna.”

“Itu jawaban yang tepat, dan Anda akan mengerti mengapa kalau Anda berhenti bicara selama sepuluh detik.” Liora berdiri tegak. “Di lereng tempat anak kaum saya mati, jejak baunya berhenti di satu titik delapan puluh langkah sebelum tempat ia ditemukan. Bukan melemah. Berhenti. Di sini sama. Di dalam lingkaran ini tidak ada apa-apa, dan di luarnya ada segalanya, dan batas di antara keduanya setajam garis yang ditarik penggaris.”

Lucan mengangkat kepalanya dari berkasnya.

“Jadi benda itu tidak meninggalkan bau,” katanya. “Benda itu mengambil bau.”

“Benda itu mengambil semuanya,” kata Liora. “Darah, tulang, bau. Yang tersisa hanya yang tidak pernah hidup. Kain. Kayu. Batu.”

Ruangan itu diam beberapa saat.

“Tempat kedua,” kata Evangeline.

Tempat kedua ada di bawah, di gudang samping dapur lama, tempat seorang pelayan manusia bernama Hesper mati enam minggu yang lalu, dan Liora mengetahui dua hal di sana dalam waktu kurang dari semenit.

Pertama, lantai batu di gudang itu memucat dalam lingkaran yang sama, dan lumut di celah-celah nat berhenti tumbuh dalam batas yang sama.

Kedua, manusia juga mati dengan cara itu.

Ia berbalik dan menatap Evangeline, dan Evangeline membalas tatapannya tanpa berkedip.

“Anda tidak menulis itu di surat Anda,” kata Liora.

“Tidak.”

“Tiga puluh satu nama di daftar Anda, dan tidak satu pun di antaranya manusia.”

“Daftar saya adalah daftar warga Caelrath.”

“Manusia yang bekerja di rumah Anda bukan warga Caelrath?”

“Bukan, menurut hukum kami,” kata Evangeline. “Dan saya tidak akan berpura-pura tersinggung oleh nada Anda, karena hukum itu memang seperti itu, dan saya tidak menulisnya.”

“Berapa banyak?”

Evangeline tidak langsung menjawab.

“Empat belas,” kata Lucan dari belakang. “Empat belas manusia, di dalam tembok dan di wilayah, dalam lima bulan.”

“Empat belas,” kata Liora.

“Ya.”

“Jadi empat puluh lima, bukan tiga puluh satu.”

“Jadi empat puluh lima,” kata Evangeline, dan untuk pertama kalinya sejak Liora turun dari kuda, ada sesuatu di dalam suaranya yang bukan keangkuhan dan bukan perintah. “Ditambah satu anak gembala di lereng Anda, yang tidak masuk daftar siapa pun.”

Tempat ketiga ada di lantai bawah sayap timur, di balik pintu yang dikunci dengan dua kunci berlainan dan dijaga dua orang.

“Di sini kami menyimpan mereka,” kata Evangeline, dan membuka pintunya sendiri.

[[lokasi:ruang-kain]]

Ruangan itu sebesar lumbung kedua di Dunhollow, dan di sepanjang dindingnya ada rak, dan di atas rak itu ada kotak.

Kotak tembaga untuk pemegang wilayah. Kotak kayu berlapis timah untuk bangsawan kecil. Dan di rak paling bawah, di sepanjang dinding utara, ada peti-peti kain biasa tanpa lapisan apa pun, yang jumlahnya empat belas.

Liora berjalan di sepanjang rak itu pelan-pelan.

“Adat kami mengharuskan abu dikembalikan ke wilayah asalnya,” kata Evangeline. “Saya menahan semuanya. Saya mengirim kotak kosong yang beratnya disamakan dengan pasir, dan saya menandatangani sendiri setiap surat pengantarnya, dan apabila hal itu diketahui, saya akan berhenti memerintah dalam waktu satu bulan.”

“Mengapa Anda menahannya?”

“Karena saya belum selesai memeriksanya, dan karena benda yang sudah dikubur tidak bisa ditimbang lagi.”

Liora berhenti di depan salah satu peti kain.

“Dan yang empat belas ini?”

“Manusia tidak punya adat yang harus saya patuhi,” kata Evangeline. “Jadi saya menyimpannya karena tidak ada aturan yang menyuruh saya membuangnya.”

Itu jawaban yang dingin, dan Liora menerimanya sebagai jawaban yang dingin, dan baru lama sesudahnya ia sampai pada kemungkinan bahwa dari empat puluh lima peti di ruangan itu, empat belas di antaranya ada di sana tanpa alasan yang bisa dituliskan dalam laporan.

Ia berdiri di ruangan itu lebih lama daripada yang diperlukan untuk memeriksanya.

Tidak ada bau sama sekali di dalam kotak-kotak itu. Ia sudah menduganya. Yang tidak ia duga adalah bahwa ruangan sebesar itu, yang penuh dengan sisa empat puluh lima orang, berbau persis seperti ruangan kosong yang baru disapu.

“Apa yang terjadi kalau abunya dikubur?” tanyanya.

“Tidak terjadi apa-apa.”

“Anda yakin?”

Evangeline menoleh kepadanya, dan untuk sesaat ada jeda yang tidak biasa ada pada orang itu.

“Kaum saya punya banyak dongeng tentang abu,” katanya. “Semuanya omong kosong pengasuh, dan tidak satu pun dari dongeng itu pernah menolong siapa pun. Pertanyaan berikutnya.”

Mereka berbicara di ruang kerja Evangeline sampai lewat tengah malam.

Permintaannya disampaikan tanpa basa-basi, dan Liora harus mengakui bahwa setidaknya orang ini tidak membuang waktu siapa pun.

“Saya butuh hidung Anda,” kata Evangeline. “Empat puluh enam tempat. Saya mau Anda berdiri di setiap satu dari empat puluh enam tempat itu dan memberi tahu saya di mana batasnya, seberapa jauh, dan apa yang ada di luar batas yang tidak seharusnya ada di sana. Tidak ada satu pun orang saya yang bisa melakukan itu. Kami tidak punya penciuman. Kami tidak pernah memerlukannya, dan sekarang kami memerlukannya.”

“Empat puluh lima tempat, dari Hollen sampai pesisir.”

“Empat puluh enam, dengan lereng Anda.”

“Berapa lama?”

“Tujuh bulan. Mungkin sepuluh.”

Liora tertawa satu kali.

“Anda minta saya meninggalkan kaum saya selama sepuluh bulan, tiga minggu setelah seorang anak kaum saya mati, sementara separuh dewan saya menganggap saya terlalu dekat dengan Anda.”

“Ya.”

“Jawabannya tidak.”

“Maka berikan saya alternatifnya, karena saya tidak punya.”

Mereka menyusunnya selama tiga jam berikutnya, baris demi baris, dengan cara yang membuat Liora berpikir bahwa dua orang yang saling membenci sebetulnya bisa bekerja jauh lebih cepat daripada dua orang yang saling menyenangkan, asalkan keduanya berhenti berusaha menang di setiap kalimat.

[[gambar:ruang-kain]]

Perdebatan terpanjang malam itu bukan tentang jumlah bulan, melainkan tentang satu kata.

Evangeline menghendaki agar perjanjian itu menyebut Liora sebagai pemeriksa yang ditunjuk takhta. Liora menolaknya selama hampir satu jam.

“Itu hanya sebutan.”

“Tidak ada yang hanya sebutan di dalam kertas yang disalin dua kali,” kata Liora. “Kalau saya ditunjuk oleh takhta Anda, maka saya bekerja untuk takhta Anda, dan dewan saya akan membaca kertas yang sama dan sampai pada kesimpulan yang sama, dan kesimpulan itu akan benar.”

“Maka usulkan yang lain.”

“Dua pihak memeriksa bersama. Bukan satu pihak memeriksa untuk pihak lain.”

“Itu membuat seolah-olah kedudukan kita sama.”

“Kedudukan kita memang sama dalam urusan ini,” kata Liora. “Anda punya empat puluh lima mayat dan tidak punya hidung. Saya punya satu anak dan tidak punya apa-apa lagi. Itu namanya sama.”

Evangeline memandangnya cukup lama.

“Tulis dua pihak memeriksa bersama,” katanya kepada juru tulis, tanpa menoleh.

Sesudah itu, sisa pasal-pasalnya selesai dalam empat puluh menit.

Inilah yang akhirnya mereka sepakati.

Liora tinggal di Vaernholm selama enam minggu, bukan sepuluh bulan, dan dalam enam minggu itu ia memeriksa empat belas tempat terdekat dan melatih empat orang Morrowyn untuk mengerjakan sisanya, dengan satu orang Caelrath mendampingi setiap satu orang Morrowyn.

Caelrath membayar seluruh biaya, termasuk ganti rugi kepada keluarga empat orang itu.

Liora berhak menanyai siapa pun di dalam tembok, termasuk bangsawan, dengan Evangeline hadir di ruangan yang sama.

Liora tidak membawa senjata panjang di dalam tembok, dan tidak berubah bentuk di dalam tembok kecuali di tempat yang sedang diperiksa dan atas permintaan tertulis.

Evangeline mendampingi sendiri pemeriksaan di tujuh tempat pertama, bukan mengirim wakil.

Dan Liora dipanggil dengan sebutan pemegang keputusan oleh seluruh isi istana, tertulis dalam perintah yang dibacakan kepada seluruh pelayan pada pagi berikutnya, dan siapa pun yang memakai sebutan lain untuknya akan dikeluarkan dari Vaernholm pada hari itu juga.

Pasal yang terakhir itu usul Evangeline, bukan usul Liora.

Liora membacanya dua kali sebelum menandatangani, dan tidak mengucapkan apa pun tentangnya, dan tidak pula mengucapkan terima kasih, karena ia sudah lama berhenti percaya bahwa benda seperti itu diberikan tanpa alasan.

Mereka menandatangani dua salinan di meja yang sama, dengan juru tulis yang sama, lewat tengah malam.

Liora menandatangani lebih dulu. Ketika ia menyerahkan pena itu, tangannya dan tangan Evangeline berada di dekat yang sama untuk sepersekian detik, dan keduanya menarik tangan dengan kecepatan yang sama persis, dan juru tulis itu memandang lurus ke depan sebagaimana juru tulis yang baik selalu melakukannya.

“Satu hal lagi,” kata Evangeline ketika gulungan sudah disegel. “Anda menyembunyikan sesuatu dari saya.”

Liora tidak menjawab terlalu cepat, karena menjawab terlalu cepat adalah kesalahan yang dilakukan orang bodoh.

“Anda juga,” katanya.

“Tentu saja. Saya menyembunyikan tiga hal, dan dua di antaranya tidak ada hubungannya dengan Anda.” Evangeline menyandarkan punggungnya. “Saya tidak meminta Anda menyerahkannya malam ini. Saya hanya ingin kita berdua tahu bahwa kita berdua tahu, supaya tidak ada yang membuang tenaga untuk berpura-pura.”

“Setuju.”

“Bagus. Pelayan akan mengantar Anda ke kamar Anda.”

Pelayan itu membawanya ke lantai dua sayap utara, menyusuri lorong yang kakinya ingat lebih baik daripada kepalanya, dan berhenti di pintu ketiga dari ujung.

Liora berdiri di depan pintu itu agak lama.

“Ini kamar saya yang dulu,” katanya.

Pelayan itu, seorang perempuan muda yang jelas belum lahir seratus tahun yang lalu, menunduk dengan panik. “Perintahnya begitu, Pemegang Keputusan. Saya bisa menanyakan kamar lain kalau—”

“Tidak usah.”

Di dalam, kamar itu sudah diisi perabot yang lebih baik daripada dulu. Tempat tidur yang benar, bukan dipan. Meja dengan lampu. Kendi air dan baskom. Perapian yang sudah dinyalakan, dengan kayu cukup untuk semalam.

Dan di dinding seberang jendela, pada ketinggian dada anak berumur sebelas tahun, masih ada goresan-goresan kecil di plester yang dulu ia buat dengan paku untuk menghitung hari, sebelum ia berhenti menghitung di hari ketiga ratus dua puluh karena menghitung membuatnya lebih buruk.

[[bukti:goresan-plester]]

Tidak ada yang menutupnya dengan cat.

Seratus tahun, dan tidak ada yang mengecat gerbang, dan tidak ada yang menutup goresan di plester.

Liora duduk di tepi tempat tidur itu dengan mantel masih di bahunya.

Di dalam saku kirinya ada pisau wol tua dengan gagang yang diperbaiki dua kali. Di dalam kantong di bawah bajunya, dijahit sendiri sebelum berangkat, ada saputangan terlipat dengan lima butir kapur gosok di dalamnya.

Ia duduk di sana dan mendengarkan.

Vaernholm pada malam hari tidak sunyi. Ada bunyi yang tidak pernah ia dengar di tempat lain seumur hidupnya, yaitu bunyi rumah yang dihuni oleh ratusan orang yang tidak perlu tidur. Langkah di lorong pada lonceng ketiga. Pintu yang dibuka dan ditutup tanpa tergesa. Suara orang membaca keras-keras di ruangan yang jauh. Tidak ada dengkur, tidak ada bayi, tidak ada bunyi yang dibuat oleh tubuh yang sedang beristirahat.

Tubuhnya mengenali semuanya. Hal itulah yang paling lama ia simpan sebagai kesalahannya sendiri. Sembilan hari perjalanan, seratus tahun jarak, satu anak yang menjadi abu di lerengnya, dan tubuhnya duduk di kamar itu dan berkata, dengan sangat tenang, bahwa ia tahu persis bunyi apa itu dan bunyi itu berarti lonceng ketiga.

Menjelang subuh, ia mendengar perintah itu dibacakan.

Bukan di depan pintunya. Di pelataran bawah, di tempat seluruh pelayan berkumpul sebelum pergantian tugas, dan suara juru tulis itu naik ke jendela lantai dua dengan jelas karena pelataran Vaernholm dikelilingi batu di tiga sisi.

Isinya dibacakan dua kali, seperti semua perintah rumah tangga dibacakan dua kali.

Bahwa tamu di kamar ketiga sayap utara adalah pemegang keputusan Kaum Haleth. Bahwa seluruh isi rumah akan menyebutnya dengan sebutan itu. Bahwa siapa pun yang memakai sebutan lain akan dikeluarkan dari Vaernholm pada hari yang sama, tanpa surat, tanpa upah bulan berjalan.

Sesudah pembacaan kedua, ada jeda, lalu bunyi dua ratus orang kembali bekerja.

Ia tetap duduk di tepi tempat tidur itu dan mendengarkan seluruhnya.

Sembilan tahun. Dalam sembilan tahun di rumah itu, tidak sekali pun namanya dibacakan di pelataran bawah, dan kata yang dipakai untuknya di koridor, di dapur, di gudang, dan di aula adalah kata yang sama dengan kata untuk binatang yang tidur di luar.

Sekarang kata itu diancam dengan pemecatan, dalam satu pagi, oleh orang yang dulu memakainya paling sering.

Ia tidak tahu apa yang harus dilakukan dengan hal itu.

Jadi ia mengerjakan apa yang selalu ia kerjakan dengan hal-hal yang tidak ia ketahui letaknya. Ia menyimpannya di tempat yang sama dengan tempat ia menyimpan roti di ambang pintu, huruf-huruf di ruangan penuh buku, dan selimut dari gudang bawah, yaitu di dalam penjelasan yang cocok dengan segalanya.

Penjelasan untuk pagi itu tidak sulit disusun. Orang yang memerlukan hidung seekor serigala selama enam minggu akan merawat hidung itu dengan baik, dan merawatnya di depan dua ratus saksi lebih murah daripada merawatnya sendirian.

Penjelasan itu bertahan berbulan-bulan, sampai suatu malam di ruang arsip bawah, ketika ia menemukan sesuatu yang tidak bisa dijelaskan dengan cara apa pun.

Ia tidak tidur malam itu, dan pada pagi harinya, ketika pelayan datang membawa air panas, ia sudah berpakaian lengkap dan duduk di meja dengan daftar empat puluh lima nama di depannya, menandai yang mana saja yang bisa dicapai dalam satu hari perjalanan dari gerbang.
`
  },
  {
    id: 23,
    label: "Chapter 23",
    judul: "Serigala di Dalam Tembok",
    waktu: "Hari ketiga puluh sembilan sampai hari keempat puluh lima Musim Luruh, Tahun Perjanjian 109",
    tempat: "Istana Vaernholm",
    sudut: "Ash kept by Liora",
    gambar: "dapur",
    sisi: "vaernholm",
    cuaca: "debu",
    musik: "istana",
    latar: "api",
    teks: String.raw`
Perintah itu dibacakan sekali lagi di dapur pada lonceng pertama, untuk giliran pagi yang belum mendengarnya di pelataran, dan Liora kebetulan berada di lorong ketika dibacakan, dan karena itu ia mendengar seluruhnya untuk kedua kalinya.

[[tokoh:liora]]

[[kertas:maklumat juru]]

“Atas perintah Tuan Putri Caelrath. Tamu dari Dataran Morrowyn disebut dengan sebutan pemegang keputusan oleh seluruh isi istana ini, tanpa kecuali. Siapa pun yang memakai sebutan lain untuknya dikeluarkan dari Vaernholm pada hari itu juga, tanpa surat jalan dan tanpa upah bulan berjalan.”

[[/kertas]]

[[bukti:maklumat-sebutan]]

Empat puluh orang di dapur itu diam.

Liora mengenali jenis diam tersebut. Itu bukan diam patuh. Itu diam orang yang sedang menghitung berapa besar kemungkinan dirinya lupa.

Seorang perempuan paruh baya di dekat tungku mengangkat tangan.

“Kalau kami tidak menyebut apa-apa?”

“Maka kalian tidak menyebut apa-apa,” kata juru tulis itu. “Itu tidak dilarang.”

Selama enam minggu berikutnya, tidak ada pelayan manusia di Vaernholm yang menyapa Liora.

Gedung itu menyesuaikan diri dengan kehadirannya dalam waktu dua hari, dan cara penyesuaiannya adalah dengan membuat lorong-lorong menjadi kosong.

Di mana pun ia berjalan, lorong di depannya sudah kosong sepuluh langkah sebelum ia sampai. Bukan karena orang lari. Mereka berbelok, berhenti mengerjakan sesuatu di ambang pintu terdekat, atau tiba-tiba teringat bahwa ada yang harus diambil di arah berlawanan.

Ia menghitung berapa lama hal itu berlangsung, karena menghitung adalah kebiasaan.

Enam hari.

Pada hari ketujuh, seorang anak laki-laki pengangkat ember berpapasan dengannya di tangga belakang dan tidak berbelok, dan menunduk sedikit, dan meneruskan jalannya. Anak itu kemudian menjadi orang pertama di Vaernholm yang berbicara kepadanya tanpa diperintah, tiga pekan sesudahnya, untuk menanyakan apakah benar serigala tidak bisa memanjat.

Jawabannya bisa, tetapi tidak dengan baik.

Yang tidak menyesuaikan diri adalah tiga bangsawan yang bertahan di dinding ruang baca.

Perempuan tua bergaun hijau tua itu menghampirinya di galeri lantai dua, tanpa pengiring.

“Nyonya Brack,” kata Liora.

“Anda menghafal nama saya dari teguran Tuan Putri. Bagus.” Ia berdiri di dekat pagar galeri dan memandang ke pelataran bawah. “Saya akan berterus terang, karena pada umur saya berterus terang jauh lebih hemat. Saya tidak keberatan Anda ada di sini.”

[[tokoh:evangeline]]

“Delapan bangsawan lain keberatan.”

“Delapan bangsawan lain belum pernah kehilangan apa pun yang mereka hitung sendiri.” Perempuan itu menoleh. “Saya kehilangan dua. Keponakan saya di Marrowbridge, dan perempuan yang mengurus rumah saya selama enam puluh tahun. Yang kedua manusia, dan karena itu tidak ada di daftar mana pun, dan saya sudah tiga kali meminta namanya dimasukkan.”

“Siapa namanya?”

Perempuan itu menyebutkannya.

Liora mengeluarkan lembar yang ia simpan di dalam bajunya, membukanya di pagar galeri itu, dan menuliskan nama tersebut dengan pensil tukang kayu.

Nyonya Brack memperhatikan seluruh gerakan itu tanpa mengatakan apa-apa.

“Di wilayah saya,” katanya akhirnya, “orang seperti Anda disebut dengan satu kata, dan kata itu bukan pemegang keputusan. Saya memakai kata itu selama tiga ratus tahun. Saya tidak berjanji akan berhenti memikirkannya. Saya hanya berjanji tidak akan mengucapkannya lagi.”

“Itu lebih jujur daripada yang saya dapat dari orang lain di sini.”

“Tentu saja,” kata Nyonya Brack. “Orang lain di sini sedang menunggu melihat apakah Anda berguna. Saya sudah tahu Anda berguna. Itu sebabnya saya tidak perlu sopan.”

Pekerjaan dimulai pada hari kedua.

Tempat ketujuh dalam daftarnya adalah ruang baca di lantai tiga, tempat seorang bangsawan bernama Niall Reth mati dua bulan yang lalu di kursinya, di depan perapian yang menyala.

Supaya Liora bisa bekerja, ia harus berubah bentuk.

Menurut kesepakatan yang mereka tandatangani, perubahan bentuk di dalam tembok hanya boleh dilakukan di tempat yang sedang diperiksa dan atas permintaan tertulis. Permintaan tertulis itu diserahkan kepadanya pagi hari, dengan segel, satu lembar untuk setiap ruangan.

Ia membaca lembar pertamanya dua kali.

Sembilan tahun ia hidup di dalam tembok ini dengan satu aturan yang tidak pernah ia langgar dan tidak pernah berani ia uji, dan sekarang ada kertas bersegel di tangannya yang memerintahkan hal yang dulu akan membuatnya dibawa ke ruang bawah.

“Ada masalah?” tanya Evangeline dari ambang pintu.

“Tidak.”

“Anda membaca satu kalimat selama setengah menit.”

“Saya membaca tanda tangannya,” kata Liora.

Di ruang baca itu ada sebelas orang. Evangeline, Lucan, dua juru tulis, dua orang Morrowyn yang ikut bersamanya, dan lima bangsawan yang datang tanpa diundang dan berdiri di dinding belakang dengan tangan terlipat.

[[tokoh:lucan]]

Liora melepas mantelnya dan menyerahkannya kepada salah seorang Morrowyn.

“Keluarkan mereka,” katanya kepada Evangeline.

“Yang mana?”

“Lima yang di dinding.”

“Mereka berhak hadir di pemeriksaan wilayah mereka sendiri.”

“Niall Reth mati di ruangan ini, bukan di wilayah mereka.”

“Benar, dan karena itu saya tidak mengeluarkan mereka,” kata Evangeline. “Saya tidak mau mereka menghabiskan enam minggu menebak-nebak apa yang terjadi di ruangan yang pintunya ditutup. Kerjakan.”

Jadi Liora berubah bentuk di depan sebelas orang, di lantai tiga Istana Vaernholm, di atas permadani yang harganya mungkin setara dengan hasil panen satu desa.

Perubahan bentuk tidak cepat dan tidak indah dan tidak pernah menjadi lebih mudah. Ia selalu membuat bunyi. Ia selalu memakan waktu yang terasa jauh lebih lama bagi yang menjalaninya daripada bagi yang menonton.

Ketika selesai, dua dari lima bangsawan di dinding belakang sudah tidak ada di dinding belakang.

Yang tiga bertahan, dan salah seorang dari yang tiga itu, perempuan tua bergaun hijau tua, memandanginya dengan jenis perhatian yang bukan ketakutan sama sekali, melainkan perhitungan.

Liora bekerja.

Lingkaran pucat di lantai kayu ruang baca itu berdiameter dua telapak tangan, persis seperti yang lain. Di dalamnya tidak ada apa-apa. Di luarnya, dalam jarak satu langkah, ada bau lilin, debu kertas, kulit jilid buku, dan sisa manusia yang dulu membersihkan ruangan itu.

Ia mengitari lingkaran itu tiga kali, lalu melebar.

Di jarak empat langkah ke arah dinding utara, ia berhenti.

Ada pintu kecil di sana, setinggi dada, tersembunyi di antara dua rak buku. Pintu pelayan. Setiap ruangan besar di Vaernholm punya satu, supaya pelayan bisa masuk membawa kayu bakar dan keluar tanpa melewati pintu utama.

Liora mendorong pintu itu dengan kepalanya dan masuk ke lorong sempit di baliknya, dan di dalam lorong itu, pada ketinggian lututnya, ada bau kapur gosok.

Ia berdiri di sana lama sekali.

Bau itu ada di seluruh Vaernholm. Ia menyadarinya pada hari pertama. Perak digosok di seratus ruangan di gedung ini setiap minggu, dan lorong pelayan adalah jalan yang dipakai untuk mengangkut baskomnya. Menemukan kapur gosok di lorong pelayan Istana Vaernholm sama tidak berartinya dengan menemukan jerami di lumbung.

Itulah persoalannya, dan ia baru benar-benar memahami persoalan itu ketika berdiri di dalam lorong sempit tersebut.

Lima butir di atas batu pipih di Dunhollow berarti seseorang dari gedung ini pernah berada di lereng itu.

Dan di dalam gedung ini, bukti yang sama tidak berarti apa pun sama sekali.

Ia kembali ke bentuk manusianya di dalam lorong itu, memakai pakaiannya sendiri yang dibawakan orang Morrowyn, dan keluar lewat pintu kecil setinggi dada dengan membungkuk.

“Nah?” kata Evangeline.

“Tiga hal.” Liora menerima kain untuk tangannya dan tidak terburu-buru. “Pertama, batasnya sama persis dengan dua tempat sebelumnya, dua telapak tangan, tanpa kabur di tepinya. Kedua, tidak ada bau asing di dalam ruangan ini, dan maksud saya tidak ada yang tidak seharusnya ada di ruang baca lantai tiga.”

“Dan ketiga?”

“Ketiga, ruangan ini punya pintu pelayan, dan dua tempat sebelumnya juga punya pintu pelayan, dan gudang samping dapur itu sendiri ada di jalur pelayan.” Liora menoleh kepada Lucan. “Dari empat puluh lima nama di daftar Anda, berapa yang mati di dalam tembok?”

“Sembilan belas,” kata Lucan. “Lima vampir, empat belas manusia.”

“Berapa dari sembilan belas itu yang mati di ruangan tanpa pintu pelayan?”

Lucan tidak menjawab dengan segera, dan ia tidak menjawab karena tidak tahu, bukan karena tidak mau.

“Saya akan memeriksanya malam ini,” katanya.

“Periksa,” kata Evangeline. “Dan bawa denah lantai, bukan daftar.”

Di dinding belakang, perempuan tua bergaun hijau tua itu akhirnya bicara.

“Apakah kita sekarang menyelidiki pelayan?”

“Kita sekarang menyelidiki pintu,” kata Evangeline.

“Tuan Putri, dengan segala hormat, kalau kabar ini keluar bahwa Caelrath mencurigai pelayan manusia—”

“Nyonya Brack, kalau Anda menyebut dua kata pertama dari kalimat Anda itu sekali lagi, saya akan menganggapnya sebagai permintaan supaya saya menunjukkan hormat yang setimpal, dan Anda tidak akan menyukai bentuknya.” Evangeline bahkan tidak menoleh. “Empat belas manusia yang mati di gedung ini bekerja untuk kita. Mereka mati di dapur kita, di lorong kita, dan di kamar kita, dan selama empat bulan tidak ada satu pun dari kalian yang menanyakan namanya. Jadi tidak, kita tidak sedang menyelidiki pelayan.”

[[gambar:lorong]]

Tempat kedelapan dan kesembilan dikerjakan pada hari keempat, dan keduanya mengajarkan hal yang sama kepadanya tentang pekerjaan ini, yaitu bahwa pekerjaan ini sebagian besar terdiri atas tidak menemukan apa-apa.

Yang kedelapan adalah kamar seorang juru tulis di lantai empat. Lingkaran pucat di lantai, dua telapak tangan, tepi tegas. Di luar lingkaran, tinta, kertas, kain yang jarang dicuci, dan seorang perempuan yang jelas sering datang dan tidak tercatat di mana pun. Liora melaporkan keberadaan perempuan itu karena ia harus melaporkan segalanya, dan Evangeline mendengarkan laporan itu sampai habis dan kemudian berkata bahwa juru tulis itu sudah mati dan urusan asmaranya ikut mati bersamanya.

Yang kesembilan adalah lorong pelayan di lantai dasar sayap timur, tempat seorang perempuan manusia bernama Marta Oll mati sambil membawa dua keranjang kain.

Keranjang itu masih ada. Tidak ada yang berani memindahkannya selama tiga bulan.

Di lorong itu Liora bekerja selama hampir dua jam, karena lorong pelayan adalah tempat yang paling banyak lapisannya di seluruh gedung itu, dan setiap lapisan harus disingkirkan satu per satu.

Ia tidak menemukan apa-apa di sana juga.

Yang ia temukan hanyalah bahwa pada jarak dua langkah dari tempat Marta Oll mati, di dinding batu setinggi pinggang, ada deretan goresan kecil yang dibuat dengan paku, lima baris, dengan jarak teratur.

Ia menanyakannya kepada orang pertama yang bisa ia tanyai, yaitu seorang pelayan muda yang menjawab tanpa mengangkat wajah dan tanpa memakai sebutan apa pun.

“Itu hitungan hari. Anak-anak yang baru masuk kerja membuatnya. Mereka menghitung sampai hari upah pertama.”

“Berapa lama sampai upah pertama?”

“Enam puluh hari. Dulu delapan puluh.”

Liora tidak mengatakan kepadanya bahwa ada deretan goresan yang serupa di plester kamar di lantai dua sayap utara, dan bahwa deretan itu berhenti di angka tiga ratus dua puluh.

Protes resminya datang pada hari kelima.

Sembilan bangsawan, dengan surat yang disusun dengan baik, menuntut tiga hal. Tamu Morrowyn itu tidak boleh memasuki sayap tempat tinggal. Perubahan bentuk di dalam tembok dihentikan. Dan seluruh hasil pemeriksaan diserahkan lebih dulu kepada Dewan Tinggi sebelum kepada Tuan Putri.

Liora hadir ketika surat itu dibacakan, karena Evangeline menyuruhnya hadir.

“Yang ketiga itu menarik,” kata Evangeline ketika pembacaan selesai. “Yang pertama dan kedua hanya rasa jijik, dan rasa jijik tidak perlu dijawab. Yang ketiga adalah percobaan mengambil kekuasaan, dan itu perlu dijawab.”

Ia menjawabnya dengan satu halaman.

Seluruh wilayah yang menandatangani surat itu kehilangan hak mengirim wakil ke pemeriksaan, sehingga mereka justru menjadi satu-satunya pihak yang tidak tahu apa yang ditemukan. Selain itu, jatah pengawalan jalan untuk kesembilan wilayah itu dialihkan kepada wilayah yang tidak ikut menandatangani.

Enam dari sembilan menarik tanda tangannya dalam dua hari.

“Anda menunggu surat itu,” kata Liora malam harinya.

“Saya menunggunya sejak hari Anda masuk gerbang.”

“Dan Anda membiarkan lima orang berdiri di dinding ruang baca supaya ada yang menceritakan kepada mereka apa yang terjadi di sana.”

“Dua dari lima orang itu keluar sebelum Anda selesai berubah,” kata Evangeline. “Dan keduanya bercerita kepada banyak orang. Kalau saya menutup pintunya, cerita yang beredar akan jauh lebih buruk daripada yang sebenarnya, dan saya kehilangan kendali atas ukurannya.”

Liora mencatat kalimat itu, dan menyimpannya, dan mengeluarkannya lagi berkali-kali pada bulan-bulan berikutnya.

Orang ini mengatur bahkan rasa takut orang lain terhadap dirinya, dalam ukuran yang ia tentukan sendiri, seperti orang menakar garam.

Makanan Liora diantar ke kamarnya setiap sore, dan selama lima hari pertama diantar oleh orang yang berbeda-beda, yang meletakkannya di meja dan keluar tanpa memandangnya.

Pada hari keenam, yang mengantar adalah seorang perempuan muda.

Ia meletakkan nampan itu, lalu tidak langsung keluar.

“Pemegang Keputusan.”

“Ya.”

“Saya Vera. Saya bekerja di dapur bawah.” Ia berdiri dengan tangan di depan, dalam sikap yang sudah dilatih sejak kecil. “Nenek dari nenek saya yang dulu mengantar Anda ke kamar pada malam Anda datang pertama kali. Namanya Vera juga. Di keluarga kami selalu ada satu Vera. Katanya Anda berumur sepuluh tahun, dan ada tali di sepatu Anda yang tidak pernah mau Anda bicarakan.”

Liora meletakkan penanya.

“Saya ingat talinya,” katanya. “Dan saya ingat Vera.”

“Tidak banyak yang ingat, Pemegang Keputusan.”

Perempuan itu melihat ke pintu sebentar, lalu kembali.

“Boleh saya mengatakan satu hal yang tidak ditanyakan kepada saya?”

“Silakan.”

“Hesper, yang mati di gudang samping,” kata Vera. “Dia tidak seharusnya ada di gudang itu malam itu. Giliran gudang malam itu giliran saya. Dia menukarnya dengan saya sore harinya karena tangan saya tersiram air panas, dan sebelum itu saya tidak pernah menukar giliran dengan siapa pun.”

Ruangan itu terasa berubah tanpa ada yang berubah.

“Anda sudah mengatakan ini kepada siapa?” tanya Liora.

“Tidak kepada siapa pun.”

“Mengapa?”

“Karena tidak ada yang bertanya kepada kami, Pemegang Keputusan,” kata perempuan itu, dengan nada yang sama sekali tidak mengandung keluhan, dan justru karena itu kalimat tersebut terdengar jauh lebih buruk. “Empat belas orang kami mati, dan yang datang hanya orang yang membawa pergi pakaiannya.”

Ia pamit dan keluar sebelum Liora sempat mengatakan apa-apa.

Sebelum itu, ia menanyakan satu hal kepada kepala pelayan.

“Saya perlu daftar giliran pelayan manusia untuk empat bulan terakhir.”

“Daftar giliran bulan ini ada, Nyonya.”

“Dan bulan sebelumnya?”

“Dibakar.”

Liora menunggu kelanjutannya, dan kepala pelayan itu rupanya tidak menganggap ada yang perlu dilanjutkan.

“Mengapa dibakar?”

“Karena daftar giliran pelayan manusia bukan arsip, Nyonya. Arsip disimpan di ruang arsip. Daftar giliran ditulis di papan di dapur, disalin ke kertas pada akhir bulan untuk keperluan upah, lalu dibakar bersama kertas dapur yang lain supaya lemari dapur tidak penuh.”

“Siapa yang memutuskan begitu?”

Kepala pelayan itu memikirkannya dengan sungguh-sungguh, yang justru adalah bagian yang paling buruk.

“Sudah begitu sejak dulu,” katanya akhirnya. “Saya memegang jabatan ini enam puluh tahun, Nyonya, dan sudah begitu sejak sebelum saya.”

Jadi di gedung yang menyimpan dua belas ribu gulungan, yang mencatat harga minyak lampu dan jumlah lilin dan tinggi air di sumur selatan selama lima ratus tahun, tidak ada satu lembar pun yang bisa menunjukkan siapa yang bekerja di lorong mana pada malam ketika seorang pelayan manusia mati di lorong itu.

Bukan karena ada yang memusnahkannya pada bulan itu.

Karena sudah begitu sejak dulu.

Liora menuliskan kalimat itu di lembarnya persis seperti yang diucapkan kepala pelayan itu, dengan keempat katanya, karena ia mulai menduga bahwa di gedung tersebut kalimat itu mengerjakan pekerjaan yang biasanya dikerjakan oleh kunci dan palang pintu.

Malam itu Liora menulis dua surat.

Yang pertama untuk Oren Vance, tiga halaman, berisi pembagian kerja empat orang Morrowyn yang akan datang, daftar penyeberangan yang tetap harus dijaga, dan permintaan supaya rumah Maret diperiksa atapnya sebelum musim dingin.

Yang kedua untuk dirinya sendiri, di lembar yang ia simpan di dalam bajunya, dan isinya empat baris.

[[kertas:catatan liora]]Pintu pelayan. Giliran yang ditukar. Empat belas nama yang tidak ditanyakan siapa pun.[[/kertas]] Dan satu hal lagi yang ia tulis paling akhir dan paling kecil, yaitu bahwa ia sudah bekerja enam hari berturut-turut di samping orang yang mengusirnya, dan bahwa dalam enam hari itu mereka tidak bertengkar sekali pun.

Ia memandangi baris terakhir itu agak lama, lalu mencoretnya sampai tidak terbaca, lalu tetap tidak bisa tidur.
`
  },
  {
    id: 24,
    label: "Chapter 24",
    judul: "Daftar Nama Satu Malam",
    waktu: "Hari keempat puluh enam sampai hari kelima puluh empat Musim Luruh, Tahun Perjanjian 109",
    tempat: "Ruang Arsip, Istana Vaernholm",
    sudut: "Ash kept by Liora",
    gambar: "arsip",
    sisi: "vaernholm",
    cuaca: "debu",
    musik: "istana",
    latar: "lorong",
    teks: String.raw`
Lucan membawa denah lantai pada pagi hari kedelapan, dan jawabannya sembilan belas dari sembilan belas.

[[tokoh:lucan]]

“Setiap kematian di dalam tembok terjadi di ruangan yang punya pintu pelayan, atau di lorong pelayan itu sendiri,” katanya. “Saya memeriksanya dua kali. Satu-satunya yang hampir menjadi kekecualian adalah aula jamuan, karena aula jamuan tidak punya pintu pelayan kecil. Aula jamuan punya tiga pintu pelayan yang besar.”

“Jadi bukan kekecualian,” kata Evangeline.

[[tokoh:evangeline]]

“Bukan.”

Mereka bertiga berdiri di ruang kerja itu dengan denah terbentang di meja, dan untuk beberapa saat tidak ada yang mengatakan hal yang jelas.

Liora yang akhirnya mengatakannya.

[[tokoh:liora]]

“Itu tidak cukup,” katanya.

Keduanya menoleh kepadanya.

“Pintu pelayan ada di seluruh gedung ini. Kalau saya disuruh berjalan dari gerbang sampai ke lantai empat tanpa melewati satu pun ruangan berpintu pelayan, saya tidak bisa.” Liora menunjuk denah itu dengan satu jari. “Yang ini bukan petunjuk tentang siapa pembunuhnya. Yang ini hanya petunjuk bahwa pembunuhnya memakai jalan yang sama dengan semua orang di gedung ini. Saya tidak mau Anda membangun apa pun di atasnya, karena saya pernah melihat apa yang Anda bangun di atas bukti yang tipis.”

Ruangan itu menjadi sangat sunyi.

Lucan memandang lurus ke depan, ke arah denah, dengan ketenangan orang yang sudah berpuluh-puluh tahun berdiri di dekat percakapan yang bukan urusannya.

“Nyonya Corr,” kata Evangeline.

“Ya.”

“Anda menyimpan nama itu sejak surat pertama Anda, dan Anda baru mengeluarkannya sekarang, di depan orang ketiga.”

“Ya.”

“Bagus,” kata Evangeline. “Itu caranya. Jangan keluarkan apa pun di depan saya ketika hanya ada kita berdua, karena ketika hanya ada kita berdua saya bisa memutuskan untuk tidak mendengarnya.”

Ia menggulung denah itu sendiri.

“Dan Anda benar. Pintu pelayan bukan apa-apa. Jadi berhenti mencari di ruangan dan mulai mencari di daftar.”

Ruang arsip Caelrath ada di lantai bawah tanah pertama, dan isinya lebih banyak daripada yang pernah Liora bayangkan ketika ia masih tinggal di gedung itu dan hanya mengenal arsip sebagai tempat ia disuruh mengambil berkas.

Sebelas ruangan. Dua belas ribu gulungan menurut hitungan juru arsip, meskipun juru arsip itu mengakui bahwa hitungan tersebut berasal dari enam puluh tahun yang lalu.

Caelrath mencatat segalanya, karena kaum yang hidup selamanya tidak bisa mengandalkan ingatan orang yang masih ada.

Liora bekerja di sana selama sembilan hari.

Juru arsip itu bernama Aldric Penn.

Umurnya empat ratus tahun lebih. Ia mengurus sebelas ruangan itu sendirian sejak dua ratus tahun yang lalu, dengan dua pembantu yang berganti-ganti dan tidak pernah bertahan lebih dari tiga puluh tahun, dan ia mempunyai kebiasaan menyebut gulungan dengan nomor dan bukan dengan isinya.

Pada hari pertama ia berbicara kepada Liora sebanyak sebelas kalimat, dan sembilan dari sebelas kalimat itu adalah larangan.

Jangan membuka gulungan dengan pita merah tanpa saya. Jangan meletakkan gulungan terbuka di atas gulungan lain. Jangan membawa lampu minyak ke lorong keempat. Jangan membasahi jari untuk membalik halaman.

Pada hari ketiga ia berhenti melarang dan mulai menjelaskan.

Pada hari kelima, tanpa diminta, ia membawakan bangku yang lebih tinggi karena meja di ruangan ketiga terlalu tinggi untuk orang yang harus membaca sambil berdiri selama delapan jam, dan Liora mengucapkan terima kasih, dan ia menjawab bahwa bangku itu bukan untuk Liora melainkan untuk punggung gulungan-gulungan itu, karena orang yang punggungnya sakit akan menarik kertas dengan kasar.

Ia juga satu-satunya orang di Vaernholm, selain Lucan Ferrant dan Tuan Putrinya sendiri, yang memanggil Liora dengan sebutan itu tanpa terdengar seperti sedang menuruti perintah.

Ia mulai dari yang paling sederhana, yaitu mencari kesamaan di antara empat puluh lima nama. Wilayah asal, tidak cocok. Umur, tidak cocok. Pekerjaan, tidak cocok, karena di antara mereka ada pemegang wilayah, kurir, dua juru tulis, seorang pembuat tapal kuda, dan empat belas pelayan manusia.

Pada hari keempat ia berhenti mencari kesamaan di antara mereka dan mulai mencari tempat mereka pernah berada bersama-sama.

Ia meminta daftar hadir.

“Daftar hadir apa?” tanya juru arsip itu.

“Semua daftar hadir yang Anda punya. Jamuan. Sidang. Pemakaman. Upacara. Apa pun yang mencatat siapa saja yang hadir di satu tempat pada satu hari.”

“Itu empat ratus tahun daftar hadir, Pemegang Keputusan.”

“Maka kita mulai dari seratus lima puluh tahun terakhir.”

Juru arsip itu memandangnya dengan wajah orang yang baru diberi tahu bahwa rumahnya akan dibongkar, lalu melakukan hal yang dilakukan setiap orang di gedung itu ketika hendak menolak, yaitu menoleh ke arah pintu untuk mencari orang yang pangkatnya lebih tinggi.

Orang itu ada di pintu, dengan tangan di belakang punggung.

“Berikan,” kata Evangeline. “Dan bantu dia membacanya. Anda tahu sistemnya, dia tidak.”

Mereka membacanya berdua, juru arsip itu dan Liora, delapan jam sehari selama lima hari.

Empat puluh jam, dan pada jam ketiga puluh sembilan keduanya masih belum menemukan satu pun hal yang bisa disebut bukti di hadapan dewan mana pun.

Daftar hadir Caelrath bukan sekadar daftar nama. Setiap lembar mencatat urutan duduk, dan urutan duduk di gedung itu adalah satu-satunya catatan resmi mengenai siapa yang sedang naik dan siapa yang sedang turun pada tahun itu, sehingga membaca seratus lima puluh tahun daftar hadir sama dengan membaca seratus lima puluh tahun pertengkaran yang tidak pernah dituliskan di mana pun sebagai pertengkaran.

Pada hari kedua, Liora mulai mengenali nama-nama itu seperti orang mengenali tetangga.

Ada pemegang wilayah yang selama delapan puluh tahun selalu didudukkan di kursi keempat dari kanan dan kemudian, pada satu tahun tertentu, pindah ke kursi kedua dari kiri, dan tidak ada satu pun berkas lain di sebelas ruangan itu yang menjelaskan apa yang terjadi pada tahun itu.

Ada bangsawan yang namanya muncul di setiap daftar selama dua ratus tahun, selalu di baris terakhir, selalu dengan ejaan yang sedikit berbeda, sebagaimana nama orang yang kehadirannya dicatat oleh orang yang tidak pernah menganggap perlu menghafalkan namanya.

Dan ada empat belas nama pelayan manusia yang tidak muncul di satu pun daftar hadir, karena pelayan manusia bukan hadirin, melainkan bagian dari ruangan, sebagaimana lampu dinding dan kendi.

Aldric Penn membaca lebih cepat daripada Liora dan berhenti lebih sering.

“Yang ini saya sendiri yang menuliskannya,” katanya pada hari ketiga, sambil menahan satu lembar di bawah lampu. “Tahun Perjanjian 44. Saya masih memakai pena yang salah waktu itu.”

“Anda ingat?”

“Saya tidak ingat malamnya. Saya ingat penanya.”

Pada hari keempat, ia meletakkan kucingnya di atas tumpukan yang sudah selesai diperiksa, dan sesudah itu kucing tersebut menjadi penanda tumpukan yang sudah selesai, dan tidak ada satu pun dari mereka berdua yang membicarakan pengaturan itu.

Pada hari kelima, mereka sampai pada daftar yang kedua puluh tiga, dan keduanya sudah terlalu lelah untuk menyadari bahwa itu yang terakhir sampai juru arsip tersebut membalik lembarnya dan tidak menemukan lembar berikutnya.

Laki-laki itu memeriksanya dua kali, lalu meletakkan kedua tangannya di atas tumpukan itu, lalu mengatakan satu-satunya kalimat yang ia ucapkan sepanjang hari itu di luar urusan gulungan.

“Saya sudah dua ratus tahun di ruangan ini, Pemegang Keputusan, dan Anda orang pertama yang memakainya untuk mencari orang hidup.”

Pada hari kedua, Liora menemukan bahwa tujuh dari empat puluh lima nama pernah hadir di satu jamuan musim panas delapan puluh tahun yang lalu, dan berhenti mengejar jalur itu setelah menemukan bahwa tiga ratus orang lain juga hadir di sana dan masih hidup.

Pada hari keempat ia mendapat gagasan yang lebih baik.

“Pelayan manusia tidak masuk daftar hadir,” katanya.

“Tidak. Mereka masuk daftar tugas.”

“Di mana daftar tugas disimpan?”

“Ruangan kesembilan. Tapi hanya lima puluh tahun terakhir. Sebelumnya dibuang karena tidak ada yang menganggapnya perlu.”

Mereka tetap mengambilnya.

Dan pada sore hari kelima, dengan empat puluh lima nama di satu lembar dan daftar hadir seratus lima puluh tahun di sebelas tumpukan, Liora menemukannya.

Ia menemukannya karena ia membaca daftar hadir yang satu itu lebih lambat daripada yang lain, dan ia membacanya lebih lambat karena tanggalnya adalah tanggal yang sudah ia hafal sejak seratus tahun yang lalu.

Malam ketujuh belas Musim Luruh, Tahun Perjanjian 10.

Malam ia diusir dari aula.

Daftar hadir untuk malam itu ada dua lembar, karena dua ratus tiga puluh satu nama tidak muat dalam satu lembar.

Liora meletakkan lembar berisi empat puluh lima nama di sebelah kiri, dan dua lembar itu di sebelah kanan, dan mulai mencocokkan satu per satu dengan ujung pena, tanpa menandai apa pun, karena ia sudah tahu pada nama keempat bahwa ia tidak akan mampu berhenti.

Dua puluh sembilan dari tiga puluh satu vampir yang mati ada di dalam dua lembar itu.

Ia menghitungnya tiga kali. Angkanya tetap dua puluh sembilan.

Yang dua lagi, yang tidak ada di daftar hadir malam itu, adalah seorang anak berumur enam tahun dari wilayah pesisir dan seorang bangsawan yang menurut catatan lain sedang sakit dan diwakili oleh saudaranya.

Saudaranya hadir. Namanya ada di lembar kedua, baris kesebelas dari bawah.

Liora berdiri dari meja itu dan berjalan ke dinding ruangan dan berdiri menghadap dinding selama mungkin satu menit penuh, dengan tangan di atas batu, karena ada hal-hal yang tidak bisa dipikirkan sambil duduk.

Lalu ia kembali, dan memanggil juru arsip, dan menyuruhnya mencari daftar tugas pelayan untuk malam yang sama.

“Sudah saya bilang, hanya lima puluh tahun terakhir.”

“Cari saja.”

Tidak ada. Tentu saja tidak ada.

Tetapi keluarga Vera masih bekerja di dapur bawah, dan keluarga itu sudah ada di sana sejak sebelum Evangeline lahir, dan keluarga pelayan menyimpan cerita yang tidak disimpan arsip, dan Liora menulis satu kalimat di lembar yang ia simpan di dalam bajunya dan tidak menulisnya di tempat lain mana pun.

[[gambar:dewan]]

Ia melaporkannya malam itu juga, karena tidak melaporkannya akan melanggar kesepakatan dan karena, pada saat itu, ia masih ingin melihat wajah orang yang menerima laporan itu.

Mereka bertiga ada di ruang arsip. Evangeline, Lucan, dan Liora, dengan kedua lembar daftar hadir di atas meja.

“Dua puluh sembilan dari tiga puluh satu,” kata Liora. “Dan yang dua lagi punya hubungan langsung dengan orang yang hadir. Dari empat puluh enam wilayah, yang hadir malam itu dua ratus tiga puluh satu orang. Sekarang dua puluh sembilan dari dua ratus tiga puluh satu itu sudah mati dengan cara yang sama.”

Tidak ada yang bicara.

“Satu malam,” kata Liora. “Seratus tahun lalu. Malam ketujuh belas Musim Luruh, Tahun Perjanjian 10.”

Ia mengamati wajah itu sambil mengucapkan tanggalnya, dan ia mengamatinya dengan sengaja, dan ia tidak malu melakukannya.

Wajah itu tidak berubah.

Tetapi tangannya berubah. Tangan kiri Evangeline, yang sejak tadi terletak di tepi meja, bergerak sedikit dan berhenti, dan jari-jarinya menekan kayu meja sampai ujungnya memucat, dan kemudian melepaskannya lagi dengan perlahan, dalam hitungan yang jelas sudah dilatih.

“Cukup untuk hari ini,” kata Evangeline.

“Belum selesai. Masih ada tujuh tumpukan yang—”

“Saya bilang cukup.” Ia berbalik kepada juru arsip. “Kembalikan kedua lembar ini ke tempatnya. Ruang arsip ditutup mulai malam ini. Tidak ada yang masuk tanpa izin tertulis dari saya, termasuk Anda sendiri.”

“Tuan Putri,” kata juru arsip itu, “pemeriksaan tahunan—”

“Ditunda.”

Ia keluar dari ruangan itu tanpa mengucapkan apa pun kepada Liora, dan tanpa menoleh, dan langkahnya di tangga batu terdengar sampai lantai atas karena ia tidak mengatur langkahnya seperti biasanya.

Liora berdiri di ruang arsip itu dengan dua lembar kertas yang sedang digulung orang lain di depan matanya.

Ia sempat membaca ulang dua baris terakhir lembar kedua sebelum gulungan itu ditutup, dan menghafalnya, karena menghafal adalah satu-satunya hal yang bisa ia lakukan di ruangan tersebut pada saat itu.

Malam itu ia duduk di kamar lamanya sampai lonceng ketiga sesudah tengah malam dan menyusun kesimpulan.

Ia menyusunnya seperti ini.

Seseorang sedang membunuh orang-orang yang hadir di aula pada malam ketujuh belas Musim Luruh seratus tahun yang lalu. Pada malam itu, satu-satunya hal yang terjadi di aula tersebut adalah pengusiran seorang sandera werewolf berumur sembilan belas tahun, dengan kalimat yang disusun dua hari sebelumnya, di depan dua ratus tiga puluh satu orang.

Dan orang yang menyusun kalimat itu baru saja menutup ruang arsip Vaernholm dalam waktu kurang dari semenit setelah tanggalnya disebut.

Liora menuliskan kemungkinan-kemungkinannya di lembar yang ia simpan di dalam bajunya, dan menuliskan semuanya, termasuk yang tidak ia sukai.

[[kertas:catatan liora]]

Satu, orang itu sedang menyingkirkan saksi.

[[/kertas]]

Ia tidak tahu saksi dari apa. Mungkin saksi dari malam yang memalukan, meskipun ia tidak bisa membayangkan apa yang memalukan dari membuang seekor anjing. Mungkin saksi dari sesuatu yang terjadi di aula itu sebelum atau sesudahnya, yang tidak ia ketahui karena ia dibawa ke pelataran dan tidak pernah kembali.

[[kertas:catatan liora]]

Dua, orang lain sedang menyingkirkan saksi, dan orang itu tahu.

Tiga, tanggal itu kebetulan.

[[/kertas]]

Ia mencoret yang ketiga. Dua ratus tiga puluh satu orang di satu aula, dan dua puluh sembilan dari mereka mati dengan cara yang tidak pernah dilihat siapa pun, dan tidak ada kemungkinan ketiga.

Ia memandangi kemungkinan pertama dan kedua terlalu lama, dan pada akhirnya ia memberi keduanya bobot yang sama, dan kemudian menyadari bahwa ia berbohong kepada dirinya sendiri dalam pemberian bobot itu.

Ia memberi yang pertama bobot lebih besar.

Ia memberinya bobot lebih besar, dan buktinya tidak lebih kuat. Yang lebih kuat adalah pelataran di bawah jendela kamar itu. Seratus tahun yang lalu, di pelataran yang sama, seseorang pernah berdiri di hadapannya dan membuktikan bahwa ia sanggup menyusun kalimat untuk menghancurkan apa pun yang perlu dihancurkan, dua hari sebelumnya, dengan baik.

Lalu ia mengerjakan hal yang paling tidak ingin ia kerjakan, yaitu memeriksa kesimpulan itu dengan cara yang akan dipakai lawannya.

Apabila yang membunuh adalah orang yang menyusun kalimat di aula itu, maka ada satu hal yang tidak cocok, dan hal itu cukup besar.

Dua ratus tiga puluh satu orang hadir. Dua puluh sembilan mati dalam lima bulan.

Orang yang hendak menyingkirkan saksi dari satu malam tidak akan mengerjakannya dengan kecepatan dua puluh sembilan dari dua ratus tiga puluh satu dalam lima bulan, karena dengan kecepatan itu ia memerlukan tiga tahun lagi, dan karena pada kematian kedelapan atau kesembilan seluruh Caelrath sudah akan menghitung daftar hadir yang sama dengan yang baru saja dihitung Liora.

Kecuali orang tersebut memang menghendaki daftar itu dihitung.

Ia berhenti pada kalimat itu dan tidak meneruskannya, karena meneruskannya memerlukan jawaban atas pertanyaan tentang untuk apa, dan ia belum punya satu pun jawaban yang bisa ia pertahankan untuk pertanyaan itu.

Ia menambahkan satu baris lagi di lembar di dalam bajunya.

Siapa lagi di gedung ini yang hadir di aula malam itu dan masih hidup.

Jawaban atas pertanyaan itu ia ketahui tanpa perlu membuka gulungan mana pun, karena ia melihat kedua nama itu dengan matanya sendiri. Yang satu di lembar pertama, di baris keempat dari atas. Yang satu lagi di baris terakhir lembar kedua, di bawah garis, bersama para pembawa pesan.

Tuan Putri Caelrath. Dan Lucan Ferrant, yang pada malam itu masih juru tulis bantu.

Lucan datang ke kamarnya satu lonceng kemudian.

Ia mengetuk dua kali, pelan, lalu menunggu di luar sampai dipersilakan, dan itu sendiri sudah adalah sesuatu, karena tidak ada seorang pun di Vaernholm yang perlu meminta izin untuk masuk ke kamar tamu dari Morrowyn.

“Maaf atas jamnya,” katanya. “Saya mau bertanya dua hal, dan saya lebih suka menanyakannya sebelum pagi.”

“Tanyakan.”

“Pertama, apakah Anda baik-baik saja?”

Liora menatapnya.

“Itu pertanyaan sungguhan,” kata Lucan. “Anda berdiri di ruang arsip selama satu menit menghadap dinding. Saya melihatnya. Kalau ada sesuatu di dalam daftar itu yang menyangkut Anda sendiri, saya ingin tahu, karena saya yang akan mengurus akibatnya.”

“Saya baik-baik saja.”

“Baik.” Ia tidak mendesak. Ia tidak pernah mendesak. “Kedua, apa yang Anda baca di dua baris terakhir lembar kedua?”

Ruangan itu terasa sedikit lebih dingin daripada semenit sebelumnya.

“Saya tidak membaca apa-apa,” kata Liora. “Kertasnya sudah digulung.”

“Ah,” kata Lucan. “Saya kira Anda sempat.”

“Tidak.”

“Kalau begitu saya keliru.” Ia menunduk sedikit, dengan sopan, sebagaimana ia selalu menunduk. “Tidurlah, Pemegang Keputusan. Besok panjang.”

Ia menutup pintu dengan pelan dari luar.

Liora duduk di tempat tidur itu dengan punggung lurus selama sisa malam, menghadap pintu, dan menjelang subuh ia mengeluarkan pisau wol tua dari saku mantelnya, yang belum ia sentuh sejak masuk gerbang Vaernholm, lalu meletakkannya di bawah bantal.
`
  },
  {
    id: 25,
    label: "Chapter 25",
    judul: "Tangan yang Berhenti",
    waktu: "Hari kelima puluh lima sampai hari keenam puluh dua Musim Luruh, Tahun Perjanjian 109",
    tempat: "Pelataran Latihan dan Galeri Lantai Dua, Istana Vaernholm",
    sudut: "Ash kept by Liora",
    gambar: "galeri",
    sisi: "vaernholm",
    cuaca: "debu",
    musik: "ancaman",
    latar: "lorong",
    teks: String.raw`
Ruang arsip tetap tertutup selama empat hari.

Liora meminta izin tertulis tiga kali. Permintaan pertama tidak dijawab. Permintaan kedua dijawab dengan satu kata, yaitu belum. Permintaan ketiga dijawab oleh Lucan, yang datang membawa kabar bahwa Tuan Putri sedang menangani urusan Dewan Tinggi dan akan mempertimbangkannya pada akhir minggu.

[[tokoh:lucan]]

[[tokoh:liora]]

[[tokoh:evangeline]]

Sementara itu, pekerjaan berjalan. Liora memeriksa empat tempat lagi, melatih dua dari empat orang Morrowyn yang baru datang, dan menuliskan laporan harian yang diserahkan kepada juru tulis dan tidak pernah dibalas.

Keempat orang Morrowyn itu tiba pada hari kedua, dan Liora mengerjakan pelatihan mereka di pelataran belakang, di tempat yang dipilihnya sendiri karena pelataran belakang mempunyai tiga permukaan yang berbeda dalam jarak dua puluh langkah.

Mereka orang-orang yang ia sebutkan namanya sendiri dalam surat kepada Oren. Dua laki-laki, dua perempuan, semuanya di bawah empat puluh tahun, semuanya cukup muda untuk belum punya pendapat tentang Caelrath dan cukup tua untuk sudah bisa mengerjakan lereng sendirian.

Yang paling sulit diajarkan bukan cara mencari.

Yang paling sulit diajarkan adalah cara berhenti mencari.

“Kalian akan masuk ke dalam lingkaran itu dan tidak menemukan apa-apa,” katanya pada pagi pertama. “Itu bukan kegagalan kalian. Di dalam lingkaran memang tidak ada apa-apa, dan tugas kalian bukan mencari di dalamnya, melainkan menentukan di mana persisnya tepinya dan apa yang ada di luar tepi itu yang tidak seharusnya ada.”

“Bagaimana kami tahu apa yang tidak seharusnya ada?” tanya salah satu perempuan.

“Kalian tidak tahu. Kalian menuliskan semuanya, dan orang lain yang memutuskan.”

“Jadi kami hanya menuliskan?”

“Kalian menuliskan,” kata Liora, “dan kalian tidak menebak, dan kalian tidak menambahkan satu pun hal yang kalian kira akan menyenangkan orang yang membacanya. Kalau kalian menebak sekali saja dan tebakan itu dipakai, akan ada orang yang digantung karenanya, dan orang itu kemungkinan besar pelayan.”

Ia mengajarkan hal itu dua kali sehari selama empat hari, dengan kalimat yang hampir sama persis, dan baru pada hari ketiga ia menyadari dari mana ia mengambil cara mengajar itu.

Dari ruangan penuh buku, dua musim dingin, dengan satu jari di bawah setiap kata.

Salah seorang dari keempat orang itu bertanya pada hari ketiga apakah benar Tuan Putri Caelrath dulu memanggil Pemegang Keputusan dengan sebutan anjing.

“Benar.”

“Dan sekarang beliau memerintahkan seluruh istana memanggil Anda dengan sebutan Anda.”

“Juga benar.”

“Yang mana yang sungguhan?”

“Keduanya sungguhan,” kata Liora. “Itu yang paling perlu kalian mengerti sebelum tinggal di gedung ini. Di sini orang tidak berpura-pura. Mereka mengerjakan apa pun yang berguna, sepenuh hati, dan mereka berhenti mengerjakannya pada hari benda itu berhenti berguna, juga sepenuh hati.”

Pada hari kelima, seorang pemuda mati di desa manusia di kaki bukit, satu jam perjalanan dari gerbang.

Liora mengetahuinya dari pelayan dapur, bukan dari laporan.

Ia turun ke desa tersebut pagi itu juga, dengan dua dari empat orang Morrowyn, tanpa meminta izin siapa pun.

Pemuda itu berumur sembilan belas tahun dan bekerja mengangkut batu. Ia ditemukan di jalan setapak antara rumahnya dan sumur, pada jarak dua puluh langkah dari pintu rumahnya sendiri, oleh ibunya, pada waktu subuh.

Pakaiannya tergeletak rapi di jalan setapak itu, dengan sepatu masih terikat, dan di dalam pakaian itu hanya ada abu.

Itu bagian yang tidak pernah bisa Liora bawa pulang ke Dunhollow dengan kalimat yang pantas. Vampir yang mati memang meninggalkan abu, dan kaumnya sudah menyiapkan peti untuk itu. Manusia seharusnya meninggalkan dirinya sendiri, seluruhnya, supaya ada yang bisa dimandikan dan dikubur oleh orang yang melahirkannya.

Ibunya duduk di tanah di sebelah pakaian anaknya dan tidak mau berdiri, dan ketika Liora berlutut di sebelah perempuan tersebut, perempuan itu menanyakan satu pertanyaan yang tidak bisa dijawab oleh siapa pun di dalam gedung di atas bukit.

“Dia sakit apa?”

Liora mencium jalan setapak itu sampai ke sumur dan kembali lagi, dua kali, dan di dua puluh langkah terakhir sebelum pintu rumah itu tidak ada bau apa pun sama sekali.

Ia mencari Evangeline di ruang kerja, tidak menemukannya, mencarinya di aula, tidak menemukannya, dan akhirnya menemukannya di galeri panjang di lantai dua, sedang berjalan sendirian di depan deretan lukisan dengan dua orang juru tulis mengikuti di belakang pada jarak sepuluh langkah.

“Ada yang mati kemarin malam,” kata Liora.

“Saya tahu.”

“Saya tidak diberi tahu.”

“Anda baru saja diberi tahu.”

“Oleh pelayan dapur, dua puluh jam sesudahnya.” Liora menyamakan langkahnya. “Kesepakatan kita menyebutkan empat puluh enam tempat. Ini tempat keempat puluh tujuh, dan saya mengetahuinya dari orang yang mengantar air panas.”

“Orang itu manusia dan tinggal di luar tembok. Dia tidak masuk daftar.”

“Dia masuk daftar sejak Anda menandatangani kertas yang menyebut empat belas orang Anda yang juga tidak masuk daftar.”

Evangeline berhenti berjalan.

“Keluar,” katanya kepada kedua juru tulis itu, dan keduanya keluar dari galeri dengan kecepatan yang hanya dimiliki orang yang sudah lama bekerja di gedung itu.

Galeri itu panjang, tiga puluh langkah, dengan jendela tinggi di satu sisi dan lukisan di sisi lain. Lukisan-lukisan itu lukisan Wangsa Veyra, tujuh generasi, dan yang terakhir di deretan adalah lukisan seorang laki-laki berambut terang yang berdiri dengan satu tangan di atas bahu seorang anak perempuan berumur sekitar enam tahun.

[[bukti:lukisan-veyra]]

[[lokasi:galeri]]

Liora belum pernah melihat lukisan itu selama sembilan tahun ia tinggal di gedung itu, karena pelayan tidak masuk ke galeri lantai dua.

“Buka arsipnya,” kata Liora.

“Tidak.”

“Berikan alasannya.”

“Saya tidak berutang alasan kepada siapa pun di gedung ini, apalagi kepada tamu.”

“Kalau begitu saya akan menyebutkan alasan saya sendiri, dan Anda boleh membantahnya atau tidak.” Liora berdiri menghadapnya, dua langkah, di tengah galeri. “Dua puluh sembilan orang yang hadir di aula pada malam ketujuh belas Musim Luruh, Tahun Perjanjian 10, sudah mati. Saya menyebutkan tanggalnya di ruang arsip, dan dalam waktu kurang dari semenit Anda menutup ruangan itu untuk seluruh istana, termasuk untuk juru arsip Anda sendiri. Selama empat hari sesudahnya Anda tidak menjawab tiga permintaan saya, dan Anda menyuruh Tuan Ferrant yang menjawab yang ketiga.”

“Dan kesimpulan Anda?”

“Kesimpulan saya ada dua, dan saya akan menyebutkan keduanya.” Liora menarik napas. “Yang pertama, ada sesuatu di malam itu yang tidak boleh diketahui siapa pun, dan sekarang orang yang mengetahuinya sedang habis satu per satu.”

“Dan yang kedua?”

“Yang kedua, Anda yang sedang menghabiskan mereka.”

Galeri itu diam.

Di luar jendela, hujan mulai turun, pelan, dengan bunyi yang terdengar jelas karena tidak ada bunyi lain.

“Katakan sekali lagi,” kata Evangeline.

“Anda mendengarnya.”

“Saya mau Anda mengucapkannya sekali lagi sambil berdiri di tempat Anda berdiri sekarang.”

“Saya pikir Anda yang membunuh mereka,” kata Liora. “Dan saya pikir Anda membunuh mereka karena ada sesuatu pada malam itu yang akan menghancurkan Anda apabila terbuka, dan saya tidak tahu apa, karena saya sudah dibawa keluar ke pelataran ketika hal itu terjadi.”

Yang terjadi berikutnya terjadi lebih cepat daripada yang bisa diikuti siapa pun yang bukan vampir.

Liora tidak melihat tangan itu bergerak. Ia merasakan punggungnya membentur dinding di antara dua lukisan, merasakan pigura kayu patah di belakang bahunya, dan baru sesudah itu mendengar bunyinya.

Tangan di tenggorokannya tidak menekan. Hanya memegang.

“Anda tahu apa yang paling saya benci dari Anda?” kata Evangeline. Suaranya rata, dan wajahnya sedekat itu, dan tidak ada bagian dari wajah tersebut yang bergerak. “Anda pikir seratus tahun membuat Anda mengenal saya. Anda tinggal sembilan tahun di gedung ini, membawa kotak, dan Anda pulang dengan keyakinan bahwa Anda tahu isi kepala saya. Anda tidak tahu apa-apa. Anda tidak pernah tahu apa-apa.”

Liora berubah bentuk.

Ia tidak memutuskan untuk melakukannya, dan ia tidak punya izin tertulis untuk galeri lantai dua, dan keduanya tidak menjadi pertimbangan sama sekali pada saat itu.

Perubahan di dalam ruangan tertutup selalu merusak sesuatu. Kali ini yang rusak adalah dinding di belakangnya, karena bahunya melebar ke dalam plester, dan sebuah pigura jatuh dari paku dan pecah di lantai.

Ia melepaskan diri dari pegangan itu dan menyerang.

Liora sudah berkelahi dengan banyak hal dalam seratus delapan belas tahun. Beruang di tahun ketiga puluhnya. Empat orang bersenjata di Vren bawah. Banjir, yang merupakan lawan terburuk, karena banjir tidak berhenti untuk bernapas.

Ia belum pernah berkelahi dengan vampir yang sungguh-sungguh.

Mereka tiga kali lebih cepat, dan itu bukan ungkapan. Giginya mengenai udara dua kali di tempat Evangeline berdiri sepersekian detik sebelumnya. Yang ketiga kalinya ia tidak menyerang ke tempat Evangeline berdiri, melainkan ke tempat yang akan menjadi tempat Evangeline berikutnya, dan ia benar, dan giginya mengenai lengan.

[[gambar:pelataran]]

Ia menggigit sampai terasa tulang dan tidak melepaskannya.

Darah vampir rasanya seperti logam dingin dan tidak membuat siapa pun ingin meminumnya.

Evangeline tidak berteriak. Ia memukul kepala Liora dengan sisi tangan yang satu lagi, sekali, dan satu kali itu cukup untuk membuat galeri berputar dan untuk membuat rahangnya terbuka sendiri.

Sesudah itu Liora tidak lagi mengendalikan apa pun di dalam perkelahian itu.

Ia dibanting ke lantai dua kali. Yang kedua membuat tiga rusuknya patah, dan ia tahu persis bahwa tiga rusuknya patah karena ia pernah mematahkan dua di banjir dan mengenali bunyinya.

Ia bangkit lagi.

Ia bangkit lagi karena ia tidak tahu cara lain, dan karena pada saat itu, di dalam kepalanya, tidak ada lagi arsip, tidak ada lagi dua puluh sembilan nama, tidak ada lagi anak berumur delapan tahun di lereng, dan yang tersisa hanya pelataran dan dua ratus tiga puluh satu orang dan satu kalimat yang disusun dua hari sebelumnya.

Pukulan ketiga membuatnya kembali ke bentuk manusianya di tengah udara, yang tidak pernah terjadi kepadanya seumur hidupnya, dan yang ternyata jauh lebih menyakitkan daripada apa pun yang terjadi sebelumnya.

Ia mendarat di lantai batu galeri dengan punggung lebih dulu.

Dan kemudian ada tangan di tenggorokannya lagi, dan kali ini tangan itu menekan.

Liora tidak bisa bernapas. Lantai itu dingin. Di atasnya ada wajah yang tidak berubah sama sekali, dengan satu lengan berdarah yang menetes ke permadani galeri, dan di balik wajah itu ada langit-langit berhias yang baru pertama kali ia lihat dari posisi itu.

Ia tahu, dengan jernih dan tanpa panik, bahwa ia akan mati di galeri lantai dua Istana Vaernholm, sekitar seratus sembilan tahun setelah ia masuk gerbangnya untuk pertama kali.

Ia sempat berpikir bahwa Oren Vance akan menjadi pemegang keputusan yang baik.

Lalu tangan itu berhenti.

Bukan melonggar. Berhenti, dalam arti yang sesungguhnya, seperti sesuatu yang dimatikan dari ruangan lain.

Liora membuka matanya.

Tangan itu masih di tenggorokannya, dan tekanannya hilang seluruhnya, dan jari-jari itu bergetar.

Baru sekali ia melihat tangan itu bergetar, seratus tahun yang lalu, pada malam sebelum aula. Selebihnya, dalam sembilan tahun, pada malam rak kayu patah dua, pada malam di ruang bawah, pada setiap pagi ketika seseorang menyebut nama ayahnya yang terkurung di sayap barat, tangan itu tidak pernah bergetar.

Wajah di atasnya masih tidak berubah. Hal itulah yang paling sulit diterima dari seluruh kejadian tersebut. Wajah itu tetap sama persis, dan tangannya bergetar, dan keduanya milik orang yang sama.

Evangeline berdiri.

Ia berdiri dengan cara yang membutuhkan dua gerakan, bukan satu, dan ia mundur dua langkah, dan berdiri di tengah galeri dengan lengan kirinya mengalir darah ke lantai dan tidak melakukan apa pun untuk menghentikannya.

Liora berguling ke samping dan batuk darah ke permadani.

“Selesaikan,” katanya, ketika suaranya bisa dipakai.

Tidak ada jawaban.

“Kalau Anda memang membunuh dua puluh sembilan orang karena malam itu, maka saya orang ketiga puluh, dan saya satu-satunya yang ada di ruangan ini. Selesaikan.”

Evangeline memandangnya selama tiga tarikan napas.

Lalu ia berbalik dan berjalan keluar dari galeri, meninggalkan jejak darah dari tengah ruangan sampai ke pintu, dan tidak mengucapkan satu kata pun.

Pintu itu tidak dibanting. Ditutup dengan pelan, seperti semua pintu di gedung itu ditutup.

Lucan menemukan Liora dua puluh menit kemudian.

Ia datang bersama dua pelayan manusia dan satu tandu, yang berarti ia sudah tahu keadaannya sebelum masuk, yang berarti seseorang memberitahunya, dan Liora tidak punya tenaga untuk memikirkan siapa.

“Tiga rusuk,” kata Liora.

“Empat,” kata Lucan, setelah memeriksa. “Dan tulang selangka Anda retak. Jangan bicara dulu.”

“Dia pergi ke mana?”

“Ke kamarnya. Pintunya dikunci dari dalam.” Lucan memberi isyarat kepada kedua pelayan itu. “Angkat dari sisi kiri, jangan dari kanan.”

Mereka membawanya ke kamarnya, dan tabib istana datang pada malam harinya dan memeriksa rusuknya dari belakang, dan melihat garis-garis lama di punggungnya, dan tidak menanyakannya, dan Liora berbaring di tempat tidur di kamar yang sama dengan kamar yang ia tempati pada umur sebelas tahun, dengan empat rusuk patah dan tulang selangka retak dan tenggorokan yang berwarna ungu kehitaman selama dua minggu sesudahnya.

Ceritanya sampai ke dapur sebelum tandu itu sampai ke lantai dua.

Pada malam yang sama, ada empat versi yang beredar di Vaernholm. Dalam versi pertama, tamu dari Morrowyn menyerang Tuan Putri dan hampir berhasil. Dalam versi kedua, Tuan Putri menghukum tamu itu karena pengkhianatan. Dalam versi ketiga, keduanya berkelahi karena urusan seratus tahun yang lalu, dan versi ini satu-satunya yang mendekati benar, dan karena itu versi ini yang paling cepat hilang.

Versi keempat tidak berisi apa-apa kecuali satu kenyataan, yaitu bahwa ada darah Tuan Putri di permadani galeri lantai dua.

Versi keempat itu yang paling banyak diceritakan, karena di dalam gedung itu tidak ada seorang pun yang pernah melihat darah itu keluar dari tubuhnya.

Empat orang Morrowyn datang ke kamar Liora pada malam itu juga, keempatnya sekaligus, dan yang paling muda sudah mengemasi buntalannya.

“Kita pulang,” katanya.

“Tidak.”

“Pemegang Keputusan, dengan segala hormat, Anda tidak bisa duduk. Kalau mereka bisa melakukan itu kepada Anda, mereka bisa melakukannya kepada kami dalam satu napas.”

“Mereka bisa melakukannya kepada kalian sejak hari pertama,” kata Liora. “Itu tidak berubah sama sekali kemarin.”

“Lalu apa yang berubah?”

Liora memikirkan pertanyaan itu lebih lama daripada yang bisa ia tanggung dengan empat rusuk patah.

“Saya yang menuduh lebih dulu,” katanya akhirnya. “Di dalam rumahnya sendiri, tanpa bukti yang cukup, dan dengan suara keras. Kalau salah seorang dari kalian melakukan hal yang sama di dewan Dunhollow, saya juga akan menjatuhkan kalian ke lantai.”

“Anda tidak akan mematahkan empat rusuk kami.”

“Tidak,” kata Liora. “Karena saya bisa memilih. Dia tidak bisa.”

Kalimat itu keluar sebelum ia memeriksanya, dan sesudah keluar, ia tidak menariknya, dan keempat orang itu pulang ke kamar masing-masing dan tidak ada satu pun dari mereka yang berkemas lagi sesudah malam itu.

Liora memandangi langit-langit kamar itu sampai pagi, dan memikirkan kalimatnya sendiri, dan tidak menemukan satu pun alasan mengapa ia membela orang yang baru saja mencekiknya di lantai.

Pintu kamar Tuan Putri Caelrath tetap terkunci selama tiga hari.

Tidak ada yang masuk. Makanan diletakkan di depan pintu dan tidak diambil. Dewan Tinggi mengirim dua utusan dan keduanya kembali tanpa diterima. Pada hari kedua, Lucan berdiri di depan pintu itu selama satu jam penuh dan berbicara dengan nada rendah kepada daun pintu, dan tidak ada yang tahu apa yang ia katakan.

Pada hari keempat, pintu itu terbuka, dan Tuan Putri Caelrath keluar dengan gaun bersih dan lengan kiri yang dibalut rapi, dan mengadakan sidang pagi seolah-olah empat hari itu tidak ada.

Luka gigitan di lengan kirinya tidak sembuh selama lima bulan. Gigitan werewolf memang begitu pada kaum mereka. Selama lima bulan itu, setiap pagi, ada pelayan yang mengganti balutannya, dan setiap pagi Tuan Putri menolak memakai lengan panjang yang menutupinya.

Liora memperhatikan hal itu dan tidak mengerti artinya, dan ia memberi hal itu tafsiran yang paling masuk akal menurut seratus tahun pengalamannya, yaitu bahwa orang itu sedang memamerkan luka sebagai peringatan kepada seluruh istana tentang apa yang terjadi kepada siapa pun yang menyentuhnya.

Tafsiran itu masuk akal pada setiap buktinya.

Ia menuliskannya di lembar yang ia simpan di dalam bajunya, di bawah empat baris sebelumnya, dengan tangan kiri karena tangan kanannya tidak bisa dipakai selama tiga minggu.

Dan di bawahnya lagi, paling akhir, ia menuliskan satu pertanyaan yang tidak ia tunjukkan kepada siapa pun dan tidak ia coret.

Mengapa berhenti?
`
  },
  {
    id: 26,
    label: "Chapter 26",
    judul: "Satu Malam Tanpa Pertengkaran",
    waktu: "Hari kedelapan Musim Kelam, Tahun Perjanjian 109",
    tempat: "Desa Harrowfield dan sebuah rumah kosong di jalan pulang",
    sudut: "Ash kept by Liora",
    gambar: "rumah-kosong",
    sisi: "abu",
    cuaca: "hujan",
    musik: "dongeng",
    latar: "hujan",
    teks: String.raw`
Rusuk Liora membutuhkan tiga puluh sembilan hari, dan pada hari keempat puluh ia menunggang kuda ke Harrowfield bersama dua orang Caelrath dan satu orang Morrowyn, dan Tuan Putri Caelrath ikut karena kesepakatan menyebutkan tujuh tempat pertama.

[[tokoh:liora]]

[[tokoh:evangeline]]

Ini tempat kelima.

Harrowfield adalah desa manusia, dua ratus jiwa, tiga jam berkuda dari gerbang Vaernholm. Mereka menanam gandum hitam dan memelihara kambing dan membayar pajak kepada sebuah wangsa yang mereka kira keluarga bangsawan biasa yang tinggal di kastel besar dan jarang keluar.

[[lokasi:harrowfield]]

Mereka tidak tahu apa-apa. Itu aturan tertua Caelrath, dan satu-satunya aturan yang tidak pernah dilanggar siapa pun dalam empat ratus tahun.

Jadi rombongan itu masuk Harrowfield sebagai pemeriksa pajak.

“Jangan bicara,” kata Lucan kepada Evangeline, di jalan, dengan nada yang tidak pernah ia pakai di dalam tembok.

[[tokoh:lucan]]

“Saya bisa berbicara dengan manusia.”

“Tuan Putri bisa memerintah manusia. Itu lain.”

Liora menoleh untuk melihat apakah kalimat itu akan berakibat sesuatu, dan ternyata tidak. Evangeline hanya menarik tudungnya lebih rendah dan tidak membantah.

Mereka masuk desa itu pada tengah hari, dan Liora memperhatikan bagaimana sebuah desa manusia menerima pemeriksa pajak.

Tidak ada yang menyapa dan tidak ada yang bersembunyi. Orang-orang berhenti mengerjakan apa yang sedang mereka kerjakan, berdiri, dan menunggu sampai rombongan itu lewat, dan kemudian meneruskan pekerjaan mereka. Dua perempuan di pintu rumah menghitung jumlah kuda dengan mata dan tidak dengan jari.

Seorang anak laki-laki berumur enam atau tujuh tahun berlari di samping kuda Liora selama dua puluh langkah sebelum ditarik ibunya ke pinggir jalan.

“Mereka tidak takut,” kata Liora.

“Mereka takut,” kata Lucan. “Pada pajaknya. Itu jauh lebih mudah ditanggung daripada takut pada hal yang sebenarnya, dan karena itu kami tidak pernah mengubah ceritanya selama empat ratus tahun.”

“Dan kalau suatu hari mereka tahu?”

“Maka mereka akan membakar kastel besar yang jarang keluar penghuninya,” kata Lucan, “dan kami akan membunuh mereka seluruhnya dalam tiga malam, dan sesudah itu tidak ada lagi yang menanam gandum hitam di lembah ini.”

Ia mengatakannya seperti orang yang sedang menyebutkan harga barang di pasar.

Di belakang mereka, Evangeline tidak ikut berbicara sepanjang perjalanan melewati desa itu, dan tudungnya tetap rendah, dan ia tidak menoleh ke arah anak laki-laki yang berlari itu sekali pun.

Liora memperhatikan hal itu juga, dan menyimpannya, dan tidak tahu harus meletakkannya di sebelah mana.

Di Harrowfield, yang mati adalah satu keluarga, empat orang, di dalam satu rumah, pada malam yang sama.

Kepala desa membawa mereka ke rumah itu dan berdiri di ambang pintu dan tidak mau masuk.

“Sudah tiga minggu,” katanya. “Kami tidak menyentuh apa pun. Kami tidak tahu harus bagaimana dengan—” Ia berhenti. “Dengan yang di dalam itu.”

“Anda tidak menguburnya?” tanya Liora.

“Mengubur apa, Nyonya?” Laki-laki itu mengangkat kedua tangannya sedikit, telapak ke atas, dan gerakan itu mengandung seluruh keterangan yang tidak bisa ia ucapkan. “Kami pikir itu wabah. Lalu kami pikir itu api yang aneh. Lalu kami berhenti berpikir.”

Rumah itu rumah petani gandum hitam yang berhasil, dengan dua ruangan, dan dengan pintu yang dipasang menghadap ke arah yang benar untuk angin lembah itu.

Liora masuk lebih dulu.

Ada empat set pakaian di dalam rumah itu. Dua dewasa di meja. Satu anak di dipan. Satu bayi di keranjang gantung, dan keranjang itu masih bergoyang sedikit ketika angin masuk dari pintu, dan tidak ada seorang pun di ruangan itu yang sanggup menghentikannya.

Tidak ada tanda perlawanan di kedua ruangan itu. Tidak ada kursi yang terbalik, tidak ada pintu yang pecah, tidak ada mangkuk yang jatuh dari rak.

Liora bekerja selama empat jam.

Ia menemukan yang sama dengan sebelumnya, kecuali satu hal. Di Harrowfield, lingkaran pucat di lantai tanah ada empat, dan keempatnya bersinggungan di tepinya, dan di tempat keempat lingkaran itu bertemu, tanah menjadi lebih pucat daripada di mana pun.

Liora tetap berdiri di sana sesudah tidak ada lagi yang perlu diperiksa, kemudian keluar, berdiri di halaman, dan menarik napas sampai dalam, tiga kali. Ketiga tarikan napas itu tidak menolong sama sekali, karena udara di halaman rumah itu berbau seperti udara mana pun di lembah tersebut, yaitu berbau gandum hitam, asap kayu, dan hujan yang akan datang.

Di dalam rumah itu tidak ada bau apa pun.

Batasnya ada di ambang pintu depan, setajam tepi penggaris, dan di luar batas itu dunia berbau sebagaimana mestinya, dan di dalam batas itu tidak ada apa-apa.

Ia sudah berdiri di tepi batas semacam itu dua kali sebelumnya, keduanya di dalam gedung besar di atas bukit, di ruangan yang berlantai batu dan berlampu dinding.

Ini yang pertama di rumah yang berlantai tanah.

Lucan Ferrant mengerjakan bagiannya di halaman, dengan papan tulis kecil di tangan kiri, menanyakan kepada kepala desa berapa lama keluarga itu tinggal di sana, siapa yang terakhir melihat mereka hidup, apakah ada orang asing yang lewat pada minggu itu, dan berapa harga gandum hitam di pasar Harrowfield pada musim panas lalu.

Pertanyaan yang terakhir itu tidak ada hubungannya dengan kematian siapa pun, dan Liora menyadari dua hari kemudian bahwa pertanyaan itu satu-satunya pertanyaan yang membuat kepala desa itu berhenti gemetar.

Evangeline masuk ke rumah itu paling akhir, sendirian, dengan tudung masih terpasang.

Ia berada di dalam selama waktu yang kira-kira cukup untuk berjalan melalui kedua ruangan itu dengan langkah biasa.

Ia tidak mendekati keranjang gantung itu.

“Jadi yang empat terjadi berurutan dalam satu malam,” katanya kepada Liora, ketika ia keluar.

“Atau hampir bersamaan.”

“Satu malam, satu rumah, empat orang. Di Vaernholm, satu malam, satu aula, dua orang.” Evangeline melihat ke arah ladang. “Benda itu bisa mengambil lebih dari satu.”

Lalu ia berhenti di halaman dan memberikan tiga perintah kepada Lucan dengan suara yang terdengar sampai ke pagar, dan ketiga perintah itu mengenai pajak.

Pajak desa Harrowfield untuk tahun itu dihapus. Pajak tahun berikutnya diturunkan sepertiga. Dan empat puluh karung gandum benih dikirim dari gudang wilayah ke lumbung desa sebelum musim tanam, atas nama pemegang wilayah yang pada saat itu sudah menjadi abu di baris ketiga ruang kain Vaernholm, dan desa itu tidak perlu diberi tahu bahwa pemegang wilayahnya sudah mati.

“Dengan alasan apa, Tuan Putri?” tanya Lucan.

“Gagal panen.”

“Panen tahun ini bagus.”

“Maka tulis gagal panen tahun depan,” kata Evangeline, “dan jangan tanyakan lagi.”

Mereka berangkat pulang terlambat, karena kepala desa meminta mereka menunggu sampai urusan pajak yang dipura-purakan itu selesai dipura-purakan, dan karena Lucan berkeras menyelesaikannya dengan baik supaya tidak ada yang curiga.

Evangeline naik ke kudanya sendiri tanpa menunggu siapa pun, dan punggungnya tetap lurus sepanjang jalan keluar dari desa tersebut, dan ia tidak melihat ke arah rumah itu satu kali pun.

Hujan turun satu jam kemudian, dan satu jam sesudahnya penyeberangan kecil di anak Sungai Vren sudah tidak bisa dilewati kuda.

“Ada rumah kosong di tanjakan,” kata orang Morrowyn yang ikut, seorang laki-laki muda bernama Hadric. “Bekas peternakan. Atapnya masih ada.”

“Berapa jauh?”

“Setengah jam.”

Lucan memutuskan untuk membawa dua orang Caelrath dan Hadric kembali ke Harrowfield untuk meminjam tali dan papan, karena air akan turun sebelum pagi dan mereka bisa menyeberang pada dini hari.

Itu keputusan yang wajar dan ia menjelaskannya dengan baik, dan baru berbulan-bulan kemudian Liora memikirkan kembali betapa rapi keputusan itu meninggalkan dua orang di satu rumah kosong sepanjang malam.

Rumah itu satu ruangan, dengan perapian batu yang masih utuh dan lantai tanah dan sebuah meja yang kakinya patah satu.

Liora menyalakan api. Evangeline duduk di lantai bersandar ke dinding, dengan jarak lima langkah, dan melepas tudungnya.

Untuk satu jam pertama, tidak ada yang bicara.

Lalu Liora mengeluarkan roti dan keju dari buntalannya dan mulai makan, dan menyadari bahwa ia makan di depan orang yang tidak bisa makan, dan berhenti.

“Teruskan,” kata Evangeline. “Saya sudah melihat orang makan selama seratus enam belas tahun. Saya tidak akan mati karena melihatnya lagi.”

“Anda tidak lapar?”

“Saya selalu lapar. Itu dua hal yang berbeda.”

Liora meneruskan makannya.

“Mengapa kejunya dibungkus daun?” tanya Evangeline setelah beberapa saat.

Pertanyaan itu begitu kecil sehingga Liora sempat mengira ia salah dengar.

“Supaya tidak kering.”

“Daun apa?”

“Daun bakung air. Tumbuh di tepi Vren. Baunya tidak pindah ke kejunya.”

“Hm.”

Itu saja. Tetapi sesudah itu ada sesuatu yang terbuka di dalam ruangan tersebut, dan Liora tidak pernah bisa menjelaskan apa persisnya.

Mereka berbicara selama lima jam.

Bukan tentang yang mati, dan bukan tentang seratus tahun, dan bukan tentang satu pun hal yang pernah membuat mereka saling membentak di dalam lumbung atau galeri.

Mereka berbicara tentang atap rumah Maret yang sirapnya diganti enam lembar. Tentang jalan batu Dunhollow yang dibangun enam puluh tahun lalu dan sudah bergelombang di tiga tempat karena tanahnya turun. Tentang juru arsip Vaernholm yang ternyata menyimpan kucing di ruangan kesebelas selama empat puluh tahun dan mengira tidak ada yang tahu, padahal semua orang tahu, termasuk Tuan Putri.

[[gambar:harrowfield]]

“Mengapa dibiarkan?” tanya Liora.

“Karena orang yang punya satu rahasia kecil yang ia jaga dengan senang hati biasanya tidak mencari rahasia besar untuk dijual.”

“Itu kalimat yang mengerikan.”

“Itu kalimat yang benar. Keduanya bisa sekaligus.”

Pada jam kedua mereka membicarakan atap.

Itu bukan basa-basi. Rumah peternakan tersebut beratap sirap dan setengah dari sirap itu sudah berlumut, dan Liora menyebutkan bahwa yang berlumut hanya sisi utaranya, dan Evangeline bertanya mengapa.

“Karena matahari tidak sampai ke sana.”

“Itu saya tahu. Mengapa lumutnya tidak pindah ke sisi selatan pada musim hujan?”

“Karena sirap sisi selatan kering dalam setengah hari, dan lumut memerlukan tiga hari basah berturut-turut untuk mulai.”

“Dari mana Anda tahu angkanya?”

“Dari mengganti sirap selama tujuh puluh satu tahun.”

Evangeline diam sebentar.

“Saya tidak pernah mengganti satu pun sirap seumur hidup saya,” katanya.

“Saya tahu.”

“Dan saya tidak akan pernah melakukannya, karena gedung saya beratap batu tulis, dan karena ada empat puluh orang yang dibayar untuk mengerjakannya.” Ia memandang api. “Tetapi tidak ada satu orang pun dari empat puluh orang itu yang bisa memberi tahu saya berapa hari lumut memerlukan untuk mulai, karena tidak ada satu pun dari mereka yang pernah saya tanyai.”

Itu kalimat terpanjang yang pernah Liora dengar dari mulut itu yang tidak berisi perintah, angka, atau hinaan.

Ia tidak menanggapinya, karena menanggapinya akan menghentikannya.

Pada jam ketiga, Liora bertanya tentang hal yang sudah seratus tahun ia simpan dan tidak pernah ia rencanakan untuk ditanyakan di rumah peternakan kosong.

“Mengapa Anda mengajari saya membaca?”

Api berderak. Di luar hujan belum berhenti.

“Karena Anda mengambil berkas yang salah tiga kali berturut-turut,” kata Evangeline. “Dan karena saya tidak sabar.”

“Dua musim dingin, setiap malam, dengan jari di bawah setiap kata.”

“Anda lambat sekali.”

“Itu bukan jawaban.”

“Itu jawaban yang Anda dapat.”

Liora membiarkannya. Ia sudah tahu jawabannya sendiri, dan jawabannya adalah pelayan yang bisa membaca lebih berguna daripada yang tidak, dan ia sudah menuliskannya di lembar di dalam bajunya, dan malam itu, di depan api, ia tidak lagi sepenuhnya memercayai tulisannya sendiri, dan hal itu belum pernah terjadi dalam seratus tahun.

Pada jam keempat, ia bertanya tentang empat belas orang.

“Anda bilang hukum Anda tidak menghitung mereka sebagai warga.”

“Tidak.”

“Apakah Anda tahu nama mereka?”

Evangeline memandang api.

“Hesper Dane. Marta Oll. Benin, tanpa nama keluarga, dari Harrowfield, umur enam belas. Yorrick Sem. Anna Sem, istrinya. Kett si tukang cuci, yang tidak pernah mengatakan nama keluarganya kepada siapa pun selama tiga puluh tahun. Rolan Fisk. Dua anak Fisk, Mira dan Tove. Sarabeth Nunn. Odo. Pell. Gregor yang bekerja di kandang. Dan Vanya, yang baru dua minggu di gedung itu dan belum sempat dicatat di daftar tugas mana pun.”

Ia menyebutkan keempat belas nama itu tanpa berhenti, tanpa mengingat-ingat, dan tanpa menoleh dari api sekali pun.

Liora tidak mengatakan apa-apa selama mungkin satu menit penuh.

“Anda hafal.”

“Saya menghafal segala hal. Itu bukan kebajikan, itu kebiasaan.”

“Empat belas orang yang tidak masuk daftar mana pun di gedung Anda, dan Anda hafal urutannya, termasuk yang belum sempat dicatat.”

“Jangan,” kata Evangeline.

“Jangan apa?”

“Jangan membangun apa pun di atas itu.”

Di luar, hujan mulai mereda.

Mereka diam lagi, dan diam kali ini bukan diam yang sama dengan diam jam pertama, dan keduanya tahu itu.

Menjelang pagi, api tinggal bara, dan Liora bersandar ke dinding dengan satu lutut tertekuk dan rusuknya yang baru sembuh terasa berdenyut tipis, dan ia mengantuk, dan karena ia mengantuk ia lengah.

“Ev—”

Ia berhenti pada suku kata kedua.

Ia berhenti sendiri, tanpa ada yang menghentikannya, dan ia merasakan seluruh tubuhnya menegang karena menyadari apa yang hampir keluar dari mulutnya untuk pertama kalinya sejak ia berumur sembilan belas tahun.

Tetapi satu suku kata itu sudah keluar.

Di seberang perapian, Evangeline tidak bergerak.

Lalu ia berkata, sama ratanya seperti ketika ia menyebutkan empat belas nama satu jam sebelumnya:

“Anak gembala Anda itu. Yang di lereng.”

Liora menoleh.

“Dia satu nama dari lima puluh dua,” kata Evangeline. “Saya tidak mengerti mengapa seluruh kaum Anda berhenti bekerja selama tiga hari untuk satu nama dari lima puluh dua. Itu bukan berkabung, itu pemborosan. Dan Anda mengizinkannya.”

Ruangan itu sangat sunyi.

“Namanya Senna Rennet,” kata Liora.

“Saya tahu namanya.”

“Anda baru saja menyebut empat belas nama tanpa berhenti sekali pun.”

“Dan saya tidak berhenti bekerja tiga hari untuk satu pun dari mereka.”

Liora bangkit. Ia mengambil buntalannya, membuka pintu rumah peternakan itu, dan berjalan keluar ke halaman yang becek, dan berdiri di sana di bawah sisa hujan sampai subuh, dengan punggung menghadap pintu.

Ia tidak masuk lagi.

Lucan datang satu jam setelah fajar dengan tali dan papan dan empat orang, dan menemukan Tuan Putri Caelrath duduk sendirian di dalam rumah kosong di depan perapian yang sudah mati, dan tamu dari Morrowyn berdiri di luar di tengah lumpur dengan rambut basah seluruhnya.

“Ada apa?” tanyanya kepada Liora, pelan.

“Tidak ada.”

“Pemegang Keputusan—”

“Tidak ada apa-apa, Tuan Ferrant. Kita terlambat. Ayo.”

Di perjalanan pulang, Liora menyusun ulang seluruh malam itu di kepalanya, dari kejunya sampai keempat belas nama, dan menyusunnya dengan jujur, dan sampai pada dua kemungkinan yang sama kuatnya.

Yang pertama, orang itu memang berpikir seperti itu tentang seorang anak berumur delapan tahun, dan lima jam sebelumnya hanyalah lima jam ketika ia kebetulan tidak sedang memperlihatkannya.

Yang kedua, orang itu menunggu sampai ada yang hampir memanggilnya dengan nama lama, lalu memilih satu kalimat yang paling cepat menyelesaikan urusan, seperti ia selalu melakukannya, dua hari sebelumnya atau satu detik sebelumnya.

Liora memberi yang pertama bobot lebih besar.

Ia memberinya bobot lebih besar karena itu lebih mudah, dan ia tahu persis bahwa itu lebih mudah, dan ia tetap melakukannya, karena kemungkinan yang kedua mengharuskannya bertanya mengapa orang itu perlu menghentikan satu suku kata.

Dan pertanyaan itu, kalau ia izinkan masuk, akan menyeret seratus tahun ikut bersamanya.
`
  },
  {
    id: 27,
    label: "Chapter 27",
    judul: "Kambing Hitam yang Rapi",
    waktu: "Hari kedua puluh enam sampai hari ketiga puluh empat Musim Kelam, Tahun Perjanjian 109",
    tempat: "Ruang Dewan dan Pelataran Dalam, Istana Vaernholm",
    sudut: "Ash kept by Liora",
    gambar: "dewan",
    sisi: "vaernholm",
    cuaca: "salju",
    musik: "ancaman",
    latar: "lorong",
    teks: String.raw`
Lucan menyampaikan temuannya pada pagi hari kedua puluh enam, di ruang dewan, di depan Tuan Putri, sembilan anggota Dewan Tinggi, dan satu tamu dari Dataran Morrowyn yang hadir atas undangan tertulis.

[[tokoh:lucan]]

[[tokoh:evangeline]]

[[lokasi:ruang-dewan]]

Ia menyampaikannya seperti ia menyampaikan segala hal, yaitu pelan, berurutan, dan tanpa satu pun kalimat yang menyimpulkan lebih jauh daripada yang ditunjukkan kertasnya.

“Tuan Aldous Varn,” katanya. “Wilayah Tepi Timur. Empat ratus tujuh belas tahun.”

Ia meletakkan empat berkas di atas meja, satu per satu.

“Pertama, kehadiran. Tuan Varn ada di dua belas dari dua puluh satu tempat kematian di wilayah luar, dalam rentang tiga hari dari masing-masing kematian. Itu tercatat di buku penginapan dan di catatan pajak jalan, bukan dari keterangan siapa pun.”

“Kedua, pembelian. Rumah tangga Tuan Varn membeli minyak lampu tanah hitam sebanyak enam kali lipat dari kebutuhan wilayahnya selama empat bulan terakhir, dan tidak ada satu pun dari minyak itu yang sampai ke gudang wilayahnya.”

“Ketiga, kesempatan. Tuan Varn memegang kunci serep sayap timur Vaernholm selama tiga puluh tahun terakhir, karena ia yang mengurus perbaikan atap di sana. Kunci itu membuka delapan belas dari sembilan belas ruangan tempat orang kita mati di dalam tembok.”

“Dan keempat, kehadiran yang kedua.” Lucan meletakkan berkas terakhir. “Nama Tuan Aldous Varn ada di lembar pertama daftar hadir malam ketujuh belas Musim Luruh, Tahun Perjanjian 10, baris kedua puluh dua.”

Ruangan itu bergerak.

Liora memperhatikan bagaimana ruangan itu bergerak, dan ia mencatat bahwa yang membuatnya bergerak bukan tiga berkas pertama, melainkan yang keempat, karena yang keempat memberi mereka cerita, dan orang selalu lebih cepat memercayai cerita daripada angka.

[[tokoh:liora]]

“Apa hubungan malam itu dengan ini?” tanya salah seorang anggota dewan.

“Saya tidak tahu,” kata Lucan. “Saya hanya mencatat bahwa dua puluh sembilan orang yang hadir di aula malam itu sudah mati, dan bahwa orang yang kita curigai juga hadir di aula malam itu, dan bahwa ia masih hidup.”

Itu kalimat yang tersusun dengan sangat baik, dan Liora memikirkannya berbulan-bulan kemudian, dan setiap kali ia memikirkannya ia mengagumi kalimat itu dengan cara yang membuatnya mual.

Mereka menangkap Aldous Varn tiga hari kemudian.

Ia tidak melawan. Ia tua dengan cara yang hanya bisa dicapai vampir, yaitu tanpa tanda di tubuhnya dan dengan segalanya di caranya bergerak.

Dewan Tinggi memutuskannya dalam satu pertemuan yang berlangsung kurang dari dua jam, dan Liora hadir di pertemuan itu sebagai orang yang berdiri, bukan sebagai orang yang duduk.

Keempat berkas itu dibacakan berurutan. Pembelian minyak lampu tanah hitam enam kali lipat kebutuhan wilayah. Kehadirannya di dua belas tempat kematian di wilayah luar, masing-masing dalam rentang tiga hari. Kunci serep sayap timur, yang dipegangnya selama tiga puluh tahun. Dan namanya di daftar hadir malam ketujuh belas Musim Luruh, Tahun Perjanjian 10, baris kedua puluh dua.

Tidak ada satu pun dari keempat berkas itu yang berisi kebohongan.

Hal itu yang kemudian membuat Liora tidak bisa tidur selama tiga malam. Keempat berkas itu benar seluruhnya, disusun dengan rapi, dan disampaikan oleh orang yang menyebutkan sendiri bahwa setiap bagiannya bisa dibantah.

“Bagian ketiga lemah,” kata Lucan di depan sembilan anggota dewan. “Kunci serep seperti itu pernah dipegang oleh sembilan belas orang lain dalam empat puluh tahun terakhir, dan saya bisa menyebutkan kesembilan belasnya apabila dewan menghendaki. Saya memasukkannya hanya supaya dewan melihat bahwa saya tidak memilih-milih.”

Anggota dewan yang paling tua menanyakan apakah ada bagian yang kuat.

“Bagian pertama dan bagian keempat,” kata Lucan. “Bagian pertama menjelaskan caranya. Bagian keempat menjelaskan mengapa dia perlu melakukannya.”

“Dan bagian kedua?”

“Bagian kedua yang akan membuat dewan memutuskan malam ini, meskipun bagian kedua itu sebenarnya hanya jarak hari.”

Liora mengajukan dua keberatan pada pertemuan itu.

Yang pertama, bahwa minyak lampu tanah hitam tidak pernah ditemukan di satu pun ruangan tempat orang menjadi abu, dan bahwa orang yang membakar seorang vampir di dalam kamar tidurnya tidak bisa melakukannya tanpa membakar kamar tidurnya juga.

Keberatan itu dicatat.

Yang kedua, bahwa tidak satu pun dari empat belas pelayan manusia yang mati di gedung itu punya hubungan apa pun dengan Tuan Aldous Varn, dan bahwa pembunuh yang membunuh empat belas orang tanpa alasan bukan pembunuh yang menyusun rencana selama seratus tahun.

Keberatan itu juga dicatat.

Liora kemudian meminta salinan catatan rapat itu, dan kedua keberatannya memang ada di sana, tertulis lengkap, dengan kalimatnya sendiri, dan tidak satu pun anggota dewan yang membahas keduanya selama dua jam pertemuan itu.

Dicatat dan dibahas adalah dua hal yang berbeda di gedung itu, dan Liora memerlukan empat bulan untuk memahami bahwa yang pertama justru dipakai untuk menghindari yang kedua.

Sesudah itu dewan memungut suara, dan hasilnya tujuh berbanding dua, dan Tuan Putri Caelrath tidak memberikan suara sama sekali karena takhta tidak memberikan suara dalam perkara wilayah, dan takhta hanya menandatangani.

Evangeline menandatanganinya di ujung meja, sekali, tanpa membaca ulang, dan menyerahkannya kepada juru tulis di belakang bahu kirinya.

Liora memperhatikan tangan itu sepanjang tanda tangan tersebut, dan tangan itu tidak bergetar, dan ia menuliskan hal itu di lembarnya tanpa tafsiran apa pun.

Penangkapan itu dikerjakan pada dini hari di penginapan jalan, dua jam berkuda dari Vaernholm, karena Aldous Varn kebetulan sedang dalam perjalanan keliling tahunannya ketika perintah itu keluar.

Liora ikut, atas permintaannya sendiri, dan karena itu ia melihat bagian yang kemudian paling lama ia pikirkan.

Aldous Varn sudah berpakaian lengkap ketika mereka masuk.

Laki-laki itu berumur empat ratus tujuh belas tahun dan memegang Wilayah Varn selama tiga ratus tahun di antaranya, dan ia berdiri dari kursinya dengan cara orang yang sudah berlatih berdiri dari kursi itu setiap malam selama empat pekan.

Dini hari, di kamar penginapan jalan, dengan mantel terpasang, sepatu terikat, dan buntalan di atas meja yang sudah disusun rapi. Lilinnya menyala. Tidak ada tempat tidur yang terpakai.

“Anda menunggu kami,” kata Lucan.

“Saya menunggu seseorang selama empat pekan,” kata laki-laki tua itu. “Saya tidak tahu siapa yang akan datang, dan saya tidak tahu malam yang mana. Tetapi saya tahu bahwa dua orang yang bisa membenarkan keterangan saya sudah mati, dan orang yang mengetahui hal seperti itu akan berpakaian lengkap setiap malam.”

“Mengapa Anda tidak lari?” tanya Liora.

Ia menoleh kepadanya, dan memandangnya cukup lama untuk membuat dua pengawal di belakang Liora memindahkan berat badan.

“Ke mana?” katanya. “Saya empat ratus tujuh belas tahun, Nyonya. Saya sudah melihat tujuh orang lari dari gedung itu. Yang berhasil nol.”

Ia menyerahkan kedua tangannya sendiri untuk diikat, dan meminta izin membawa satu buku, dan izin itu ditolak, dan ia menerima penolakan tersebut dengan anggukan orang yang memang sudah menduganya.

Liora hadir di tiga pemeriksaan pertama, satu setiap hari, karena kesepakatan memberinya hak hadir, dan ia memakai hak itu.

Pada pemeriksaan pertama, Aldous Varn membantah semuanya dengan tenang dan terperinci. Minyak lampu itu dibeli untuk tanggul di wilayahnya, dan ia menyebutkan nama orang yang mengurusnya. Kunci serep itu dikembalikan sebelas tahun lalu, dan ia menyebutkan kepada siapa. Buku penginapan memang mencatat namanya karena ia memang berkeliling wilayah luar setiap tahun sejak dua ratus tahun lalu, dan ia menantang siapa pun untuk menunjukkan satu tahun ketika ia tidak berkeliling.

Pada pemeriksaan kedua, mereka memeriksa semua yang ia sebutkan.

Orang yang mengurus tanggul sudah mati, empat bulan lalu, dengan cara yang sama.

Orang yang menerima kunci serep sudah mati, lima bulan lalu, dengan cara yang sama.

Liora mencatat kedua hal itu di lembar di dalam bajunya, dan menuliskan satu kata di sebelahnya, yaitu rapi.

Pada pemeriksaan keempat, yang tidak ia hadiri, Aldous Varn mengaku.

Ia mengaku pada hari keempat tanpa diberi apa pun untuk diminum.

Liora membaca catatan pengakuannya pagi berikutnya, dua halaman, ditulis juru tulis dengan tulisan rapi, dan di dalam dua halaman itu ada tiga hal yang membuatnya berhenti membaca dan meletakkan kertasnya.

Aldous Varn mengaku membunuh empat puluh empat orang, padahal angkanya lima puluh dua.

Ia mengaku memakai minyak lampu tanah hitam, dan tidak ada kematian yang meninggalkan bekas minyak.

Dan ketika ditanya bagaimana caranya mengambil darah tanpa meninggalkan setetes pun, ia menjawab bahwa ia membakarnya dengan doa yang diajarkan ibunya.

Liora membawa ketiga hal itu kepada Evangeline pada sore yang sama.

“Saya tahu,” kata Evangeline.

“Anda tahu, dan tetap akan melaksanakannya.”

“Saya tahu, dan saya sudah membaca empat ratus pengakuan dalam hidup saya, dan saya tahu bahwa orang yang lapar mengarang bagian yang tidak ia ingat dan mengakui bagian yang ia lakukan, dan tugas saya adalah memisahkan keduanya.”

[[gambar:pelataran]]

“Dan bagaimana Anda memisahkannya?”

“Dengan bertanya apa yang tidak mungkin diketahui orang yang tidak melakukannya.”

“Dan dia menjawabnya?”

Evangeline tidak langsung menjawab, dan jeda itu adalah satu-satunya jawaban yang Liora bawa keluar dari ruangan itu.

Liora menyampaikan keberatan resmi pada pagi sidang, berdiri, di depan sembilan anggota dewan.

Ia menyampaikan tiga hal yang sama. Angka yang keliru. Minyak yang tidak ada bekasnya. Doa yang diajarkan ibunya.

Ia menambahkan satu hal lagi, yang paling penting dan paling tidak didengarkan.

“Dua orang yang bisa membenarkan keterangan Tuan Varn sudah mati dengan cara yang sama, keduanya sebelum ia ditangkap,” katanya. “Saya tidak mengatakan itu membuktikan ia tidak bersalah. Saya mengatakan seseorang yang tahu persis apa yang akan dikatakan Tuan Varn sudah lebih dulu menghapus keterangan yang membenarkannya. Itu bukan pekerjaan orang yang kita tangkap. Itu pekerjaan orang yang menyiapkan tangkapan.”

Ruangan itu mendengarkan dengan sopan sampai habis.

Lalu salah seorang anggota dewan bertanya berapa lama tamu dari Morrowyn itu akan tinggal di Vaernholm, dan sidang berjalan terus.

Keberatannya dicatat. Liora meminta salinannya dan memperolehnya, dan ia menyimpan salinan tersebut, dan salinan itu adalah satu-satunya hal dari seluruh bulan itu yang kemudian berguna.

Aldous Varn dieksekusi di pelataran dalam pada pagi hari ketiga puluh empat Musim Kelam, di depan dua ratus orang.

Evangeline melakukannya sendiri.

Liora berdiri di barisan kedua, karena ia tidak mau berdiri di barisan pertama dan tidak mau tidak hadir, dan dari barisan kedua ia bisa melihat dua hal sekaligus.

Yang pertama, Aldous Varn mengatakan sesuatu sebelum akhirnya, dan yang ia katakan bukan sumpah dan bukan kutukan, melainkan nama sebuah wilayah dan sebuah tahun, seperti orang yang sedang mengingatkan dirinya sendiri akan sesuatu. Tidak ada yang mencatatnya. Liora mencatatnya.

Yang kedua, selama seluruh pelaksanaan itu, Tuan Putri Caelrath tidak menoleh satu kali pun ke arah orang yang berdiri selangkah di belakang sisi kirinya.

Ia selalu menoleh. Dalam setiap sidang, setiap jamuan, setiap pembacaan perintah, Liora sudah memperhatikan bahwa orang itu menoleh ke kiri sekali atau dua kali, sependek apa pun, seperti orang memeriksa apakah sesuatu masih ada di tempatnya.

Pagi itu tidak sekali pun.

Nama wilayah dan tahun yang diucapkan Aldous Varn adalah Lereng Bakau dan Tahun Perjanjian 10.

Liora mengulanginya di dalam kepalanya sepanjang pagi itu supaya tidak hilang, dan menuliskannya begitu ia kembali ke kamarnya, dan kemudian berdiri cukup lama di depan tulisan itu.

Lereng Bakau ada di daftar. Kematian keempat dan kesembilan dalam catatan Lucan terjadi di sana, keduanya pada Musim Terang, keduanya di jalan.

Tahun Perjanjian 10 ada di dua lembar daftar hadir yang sekarang terkunci di ruang arsip.

Ia tidak tahu apa hubungan keduanya, dan pada pagi itu, di kamar lamanya, ia memutuskan satu hal yang kemudian menjadi salah satu keputusan terpenting yang pernah ia ambil di dalam gedung itu.

Ia memutuskan untuk tidak menanyakannya kepada siapa pun.

Tidak kepada Lucan Ferrant, yang menyusun keempat berkas itu. Tidak kepada Tuan Putri Caelrath, yang menutup ruang arsip dalam waktu kurang dari semenit. Tidak kepada juru arsip, yang akan melaporkan pertanyaan itu kepada salah satu dari keduanya dalam waktu satu hari.

Ia menyimpannya, dan menunggu, dan menunggu itu makan waktu empat puluh sembilan hari.

Malam harinya, Vaernholm mengadakan jamuan.

Itu tidak diumumkan sebagai perayaan. Menurut surat edarannya, itu adalah jamuan musim dingin yang sudah dijadwalkan sejak dua bulan lalu. Tetapi ada musik, dan ada anggur manusia untuk tamu manusia yang tidak ada, dan ada tiga puluh bangsawan yang tertawa dengan cara yang tidak terdengar di gedung itu selama lima bulan.

Liora bertahan selama satu jam.

Ia bertahan selama satu jam karena orang akan membicarakannya kalau ia tidak hadir sama sekali, dan karena ia ingin mendengar apa yang mereka katakan ketika mereka merasa aman.

Yang mereka katakan adalah bahwa sekarang semuanya sudah selesai, dan bahwa Tepi Timur akan dibagi, dan bahwa untung saja ada orang yang bekerja dengan tekun.

Tidak ada satu pun dari tiga puluh orang itu yang menyebutkan nama satu pun korban.

Ia keluar lewat pintu pelayan, karena pintu pelayan adalah satu-satunya jalan keluar dari aula jamuan yang tidak melewati siapa pun, dan ia berdiri di lorong sempit di baliknya untuk mengatur napasnya.

Vera ada di sana, sedang menunggu dengan nampan kosong.

“Pemegang Keputusan.”

“Vera.”

Perempuan itu melihat ke arah pintu aula, lalu ke arah Liora.

“Boleh saya mengatakan satu hal yang tidak ditanyakan kepada saya?”

“Selalu.”

“Rumah tangga Tuan Varn,” katanya. “Dua belas pelayan manusia. Mereka diberhentikan semua pada awal Musim Kelam, dengan upah empat bulan dan surat jalan.”

“Sebelum dia ditangkap.”

“Sembilan belas hari sebelumnya,” kata Vera. “Pelayan tahu kabar begitu dalam dua hari, Pemegang Keputusan. Dua belas orang keluar dari satu rumah sekaligus itu kabar besar di antara kami.”

“Siapa yang memberhentikan mereka?”

“Suratnya datang dari Vaernholm. Dengan segel wilayah, bukan segel istana. Tapi dibawa penunggang istana.”

Liora berdiri di lorong sempit itu dengan punggung ke dinding batu.

“Vera,” katanya. “Mulai sekarang, jangan ceritakan hal seperti ini kepada siapa pun selain saya. Jangan kepada juru tulis, jangan kepada kepala pelayan, dan jangan kepada orang yang paling baik kepada Anda di gedung ini.”

Perempuan itu tidak menjawabnya segera.

“Keluarga saya sudah lebih dari seratus tahun di sini,” katanya akhirnya. “Kami tidak pernah menceritakan apa pun kepada siapa pun. Anda orang pertama yang bertanya.”

Di kamarnya, Liora menulis surat kepada Oren Vance.

Surat itu pendek. Masa yang disepakati sudah diperpanjang satu kali dan akan habis dalam sebelas hari, dan ia meminta izin dewan kaumnya untuk tinggal dua bulan lagi, dan ia menuliskan alasannya dengan jujur sejauh yang bisa ia tuliskan di kertas yang akan melewati tujuh penyeberangan.

[[kertas:surat liora haleth]]

*Mereka sudah dua kali menghukum mati orang untuk hal ini. Dua-duanya memakai bukti yang disusun oleh tangan yang sama. Saya belum tahu tangan siapa. Saya tahu tangan itu ada di dalam gedung ini.*

[[/kertas]]

[[bukti:surat-untuk-oren]]

Sesudah menyegelnya, ia duduk dan menuliskan lembar untuk dirinya sendiri.

Ia menulis bahwa ada orang yang menyiapkan tangkapan, dua kali, dengan rapi.

Ia menulis bahwa orang itu bisa mengirim surat dengan segel wilayah lewat penunggang istana.

Ia menulis bahwa orang itu membunuh dua saksi yang bisa membebaskan Aldous Varn, sebelum ada yang tahu bahwa Aldous Varn akan memerlukan saksi.

Dan kemudian ia sampai pada baris terakhir, dan di baris terakhir itu ia menuliskan nama orang yang menurut seluruh susunannya paling masuk akal, dan nama yang ia tuliskan bukan nama Lucan Ferrant.

Ia menuliskan nama orang yang berdiri di pelataran pagi itu dan tidak menoleh ke kiri sekali pun, dan yang menutup ruang arsip dalam waktu kurang dari semenit, dan yang pernah berkata bahwa ia menyusun kalimat yang paling cepat menyelesaikan urusan.

Ia menatap baris itu sampai lilinnya habis.

Ia tidak mencoretnya.
`
  },
  {
    id: 28,
    label: "Chapter 28",
    judul: "Jeda yang Terlalu Tenang",
    waktu: "Hari keempat puluh satu sampai hari kedelapan puluh dua Musim Kelam, Tahun Perjanjian 109",
    tempat: "Ruang Arsip dan sayap timur, Istana Vaernholm",
    sudut: "Ash kept by Liora",
    gambar: "ruang-kain",
    sisi: "vaernholm",
    cuaca: "salju",
    musik: "duka",
    latar: "lorong",
    teks: String.raw`
Tidak ada yang mati selama empat puluh satu hari.

Pada hari kesepuluh, orang masih berhati-hati. Pada hari kedua puluh, pintu-pintu dalam mulai dibuka lagi sesudah senja. Pada hari ketiga puluh, dua wilayah luar mengirim utusan untuk meminta izin pulang, dan izin itu diberikan, dan pada hari ketiga puluh delapan seseorang memasang kembali empat puluh enam panji wilayah di aula besar, yang sudah diturunkan sejak Musim Luruh.

Surat Oren Vance sampai pada hari keempat puluh dua.

Dewan kaumnya memberinya dua bulan tambahan, dengan tiga syarat yang ditulis Oren dengan tulisan tangannya yang terlalu besar untuk kertas sekecil itu. Liora harus mengirim kabar setiap dua belas hari. Liora tidak boleh menandatangani apa pun atas nama Morrowyn. Dan apabila ada satu lagi orang Morrowyn yang mati, Liora harus pulang pada hari itu juga, tanpa menunggu izin siapa pun.

[[tokoh:liora]]

Di bagian bawah surat, di luar ketiga syarat itu, Oren menambahkan satu kalimat.

[[kertas:surat oren haleth]]

*Kalau gedung itu sudah mulai terasa seperti rumah, pulanglah lebih cepat.*

[[/kertas]]

[[bukti:surat-oren]]

Liora melipat surat itu dan menyimpannya di dalam peti kayunya, bersama dua benda yang sudah ada di sana.

Ia membalas surat itu pada malam yang sama, dan balasannya tiga baris, dan ketiga baris itu menyanggupi ketiga syarat Oren tanpa menambahkan apa pun.

Ia tidak membalas kalimat yang di bawah.

Itu bukan karena kalimat tersebut salah. Gedung itu memang sudah mulai terasa seperti sesuatu, meskipun bukan seperti rumah, dan Liora tidak punya kata yang tepat untuknya, dan satu-satunya kata yang hampir tepat adalah kata pekerjaan.

Ia bangun pada jam yang sama setiap hari. Ia tahu lorong mana yang berangin pada Musim Kelam. Ia tahu bahwa air panas sampai ke lantai empat pada giliran keempat dan bahwa menunggu giliran ketiga akan merugikan seseorang di dapur. Ia tahu nama empat belas pelayan manusia yang sudah mati dan nama sembilan yang masih hidup di lorong lantai dua.

Di Dunhollow, ia juga tahu semua hal semacam itu.

Perbedaannya hanya satu, dan perbedaan itu adalah bahwa di Dunhollow tidak ada seorang pun yang perlu ia awasi setiap hari sambil berpura-pura tidak mengawasinya.

Empat puluh satu hari itu adalah masa paling tenang yang dialami Vaernholm sejak Liora kembali, dan ia menghabiskan hampir seluruhnya di ruang arsip.

Juru arsip sudah berhenti mengawasinya pada minggu kedua. Pada minggu ketiga, laki-laki itu mulai meninggalkan lentera kedua di meja sebelah tanpa diminta. Pada minggu keempat, ia menanyakan kepada Liora apakah kucingnya boleh tidur di ruangan yang sedang Liora pakai, karena ruangan kesebelas dingin, dan Liora menjawab boleh, dan sesudah itu ada kucing abu-abu tua di atas tumpukan berkas pajak jalan setiap malam.

Rusuknya sudah tidak terasa, tetapi tulang selangkanya masih terasa pada cuaca tertentu, dan cuaca tertentu itu terjadi hampir setiap hari pada Musim Kelam.

Werewolf sembuh lebih cepat daripada manusia dan jauh lebih lambat daripada vampir, dan di gedung yang seluruh penghuninya tidak pernah patah tulang lebih dari satu malam, tidak ada seorang pun yang mengerti mengapa seseorang masih memegangi bahunya pada minggu keenam.

Ia tidak melaporkan hal itu kepada siapa pun, dan ia menyesuaikan diri dengan cara yang dipakai semua orang yang pernah patah tulang, yaitu dengan memindahkan pekerjaan ke sisi yang lain tanpa menyadari bahwa ia memindahkannya.

Tabib istana datang dua kali dalam empat puluh satu hari itu, dan keduanya tanpa dipanggil Liora.

“Siapa yang menyuruh Anda?” tanyanya pada kunjungan kedua.

“Jadwalnya sudah ditulis, Pemegang Keputusan.”

“Ditulis oleh siapa?”

“Di daftar rumah tangga,” kata tabib itu, dan Liora mengenali bentuk jawaban tersebut, karena di Vaernholm jawaban yang menyebut daftar dan bukan orang selalu berarti satu orang yang sama.

Ia berhenti bertanya sesudah itu, dan membiarkan tabib tersebut datang, dan tidak menuliskannya di lembar di dalam bajunya, dan ia menyadari bahwa ia tidak menuliskannya, dan ia tetap tidak menuliskannya.

Yang ia tuliskan pada malam itu adalah hal lain.

Pada hari kedua puluh enam jeda itu, Dunhollow mengirim kabar dua belas hari sebagaimana yang disyaratkan Oren, dan di dalam kabar itu ada satu baris tentang Ilsa Rennet, yang menjual dua ekor kambingnya dan berhenti menggembala di petak atas.

Liora membaca baris itu tiga kali.

Ia tidak bisa mengerjakan apa pun tentang hal itu dari jarak sembilan hari perjalanan, dan ia tahu bahwa ia tidak bisa mengerjakan apa pun, dan ia tetap duduk di ruang arsip malam itu tanpa membuka satu pun gulungan selama hampir dua jam.

Ia bekerja dengan cara yang diajarkan kepadanya di gedung yang sama, seratus tahun sebelumnya, oleh orang yang kini namanya tertulis di baris terakhir lembar di dalam bajunya.

Satu jari di bawah setiap baris. Satu lembar untuk setiap kesimpulan. Jangan menyimpulkan dari ingatan.

Ketiga aturan itu diucapkan kepadanya oleh seorang anak yang belum berumur sepuluh tahun, dengan nada orang yang sedang menjelaskan cara memegang sendok, dan Liora memakainya setiap hari selama seratus sembilan tahun sesudahnya tanpa pernah sekali pun menyebutkan dari siapa ia mempelajarinya.

Yang ia cari bukan lagi siapa.

Yang ia cari adalah kapan.

Ia menyusun seluruh lima puluh dua kematian menurut tanggalnya, dari yang pertama sampai Harrowfield, dan ia menuliskannya dalam satu lajur panjang di lembar yang ia sambung dari empat helai kertas.

Lalu ia melihat jedanya.

Ada tiga jeda yang lebih panjang daripada delapan hari dalam seluruh catatan itu.

Jeda pertama, sebelas hari, pada akhir Musim Terang.

Jeda kedua, sembilan hari, pada pertengahan Musim Luruh.

Jeda ketiga adalah yang sedang berlangsung.

Ia memeriksa apa yang terjadi tepat sebelum jeda pertama, dan ia memerlukan dua malam untuk menemukannya, karena peristiwa itu tidak dicatat di berkas kematian melainkan di berkas perintah.

Pada hari terakhir sebelum jeda sebelas hari itu, Vaernholm menghukum mati Nyonya Maelis Corr dari Hollen, berdasarkan pengakuan seorang kurir pada hari ketujuh tanpa diberi apa pun untuk diminum.

Ia memeriksa apa yang terjadi sebelum jeda sembilan hari.

Pada hari terakhir sebelum jeda itu, Dewan Tinggi mengumumkan bahwa pelakunya sudah dipastikan berasal dari luar tembok, dan menghentikan pemeriksaan ke dalam selama sembilan hari.

Liora duduk di ruang arsip dengan kucing tua itu di atas berkas pajak dan membaca ketiga baris itu berulang-ulang.

Jedanya bukan setelah pelakunya mati.

Jedanya setelah seseorang dinyatakan bersalah.

Ia menulis kesimpulannya di lembar baru, dengan kalimat yang paling sederhana yang bisa ia susun, supaya ia tidak bisa menipu dirinya sendiri kemudian.

[[kertas:catatan liora]]

*Yang melakukannya berhenti setiap kali ada orang lain yang disalahkan, dan berhenti selama waktu yang diperlukan supaya tuduhan itu melekat. Lalu ia mulai lagi.*

[[/kertas]]

Dan di bawahnya:

[[kertas:catatan liora]]

*Berarti jeda ini akan berakhir.*

[[/kertas]]

[[bukti:catatan-jeda]]

Sementara seluruh gedung itu mengendur, ada satu orang di dalamnya yang justru mengeras.

Liora memperhatikannya karena ia memang memperhatikan orang itu, dan ia memperhatikan orang itu karena namanya ada di baris terakhir lembarnya, dan ia tidak berpura-pura kepada dirinya sendiri bahwa itu satu-satunya alasan.

Tuan Putri Caelrath menggandakan jaga malam di tiga sayap pada hari kelima belas jeda, tanpa membawanya ke dewan.

[[tokoh:evangeline]]

Ia menolak dua undangan jamuan wilayah pada hari kedua puluh dua dan kedua puluh tiga, yang menurut juru tulis belum pernah ia lakukan seumur hidupnya.

Ia menulis surat setiap malam. Vera yang mengatakannya, karena Vera yang mengganti lilin.

“Berapa banyak?” tanya Liora.

“Tujuh sampai dua belas setiap malam, Pemegang Keputusan. Disegel sendiri. Tidak lewat juru tulis.”

“Dikirim ke mana?”

“Tidak dikirim.” Vera menurunkan suaranya. “Itu yang aneh. Dibakar semua, pagi harinya, di perapian kamarnya sendiri. Saya yang membersihkan abunya.”

Liora menuliskan itu juga.

Orang yang menulis dua belas surat setiap malam dan membakar semuanya setiap pagi adalah orang yang sedang berusaha menyusun sesuatu yang tidak boleh ada bentuknya di atas kertas, dan dalam susunan yang sudah ada di lembar Liora, hal itu cocok dengan rasa bersalah sebaik ia cocok dengan ketakutan.

Ia mencoba memeriksa dugaan itu dengan cara yang paling sederhana, yaitu dengan bertanya langsung.

“Apa yang Anda tulis setiap malam?” tanyanya, di ruang kerja, di antara dua berkas.

“Surat.”

“Kepada siapa?”

“Kepada tidak seorang pun.”

“Dan Anda membakarnya setiap pagi.”

Evangeline mengangkat wajahnya dari berkas itu, dan untuk sesaat Liora mengira ia akan menanyakan dari siapa Liora mengetahuinya, dan hal itu akan berbahaya bagi Vera.

Ia tidak menanyakannya.

“Kalau saya menulis kepada seseorang, saya harus memutuskan apa yang boleh ia ketahui,” katanya. “Kalau saya menulis kepada tidak seorang pun, saya bisa menuliskan seluruh yang saya ketahui sekaligus, dan membacanya dari luar kepala saya sendiri, dan melihat bentuknya. Kepala tidak bisa melihat bentuknya sendiri.”

[[gambar:arsip]]

“Dan Anda membakarnya karena bentuk itu berbahaya.”

“Saya membakarnya karena kertas tidak bisa ditanya siapa yang menulisnya,” kata Evangeline, “dan karena di gedung ini sudah ada satu orang yang mengumpulkan kertas dengan sangat tekun, dan orang itu bukan Anda.”

Liora menunggu kelanjutannya.

Tidak ada kelanjutannya. Ia kembali ke berkasnya dan tidak mengangkat wajahnya lagi sampai Liora keluar dari ruangan itu.

Pada hari kelima puluh sembilan, Vera memberinya hal yang ketiga.

“Peti-peti abu,” katanya. “Yang dari wilayah luar.”

“Mengapa dengan peti abu?”

“Dikumpulkan. Satu ruangan di sayap timur, lantai bawah, yang dulu ruang kain.” Vera melihat ke lorong. “Biasanya peti abu dikirim pulang ke wilayah masing-masing dalam empat puluh hari. Ini tidak. Ini dikumpulkan di satu tempat, dan yang memindahkan bukan pelayan.”

“Siapa yang memindahkan?”

“Dia sendiri, Pemegang Keputusan. Malam hari. Satu-satu.”

Liora berhenti berjalan dan menoleh kepada perempuan itu.

Vera berumur dua puluh tujuh tahun, bekerja di dapur bawah dan mengantar baki ke lantai dua sejak umur dua belas tahun, dan setiap hal yang ia sampaikan kepada Liora selama satu bulan terakhir disampaikannya sambil berjalan, sambil membawa baki, sambil melihat ke ujung lorong, dan tidak pernah lebih dari tiga kalimat sekali jalan.

“Mengapa Anda mengatakan hal-hal ini kepada saya?”

Vera memindahkan baki itu ke pinggul yang lain.

“Karena Anda menanyakan nama mereka,” katanya.

“Nama siapa?”

“Empat belas orang itu.” Ia menyebutkannya tanpa menoleh. “Anda menanyakannya di dapur pada minggu pertama Anda di sini, kepada kepala pelayan, dan kepala pelayan menjawab bahwa daftar upah ada di ruang anggaran. Anda tidak pergi ke ruang anggaran. Anda bertanya lagi kepada juru masak, lalu kepada tukang cuci, lalu kepada anak yang membawa bara, sampai Anda mendapatkan keempat belasnya dengan nama kecil mereka juga.”

“Itu empat bulan yang lalu.”

“Iya, Pemegang Keputusan.” Vera melihat ke lorong lagi. “Selama empat bulan itu, Anda satu-satunya yang bertanya.”

Ia berjalan pergi dengan bakinya sebelum Liora sempat mengucapkan apa pun, dan sesudah itu Liora berdiri di lorong tersebut sendirian dengan satu hal yang tidak ia perhitungkan sama sekali ketika ia masuk kembali melalui gerbang gedung itu, yaitu bahwa di dalam gedung tempat lima puluh dua orang mati tanpa meninggalkan bau, pelayan manusianya sudah menghitung sendiri siapa yang menanyakan nama dan siapa yang tidak.

Ia juga memahami hal kedua, yang lebih buruk.

Perempuan itu menyampaikan hal ketiga ini kepadanya di lorong terbuka, pada jam kerja, mengenai perbuatan putri mahkota Caelrath, dan apabila ada satu orang saja di gedung itu yang kebetulan berdiri di balik pintu yang salah, yang kehilangan pekerjaan bukan Liora Haleth.

Liora pergi ke sayap timur pada malam yang sama, pada jam ketiga setelah tengah malam, dan ia tidak membawa lentera.

Pintu ruang kain itu tidak terkunci.

Rak-rak di ruangan itu sudah kosong. Seseorang telah menurunkan seluruh isinya ke lantai, satu per satu, dan menyusunnya kembali di sana.

Di dalamnya ada tiga puluh tiga peti tembaga, disusun di lantai dalam tujuh baris, dengan jarak selebar telapak tangan antara satu peti dan peti berikutnya, dan di sisi setiap peti ada sehelai kertas kecil yang diberati batu. Hanya keempat belas peti kain yang masih berada di tempat asalnya, di rak paling bawah di sepanjang dinding utara, dan keempat belas peti kain itu tidak diberi kertas.

Dan di ujung baris ketujuh, duduk di lantai batu dengan punggung ke dinding, ada Tuan Putri Caelrath.

Ia tidak terkejut. Ia bahkan tidak mengangkat wajahnya.

“Dua puluh tiga langkah dari tangga,” katanya. “Anda berjalan lebih pelan daripada biasanya. Kaki kanan Anda masih menjejak lebih dulu sejak rusuk itu.”

“Anda menghitung langkah saya.”

“Saya menghitung semua langkah di gedung ini. Itu bukan penghormatan.”

Liora melihat ke sekeliling ruangan itu. Ia melihat kertas kecil di sisi peti terdekat, dan di kertas itu ada satu nama, satu wilayah, dan satu tanggal.

“Anda menahan peti abu mereka.”

“Saya menahannya.”

“Hukum Anda sendiri mengatakan abu pemegang wilayah pulang ke tanahnya dalam empat puluh hari.”

“Hukum saya sendiri mengatakan banyak hal.” Evangeline akhirnya mengangkat wajahnya. “Begitu peti itu sampai ke wilayahnya, ia ditanam di bawah batu, dan batu itu tidak dibuka lagi. Lalu yang tersisa dari lima puluh dua orang hanyalah apa yang ditulis juru tulis tentang mereka. Dan yang ditulis juru tulis tentang mereka adalah apa yang dikatakan kepada juru tulis.”

“Jadi Anda menahannya supaya bisa dihitung ulang.”

“Saya menahannya supaya masih ada yang bisa dihitung kalau ternyata hitungan kita salah.” Ia menunjuk dengan dagunya ke arah baris keempat. “Silakan. Hitung sendiri.”

Liora menghitung.

Ia menghitung dua kali, dan kedua kalinya ia menghitung sambil menyentuh tepi setiap peti dengan ujung jarinya, seperti orang yang menghitung uang orang lain.

Tiga puluh tiga peti.

“Vampir yang mati ada tiga puluh tiga,” katanya.

“Ya.”

“Tapi dua di antaranya mati di aula, di depan empat puluh orang, dan abu keduanya disatukan ke dalam satu peti sesudah ditimbang.” Liora berhenti. “Itu ada di catatan Anda sendiri. Satu peti untuk dua orang.”

Evangeline tidak mengatakan apa-apa.

“Berarti seharusnya ada tiga puluh dua peti di ruangan ini.”

“Ya.”

“Peti yang mana yang berlebih?”

“Kalau saya tahu peti yang mana,” kata Evangeline, “saya tidak akan duduk di lantai ruang kain pada jam ketiga setelah tengah malam selama sebelas malam berturut-turut.”

Liora berdiri di tengah ruangan itu dengan tiga puluh tiga peti tembaga di sekelilingnya dan untuk beberapa saat tidak ada satu pun susunan di kepalanya yang bertahan.

“Ada satu orang yang abunya dikumpulkan,” katanya pelan, “dan namanya tidak ada di daftar kematian mana pun.”

“Atau ada satu orang yang namanya ada di daftar kematian,” kata Evangeline, “dan abunya bukan abunya.”

Di luar, lonceng jaga berbunyi tiga kali, lalu berhenti.

“Mengapa Anda tidak membawa ini ke dewan?” tanya Liora.

“Karena sembilan dari mereka akan bertanya apa buktinya, dan saya tidak punya apa-apa selain satu peti lebih banyak daripada seharusnya. Dan karena satu dari sembilan itu akan tahu bahwa saya sudah menghitung.” Evangeline bangkit dan merapikan sisi kainnya. “Anda boleh ke dewan kalau Anda mau. Saya tidak akan menghentikan Anda.”

“Anda tahu saya tidak akan ke dewan.”

“Saya tahu.”

Ia berjalan melewati Liora menuju pintu, dan di ambang pintu ia berhenti, tanpa menoleh.

“Jangan masuk ke ruangan ini lagi sendirian,” katanya. “Pintunya saya biarkan terbuka setiap malam, dan saya tidak tahu untuk siapa.”

Lalu ia pergi.

Liora berdiri di ruang kain itu sampai subuh, di antara tiga puluh tiga peti tembaga, dan pada akhirnya ia melakukan satu-satunya hal yang bisa ia lakukan, yaitu menyalin nama, wilayah, dan tanggal dari ketiga puluh tiga kertas kecil itu ke dalam lembarnya sendiri.

Ia menyalinnya dengan jari di bawah setiap baris.

Pada tanggal yang kesembilan belas, tangannya berhenti.

Ia membaca tanggal itu, lalu membaca namanya, lalu membaca wilayahnya, dan kemudian ia membaca ketiganya sekali lagi dengan sangat perlahan.

Lalu ia duduk di lantai batu tempat Tuan Putri Caelrath duduk sebelas malam berturut-turut, dan ia menyadari bahwa jeda empat puluh satu hari itu akan berakhir, dan bahwa ia sekarang mengerti sesuatu yang membuatnya berharap jeda itu tidak pernah dimulai.
`
  },
  {
    id: 29,
    label: "Chapter 29",
    judul: "Darah yang Salah Tertumpah",
    waktu: "Hari kedelapan puluh tiga Musim Kelam, Tahun Perjanjian 109",
    tempat: "ruang baca Tuan Halvard Kesh, lantai dua sayap selatan, Istana Vaernholm",
    sudut: "Ash kept by Liora",
    gambar: "ruang-baca",
    sisi: "vaernholm",
    cuaca: "debu",
    musik: "ancaman",
    latar: "lorong",
    teks: String.raw`
Jeda itu berakhir pada hari kedelapan puluh tiga, satu jam sebelum fajar, dengan suara seorang pelayan muda yang berteriak di tangga sayap selatan dan tidak berhenti berteriak sampai ada yang memegang bahunya.

[[lokasi:ruang-baca-kesh]]

Liora sampai di lantai dua sebelum penjaga mana pun.

[[tokoh:liora]]

Pintu ruang baca Tuan Halvard Kesh terkunci dari dalam, dan itu bukan kiasan. Kuncinya masih di lubangnya, diputar penuh, dan palang kayunya masih terpasang, dan penjaga memerlukan waktu untuk mendobraknya karena gedung itu dibangun pada zaman ketika orang masih membangun pintu dengan sungguh-sungguh.

Di dalamnya ada pakaian Halvard Kesh di kursinya, di depan mejanya, dengan buku terbuka di bawah tangan kirinya.

Tangan kirinya masih ada.

Liora berhenti di ambang pintu dan menahan penjaga yang hendak masuk, dan ia menahan mereka dengan satu lengan dan dengan satu kalimat, dan pada saat itu ia belum sadar bahwa kalimat itu adalah perintah pertama yang ia berikan kepada orang Caelrath selama seratus sembilan tahun.

“Jangan ada yang masuk.”

Mereka tidak masuk.

Ia bekerja sendirian selama hampir satu jam sebelum siapa pun yang berhak memerintahnya tiba, dan satu jam itu adalah satu-satunya alasan mengapa ia masih memiliki kebenaran mengenai pagi itu.

Tangan kiri Halvard Kesh utuh sampai pergelangan, lalu berhenti. Bukan terpotong. Berhenti, seperti warna berhenti pada tepi kain yang dicelup setengah.

Lengan baju itu masih terkancing di pergelangannya, dan di dalam lengan baju tersebut ada tangan, dan di sebelah kancing itu tidak ada apa-apa lagi.

Itu satu-satunya bagian tubuh yang pernah ditemukan di gedung tersebut dalam seluruh perkara itu, dan Liora memandanginya beberapa saat sebelum ia mengerti mengapa bagian itu tertinggal.

Tangan itu sedang memegangi halaman buku yang terbuka.

Lingkaran pucat di lantai papan tidak bulat. Ada bagian yang tidak terjadi, selebar dua telapak tangan, di sisi yang menghadap jendela, dan di bagian yang tidak terjadi itu papannya masih berwarna papan.

Bau di dalam ruangan itu tidak hilang seluruhnya. Ada tepi yang biasanya setajam garis penggaris, dan pagi itu tepi tersebut berantakan di satu sisi, seperti pekerjaan yang ditinggalkan sebelum selesai.

Dan di atas meja, di sebelah kanan buku yang terbuka, ada darah.

Setengah cangkir, mungkin kurang. Sudah mengering di tepinya dan masih basah di tengahnya. Menetes di tiga tempat, dengan jarak yang mengatakan bahwa yang meneteskannya sedang bergerak, bukan berdiri.

Liora berlutut di sebelah meja itu dan mendekatkan wajahnya sampai sejengkal dari permukaan kayunya, dan ia mengerjakan satu-satunya pekerjaan yang tidak bisa dikerjakan siapa pun di gedung itu selain dirinya.

Ia mengupas lapisan baunya satu per satu.

Itu pekerjaan yang di Dunhollow ia kerjakan di kandang dan di petak atas, dan yang di gedung ini tidak pernah ia kerjakan di hadapan siapa pun, karena orang yang melihatnya akan mengira ia sedang mencium bau makanan.

Lilin lebah. Kertas lama. Minyak rambut. Debu perapian. Halvard Kesh sendiri, yang sudah ia kenal baunya selama empat bulan, yaitu kayu manis kering dan kain wol yang terlalu sering dijemur.

Dan darah di atas meja itu bukan bau Halvard Kesh.

Ia memeriksanya tiga kali, karena hal seperti itu harus diperiksa tiga kali, dan ketiga kalinya ia menutup matanya supaya tidak ada yang mengganggu.

Darah itu darah vampir. Itu sudah jelas sejak tarikan napas pertama.

Darah vampir berbau logam yang lebih tua daripada logam mana pun yang pernah Liora cium, dan baunya tidak berubah sejak hari pertama ia masuk ke gedung itu pada umur sepuluh tahun, dan itulah sebabnya ia tidak perlu memeriksa apakah darah itu darah manusia.

Yang perlu ia periksa adalah bagian yang jauh lebih sulit dijelaskan kepada siapa pun yang tidak memilikinya.

Darah yang berasal dari tubuh yang sudah mati berbau berhenti. Liora tidak punya kata lain untuknya, dan ia sudah mencoba mencari kata lain selama tujuh puluh satu tahun sebagai pemegang keputusan yang harus menjelaskan kepada dewan kaum mengapa ia yakin ternak itu mati sebelum dirobek.

Darah di atas meja ruang baca itu tidak berbau berhenti.

Darah itu berbau seperti darah yang keluar dari tubuh yang masih mengerjakan sesuatu dengan darahnya pada saat darah itu keluar.

Tetapi darah itu milik seseorang yang masih hidup pada saat darahnya menetes, dan milik seseorang yang bukan orang yang pakaiannya ada di kursi itu.

Pelayan muda yang berteriak di tangga itu bernama Nessa, dan Liora menemuinya satu jam kemudian di dapur bawah, di mana seseorang sudah memberinya air gula dan selimut.

Umurnya tujuh belas tahun. Tangannya masih gemetar di sekitar cangkir, dan ia menjawab setiap pertanyaan dengan menambahkan sebutan di belakangnya, dua kali dalam satu kalimat, seperti orang yang mengira bahwa kesopanan akan membuatnya tidak dipersalahkan.

“Anda yang membuka pintunya?”

“Bukan saya, Pemegang Keputusan. Penjaga yang mendobraknya, Pemegang Keputusan. Saya yang mengetuk.”

“Mengapa Anda mengetuk?”

“Karena sebelum fajar saya selalu membawa kayu bakar dan air panas ke ruang baca Tuan Kesh. Setiap hari, Pemegang Keputusan. Beliau minta airnya diletakkan di meja kecil di sebelah kiri dan tidak di meja besar, karena beliau tidak mau ada uap di dekat bukunya.”

“Dan pagi ini?”

“Pagi ini pintunya terkunci dan beliau tidak menjawab. Padahal pintu itu tidak pernah dikunci, Pemegang Keputusan. Tidak pernah. Beliau tidak suka berdiri untuk membuka pintu.”

“Berapa kali Anda mengetuk?”

Anak itu memikirkannya dengan sungguh-sungguh.

“Tujuh kali, Pemegang Keputusan. Tiga, lalu berhenti, lalu empat. Kalau sudah tujuh kali dan tidak dijawab, kami harus melapor.”

Liora menyusun pertanyaan berikutnya dengan hati-hati, karena anak itu masih bergetar.

“Ketika Anda sampai di depan pintu pagi ini, sebelum Anda tahu ada apa di dalam, apa yang membuat Anda berteriak?”

Nessa memandangnya dengan wajah orang yang baru menyadari sesuatu tentang dirinya sendiri.

“Baunya,” katanya. “Bukan bau apa-apa. Lorong itu selalu berbau kayu manis dari ruangan beliau. Pagi ini tidak ada apa-apa sama sekali di depan pintu itu, dan saya belum pernah mencium tidak ada apa-apa.”

Liora menanyakan satu hal lagi, dan pertanyaan itu bukan pertanyaan yang perlu dijawab untuk keperluan apa pun.

“Anda mengerjakan tugas itu selama berapa lama?”

“Dua tahun, Pemegang Keputusan.”

Anak itu menangis sesudah menjawabnya, dan ia menangis dengan cara orang yang baru saja diizinkan menangis, yaitu dengan terkejut, dan Liora duduk di bangku dapur itu sampai tangisnya habis dan tidak mengatakan satu pun kalimat penghiburan, karena di gedung itu kalimat penghiburan dari orang yang berpangkat akan terdengar seperti perintah supaya berhenti.

Sesudahnya, ia menanyakan nama lengkap anak itu kepada juru masak, dan menuliskannya di lembar yang ia simpan di dalam bajunya, di halaman belakang, di bawah empat belas nama yang sudah ada di sana.

Ia menuliskannya meskipun Nessa masih hidup.

Ia menuliskannya karena pada pagi itu ia sudah berhenti menganggap daftar tersebut sebagai daftar orang mati, dan mulai menganggapnya sebagai daftar orang yang namanya tidak akan dicatat oleh siapa pun di gedung itu apabila sesuatu terjadi kepada mereka.

Liora mencatat keterangan Nessa tentang pintu dan lorong itu dan melaporkannya pada sore yang sama, dan keterangan itu kemudian tercatat dalam berkas sebagai keterangan seorang pelayan manusia, yang menurut hukum Caelrath tidak mempunyai bobot apa pun.

Ia juga mengerjakan satu hal lagi untuk anak itu, yaitu meminta agar tugasnya dipindahkan dari sayap selatan, dan permintaan itu dikabulkan pada hari yang sama tanpa Liora pernah tahu oleh siapa.

Lucan tiba tidak lama kemudian, lalu dua anggota dewan, lalu Tuan Putri Caelrath.

[[tokoh:evangeline]]

Liora menyampaikan temuannya di ruangan itu juga, berdiri, dengan suara yang ia jaga tetap rata.

“Ada tiga hal yang berbeda dari lima puluh dua yang sebelumnya,” katanya. “Pertama, pekerjaannya tidak selesai. Tangannya masih ada, lingkaran di lantai ini tidak utuh, dan baunya tidak dihapus bersih. Kedua, ruangan ini terkunci dari dalam dengan kunci dan palang.”

“Dan yang ketiga?” tanya salah seorang anggota dewan.

“Darah di atas meja ini bukan darah Tuan Kesh.”

Penjaga di ambang pintu itu memandangnya dengan wajah orang yang sedang memutuskan apakah ia perlu melaporkan kalimat itu atau menganggapnya tidak pernah diucapkan.

“Tulis di laporan Anda persis seperti itu,” kata Liora. “Dengan nama saya di belakangnya. Supaya nanti tidak ada yang perlu menebak siapa yang mengatakannya.”

Ruangan itu diam.

“Bagaimana Anda bisa tahu?” tanya anggota dewan yang sama, dan nada suaranya bukan nada orang yang bertanya.

“Dengan cara yang sama yang membuat Anda mengundang saya ke gedung ini.”

“Itu bukan bukti.”

“Itu keterangan saksi. Keterangan saksi dipakai untuk menghukum mati Maelis Corr dan dipakai untuk membuka pemeriksaan Tuan Varn.” Liora menoleh kepadanya. “Silakan tolak keterangan ini kalau Anda mau. Tetapi tolaklah sesudah darah ini disimpan, bukan sebelumnya.”

[[gambar:lorong]]

Evangeline belum mengatakan apa pun sepanjang pagi itu. Sekarang ia berbicara.

“Simpan,” katanya kepada penjaga terdekat. “Papan mejanya dipotong seluruh bagian yang kena. Jangan dilap, jangan dipindahkan ke wadah apa pun, jangan disentuh dengan kain. Potong papannya dan bawa seluruh papannya ke ruang kain di sayap timur.”

“Tuan Putri—”

“Sekarang.”

Mereka memotong papan meja itu.

Sesudahnya, di lorong, Evangeline memberikan perintah kedua, dan perintah kedua itu membuat sembilan anggota Dewan Tinggi memerlukan tiga hari untuk berhenti membicarakannya.

“Seluruh penghuni gedung ini memperlihatkan kedua lengannya sampai bahu dan kedua tangannya, hari ini, sebelum senja. Mulai dari dewan. Mulai dari saya.”

Dan ia melakukannya di lorong itu juga, di depan tujuh orang, tanpa menunggu siapa pun bertanya.

Ia membuka pengikat lengan kirinya dan menarik kainnya ke atas sampai bahu, lalu menurunkannya, lalu melakukan hal yang sama dengan lengan kanannya.

Liora melihat keduanya.

Di lengan kiri ada satu bekas gigitan yang belum sembuh, yang sudah diketahui seluruh gedung, dan bentuk giginya milik Liora sendiri. Selain itu tidak ada apa-apa. Tidak ada luka baru, tidak ada jahitan, dan tidak ada bau darah yang ditahan di bawah kain.

Ia mencatat hal itu di lembarnya pada malam yang sama, di bawah baris terakhir yang berisi nama orang itu, dan ia mencatatnya dengan jujur, karena ia sudah berjanji kepada dirinya sendiri sejak hari pertama bahwa ia tidak akan menulis hanya hal-hal yang cocok.

[[kertas:catatan liora]]

*Lengannya bersih, kecuali satu luka yang saya buat sendiri. Diperlihatkan sendiri, tanpa diminta, sebelum siapa pun sempat memintanya.*

[[/kertas]]

Dan di bawahnya, karena ia jujur juga mengenai hal ini:

[[kertas:catatan liora]]

*Orang yang menunjukkan lengannya lebih dulu adalah orang yang sudah memastikan tidak ada yang perlu ditunjukkan.*

[[/kertas]]

[[bukti:catatan-lengan]]

Lucan mengajukan keberatan atas perintah itu pada sore harinya, di ruang dewan, dan ia mengajukannya dengan cara yang membuat orang mengira ia sedang membantu melaksanakannya.

“Saya setuju sepenuhnya,” katanya. “Saya hanya minta pemeriksaannya dilakukan dengan tertib. Delapan ratus orang di gedung ini, Tuan Putri, termasuk pelayan manusia. Kalau dilakukan serentak sore ini, yang kita dapatkan adalah delapan ratus orang berdesakan di tiga lorong, dan siapa pun yang punya sesuatu untuk disembunyikan hanya perlu berpindah dari barisan yang sudah diperiksa ke barisan yang belum.”

“Usul Anda?”

“Per sayap, per lantai, dikunci dari luar sebelum pemeriksa masuk. Mulai besok pagi. Selesai dalam dua hari.”

Itu usul yang lebih baik. Itu memang usul yang lebih baik, dan Liora tahu itu usul yang lebih baik, dan ia tetap duduk di kursinya dan menghitung bahwa usul itu memberikan satu malam penuh kepada siapa pun di gedung itu yang memerlukan satu malam penuh.

Dewan menerimanya dengan enam suara berbanding tiga.

Sebelum itu diputuskan, Liora sempat mengerjakan satu hal lagi.

Karena bau di ruang baca itu tidak dihapus bersih, ada jejak yang keluar dari ruangan itu, dan jejak tersebut adalah satu-satunya jejak yang pernah ia dapatkan sejak kematian pertama.

Ia mengikutinya dari ruang baca ke lorong lantai dua, lalu ke tangga pelayan yang sempit di ujung sayap selatan, lalu turun dua lantai, lalu masuk ke lorong dapur.

Di lorong dapur, jejak itu berhenti.

Bukan memudar. Berhenti, dengan tepi setajam garis penggaris, persis di tengah lorong, delapan langkah sebelum pintu dapur yang pertama.

Liora berdiri di tepi batas itu selama beberapa saat.

Ini lorong yang ia lewati dengan ember di tangan setiap pagi selama sembilan tahun, dan ia hafal lampu dindingnya, retakan lantainya, dan bunyi pintunya, dan ia berdiri di lorong tersebut pagi itu mengendus batas sebuah bau yang dihapus oleh orang yang baru saja membunuh anggota Dewan Tinggi di ruangan yang terkunci dari dalam.

Sebelum berhenti seluruhnya, pada tiga sampai empat langkah terakhir, ada sesuatu di dalam jejak itu yang ia kenali.

Bukan nama. Bukan wajah. Sesuatu yang lebih kecil daripada itu, seperti bau ruangan yang pernah lama ia masuki, dan ia berdiri di sana dan mencoba menempatkannya sampai orang-orang dapur mulai keluar dan jejaknya hilang di bawah bau roti.

Ia tidak berhasil menempatkannya pagi itu.

Ia tidak berhasil menempatkannya selama empat bulan berikutnya, dan ketika akhirnya ia berhasil, ia sedang berdiri di ruangan yang sama sekali lain, dan sudah terlambat untuk sembilan belas orang.

Halvard Kesh adalah orang yang menceritakan perburuan rusa di Blackmere tiga kali dalam satu malam jamuan, pada malam ketika Bercel Thorne dan Serine Ovain mati di meja.

Liora mengetahui hal itu dari catatan, bukan dari ingatan, karena ia tidak ada di jamuan itu.

Dalam empat bulan ia berbicara dengan Halvard Kesh sebanyak enam kali. Lima dari enam kali itu mengenai pemeriksaan. Yang keenam terjadi di galeri lantai dua pada suatu sore, ketika laki-laki itu berhenti di sampingnya dan menanyakan apakah benar serigala Morrowyn bisa mencium perbedaan antara dua bersaudara.

“Bisa.”

“Dan antara ayah dan anaknya?”

“Juga bisa. Tetapi lebih sulit.”

“Hm,” katanya. “Saya punya dua anak. Keduanya di Lereng Bakau. Saya tidak pernah bisa membedakan suara mereka dari balik pintu.”

Itu seluruh percakapannya, dan tidak ada apa-apa di dalamnya, dan Liora mengingatnya seluruhnya pada pagi hari kedelapan puluh tiga karena ia selalu mengingat seluruh percakapan terakhirnya dengan orang yang kemudian mati.

Dua anak Halvard Kesh di Lereng Bakau diberi tahu empat hari kemudian lewat surat yang ditandatangani Tuan Putri Caelrath.

Liora membaca surat itu sebelum disegel, karena ia kebetulan ada di ruangan itu, dan karena juru tulis menyerahkannya kepadanya untuk dipindahkan ke meja.

Isinya empat kalimat, dan tidak satu pun dari keempat kalimat itu mengandung kata abu.

Malam itu, Evangeline datang ke kamarnya.

Ia tidak mengetuk. Ia berdiri di ambang pintu yang terbuka, dan Liora, yang sedang menulis, meletakkan penanya.

“Ada orang yang terluka di gedung ini malam ini,” kata Evangeline.

“Saya tahu.”

“Setengah cangkir darah, dan ia tetap menyelesaikan pekerjaannya sejauh yang sempat, lalu mengunci pintu dari dalam, lalu keluar dari ruangan yang terkunci dari dalam.” Evangeline berhenti. “Saya ingin tahu bagian yang terakhir itu.”

“Saya juga.”

“Anda mengikuti jejaknya.”

“Sampai lorong dapur. Lalu berhenti.”

“Terhapus?”

“Dihapus,” kata Liora. “Ada bedanya. Yang terhapus berantakan. Yang ini lurus.”

Evangeline berdiri di ambang pintu itu agak lama.

“Besok pagi delapan ratus orang memperlihatkan lengannya,” katanya akhirnya, “dan kita tidak akan menemukan apa-apa.”

“Anda yang memerintahkannya.”

“Saya memerintahkannya supaya orang itu tahu bahwa saya memerintahkannya.” Ia berbalik untuk pergi. “Orang yang panik membuat kesalahan kedua. Pagi ini adalah kesalahan pertamanya dalam lima puluh tiga kali.”

“Tuan Putri.”

Evangeline berhenti.

“Halvard Kesh duduk di baris ketiga di aula pada malam ketujuh belas Musim Luruh, Tahun Perjanjian 10,” kata Liora. “Saya memeriksanya sore ini.”

“Saya tahu di mana dia duduk.”

“Berapa yang tersisa sekarang? Dari empat puluh satu orang yang tempatnya dicatat malam itu.”

Evangeline menjawabnya tanpa berpikir sedetik pun, seperti orang menjawab pertanyaan yang sudah ia tanyakan kepada dirinya sendiri setiap malam.

“Tiga,” katanya.

Lalu ia pergi, dan Liora duduk di depan lembarnya yang terbuka tanpa menyentuh penanya sebelum akhirnya menuliskan angka itu.
`
  },
  {
    id: 30,
    label: "Chapter 30",
    judul: "Tanggal yang Tidak Masuk Akal",
    waktu: "Hari kedelapan puluh lima sampai hari kedelapan puluh delapan Musim Kelam, Tahun Perjanjian 109",
    tempat: "Ruang Arsip dan ruang kain, Istana Vaernholm",
    sudut: "Ash kept by Liora",
    gambar: "peti-tembaga",
    sisi: "vaernholm",
    cuaca: "debu",
    musik: "duka",
    latar: "lorong",
    teks: String.raw`
Pemeriksaan lengan selesai dalam dua hari, sebagaimana dijanjikan, dan tidak menemukan apa-apa, sebagaimana dikatakan.

Delapan ratus dua belas orang. Tiga luka yang bisa dijelaskan, semuanya pada pelayan dapur, semuanya pisau. Tidak ada jahitan, tidak ada pembalut, tidak ada lengan yang menolak diperlihatkan.

Liora tidak menunggu hasilnya. Ia sudah tahu hasilnya akan begitu sejak malam Lucan mengusulkan prosedurnya, dan ia menghabiskan kedua hari itu di ruang arsip, mengerjakan hal yang sudah ia mulai pada malam di ruang kain.

[[tokoh:liora]]

Ia mencocokkan tiga puluh tiga kertas kecil itu dengan berkas kematian.

Tiga puluh dua cocok. Nama, wilayah, tanggal, semuanya ada di berkas kematian dengan ejaan yang sama dan tanggal yang sama.

Satu tidak ada, dan yang satu itu adalah kertas kesembilan belas, kertas yang menghentikan tangannya di ruang kain.

Ia mencarinya selama satu setengah hari. Ia mencarinya di berkas kematian seluruh Musim Terang, Musim Luruh, dan Musim Kelam. Ia mencarinya di berkas kematian tahun sebelumnya, kalau-kalau juru tulis salah meletakkan. Ia mencarinya di berkas wilayah, di daftar pajak, dan di buku penginapan jalan.

Aldric Penn yang mengusulkan tempat terakhir itu.

Ia mengusulkannya pada sore hari kedua, setelah memperhatikan Liora membuka tumpukan yang sama untuk ketiga kalinya, dan ia mengusulkannya dengan cara orang yang tidak ingin kelihatan sedang menolong.

“Pemegang Keputusan.”

“Ya.”

“Berkas kematian ditulis apabila ada yang mati.”

“Itu saya mengerti.”

“Maka apabila nama yang Anda cari tidak ada di sana,” katanya, “berarti ada orang yang memutuskan bahwa orang itu tidak mati.”

Liora meletakkan gulungan yang sedang ia pegang.

“Berkas apa saja yang dipakai untuk orang yang tidak mati tetapi juga tidak ada?”

“Tiga,” kata Aldric Penn. “Berkas perjalanan jauh, untuk yang pergi dan belum kembali. Berkas pengasingan, untuk yang diusir. Dan berkas orang hilang, yang sudah dua ratus tahun tidak ada yang membukanya kecuali saya sendiri pada waktu membersihkan.”

“Berapa nama di dalamnya?”

“Seratus sembilan belas, sejak gedung ini berdiri.”

“Dari seratus sembilan belas itu, berapa yang kemudian ditemukan?”

“Tiga puluh satu. Dua puluh tujuh pulang sendiri dan empat ditemukan sudah mati.”

“Dan sisanya?”

“Tetap di dalam berkas,” kata Aldric Penn. “Itulah gunanya berkas itu. Orang yang tidak pulang dan tidak ditemukan harus disimpan di suatu tempat, karena wilayahnya tidak bisa diserahkan kepada siapa pun selama orangnya masih dianggap ada.”

“Berapa lama orang dianggap masih ada?”

“Dua tahun. Sesudah dua tahun, wilayahnya diserahkan dan namanya tetap di berkas ini.”

Liora menanyakan hal terakhir itu dua kali, dengan susunan yang berbeda, karena ia ingin memastikan bahwa ia memahaminya dengan benar.

Di gedung itu, seseorang bisa hilang, wilayahnya diserahkan kepada saudaranya, abunya tidak pernah dikirim pulang, dan namanya tetap tertulis di satu lembar di ruangan paling bawah selama dua ratus tahun tanpa satu orang pun membukanya, dan tidak ada bagian dari urutan itu yang melanggar aturan apa pun.

Ia mengambilkannya sendiri, ketiga-tiganya, dan meletakkannya di meja dengan urutan yang ia tentukan sendiri, dan yang paling bawah di tumpukan itu adalah berkas orang hilang.

Liora kemudian memikirkan urutan itu berkali-kali, dan tidak pernah bisa memutuskan apakah urutan itu adalah kebetulan atau merupakan satu-satunya cara seorang juru arsip tua bisa memberitahunya sesuatu tanpa pernah mengucapkannya.

Berkas perjalanan jauh tebalnya empat jari dan isinya membosankan dengan cara yang menenangkan. Orang pergi, orang terlambat, orang kembali, dan pada tepi setiap lembar ada catatan tanggal kepulangan yang ditulis dengan tinta yang berbeda, bertahun-tahun sesudah lembar itu dibuka.

Berkas pengasingan lebih tipis dan jauh lebih buruk. Dua puluh tujuh nama dalam lima ratus tahun, masing-masing dengan pasal yang dipakai, dan pada tiga belas di antaranya ada satu kalimat tambahan yang menyebutkan bahwa yang bersangkutan meninggal di luar tembok dalam waktu kurang dari satu tahun.

Liora membaca ketiga belas kalimat itu dua kali, lalu menutup berkas tersebut, lalu duduk beberapa saat tanpa membuka yang ketiga.

Ia diusir keluar dari gerbang gedung itu pada malam ketujuh belas Musim Luruh, Tahun Perjanjian 10, di depan dua ratus orang.

Namanya tidak ada di dalam berkas pengasingan.

Ia memeriksanya tiga kali, dari awal sampai akhir, termasuk dua lembar sisipan di bagian belakang, dan nama Liora Haleth tidak tertulis di satu pun baris di sana, dan tidak ada pasal yang dicatat telah dipakai terhadapnya pada tahun itu.

“Tuan Penn, siapa yang memasukkan nama ke berkas ini?”

“Juru tulis takhta, Pemegang Keputusan. Selalu. Pengasingan bukan keputusan dewan, melainkan keputusan takhta, dan keputusan takhta dicatat oleh juru tulisnya.”

“Dan kalau namanya tidak dimasukkan?”

Juru arsip tua itu memikirkannya dengan cara orang yang baru diberi pertanyaan yang tidak pernah terpikirkan olehnya selama dua ratus tahun.

“Maka menurut berkas ini orang tersebut tidak pernah diusir,” katanya. “Menurut berkas ini orang tersebut hanya pulang.”

Liora menuliskan hal itu di lembarnya pada malam tersebut dan memberinya tafsiran yang paling masuk akal, yaitu bahwa gedung itu tidak merasa perlu mencatat pengusiran seorang jaminan werewolf dengan pasal apa pun, sebagaimana gedung itu tidak merasa perlu mencatat giliran kerja pelayan manusianya.

Tafsiran itu masuk akal pada setiap buktinya, dan ia memakainya selama dua bulan berikutnya, dan tafsiran itu keliru.

Ia menemukannya pada sore hari kedua, di tempat yang tidak pernah ia buka selama empat bulan, yaitu berkas orang hilang.

Di sana namanya ada, ditulis dengan tinta yang sudah berubah cokelat.

[[kertas:berkas juru]]

*Tuan Casimir Dren. Wilayah Batu Pucat. Hilang pada malam keempat Musim Tunas, Tahun Perjanjian 5. Tidak ditemukan. Wilayah diserahkan kepada saudara perempuannya pada Tahun Perjanjian 7.*

[[/kertas]]

[[bukti:berkas-orang-hilang]]

[[lokasi:batu-pucat]]

Liora duduk di depan berkas itu dengan kucing tua juru arsip di atas berkas di sebelahnya dan ia merasakan seluruh empat bulan itu bergeser satu tingkat ke bawah, seperti lantai yang ternyata punya lantai lagi di bawahnya.

Tuan Casimir Dren hilang seratus empat tahun yang lalu.

Enam tahun sebelum Lucan Ferrant diangkat menjadi juru tulis takhta. Empat tahun sesudah Liora Haleth masuk melalui gerbang gedung itu sebagai jaminan perdamaian. Seratus empat tahun sebelum malam ketika seorang perempuan werewolf duduk di lantai ruang arsip dan membacanya.

Dan abunya ada di ruang kain di sayap timur, di baris keempat, peti keempat dari kiri, dengan kertas kecil di sisinya yang ditulis dengan tangan yang ia kenal.

Liora ingat Casimir Dren.

Ia ingat ruang simpan di lantai tiga, dan tangan di rahangnya, dan kendi tembaga yang ia ayunkan dua kali. Ia ingat sidang di ruang berkubah dan permintaan maaf yang harus ia ucapkan dengan suara yang jelas.

Dan ia ingat apa yang terjadi sesudahnya. Pada tahun itu ia berumur tiga belas tahun dan belum pernah berubah wujud sekali pun, dan seluruh gedung itu membicarakan kursi kosong Tuan Dren selama dua minggu, dan anak perempuan yang waktu itu masih menyuruhnya membawakan kotak tinta ke mana-mana tiba-tiba berhenti membicarakannya sama sekali pada hari kelima belas, dan tidak pernah menyebut namanya lagi selama seratus empat tahun berikutnya.

Ia membawa kertas kecil itu kepada Evangeline pada malam yang sama.

[[tokoh:evangeline]]

Ia tidak membawanya ke ruang kain. Ia menunggu di lorong di depan ruang kerja Tuan Putri sampai lorong itu kosong, lalu masuk tanpa diantar siapa pun, dan meletakkan kertas kecil itu di atas meja di antara dua lilin.

“Jelaskan ini.”

Evangeline melihat kertas itu. Ia tidak mengambilnya.

“Anda sudah membuka berkas orang hilang.”

“Jelaskan ini.”

“Duduk dulu.”

“Saya tidak akan duduk.”

“Kalau begitu berdirilah,” kata Evangeline, “tapi jangan berdiri seperti itu. Di gedung ini ada orang yang membaca punggung orang dari ujung lorong.”

Liora duduk.

Evangeline berdiri, menutup pintu, lalu kembali ke kursinya, dan untuk beberapa saat ia tidak mengatakan apa pun.

“Saya yang menemukannya,” katanya akhirnya.

“Anda yang menemukannya.”

“Malam keempat Musim Tunas, Tahun Perjanjian 5. Saya dua belas tahun. Saya sedang mencari dia karena dia berjanji membawakan peta bintang dari Batu Pucat dan sudah dua hari tidak muncul, dan saya tidak suka dijanjikan sesuatu lalu dilupakan.” Suaranya rata sepenuhnya. “Pintunya tidak terkunci. Pakaiannya ada di kursi. Tangannya tidak ada. Cincinnya di sela papan lantai. Dan tidak ada darah di ruangan itu, tidak setetes pun, dan ada lingkaran pucat di papan lantainya selebar dua lengan, dan baunya hilang di dalam lingkaran itu dengan tepi yang lurus.”

Liora tidak bergerak.

“Saya memberi tahu ayah saya,” kata Evangeline. “Ayah saya memberi tahu empat orang. Papan lantai ruangan itu diganti dalam tiga hari. Namanya masuk berkas orang hilang, bukan berkas kematian. Wilayahnya diserahkan dua tahun kemudian supaya tidak ada yang bertanya lagi.”

[[gambar:arsip]]

“Dan abunya Anda simpan.”

“Abunya saya simpan.”

“Selama seratus empat tahun.”

“Selama seratus empat tahun.”

Liora berdiri sesudah semuanya, karena ia harus berdiri.

“Dua puluh satu orang di wilayah luar,” katanya. “Empat belas manusia di gedung ini. Satu anak gembala berumur delapan tahun di lereng Petak Atas. Nyonya Maelis Corr, yang menulis surat meminta tolong kepada Anda. Tuan Aldous Varn, empat ratus tujuh belas tahun, di pelataran dalam, oleh tangan Anda sendiri.”

“Ya.”

“Dan sejak hari pertama Anda tahu bahwa hal ini sudah terjadi seratus empat tahun yang lalu, di gedung ini, dengan cara yang persis sama.”

“Ya.”

“Dan Anda tidak mengatakannya.”

“Tidak.”

Liora meletakkan kedua tangannya di tepi meja itu.

“Kalau Anda mengatakannya pada bulan pertama,” katanya, “Maelis Corr tidak akan dihukum mati. Karena seluruh perkara terhadap Maelis Corr berdiri di atas satu hal, yaitu bahwa ini baru, dan bahwa kematian yang pertama terjadi di tanahnya.”

“Saya tahu.”

“Katakan mengapa.”

“Karena empat orang yang diberi tahu ayah saya,” kata Evangeline, “tiga sudah mati, dan yang keempat mungkin masih ada di gedung ini. Dan karena pada hari saya mengatakannya di depan dewan, orang itu akan tahu persis seberapa banyak yang saya tahu, dan seberapa lama saya sudah tahu, dan mulai saat itu saya tidak lagi memegang satu-satunya hal yang saya pegang.”

“Dua orang mati untuk perhitungan itu.”

“Lima puluh tiga orang mati karena saya salah hitung sejak umur dua belas tahun,” kata Evangeline. “Dua tambahan tidak akan mengubah apa pun di bagian saya. Silakan tulis itu di lembar Anda. Saya tahu Anda menyimpan lembar.”

Liora berjalan ke pintu.

“Satu hal lagi,” katanya, dengan tangan di daun pintu. “Siapa yang menulis entri orang hilang itu?”

“Juru tulis.”

“Entri itu tidak ditandatangani.”

“Entri orang hilang tidak ditandatangani sejak dulu. Yang menandatangani hanya entri kematian.”

“Siapa juru tulisnya pada Tahun Perjanjian 5?”

Evangeline diam sebentar, dan diam itu terlalu pendek untuk disebut ragu dan terlalu panjang untuk disebut tidak ada.

“Ada tiga,” katanya. “Dua sudah mati. Yang ketiga bukan juru tulis penuh. Dia juru tulis bantu yang dipakai menyalin ketika yang lain kewalahan, karena tulisannya rapi dan dia tidak pernah bertanya apa yang dia salin.”

“Namanya?”

“Saya tidak ingat namanya,” kata Evangeline.

Itu kalimat pertama yang pernah Liora dengar dari mulut orang itu yang ia tahu pasti bohong, dan ia tahu pasti karena orang itu, satu bulan sebelumnya, menyebutkan empat belas nama manusia yang tidak ada di daftar tugas mana pun, tanpa berhenti sekali pun.

Ia tidak mengatakannya.

Ia keluar, menutup pintu, dan berjalan ke ruang kain.

Pada jam ketiga setelah tengah malam, Liora duduk di lantai batu ruang kain di sebelah peti keempat dari kiri di baris keempat, dengan lentera yang ia bawa sendiri kali ini, dan membaca ulang kertas kecil di sisinya.

[[kertas:catatan evangeline]]

*Casimir Dren. Batu Pucat. Malam kedelapan puluh enam Musim Kelam, Tahun Perjanjian 4.*

[[/kertas]]

[[bukti:kertas-peti]]

Ia membacanya tiga kali.

Lalu ia mengeluarkan lembarnya dan mencocokkan tanggal itu dengan tanggal di berkas orang hilang, dan kedua tanggal itu tidak sama, dan jaraknya bukan satu atau dua hari.

Berkas orang hilang mengatakan Casimir Dren hilang pada malam keempat Musim Tunas, Tahun Perjanjian 5.

Kertas di sisi petinya mengatakan malam kedelapan puluh enam Musim Kelam, Tahun Perjanjian 4, yaitu lima malam sebelum Musim Kelam tahun itu berakhir.

Sembilan hari lebih awal.

Liora duduk di lantai itu dan menyusun semua kemungkinannya satu per satu, dengan jujur, sebagaimana ia selalu memaksa dirinya melakukannya.

Tuan Putri salah menyalin. Mungkin. Tetapi orang yang menghitung langkah kaki di seluruh gedung tidak salah menyalin satu angka dari kertas yang ia pegang sendiri selama seratus empat tahun.

Tuan Putri sengaja menulis tanggal yang salah. Mungkin. Tetapi untuk apa menulis tanggal yang salah di kertas yang tidak pernah dibaca siapa pun selain dirinya sendiri, di ruangan yang ia kunci setiap pagi selama satu abad?

Atau Tuan Putri menyalinnya dengan benar.

Yang berarti kertas aslinya, yang dibuat rumah tangga ayahnya ketika abu itu dikumpulkan dan dimasukkan ke dalam peti tembaga dari tanah Batu Pucat, sudah memuat tanggal itu.

Liora meletakkan lenteranya di lantai dan duduk di ruangan yang berisi tiga puluh tiga peti tembaga itu sampai minyaknya hampir habis.

Seseorang menyiapkan peti abu untuk Casimir Dren sembilan hari sebelum Casimir Dren menjadi abu.

Dan seseorang yang lain, pada malam yang sama atau pada salah satu malam sesudahnya, mengambil peti itu dari tempatnya dan menyimpannya selama seratus empat tahun di dalam ruangan yang dulu ruang kain, di baris keempat, peti keempat dari kiri, dengan kertas kecil di sisinya yang ditulisnya sendiri dengan tanggal yang salah.

Ia menulisnya di lembarnya di sana juga, duduk di lantai, dengan tangan yang tidak sepenuhnya diam.

[[kertas:catatan liora]]

*Yang melakukan ini merencanakan siapa yang mati, berapa lama sebelumnya, dan sudah melakukannya sejak sebelum saya datang ke gedung ini.*

[[/kertas]]

Dan di bawahnya, karena ia berjanji kepada dirinya sendiri untuk jujur:

[[kertas:catatan liora]]

*Pada malam kedelapan puluh enam Musim Kelam, Tahun Perjanjian 4, Evangeline Veyra berumur sebelas tahun.*

[[/kertas]]

[[bukti:catatan-tanggal]]

Kabar dua belas hari untuk Dunhollow jatuh pada pagi berikutnya, dan ia menulisnya sebelum tidur, di ruangan yang sama, dengan minyak lentera yang tinggal sedikit.

Ia duduk di depan kertas itu lebih lama daripada waktu yang ia perlukan untuk menulisnya.

Syarat pertama Oren Vance berbunyi kirim kabar setiap dua belas hari. Syarat itu tidak menyebutkan isinya, dan Liora sudah cukup lama memegang kursi itu untuk tahu bahwa yang tidak disebutkan di dalam syarat adalah tanggung jawab orang yang diberi syarat.

Ia menuliskan empat hal.

[[kertas:surat liora haleth]]

Bahwa seorang anggota Dewan Tinggi mati pada hari kedelapan puluh tiga dan jedanya sudah berakhir. Bahwa ada darah yang tertinggal, yang belum pernah terjadi sebelumnya, dan darah itu bukan darah yang mati. Bahwa delapan ratus dua belas orang diperiksa lengannya dan hasilnya tidak ada. Bahwa ia memerlukan dua bulan tambahan di luar dua bulan yang sudah diberikan.

[[/kertas]]

Ia tidak menuliskan Casimir Dren.

Ia menatap nama itu di atas kertas selama beberapa saat, lalu menutup berkasnya, lalu menulis sebelas baris lain yang seluruhnya benar.

Ia tidak menuliskannya karena kertas itu akan melewati tujuh penyeberangan, dan karena satu-satunya hal yang ia pegang pada malam itu adalah bahwa tidak ada seorang pun di luar ruang kain yang tahu bahwa ia sudah menghitung peti.

Ia juga tidak menuliskannya karena alasan yang kedua, yang ia sadari sesudah menyegel surat itu, dan yang ia sadari dengan jelas dan tanpa pembelaan apa pun.

Apabila ia menuliskannya, Oren Vance akan membacanya di Dunhollow, dan Oren Vance akan sampai pada kesimpulan yang paling masuk akal dalam waktu kurang dari satu malam, dan kesimpulan yang paling masuk akal itu adalah bahwa seorang anak berumur dua belas tahun di gedung itu sudah menyimpan abu seseorang selama seratus empat tahun.

Dan Liora, pada malam itu, untuk alasan yang belum sanggup ia tuliskan di lembar mana pun, belum ingin ada orang kedua yang sampai pada kesimpulan itu.

Ia menatap baris terakhir lembarnya, yang sudah ia tulis sejak malam setelah eksekusi Aldous Varn, dan yang belum pernah ia sentuh lagi sejak malam itu, lalu mengambil penanya dan menarik satu garis tipis di bawah nama itu.

Bukan mencoretnya.

Hanya satu garis, seperti yang diajarkan kepadanya di ruangan penuh buku itu lebih dari seratus tahun sebelumnya, untuk menandai baris yang belum selesai dibaca.
`
  },
  {
    id: 31,
    label: "Chapter 31",
    judul: "Saksi Terakhir Malam Itu",
    waktu: "Hari kedelapan puluh sembilan Musim Kelam sampai hari kedua belas Musim Tunas, Tahun Perjanjian 109 dan 110",
    tempat: "Istana Vaernholm dan Wilayah Lereng Bakau, delapan hari berkuda ke timur laut",
    sudut: "Ash kept by Liora",
    gambar: "rumah-punggung-bukit",
    sisi: "abu",
    cuaca: "kabut",
    musik: "duka",
    latar: "malam",
    teks: String.raw`
Liora meminta daftar hadir malam ketujuh belas Musim Luruh, Tahun Perjanjian 10, pada hari kedelapan puluh sembilan Musim Kelam, sehari sesudah malam yang ia habiskan di ruang kain.

[[tokoh:liora]]

Ia memintanya kepada Lucan, di depan dua juru tulis, dengan sengaja.

[[tokoh:lucan]]

“Tentu,” kata Lucan. “Dua lembar. Saya ambilkan sendiri.”

Ia mengambilnya sendiri dan membawanya dalam waktu kurang dari seperempat jam, dan ia menyerahkannya dengan kedua tangan seperti orang menyerahkan sesuatu yang penting, dan ia tidak bertanya untuk apa.

Tidak bertanya untuk apa itu hal yang Liora catat juga.

Selama empat bulan di gedung itu, Liora sudah meminta enam puluh satu berkas kepada juru tulis takhta, dan enam puluh satu kali orang itu menanyakan keperluannya. Bukan karena curiga. Karena buku pinjam ruang arsip punya kolom kedua yang harus diisi, dan karena orang itu tidak pernah meninggalkan satu pun kolom kosong di gedung itu seumur hidupnya.

Liora pergi ke ruang arsip sore itu dan meminta buku pinjamnya.

Enam puluh satu baris, ditulis dengan tangan yang rapi dan tegak. Kolom pertama berisi nama berkasnya, kolom kedua berisi keperluannya, kolom ketiga berisi tanggalnya.

Dua baris di antaranya punya kolom kedua yang kosong.

Baris yang pertama bertanggal hari keempat puluh dua Musim Luruh, dan berkasnya adalah daftar hadir malam ketujuh belas Musim Luruh, Tahun Perjanjian 10. Baris yang kedua bertanggal hari itu juga, hari kedelapan puluh sembilan Musim Kelam, dan berkasnya adalah daftar yang sama.

Di antara kedua baris itu ada empat puluh tujuh baris lain yang kolom keduanya terisi semua, termasuk permintaan sepele seperti daftar pembelian lilin dan surat pengantar abu, dan termasuk satu baris yang keperluannya ditulis dengan empat kata, yaitu atas permintaan Nyonya Haleth, meskipun berkas itu ia minta dengan mulutnya sendiri di hadapan orang itu tanpa menyebutkan keperluan apa pun.

Liora menutup buku itu dan berdiri di depan rak keempat belas untuk waktu yang tidak ia hitung.

Dua lembar daftar hadir itu masih di tangannya. Lipatannya sudah lunak di kedua garis lipatnya, selunak kain yang sudah sering dilipat di tempat yang sama, dan kertas yang disimpan tanpa disentuh selama seratus tahun tidak melunak di garis lipatnya.

Ia tidak menuliskan apa pun mengenai hal itu di lembarnya malam itu.

Ia tidak menuliskannya karena ia belum bisa memastikan apakah yang sedang ia kerjakan itu susunan atau dendam, dan karena ia sudah sembilan tahun hidup dengan kebiasaan memeriksa yang mana dari keduanya lebih dulu, dan karena pada malam itu, di kamar lamanya di lantai dua, jawabannya tidak cukup jelas untuk ditulis dengan tinta.

Dua lembar, dua ratus tiga puluh satu nama, dan hanya empat puluh satu di antaranya yang tempatnya ikut dicatat: tiga puluh enam pemegang kursi, dan lima orang di sisi dinding yang ditulis di bawah garis. Sisanya berdiri, dan tempat orang yang berdiri tidak pernah dicatat. Hampir semua yang mati ada di antara yang empat puluh satu itu. Liora mencocokkan keempat puluh satu nama itu dengan berkas kematian selama satu malam penuh, dan hasilnya sama dengan yang dikatakan Evangeline di ambang pintu kamarnya.

[[tokoh:evangeline]]

Tiga yang masih hidup.

Yang pertama, Evangeline Veyra.

Yang kedua, Lucan Ferrant, yang pada malam itu berdiri di sisi dinding sebagai juru tulis bantu dan namanya tertulis di baris terakhir lembar kedua, di bawah garis, bersama empat pembawa pesan yang keempatnya sudah mati.

Yang ketiga, Nyonya Sabine Ostred, pemegang Wilayah Lereng Bakau, yang terakhir kali menginjakkan kaki di Vaernholm pada Tahun Perjanjian 61 dan sejak itu mengirimkan pajak serta surat tetapi tidak pernah dirinya sendiri.

Liora mengajukan izin berkuda ke Lereng Bakau pada hari yang sama.

Dewan membahasnya selama dua pertemuan. Delapan hari berkuda ke arah timur laut, melewati dua wilayah yang sudah kehilangan pemegangnya, pada awal Musim Tunas ketika jalan masih berlumpur. Empat anggota dewan berkeberatan karena tamu Morrowyn tidak seharusnya berkeliling wilayah Caelrath tanpa pendamping resmi.

Evangeline menyetujuinya pada pertemuan kedua, dengan satu syarat yang ia sampaikan tanpa penjelasan.

[[lokasi:lereng-bakau]]

“Dua orang Anda sendiri. Bukan orang saya. Jangan ada satu pun orang gedung ini yang tahu hari keberangkatan Anda sebelum malam sebelumnya.”

“Termasuk Anda?”

“Saya sudah tahu,” kata Evangeline. “Itu tidak bisa diperbaiki lagi.”

Mereka berangkat pada hari kedua Musim Tunas, bertiga, yaitu Liora dan dua penunggang Morrowyn yang dikirim Oren empat puluh hari sebelumnya, Hadric dan seorang perempuan bernama Mabry yang bicara kira-kira enam kalimat dalam delapan hari.

Jalan ke Lereng Bakau melewati dua wilayah yang pemegangnya sudah mati.

Di wilayah pertama, mereka melewati sebuah desa manusia yang masih bekerja seperti biasa, karena manusia tidak diberi tahu apa pun, dan karena bagi manusia tidak ada yang berubah ketika seorang bangsawan yang tidak pernah mereka lihat berganti nama.

Di wilayah kedua, mereka melewati rumah besar yang jendelanya ditutup papan dari dalam, dan di pelataran rumah itu ada peti tembaga kosong yang masih berdiri di tempatnya, menunggu abu yang tidak akan pernah dikirim pulang karena abu itu ada di ruang kain di sayap timur Vaernholm, di baris kelima.

Liora tidak menceritakan itu kepada kedua penunggangnya.

Jalan pada awal Musim Tunas membuat delapan hari berkuda menjadi pekerjaan yang lebih banyak dikerjakan dengan kaki daripada dengan pelana. Lumpur di dataran rendah mencapai lutut kuda di tiga tempat, dan di dua tempat mereka harus menuntun, dan pada hari ketiga mereka kehilangan setengah hari karena jembatan papan di atas anak sungai sudah hanyut dan harus dicari penyeberangan di hulu.

Hadric berbicara sepanjang jalan. Ia berumur tiga puluh empat tahun dan belum pernah keluar dari Dataran Morrowyn sebelum musim itu, dan ia memperlakukan setiap hal yang ia lihat di wilayah Caelrath sebagai sesuatu yang harus diceritakan kembali kepada orang di rumah dengan tepat. Pagar batu yang disusun tanpa adukan. Gereja manusia dengan atap seng. Ladang gandum musim dingin yang ditanam dalam petak-petak panjang dan bukan dalam petak persegi seperti di Dunhollow.

Mabry tidak berbicara. Ia berkuda di belakang, memeriksa tapal kuda setiap pagi tanpa diminta, dan tidur dengan punggung ke api.

Pada malam ketiga, Hadric bertanya seperti apa gedung itu di dalam.

“Besar,” kata Liora.

“Itu saja?”

“Delapan ratus dua belas kamar. Tiga ratus tujuh puluh dua di antaranya tidak dipakai. Dapurnya menyalakan api pada jam kedua setelah tengah malam karena jamuan dimulai setelah gelap.”

“Saya bertanya seperti apa, Nyonya. Bukan ada berapa.”

Liora memandangi api itu dan menyadari bahwa ia tidak punya jawaban yang bukan angka, dan bahwa ia sudah hidup di dalam gedung itu selama sembilan tahun dan empat bulan, dan bahwa untuk sembilan tahun yang pertama ia bisa menjawab pertanyaan itu dengan nama orang.

“Dingin,” katanya akhirnya. “Dan sangat bersih.”

Pada malam keempat, Mabry mengucapkan kalimat keduanya dalam perjalanan itu.

“Ayah Anda pernah membawa saya ikut berburu di Hutan Blackmere,” katanya, tanpa didahului apa pun. “Saya berumur sembilan tahun. Dia menyuruh saya pulang karena saya tidak bisa diam.”

Liora menunggu kelanjutannya, dan tidak ada kelanjutannya, dan perempuan itu kembali tidur dengan punggung ke api.

Setiap malam, sesudah kedua penunggang itu tidur, Liora mengeluarkan lembarnya dari dalam bajunya dan membacanya di dekat bara, dan setiap malam lembar itu bertambah satu baris atau tidak bertambah sama sekali.

Ia juga menghitung satu hal lain pada malam-malam tersebut, dan hal itu tidak ia tulis di lembar mana pun.

Sudah lebih dari empat bulan sejak ia terakhir kali berkelahi dengan bentuk keduanya, yaitu di galeri lantai dua Vaernholm, dan pada hari itu ia kalah. Sebelum itu, ia tidak ingat kapan yang terakhir.

Ia menghitungnya bukan karena ia merindukannya. Ia menghitungnya karena pemegang keputusan yang sudah terlalu lama hanya memakai bentuk keduanya untuk mencium lantai akan memakainya dengan buruk ketika akhirnya terpaksa berkelahi, dan karena ia sudah empat bulan tinggal di dalam gedung tempat orang mati tanpa meninggalkan bau, dan karena ia tidak yakin bentuk mana dari dirinya yang akan lebih berguna apabila malam itu tiba.

Rumah Nyonya Ostred berada di punggung bukit di atas rawa bakau, dan mereka harus turun dari kuda pada setengah terakhir jalannya.

Gerbangnya ditutup dengan palang kayu dan dua batang besi, dari dalam.

Tembok halamannya ditinggikan dengan batu yang masih baru, tanpa diplester, sekitar tiga hasta di atas tinggi aslinya, mengelilingi seluruh halaman.

Semua jendela lantai bawah dipaku dari dalam.

Mereka menunggu di depan gerbang selama hampir satu jam sebelum ada yang menjawab, dan yang menjawab adalah suara perempuan tua dari balik papan, dan yang ia tanyakan bukan siapa mereka.

“Siapa yang mengirim Anda?”

“Tidak ada yang mengirim saya,” kata Liora. “Saya Liora Haleth, dari Dataran Morrowyn. Saya datang sendiri.”

“Haleth.” Tidak ada suara apa pun dari balik papan itu untuk beberapa saat. “Anak werewolf itu.”

“Dulu.”

Palangnya dibuka.

Nyonya Sabine Ostred berumur lima ratus dua puluh tahun dan wajahnya adalah wajah perempuan dua puluh tahun, dan ia memegang tongkat yang tidak ia perlukan untuk berjalan.

Ia membawa Liora masuk sendirian dan meminta kedua penunggang Morrowyn menunggu di halaman, dan di dalam rumah itu setiap pintu antarruang juga dipalang, dan di setiap ruangan ada lentera yang menyala pada siang hari.

Seorang pelayan manusia membawa air hangat berdaun ke ruang dalam dan meletakkannya di meja tanpa mengangkat wajah, lalu keluar dan menutup pintu dan memalangnya dari sisi luar, sebagaimana rupanya sudah menjadi kebiasaan rumah itu.

[[gambar:surat]]

“Dia cicit dari perempuan yang dulu mengurus dapur saya,” kata Nyonya Ostred. “Empat keturunan di rumah ini. Tidak satu pun dari mereka yang pernah tahu apa saya.”

“Bagaimana caranya?”

“Dengan tidak makan di rumah sendiri selama lima ratus dua puluh tahun, Nyonya Haleth. Itu hanya soal kerapian.”

Dinding halaman yang ditinggikan tiga hasta itu, Liora menghitungnya kemudian, dikerjakan dengan batu yang masih memperlihatkan bekas pahat, tanpa plester, oleh orang yang tidak sempat menunggu adukan kering. Jendela lantai bawah dipaku dengan papan dari dalam. Palang di setiap pintu antarruang dipasang baru, dan kayunya belum menghitam.

“Kapan Anda mulai membangun semua ini?”

“Pada hari saya menerima surat pengantar abu yang kedua puluh sembilan,” kata perempuan tua itu. “Sebelum itu saya menghitung. Sesudah itu saya memaku.”

“Batu tidak menahan apa pun yang membunuh mereka.”

“Saya tahu.” Ia menyentuh tongkat di pangkuannya dengan satu jari. “Saya sudah empat ratus tahun duduk di dewan wilayah, Nyonya Haleth. Saya tahu persis bahwa tembok setinggi tiga hasta tidak menahan apa pun yang bisa masuk ke kamar tidur pemegang Wilayah Varn di lantai tiga. Tembok itu untuk saya, bukan untuk dia. Orang yang menunggu perlu diberi pekerjaan.”

Liora melihat ke sekeliling ruangan itu sekali lagi, dan menghitung tujuh lentera yang menyala pada siang hari bolong, dan memikirkan satu ruangan lain di dalam gedung besar di barat daya, tempat seseorang duduk di lantai batu pada jam ketiga setelah tengah malam selama sebelas malam berturut-turut sambil memandangi peti yang tidak bisa ia beri nama.

Dua orang yang paling tidak mirip satu sama lain di seluruh kerajaan itu, menurut Liora, sedang mengerjakan hal yang persis sama dengan cara yang berbeda.

“Anda tahu mengapa saya datang,” kata Liora.

“Saya tahu mengapa seseorang akan datang.” Perempuan itu duduk. “Saya hanya mengira yang datang akan orang gedung itu, dan saya sudah menyiapkan jawaban untuk orang gedung itu selama seratus tahun. Anda bukan orang gedung itu, jadi jawaban saya tidak terpakai.”

“Empat puluh satu orang punya tempat di aula malam itu. Tiga puluh delapan sudah mati, sebagian besar dalam delapan bulan terakhir.”

“Tiga puluh delapan.” Sabine Ostred menutup matanya sebentar. “Saya berhenti menghitung di dua puluh sembilan.”

“Ceritakan malam itu kepada saya.”

“Bagian yang mana? Anda sendiri ada di sana.”

“Bagian sebelum saya dibawa masuk.”

Perempuan tua itu memandangnya agak lama, lalu meletakkan tongkatnya melintang di pangkuannya.

“Itu sekitar satu jam sebelum aula dimulai,” katanya. “Saya tidak langsung turun. Saya menunggu di galeri atas karena mantel saya tertinggal dan pesuruh yang saya kirim belum kembali. Jadi saya berdiri di galeri atas selama mungkin seperempat jam, dan dari galeri atas orang bisa melihat pintu ruang kecil Raja Aldric Veyra.”

“Ruang kecil di belakang aula.”

“Ya. Yang pintunya tidak pernah dibuka di depan orang banyak.” Ia berhenti. “Pintu itu terbuka. Yang keluar bukan Raja. Yang keluar seorang laki-laki muda, bukan bangsawan, dengan tinta di ujung jarinya, dan di tangannya ada satu lembar kertas yang dilipat dua, dan di lipatannya ada segel.”

“Segel apa?”

“Segel Raja. Lilin merah. Saya sudah melihat segel itu selama empat ratus tahun, Nyonya Haleth. Saya tidak akan keliru.”

“Lalu?”

“Lalu Tuan Putri keluar dari lorong sebelah barat dan berhenti di depan laki-laki itu.” Sabine Ostred berbicara lebih pelan sekarang, dan tidak karena takut. “Mereka berbicara sebentar. Saya tidak mendengar apa pun. Lalu Tuan Putri mengulurkan tangannya, dan laki-laki itu menyerahkan kertas tersebut, dan saya ingat bahwa dia menyerahkannya dengan satu tangan.”

“Satu tangan.”

“Orang tidak menyerahkan surat bersegel Raja dengan satu tangan kepada putri mahkotanya, kecuali kalau dia sudah tahu dia tidak akan dihukum untuk itu.”

Liora tidak mengatakan apa-apa.

“Dan sesudah itu,” kata Sabine Ostred, “Tuan Putri membaca kertas itu di depan lampu dinding, dua kali, lalu membakarnya di lampu dinding itu juga, dan berdiri di sana sampai kertasnya habis seluruhnya, lalu menginjak abunya di lantai sampai tidak ada bentuknya lagi.”

“Lalu dia merapikan lengan gaunnya dan turun ke aula. Anda dibawa masuk tidak lama sesudahnya.”

Ruangan itu sangat sunyi.

“Umur dia tujuh belas tahun waktu itu,” kata perempuan tua tersebut.

“Anda tidak melaporkannya.”

“Kepada siapa? Kepada Raja, yang mengeluarkan surat itu dari ruangannya sendiri? Kepada dewan, yang setengahnya duduk di aula itu sepanjang malam?” Ia mengangkat satu tangan dan menurunkannya lagi. “Saya pulang ke Lereng Bakau dua belas hari kemudian. Sesudah itu saya hanya kembali kalau dipanggil, dan panggilan terakhir empat puluh sembilan tahun yang lalu. Selama seratus tahun saya menyimpan satu kesimpulan, dan kesimpulan saya adalah bahwa putri mahkota Caelrath membakar perintah ayahnya sendiri pada malam itu, dan satu-satunya orang di dunia yang bisa melindungi saya dari apa pun yang terjadi di gedung itu adalah orang yang saya lihat membakarnya.”

Liora duduk di ruangan berpalang itu dengan lentera yang menyala pada siang hari dan menyusun ulang semua yang ia bawa dari Vaernholm.

Surat bersegel Raja, malam itu, satu jam sebelum ia disuruh berlutut di aula. Dibawa seorang laki-laki muda dari ruang kecil Raja. Diambil Tuan Putri. Dibaca dua kali. Dibakar.

Dan dalam susunan yang sudah ada di lembarnya, hal itu cocok dengan satu hal, yaitu bahwa ada perintah Raja malam itu yang tidak boleh ada bentuknya, dan bahwa orang yang memusnahkannya adalah orang yang berkepentingan atas isinya.

Susunan itu keliru.

Ia baru mengetahui seberapa keliru susunan itu dua bulan kemudian, di ruangan lain, dari mulut orang yang paling tidak ingin ia percayai, dan sesudahnya ia menghabiskan bertahun-tahun untuk menerima bahwa ia duduk di Lereng Bakau pada hari kesepuluh Musim Tunas dengan seluruh kebenaran di depan matanya dan membacanya terbalik.

“Satu hal lagi,” katanya. “Laki-laki yang membawa surat itu.”

“Ya.”

“Anda tahu namanya?”

Sabine Ostred mengangguk sekali.

“Katakan.”

“Tidak di sini.”

“Nyonya—”

“Saya sudah memikirkan ini selama seratus tahun, Nyonya Haleth, dan saya sudah memutuskan bagaimana saya akan melakukannya kalau hari ini tiba.” Perempuan tua itu meletakkan kedua tangannya di atas tongkatnya. “Saya tidak akan menuliskannya, karena yang ditulis bisa dibakar, dan saya sudah melihat apa yang terjadi pada kertas di gedung itu. Saya tidak akan mengatakannya kepada satu orang di ruangan tertutup, karena satu orang bisa salah dengar dan satu orang bisa mati.”

“Jadi?”

“Jadi saya akan mengatakannya dengan mulut saya sendiri, berdiri, di depan sembilan anggota Dewan Tinggi dan putri mahkota Caelrath sekaligus, di aula yang sama.” Ia menegakkan punggungnya. “Dan Anda harus ada di ruangan itu juga, karena Anda satu-satunya yang ada di sana yang tidak bisa mereka diamkan dengan hukum mereka sendiri.”

“Anda sudah seratus tahun tidak keluar dari rumah ini.”

“Empat puluh sembilan tahun,” kata Sabine Ostred. “Dan saya sudah lima ratus dua puluh tahun, dan saya tidak punya anak, dan tiga puluh delapan orang yang bersama saya di aula itu sudah menjadi abu. Saya akan berkuda delapan hari.”

Mereka berangkat dua hari kemudian, bertiga, pada pagi hari kedua belas Musim Tunas.

Malam sebelum berangkat, Liora menulis kabar dua belas harian untuk Oren Vance, sebagaimana syarat dewan kaumnya, dan kabar itu satu-satunya hal yang ia tulis dalam empat bulan itu yang bukan laporan.

[[kertas:surat liora haleth]]

*Ada saksi. Dia hidup, dia ingat, dan dia bersedia berdiri di depan mereka. Kalau saya tidak mengirim kabar berikutnya dalam dua belas hari, jangan kirim siapa pun. Tutup saja perbatasan.*

[[/kertas]]

[[bukti:kabar-dua-belas-hari]]

Ia menyegelnya dan menyerahkannya kepada Mabry, dan menyuruh Mabry berangkat lebih dulu ke arah barat, sebelum subuh, sendirian, dengan satu kuda cadangan.

Itu keputusan yang ia ambil karena berhati-hati, tanpa alasan tertentu, dan keputusan itu adalah satu-satunya alasan mengapa kabar mengenai apa yang terjadi enam hari kemudian di jalan antara Lereng Bakau dan Vaernholm pernah sampai ke Dataran Morrowyn sama sekali.
`
  },
  {
    id: 32,
    label: "Chapter 32",
    judul: "Pembantaian di Jalan Pulang",
    waktu: "Hari kedelapan belas Musim Tunas, Tahun Perjanjian 110",
    tempat: "Celah Batu Kembar, dua hari berkuda dari Vaernholm",
    sudut: "Ash kept by Liora",
    gambar: "celah",
    sisi: "abu",
    cuaca: "hujan",
    musik: "ancaman",
    latar: "hujan",
    teks: String.raw`
Mereka berkuda selama enam hari tanpa kejadian apa pun.

Sabine Ostred berkuda lebih baik daripada yang Liora duga untuk orang yang tidak keluar dari halamannya selama empat puluh sembilan tahun, dan pada malam kedua ia bahkan mulai berbicara, sedikit, mengenai hal-hal yang tidak ada hubungannya dengan Vaernholm. Mengenai rawa bakau yang surut lebih jauh setiap abad. Mengenai cara memperbaiki papan jendela supaya tidak melengkung. Mengenai pelayan manusianya yang sudah empat keturunan, dan yang tidak satu pun pernah tahu apa majikan mereka.

[[tokoh:liora]]

Pada malam keempat, mereka berkemah di hulu dan Sabine Ostred bertanya satu hal.

“Dulu, waktu Anda masih di gedung itu. Anda pernah bahagia di sana?”

Liora tidak menjawabnya secepat yang ia kehendaki.

“Beberapa malam,” katanya.

“Itu lebih banyak daripada kebanyakan orang yang tinggal di sana seumur hidup.”

Api itu turun sampai bara, dan Hadric sudah tidur di seberangnya dengan mulut terbuka, dan perempuan tua itu tidak beranjak dari batu tempat ia duduk.

“Saya akan menanyakan satu hal kepada Anda, Nyonya Haleth, dan saya tidak akan menanyakannya lagi sesudah ini.”

“Silakan.”

“Nama yang akan saya sebutkan di aula itu. Bagaimana kalau ternyata nama tersebut nama orang yang Anda percayai?”

Liora memasukkan satu ranting ke bara.

“Saya tidak memercayai siapa pun di gedung itu.”

“Itu jawaban yang bagus dan saya tidak memercayainya.” Perempuan tua itu memiringkan kepalanya sedikit. “Orang yang tidak memercayai siapa pun tidak berkuda delapan hari ke rawa bakau untuk mencari satu nama. Orang yang tidak memercayai siapa pun menutup perbatasannya dan membiarkan gedung itu menghabisi dirinya sendiri, dan itulah yang akan dilakukan kaum Anda kalau Anda menyuruh mereka. Jadi Anda memercayai seseorang di sana, dan Anda sedang mengerjakan ini supaya orang tersebut tidak menjadi abu yang kelima puluh.”

Liora tidak menjawabnya.

“Saya tidak mengatakannya sebagai celaan,” kata Nyonya Ostred. “Saya mengatakannya karena saya sudah lima ratus dua puluh tahun dan saya belum pernah bertemu dengan orang yang menyusun hal serumit ini tanpa ada satu orang di ujungnya. Selalu ada satu orang di ujungnya. Yang saya tanyakan adalah apakah Anda sudah menyiapkan diri untuk kemungkinan bahwa nama di ujung itu dan nama yang akan saya sebutkan adalah nama yang sama.”

“Sudah,” kata Liora.

“Tidak,” kata perempuan tua itu. “Tidak ada yang pernah siap. Saya hanya ingin Anda sudah mendengar pertanyaannya sekali sebelum hari itu, supaya pada hari itu Anda tidak mendengarnya untuk kali pertama.”

Ia berdiri dengan bantuan tongkat yang tidak ia perlukan, dan berjalan ke tempat tidurnya di balik batu, dan sesudah itu, selama dua hari terakhir perjalanan tersebut, ia tidak membicarakan Vaernholm sama sekali.

Pagi hari kedelapan belas Musim Tunas, mereka masuk Celah Batu Kembar.

Celah itu adalah jalan sempit sepanjang kira-kira enam ratus langkah di antara dua dinding batu, dengan tanjakan berbatu di kedua sisinya, dan jalan itu merupakan satu-satunya jalan berkuda antara Lereng Bakau dan Vaernholm yang bisa ditempuh pada Musim Tunas, karena yang satunya lagi masih tertutup lumpur.

[[lokasi:celah-batu-kembar]]

Liora mencium baunya tiga puluh langkah sebelum masuk.

Bukan bau orang.

Tidak ada bau sama sekali.

Ia menghentikan kudanya begitu mendadak sampai kuda Hadric hampir menabraknya dari belakang.

Di depan mereka, mulai dari sebuah batu bertanda di sisi kiri jalan, seluruh bau dunia berhenti. Batu, lumut, air, kotoran kuda, tanah basah, semuanya berhenti pada satu garis melintang di jalan itu, setajam tepi penggaris, dan di balik garis itu tidak ada apa-apa.

Ia sudah tiga kali berdiri di tepi batas semacam itu, dan ketiga kalinya di dalam ruangan tempat seseorang baru saja menjadi abu.

“Mundur,” katanya. “Sekarang. Jangan berbalik, mundurkan kudanya.”

Anak panah pertama datang dari sisi kanan atas.

Anak panah itu masuk ke leher kuda Sabine Ostred, bukan ke Sabine Ostred sendiri, dan baru belakangan Liora mengerti bahwa itu memang disengaja, karena orang yang menyusun pagi itu sudah memperhitungkan bahwa vampir berumur lima ratus dua puluh tahun tidak bisa dibunuh dengan anak panah dan bahwa yang perlu dilumpuhkan lebih dulu adalah kudanya.

Sesudahnya, segalanya terjadi dalam waktu kurang dari seperempat jam.

Mereka sebelas orang. Manusia, semuanya. Liora mengetahuinya begitu yang pertama keluar dari balik batu, karena manusia bergerak dengan cara tertentu dan karena di dalam celah itu tidak ada bau apa pun untuk membantah penglihatannya.

Mereka memakai pakaian biasa, tanpa lambang. Mereka memakai busur silang, tombak pendek, dan empat guci tanah liat yang dibawa dengan sangat hati-hati.

Hadric mati pada serangan pertama, di atas kudanya, dengan dua anak panah di dada dan satu di bawah tulang selangka, dan ia tidak sempat turun.

Liora berteriak satu nama di celah batu itu dan tidak mendapatkan jawaban, dan sesudah itu ia tidak berteriak lagi sama sekali sepanjang pagi itu.

Anak panah kedua mengenai bahunya dan tertahan di tulang. Anak panah ketiga lewat di antara lengan dan tubuhnya dan merobek bagian samping bajunya tanpa menyentuh kulit, dan keduanya tidak ia rasakan sampai dua jam kemudian.

Liora berubah wujud di tengah jalan itu untuk pertama kalinya sejak galeri lantai dua.

Ia tidak merencanakannya. Tidak ada yang merencanakan hal itu. Pakaiannya robek di jahitan bahunya dan lembar di dalam bajunya jatuh ke lumpur dan ia menginjaknya sendiri, dan sisa pagi itu ia jalani dengan empat kaki.

Ia membunuh empat orang dalam dua menit pertama.

Ia tidak ingat urutannya. Ia ingat bahwa yang kedua sempat berteriak memanggil nama seseorang yang tidak ada di celah itu, dan bahwa yang keempat mencoba memanjat dinding batu dan ia menariknya turun dari ketinggian satu setengah tombak.

Tujuh yang tersisa tidak menyerang dia.

Itu bagian yang paling ia ingat, dan bagian yang membuatnya mengerti segalanya terlambat satu jam. Ketujuh orang itu tidak menyerang serigala sebesar kuda yang baru saja merobek empat kawan mereka. Mereka berlari ke arah Sabine Ostred, yang berdiri di jalan di sebelah kudanya yang sekarat, dan mereka berlari ke arahnya dengan keempat guci tanah liat itu.

Liora sampai pada yang terakhir dari ketujuh orang itu, dan ia terlambat pada enam yang lain.

Minyak lampu tanah hitam menyala dengan warna yang tidak seperti minyak lain, dan membakar lebih lama, dan menempel.

[[bukti:guci-minyak]]

Sabine Ostred tidak berteriak selama itu. Liora mendengarkannya berkali-kali di dalam kepalanya selama tahun-tahun sesudahnya, dan setiap kali bagian yang paling tidak bisa ia tanggung adalah bahwa perempuan tua itu tidak berteriak sama sekali, melainkan berusaha berjalan, keluar dari api, ke arah Liora, dan sempat tiga langkah.

Liora kembali ke bentuknya sendiri di sebelah perempuan itu.

Ia tidak bisa memadamkannya. Tidak ada air di celah batu itu dan tidak ada tanah yang cukup gembur, dan ia mencoba dengan mantelnya dan mantelnya terbakar, dan ia tetap mencoba.

“Nyonya. Namanya.”

Sabine Ostred membuka matanya.

“Namanya, Nyonya. Katakan sekarang.”

Dan perempuan tua yang sudah memutuskan selama seratus tahun bahwa ia akan mengatakannya dengan mulutnya sendiri, berdiri, di depan sembilan anggota Dewan Tinggi, mengatakan empat kata di jalan berbatu kepada seorang werewolf yang berlutut di dalam asap.

“Yang menyalin. Yang membawa.”

Lalu ia menjadi abu, dan abunya tidak membentuk lingkaran pucat di tanah, dan baunya ada di seluruh celah itu, dan untuk satu-satunya kali dalam seluruh perkara itu Liora bisa mencium bau orang yang mati di depannya, dan itu lebih buruk daripada semua kali ketika ia tidak bisa.

Tiga orang melarikan diri.

Liora tidak mengejar mereka. Ia bisa mengejar mereka dan ia tahu persis ke arah mana ketiganya pergi, dan ia tetap tidak mengejar, karena di belakangnya masih ada api dan di dalam api itu masih ada seseorang yang berusaha berjalan.

Satu orang masih hidup di bawah dinding batu sebelah kanan dengan tulang paha patah, dan Liora tidak membunuhnya, dan tidak membunuhnya memerlukan usaha yang tidak pernah ia ceritakan kepada siapa pun.

Laki-laki itu berumur mungkin tiga puluh tahun. Ia menangis dan meminta maaf dan berbicara dengan logat jalan dagang selatan, dan apa yang ia katakan dalam dua jam berikutnya adalah satu-satunya keterangan yang Liora bawa pulang dari Celah Batu Kembar.

Mereka bukan tentara dan bukan orang wilayah mana pun. Mereka dibayar di sebuah penginapan di Hollen, di muka, dengan perak, oleh seorang laki-laki yang tidak mereka kenal, yang dibayar oleh laki-laki lain, yang katanya juga dibayar oleh orang lain lagi.

[[gambar:peti-tembaga]]

Mereka diberi tahu bahwa yang akan lewat adalah rombongan penyelundup dan bahwa yang di tengah adalah seorang perempuan yang harus dipastikan tidak sampai ke kota.

Mereka diberi tahu bahwa perempuan itu akan sulit dibunuh dan bahwa karena itulah ada minyaknya.

Liora menanyakan penginapan di Hollen itu tiga kali dengan tiga susunan pertanyaan yang berbeda, dan ketiga kalinya jawabannya sama, yang berarti laki-laki itu tidak sedang menyusun apa pun.

Penginapan di ujung jalan dagang selatan, di belakang pasar kuda. Mereka dikumpulkan di ruang belakangnya pada malam hari. Yang membayar laki-laki berumur sekitar empat puluh tahun, berbicara dengan logat kota, memakai mantel yang terlalu bagus untuk penginapan itu, dan tidak menyebutkan namanya sama sekali.

“Berapa?”

“Delapan keping perak di muka. Delapan lagi kalau kami pulang.”

Ia meminta satu keping perak itu dan laki-laki tersebut menyerahkannya tanpa membantah.

Perak itu perak kerajaan manusia di selatan, bukan perak Caelrath, dan sudah aus di kedua sisinya, dan tidak ada apa pun padanya yang bisa dibaca oleh siapa pun.

Justru itu yang kemudian paling lama Liora pikirkan. Bukan kekejamannya. Kerapiannya. Sebelas orang yang tidak tahu apa-apa, dibayar dengan uang yang tidak bisa dilacak, oleh orang yang dibayar orang lain, untuk membunuh seseorang yang mereka kira perempuan penyelundup, dengan minyak yang sudah menunggu di celah batu sebelum mereka sampai.

“Siapa yang memberi tahu kalian harinya?”

“Orang itu, Nyonya. Waktu di penginapan.”

“Persisnya apa yang dia katakan?”

Laki-laki itu berusaha mengingatnya dengan sungguh-sungguh, karena ia sudah sampai pada tahap ketika orang mengira bahwa mengingat dengan baik akan menyelamatkannya.

“Dia bilang rombongannya kecil. Tiga orang berkuda, mungkin empat. Dia bilang masuk celah itu pagi hari, dari arah timur laut, antara hari keenam belas dan hari kedua puluh.”

“Antara hari keenam belas dan hari kedua puluh.”

“Iya, Nyonya.”

Liora duduk di batu di sebelah laki-laki itu dan menghitung mundur.

Sebuah rombongan yang berangkat dari Lereng Bakau pada pagi hari kedua belas Musim Tunas akan masuk Celah Batu Kembar pada hari ketujuh belas atau kedelapan belas, tergantung lumpur di hulu, dan selisih empat hari itu adalah selisih yang akan diberikan oleh orang yang tidak tahu hari keberangkatannya dan tahu persis berapa lama perjalanannya.

Dan untuk mengetahui bahwa ada rombongan yang akan berangkat dari Lereng Bakau sama sekali, orang itu hanya perlu satu hal, yaitu mengetahui bahwa ada seseorang yang pergi ke Lereng Bakau.

Mereka tidak tahu apa-apa mengenai vampir. Mereka tidak tahu bahwa yang mereka bakar sudah hidup lima ratus dua puluh tahun. Mereka mengira itu bagian dari hal-hal yang dilakukan orang kaya terhadap orang kaya lainnya, dan mereka dibayar untuk tidak bertanya, dan mereka memang tidak bertanya.

Dan mereka menunggu di celah itu sejak dua hari sebelumnya, karena mereka diberi tahu hari dan arahnya.

Liora bertanya tentang guci minyaknya.

Laki-laki itu mengatakan bahwa keempat guci tersebut sudah ada di celah itu ketika mereka sampai, ditumpuk di bawah kain, bersama anak panah cadangan.

Ia memeriksa guci yang masih utuh.

Tanah liatnya kasar, dibakar dengan api yang tidak rata, dan mulutnya disumbat gabus yang dilapisi lilin.

Di bahu guci tanah liat itu ada cap pembuat, dicetak pada tanah yang masih basah sebelum dibakar, berupa dua garis bersilang di dalam lingkaran.

Ia mengenali cap itu.

Ia mengenalinya karena ia pernah membacanya di dalam berkas yang diletakkan di atas meja ruang dewan pada pagi hari kedua puluh enam Musim Kelam, di berkas kedua, pada daftar pembelian rumah tangga Tuan Aldous Varn.

Minyak lampu tanah hitam, enam kali lipat kebutuhan wilayah, yang tidak satu pun sampai ke gudang wilayahnya.

Minyak itu memang dibeli. Itu satu-satunya bagian dari seluruh perkara terhadap Aldous Varn yang benar.

Minyak itu hanya tidak pernah dipakai untuk membuat siapa pun menjadi abu di dalam ruangan yang baunya terhapus rapi.

Minyak itu disimpan selama empat bulan di suatu tempat, lalu dibawa ke celah batu dua hari sebelum seorang saksi berumur lima ratus dua puluh tahun melewatinya.

Liora duduk di jalan berbatu itu di sebelah abu Sabine Ostred dengan guci di pangkuannya dan menyusun satu-satunya kesimpulan yang bisa disusun, dan kesimpulan itu mengenai dirinya sendiri.

Tuan Putri Caelrath memberinya satu syarat sebelum ia berangkat, dan syarat itu adalah bahwa tidak ada satu pun orang gedung itu yang boleh tahu hari keberangkatannya sebelum malam sebelumnya.

[[tokoh:evangeline]]

Ia mematuhi syarat itu dengan cermat.

Ia tidak mengatakan hari keberangkatannya kepada siapa pun.

Ia hanya meminta satu berkas, empat hari sebelumnya, kepada satu orang, di depan dua juru tulis, dan berkas itu adalah daftar hadir malam ketujuh belas Musim Luruh, Tahun Perjanjian 10.

Dan siapa pun yang membawakan daftar itu tidak perlu diberi tahu hari keberangkatannya, karena siapa pun yang membawakan daftar itu hanya perlu membaca daftar yang sama dengan yang dibaca Liora dan menghitung berapa nama yang masih hidup dan ke mana satu-satunya nama yang tinggal di luar gedung itu bisa ditemukan.

Ia mengumpulkan abu Sabine Ostred dengan kedua tangannya.

Tidak ada peti tembaga dari Lereng Bakau di Celah Batu Kembar, dan abu pemegang wilayah pulang ke tanahnya dalam wadah dari tanahnya sendiri, dan Liora tahu hukum itu karena ia sudah empat bulan membaca hukum gedung itu setiap malam.

Jadi ia mengosongkan peti kayunya sendiri.

Ia mengeluarkan isinya, yaitu surat Oren Vance dan kedua benda yang sudah bertahun-tahun ada di sana, dan memasukkan semuanya ke dalam sakunya, lalu ia mengumpulkan abu perempuan itu dari jalan berbatu tersebut dengan kedua telapak tangannya, sebanyak yang bisa dikumpulkan dari batu dan lumpur dan di antara dua akar. Ia mengerjakannya selama hampir dua jam, sendirian, sementara laki-laki berkaki patah itu memperhatikannya dari bawah dinding batu dan tidak berani bertanya apa pun.

Lalu ia mengikat peti kayu itu di punggungnya.

Ia menguburkan Hadric di bawah tumpukan batu di sisi jalan, karena ia tidak sanggup membawa keduanya, dan ia berjanji kepada tumpukan batu itu bahwa orang Morrowyn akan datang mengambilnya, dan orang Morrowyn memang datang mengambilnya sembilan hari kemudian.

Ia mengikat laki-laki berkaki patah itu di atas kuda Hadric.

Dan pada pagi hari kedua puluh Musim Tunas, Tahun Perjanjian 110, penjaga gerbang Istana Vaernholm membuka gerbang untuk seorang werewolf yang berjalan kaki menuntun satu kuda, dengan pakaian yang robek di kedua bahunya, dengan luka bakar di sepanjang lengan kanannya dari pergelangan sampai siku, dengan seorang tawanan manusia yang terikat di pelana, dan dengan sebuah peti kayu biasa yang diikat di punggungnya.

Tuan Putri Caelrath sudah berdiri di pelataran ketika gerbang itu terbuka, dan di belakangnya, pada jarak selangkah ke kiri, berdiri Tuan Lucan Ferrant.

Liora melihat keduanya dari ujung pelataran.

Lalu ia melakukan hal yang sudah ia putuskan sepanjang dua hari berjalan kaki, yaitu melepaskan tali tawanan itu kepada penjaga gerbang dan berjalan melewati keduanya tanpa berhenti dan tanpa menyapa siapa pun, langsung ke sayap timur, ke ruang kain, tempat tiga puluh empat peti tembaga berdiri dalam tujuh baris.

Ia meletakkan peti kayunya di lantai di ujung baris ketujuh.

Lalu ia duduk di lantai batu itu, bersandar ke dinding, pada tempat yang sama persis dengan tempat seseorang duduk selama sebelas malam berturut-turut, dan untuk pertama kalinya sejak ia melewati gerbang gedung itu seratus sembilan tahun yang lalu, ia menangis sampai pagi.
`
  },
  {
    id: 33,
    label: "Chapter 33",
    judul: "Pengakuan yang Tidak Pernah Datang",
    waktu: "Hari kedua puluh satu sampai hari kedua puluh tiga Musim Tunas, Tahun Perjanjian 110",
    tempat: "ruang bawah, Ruang Arsip, dan lorong sayap barat, Istana Vaernholm",
    sudut: "Ash kept by Liora",
    gambar: "mangkuk-abu",
    sisi: "vaernholm",
    cuaca: "bara",
    musik: "ancaman",
    latar: "api",
    teks: String.raw`
Tawanan itu mati pada malam pertamanya di ruang bawah Vaernholm, delapan jam sebelum dewan berkumpul untuk mendengarkan keterangannya.

Mereka menemukannya tergantung di terali jendela setinggi dada dengan ikat pinggangnya sendiri, dan karena jendelanya setinggi dada, mereka mengatakan bahwa orang itu harus benar-benar ingin mati untuk melakukannya dengan cara itu.

Liora diizinkan melihat tubuhnya selama seperempat jam.

[[tokoh:liora]]

Ia memeriksa tiga hal.

Tulang pahanya masih patah dan belum diikat bidai, yang berarti ia tidak bisa berdiri, apalagi menggantung dirinya di terali setinggi dada.

Di pergelangan kedua tangannya ada bekas memar melingkar, selebar jari, yang bukan bekas tali melainkan bekas tangan.

Dan di lorong di luar sel itu, enam langkah dari pintunya, ada sepotong jalan selebar dua telapak tangan tempat bau berhenti seluruhnya.

Ia melaporkan ketiganya kepada dewan pagi itu juga.

Dewan mencatat laporannya, lalu membahas apakah seorang tamu dari Morrowyn berhak memeriksa tubuh tawanan Caelrath tanpa pendamping resmi, dan pembahasan itu memakan waktu dua kali lipat dari pembahasan mengenai ketiga hal yang ia laporkan.

Sesudah itu, Liora berhenti melapor kepada dewan.

Yang membuatnya berhenti bukan pembahasannya. Yang membuatnya berhenti adalah urutan duduk.

Sembilan anggota Dewan Tinggi duduk di satu sisi meja panjang itu, Tuan Putri Caelrath di ujungnya, dan juru tulis takhta berdiri di belakang bahu kiri Tuan Putri dengan buku catatan terbuka, sebagaimana selalu, dan ketika Liora menyebutkan bekas memar melingkar di pergelangan tawanan tersebut, satu-satunya orang di ruangan itu yang menulis adalah orang yang berdiri.

[[tokoh:evangeline]]

Ia menuliskannya dengan lengkap. Liora melihat penanya bergerak terus sampai kalimatnya habis, lalu berhenti, lalu kembali ke awal baris berikutnya dengan tarikan kecil ke bawah.

Sesudah rapat itu bubar, Liora meminta izin membaca catatan rapatnya.

Izin itu diberikan dalam waktu kurang dari satu menit, dengan ramah, oleh orang yang menulisnya, yang bahkan membukakan halamannya sendiri dan menggeser lentera supaya lebih terang.

Ketiga hal yang ia laporkan ada di sana, ketiganya, lengkap, dengan angka langkahnya dan lebar memarnya dan panjang bidai yang tidak terpasang.

Dan di bawahnya ada satu baris lagi, yang tidak pernah diucapkan siapa pun di dalam ruangan itu, yang berbunyi bahwa keterangan tersebut disampaikan oleh tamu dari Dataran Morrowyn yang memeriksa tubuh tawanan tanpa pendamping resmi.

“Saya menambahkan keberatan dewan,” kata Lucan ketika Liora menunjuk baris itu. “Kalau tidak saya tambahkan, keberatan tersebut akan diajukan lagi bulan depan dan Anda akan menjawabnya lagi dari awal. Sekarang keberatan itu sudah tertulis dan sudah selesai.”

[[tokoh:lucan]]

Itu masuk akal. Itu bahkan menolongnya.

Liora menutup buku itu dan mengucapkan terima kasih dan keluar dari ruangan itu, dan di lorong ia berdiri sebentar dengan satu tangan di dinding batu, karena ia baru saja mengerti bentuk dari seluruh empat bulan yang sudah ia lewati di gedung itu.

Selama empat bulan, setiap hal yang ia ketahui diketahuinya karena ada yang membawakan berkasnya. Setiap hal yang ia simpulkan disimpulkannya dari daftar yang disusun dan disalin dua kali oleh satu tangan. Bahkan isi kotak kayu yang dipeluk orang berjubah abu-abu di tepi Vren ia ketahui hanya karena satu orang menyebutkannya tanpa diminta. Setiap hal yang ia laporkan dicatat oleh tangan yang sama, dan setiap keberatan terhadap dirinya ditulis dengan rapi di bawah laporannya oleh tangan yang sama pula, dengan alasan yang wajar setiap kali.

Ia sudah bekerja sama dengan gedung itu selama empat bulan, dan selama empat bulan itu ia tidak pernah sekali pun bekerja dengan gedung itu. Ia bekerja dengan satu orang yang berdiri di belakang bahu kiri, yang tidak pernah memerintahkan apa pun, dan yang tidak pernah meninggalkan satu kolom kosong.

Ia mengerjakan sisanya sendirian selama dua hari, dan yang ia kerjakan adalah tulisan tangan.

Ia mulai dari yang paling mudah, yaitu empat berkas yang diletakkan di atas meja ruang dewan pada pagi hari kedua puluh enam Musim Kelam. Keempatnya ditulis dengan tangan yang sama, rapi, tegak, dengan huruf akhir yang selalu ditutup rapat.

Lalu daftar hadir malam ketujuh belas Musim Luruh, Tahun Perjanjian 10. Dua lembar, dan lima nama terakhir di lembar kedua, empat pembawa pesan dan satu juru tulis bantu, ditulis di bawah satu garis mendatar.

Lalu berkas orang hilang Tahun Perjanjian 5, yang tidak ditandatangani.

Ia meletakkan ketiganya berdampingan di meja ruang arsip, di bawah dua lentera, dan ia melakukan satu-satunya hal yang bisa dilakukan orang yang diajari membaca oleh guru yang menuntut jari di bawah setiap kata.

Ia tidak membandingkan kesan keseluruhannya. Ia membandingkan satu huruf.

Huruf yang ia pilih adalah huruf yang paling jarang dipakai orang untuk berpura-pura, yaitu huruf kedua dari kata yang paling sering diulang di ketiga berkas tersebut, dan di ketiga berkas itu huruf tersebut ditulis dengan tarikan yang berhenti sejenak di tengah, lalu dilanjutkan dari bawah, seperti tangan orang yang belajar menulis dari menyalin dan bukan dari diajari.

Tulisan di berkas orang hilang Tahun Perjanjian 5 lebih kecil, lebih hati-hati, dan lebih muda.

Tulisan itu tulisan yang sama.

Ia memeriksanya lagi dengan lentera yang dimatikan satu, lalu dengan kedua lentera dipindahkan ke sisi yang berlawanan, lalu dengan ketiga berkas itu ditukar urutannya supaya matanya tidak mengulangi jalan yang sama.

Lalu ia melakukan hal terakhir yang diajarkan kepadanya, seratus delapan tahun sebelumnya, oleh seorang anak berumur delapan tahun yang duduk bersila di atas bantal di ruangan penuh buku dan tidak mengangkat kepalanya sekali pun selama sebulan penuh.

Ia membacanya keras-keras.

Ketiga berkas itu, satu per satu, dari awal sampai akhir, dengan suara, sendirian, di ruang arsip, pada jam kedua setelah tengah malam, dan huruf yang berhenti sejenak di tengah lalu dilanjutkan dari bawah itu terdengar juga, karena tulisan tangan orang yang menyalin dari menyalin punya irama tersendiri dan irama itu keluar dari mulut pembacanya tanpa ia kehendaki.

Sesudah itu ia duduk di kursi juru arsip selama beberapa saat tanpa menyentuh apa pun.

Di lembarnya, baris terakhir sudah terisi sejak hari kedua puluh enam Musim Kelam, dan isinya satu nama dengan satu garis tipis di bawahnya, dan garis tipis tersebut ia tarik pada malam ketika orang itu membawakan empat berkas dan menyusun seluruh perkara terhadap Tuan Aldous Varn dengan rapi dalam empat bagian.

Ia menarik garis itu waktu itu karena curiga.

Pagi itu, di ruang arsip, ia menyadari bahwa selama dua bulan sesudahnya ia tidak pernah sekali pun memeriksa garis itu lagi, dan bahwa ia tidak memeriksanya karena orang itu selalu ada di dekatnya, selalu menolong, selalu lebih cepat daripada permintaannya, dan karena kecurigaan yang tidak diperiksa akan mati sendiri di dekat orang yang berguna.

Juru arsip tidak mau mengatakan apa-apa pada awalnya.

Laki-laki itu berdiri di antara raknya sambil memegang kucing abu-abunya seperti orang memegang sesuatu yang bisa dijadikan alasan untuk pergi, dan ia menjawab tiga pertanyaan pertama dengan tiga kalimat yang tidak mengandung apa pun.

Liora mengubah pertanyaannya.

“Anda sudah di ruangan ini berapa lama?”

“Dua ratus tahun, Nyonya.”

“Pada tahun-tahun pertama Perjanjian, siapa yang mengurus para penyalin?”

“Kepala penyalin. Nyonya Idris. Dia mati tiga bulan lalu, Nyonya. Di wilayah saudaranya. Dengan cara yang itu.”

Ruangan itu diam sebentar.

“Nyonya Idris pernah bercerita tentang juru tulis bantu yang dipakai menyalin pada Tahun Perjanjian 5?”

Juru arsip itu meletakkan kucingnya ke lantai.

“Dia bercerita tentang orang itu dua kali seumur hidupnya,” katanya. “Dan dua-duanya ketika dia sudah minum terlalu banyak darah hangat pada malam pergantian musim. Dia bilang orang itu satu-satunya juru tulis bantu yang pernah dia kenal yang menyalin lebih cepat daripada dia sendiri bisa mendiktekan. Dan dia bilang orang itu selalu menyalin dua kali.”

“Dua kali?”

“Satu untuk arsip,” kata juru arsip itu. “Nyonya Idris tidak pernah tahu yang satunya untuk siapa.”

Pada malam hari kedua puluh tiga Musim Tunas, Liora pergi ke ruang arsip untuk mengambil berkas orang hilang Tahun Perjanjian 5.

Ia berniat membawanya ke kamar Tuan Putri malam itu juga, bersama guci tanah liat bercap dua garis bersilang, bersama lembarnya, dan bersama kesimpulan mengenai daftar hadir yang ia minta empat hari sebelum ia berangkat.

Rak keempat belas kosong di tempat berkas itu seharusnya berada.

Dan di meja di bawah dua lentera, duduk dengan tenang di kursi yang biasa Liora pakai, dengan kucing abu-abu tua di pangkuannya, ada Lucan Ferrant.

Di depannya, di atas meja, ada mangkuk tembaga berisi abu kertas yang masih hangat.

“Duduk, Nyonya Haleth,” katanya. “Saya tidak akan lama.”

Liora tidak duduk.

“Anda membakarnya.”

“Saya membakar dua puluh enam berkas malam ini. Yang itu nomor sebelas.” Ia mengelus kucing tersebut satu kali, lalu menurunkannya. “Anda sudah sampai pada tulisan tangan. Saya tahu karena juru arsip menanyakan sesuatu kepada saya kemarin yang tidak mungkin dia tanyakan sendiri.”

[[gambar:arsip]]

“Anda membunuh lima puluh enam orang.”

“Lima puluh sembilan,” kata Lucan Ferrant. “Anda tidak menghitung tiga yang tidak masuk berkas mana pun. Itu bukan koreksi, itu kebiasaan. Saya tidak suka angka yang salah.”

Ia mengatakannya dengan nada yang sama persis dengan nada yang ia pakai untuk melaporkan pembelian minyak lampu di depan sembilan anggota Dewan Tinggi, dan nada itulah, bukan angkanya, yang membuat Liora akhirnya duduk.

“Mengapa?”

“Anda akan bertanya mengapa, dan saya akan menjawab, dan jawaban saya tidak akan cukup untuk Anda. Jadi saya akan memberikan yang pendek.” Ia melipat kedua tangannya di atas meja. “Ibu saya adalah pelayan manusia di gedung ini. Dia tidak masuk daftar tugas mana pun, karena pelayan manusia tidak dicatat sebagai warga. Dia meninggal ketika saya delapan tahun, jauh sebelum Perjanjian, dan dia meninggal karena ada tamu wilayah yang mengambil terlalu banyak dalam satu malam, dan tamu wilayah itu membayar denda sebesar empat keping perak kepada kepala pelayan, karena itulah harga seorang pelayan manusia menurut pasal ketiga puluh satu.”

Liora tidak mengatakan apa-apa.

“Saya menyalin pasal ketiga puluh satu itu dengan tangan saya sendiri, dua kali, pada tahun saya mulai bekerja di ruang salinan,” katanya. “Satu untuk arsip.”

“Dan karena itu Anda membunuh empat belas manusia juga.”

“Empat belas manusia yang hidup dari gedung ini akan mati bersama gedung ini. Itu bukan sesuatu yang saya sukai. Itu sesuatu yang saya hitung.” Ia berdiri. “Anda akan menyebut nama saya di depan dewan besok pagi, Nyonya Haleth, dan dewan tidak akan sempat memutuskan apa pun. Saya mengatakannya supaya nanti Anda ingat bahwa saya sudah mengatakannya.”

Ia berjalan ke arah pintu, dan pada saat itu Liora berdiri di antara dia dan pintu tersebut.

Lucan Ferrant berhenti dan memandangnya, dan orang itu tersenyum, yang selama empat bulan belum pernah sekali pun dilakukannya.

“Sebelum Anda melakukan apa pun,” katanya, “saya akan membayar jalan saya keluar dari ruangan ini dengan satu hal, dan Anda akan membiarkan saya lewat, karena Anda sudah menunggu seratus tahun untuk hal itu dan Anda tidak akan pernah mendapatkannya dari orang yang seharusnya memberikannya.”

“Saya tidak membeli apa pun dari Anda.”

“Malam ketujuh belas Musim Luruh, Tahun Perjanjian 10,” katanya. “Saya yang membawa surat itu keluar dari ruang kecil Raja Aldric Veyra.”

Liora berdiri sangat diam.

“Isinya satu paragraf. Saya hafal, karena saya yang menyalinnya dua kali, sebagaimana selalu.” Ia menyebutkan paragraf tersebut dengan suara yang rata, dan paragraf itu memerintahkan agar sandera perdamaian dari Dataran Morrowyn dihabisi di dalam tembok sebelum fajar, dan agar kematiannya dicatat sebagai demam musim luruh, dan agar tubuhnya dikembalikan ke Morrowyn dalam peti tertutup.

[[bukti:perintah-raja]]

“Saya yang mengusulkan isinya kepada Raja,” kata Lucan Ferrant. “Tiga hari sebelumnya, dalam satu kalimat, pada waktu yang tepat. Itu pekerjaan saya. Saya tidak pernah memerintahkan apa pun seumur hidup saya. Saya hanya menaruh kalimat di tempat yang benar.”

Ruangan itu terasa sangat kecil.

“Tuan Putri menghentikan saya di lorong. Dia mengambil surat itu dari tangan saya. Dia membacanya dua kali, lalu membakarnya di lampu dinding, lalu berdiri di sana sampai habis, lalu menginjak abunya di lantai sampai tidak ada bentuknya lagi.” Ia berhenti. “Lalu dia berbalik dan turun ke aula, dan Anda tahu persis apa yang dia katakan di sana, karena dia mengatakannya kepada Anda di depan dua ratus orang.”

“Anda berbohong.”

“Anda sudah mendengarnya dari Nyonya Ostred,” katanya. “Saya tahu Anda sudah mendengarnya, karena dia tidak akan berkuda delapan hari di umur lima ratus dua puluh tahun untuk hal lain. Tanyakan kepada diri Anda sendiri apakah dia menyebutkan bagian abunya diinjak, atau apakah dia berhenti pada bagian dibakar. Lalu tanyakan dari mana saya tahu bagian itu.”

Liora tahu jawabannya. Sabine Ostred menyebutkan bagian itu, di ruangan berpalang di atas rawa bakau, dan Liora tidak menceritakannya kepada siapa pun di gedung itu, termasuk kepada Tuan Putri.

“Surat itu memerintahkan kematian Anda sebelum fajar,” kata Lucan Ferrant. “Perintah Raja tidak bisa dibatalkan oleh putri mahkota. Perintah Raja hanya tidak bisa dilaksanakan terhadap orang yang sudah tidak ada di dalam tembok.” Ia merapikan lengan bajunya. “Dia punya waktu kurang dari satu jam, dan yang ada di tangannya hanya kalimat-kalimat yang sudah dia siapkan untuk dewan. Dia memakainya malam itu juga, dan dia membuatnya cukup buruk supaya Anda sendiri yang ingin keluar dan tidak pernah kembali.”

Liora merasakan lantai ruangan tersebut masih ada di bawah kakinya dan itu satu-satunya hal yang bisa ia pastikan.

“Seratus tahun,” kata Lucan Ferrant, pelan, hampir seperti orang yang sedang mengagumi sesuatu. “Saya menunggu seratus tahun untuk melihat apakah dia akan mengatakannya kepada Anda. Dia tidak pernah mengatakannya. Tidak sekali pun, dalam seratus tahun, termasuk pada malam ketika Anda hampir memanggilnya dengan nama lamanya di rumah peternakan kosong itu.”

“Anda tidak ada di sana.”

“Saya yang memutuskan siapa yang tinggal di rumah itu, Nyonya Haleth.”

Ia berjalan melewati Liora.

Liora bergerak. Ia bergerak dengan kecepatan yang sudah ia pakai di Celah Batu Kembar, dan tangannya menutup di udara kosong setengah jengkal dari bahu laki-laki tersebut, karena di ambang pintu ruang arsip itu ada sepotong lantai selebar dua telapak tangan tempat seluruh bau berhenti, dan selama tiga langkah berikutnya Liora Haleth, yang bisa mengenali satu orang dari tiga ratus langkah di dalam hujan, tidak bisa memastikan di mana orang yang berdiri di depannya berada.

Ketika ia bisa lagi, lorong itu kosong.

Ia membangunkan penjaga gerbang, kepala pelayan, dan dua anggota dewan yang paling dekat kamarnya. Gerbang ditutup dalam seperempat jam. Mereka menggeledah gedung itu sampai pagi, delapan ratus dua belas kamar, dan mereka tidak menemukan Tuan Lucan Ferrant, dan mereka juga tidak menemukan sembilan belas berkas lain yang hilang dari rak keempat belas.

Menjelang subuh, Liora berdiri di depan pintu ruang kerja Tuan Putri Caelrath.

Pintunya terbuka. Evangeline berdiri di dekat jendela, sudah berpakaian, sudah tahu, karena seluruh gedung itu sudah tahu sejak dua jam sebelumnya.

“Dia pergi,” kata Evangeline.

“Ya.”

“Berapa berkas?”

“Dua puluh enam dibakar. Sembilan belas dibawa.”

Evangeline mengangguk satu kali, dan mulai mengatakan sesuatu mengenai gerbang timur.

“Apa isi surat yang Anda bakar di lampu dinding pada malam ketujuh belas Musim Luruh, Tahun Perjanjian 10?” tanya Liora.

Ruangan itu berhenti.

Evangeline tidak menoleh dari jendela. Liora berdiri di ambang pintu dan menunggu, dan ia memberi waktu kepada orang itu lebih lama daripada yang pernah ia berikan kepada siapa pun seumur hidupnya, dan selama waktu itu ia menyadari bahwa ia tidak menunggu pengakuan.

Ia menunggu satu kata, yaitu namanya sendiri, yang dulu hanya dipakai oleh satu orang di dunia, dan yang berhenti dipakai pada malam yang sama.

“Perintah pajak wilayah luar,” kata Evangeline. “Ada kekeliruan angka di dalamnya. Saya membakarnya supaya juru tulis membuat yang baru.”

Lalu ia menoleh, dan wajahnya adalah wajah yang sudah seratus tahun Liora kenal, dan ia melanjutkan kalimatnya mengenai gerbang timur dari kata yang persis sama dengan kata ketika ia berhenti.

Liora mendengarkan seluruh perintah itu sampai selesai.

Lalu ia keluar, menutup pintu, dan berdiri di lorong sayap barat yang sudah terlarang selama seratus sembilan tahun, dan di lorong itu ia menyadari dua hal sekaligus.

Yang pertama, orang itu tidak akan pernah mengakuinya, bahkan sesudah segalanya, bahkan ketika mengakuinya tidak lagi membebani siapa pun.

Yang kedua, selama empat bulan ini ia sudah menulis nama orang itu di baris terakhir lembarnya dan menariknya satu garis tipis, dan pagi itu ia mengeluarkan lembar tersebut dari sakunya, dan yang ia lakukan bukan mencoretnya.

Ia melipat lembar itu dua kali dan membakarnya di lampu dinding kedua di lorong itu, dan berdiri di sana sampai habis.
`
  },
  {
    id: 34,
    label: "Chapter 34",
    judul: "Racun di Jamuan Terakhir",
    waktu: "Malam kelima puluh dua Musim Terang, Tahun Perjanjian 110",
    tempat: "Aula Besar, Istana Vaernholm",
    sudut: "Ash kept by Evangeline",
    gambar: "cangkir",
    sisi: "vaernholm",
    cuaca: "abu",
    musik: "ancaman",
    latar: "lorong",
    teks: String.raw`
Evangeline menentang jamuan itu dalam tiga pertemuan berturut-turut, dan ia kalah enam berbanding tiga pada pertemuan keempat.

[[tokoh:evangeline]]

Alasan dewan masuk akal, dan itu bagian yang paling menjengkelkan. Sebelas wilayah luar sudah berhenti mengirim pajak. Empat di antaranya mulai menyebut diri mereka wilayah berdiri sendiri dalam surat, dengan hati-hati, dengan kalimat yang masih bisa ditarik kembali. Kalau Vaernholm tidak memperlihatkan bahwa gedung itu masih gedung, dalam satu musim lagi tidak akan ada yang bisa diperlihatkan.

Jadi diadakanlah jamuan musim panas, yang sudah tidak diadakan selama dua tahun, dan diundanglah setiap pemegang wilayah yang masih hidup.

Tiga puluh satu nama hadir dari empat puluh enam.

Evangeline berdiri di ujung tangga aula pada malam itu dan menghitung ketiga puluh satu kepala tersebut dua kali, seperti ia selalu menghitung, dan untuk kedua kalinya ia mendapat angka yang sama, dan tetap saja ia menghitungnya sekali lagi.

Empat belas dari ketiga puluh satu orang itu pernah menandatangani petisi menuntut perwalian ketika ia berumur tujuh belas tahun. Sembilan di antaranya sudah mengirim surat kepada satu sama lain dalam enam bulan terakhir, dan ia tahu isinya, karena ia yang memerintahkan agar surat itu dibaca sebelum disegel ulang.

Mereka semua tersenyum kepadanya ketika ia turun, dan ia tersenyum kembali, dan tidak satu pun dari senyum itu berarti apa-apa.

Sepertiga awal jamuan itu dikerjakan Evangeline seperti ia mengerjakan setiap jamuan sejak umur tujuh belas tahun, yaitu dengan berjalan dari kursi ke kursi menurut urutan yang sudah ia tetapkan sendiri siang harinya.

Yang paling berbahaya lebih dulu. Yang paling berbahaya selalu lebih dulu, karena orang yang didatangi pada awal malam akan menghabiskan sisa malamnya menduga-duga mengapa ia didatangi pada awal malam.

Kursi pertama adalah kursi Tuan Edrin Mauly, yang pada musim semi menyebut wilayahnya wilayah berdiri sendiri di dalam surat kepada tiga tetangganya dan tidak kepada takhta.

“Tuan Mauly. Jembatan Anda yang di hulu sudah selesai?”

“Belum, Tuan Putri. Kayunya terlambat.”

“Kayu dari hutan siapa?”

Laki-laki itu menjawabnya dengan tepat, dan jawabannya menyebutkan hutan yang pemegangnya sudah mati pada Musim Luruh, dan ia menyadari apa yang baru saja ia sebutkan pada pertengahan kalimatnya sendiri, dan ia menyelesaikan kalimat itu dengan suara yang lebih kecil.

“Maka kayunya memang terlambat,” kata Evangeline. “Saya akan menandatangani izin tebang dari hutan takhta untuk Anda besok pagi. Jembatan yang belum jadi tidak menguntungkan siapa pun, termasuk wilayah yang berdiri sendiri.”

Ia mengatakannya dengan ramah, dengan senyum, di depan empat orang yang mendengarkan, dan ia berjalan ke kursi berikutnya sebelum ada yang sempat menjawab.

Itu pekerjaan yang ia kuasai. Ia menguasainya sejak umurnya belum dua puluh tahun, dan ia menguasainya karena pada umur tujuh belas tahun ia pernah berdiri di aula yang sama dengan empat belas tanda tangan yang menuntut dirinya diwalikan, dan pada malam itu ia belajar bahwa yang menyelamatkan seseorang di ruangan semacam itu bukan kekuatan, melainkan hafalan.

Ia hafal nama ketiga puluh satu orang itu, nama wilayah mereka, jumlah pajak mereka, nama saudara mereka, dan hal yang paling ingin mereka dapatkan dari takhta.

Ia tidak hafal satu pun nama pelayan yang menggosok cangkir di dapur bawah.

Ada satu orang yang hafal keduanya, dan tempat orang itu, di belakang bahu kirinya, sudah kosong sejak Musim Tunas. Selama sembilan puluh sembilan tahun ada buku catatan yang terbuka di tempat itu pada setiap jamuan, mencatat siapa yang berbicara dengan siapa dan selama berapa lama. Malam itu tidak ada yang mencatat, dan Evangeline mendapati dirinya dua kali menoleh ke kiri.

Ia sudah menyiapkan tiga hal.

Penjaga di delapan pintu, bukan empat. Seluruh pelayan manusia diperiksa tangannya pada sore hari. Dan tidak ada orang baru di dapur sejak Musim Tunas, karena ia sendiri yang membaca setiap permintaan pengangkatan pelayan selama empat bulan terakhir, satu per satu, dengan jari di bawah setiap baris, sebagaimana ia dulu mengajari seseorang membaca di ruangan penuh buku di lantai empat.

Ia tidak menyiapkan cangkirnya.

Itu kalimat yang ia ulang kepada dirinya sendiri selama tahun-tahun sesudahnya, di ruangan-ruangan lain, di tempat tidur yang bukan miliknya, setiap kali ia bangun sebelum senja dan mendapati dirinya menghitung sesuatu.

Ia tidak menyiapkan cangkirnya.

Cangkir Vaernholm terbuat dari tembaga, dan tembaga menghitam kalau tidak digosok, dan di gedung itu ada satu pekerjaan yang sudah dikerjakan dengan cara yang sama persis selama empat ratus tahun, yaitu menggosok seribu dua ratus cangkir tembaga dengan kapur gosok dari gudang dapur bawah pada pagi hari sebelum jamuan.

[[bukti:cangkir-tembaga]]

Orang yang pertama jatuh adalah Nyonya Perrin Lowe, pemegang Wilayah Tepi Selatan, pada sepertiga awal jamuan itu, di tengah kalimat mengenai jembatan.

Evangeline sudah berdiri sebelum perempuan itu menyentuh lantai.

Orang yang jatuh di jamuan vampir biasanya jatuh karena satu dari tiga hal, dan ketiganya tidak berbahaya. Darah yang terlalu tua. Umur yang sudah lewat enam ratus tahun. Atau pertengkaran yang diselesaikan di bawah meja dengan cara yang nanti akan dibantah kedua pihaknya.

Evangeline sudah melihat ketiganya. Ia sudah melihat ketiganya puluhan kali sejak umur delapan tahun, dan karena itulah ia berdiri dengan tenang, dan karena itulah ia berjalan dan tidak berlari, dan karena itulah ia menghabiskan sepuluh detik yang tidak bisa dikembalikan oleh apa pun.

Ia mengira itu satu orang. Selama sekitar sepuluh detik, yang merupakan sepuluh detik yang paling mahal dalam hidupnya, ia mengira itu satu orang.

Lalu Tuan Gerrold Pryce jatuh di ujung meja yang lain, lalu dua orang berdiri bersamaan dan keduanya tidak bisa berdiri, lalu seseorang menjatuhkan cangkirnya dan bunyi cangkir tembaga di lantai batu itu adalah bunyi yang kemudian selalu membangunkannya.

“Jangan minum!”

Suaranya sampai ke seluruh aula. Ia sudah seratus tahun melatih suara itu untuk sampai ke seluruh aula.

Sebagian berhenti. Sebagian sudah selesai minum sejak tadi. Dan sebagian, yang paling tidak bisa ia maafkan dari dirinya sendiri, justru minum lebih cepat karena orang yang panik memegang gelasnya lebih erat dan menghabiskannya tanpa tahu bahwa ia sedang menghabiskannya.

Sesudah itu ada seperempat jam yang Evangeline kerjakan tanpa berhenti sekali pun.

Ia memerintahkan seluruh cangkir dibanting ke lantai, semuanya, termasuk yang masih penuh.

Ia memerintahkan pintu dapur bawah ditutup dengan orang di kedua sisinya, bukan untuk menahan siapa pun masuk, melainkan untuk menahan siapa pun keluar.

Ia memerintahkan susu kapur dan arang dari gudang obat, dalam jumlah yang tidak pernah dianjurkan siapa pun, dan ia memaksakannya ke mulut sebelas orang dengan tangannya sendiri, dan empat dari sebelas orang itu hidup.

Ia memerintahkan orang-orangnya menahan Nyonya Marisse Kalder, yang berteriak bahwa racun itu dari Tuan Putri sendiri, dan ia memerintahkannya ditahan dengan sopan dan diberi arang juga, dan perempuan itu termasuk yang hidup.

[[tokoh:marisse]]

Dan ia memerintahkan agar tidak ada satu pun dari semua itu yang dilakukan di luar aula, karena di luar aula ada dua ratus pelayan manusia yang tidak boleh melihat bangsawan mati dengan cara yang tidak bisa dijelaskan kepada manusia.

Sembilan belas orang mati di aula besar Vaernholm pada malam itu.

Mereka tidak mati dengan cara yang sama.

Enam orang jatuh dalam sepertiga awal dan tidak sempat berdiri lagi. Delapan orang bertahan cukup lama untuk mengerti apa yang sedang terjadi kepada mereka, dan dari kedelapan orang itu, tiga meminta maaf kepada Evangeline mengenai hal-hal yang sudah lewat bertahun-tahun, dan dua menuduhnya, dan tiga tidak mengatakan apa pun.

Lima yang terakhir mati sesudah tengah malam, di ruangan sebelah, di atas kain yang digelar di lantai.

Nyonya Perrin Lowe mati pada hitungan pertama dengan satu tangan masih memegang gambar jembatan yang ia bawa untuk ditunjukkan kepada takhta, dan gambar itu kemudian dipungut dari lantai oleh seseorang dan diletakkan di atas meja, dan tidak ada yang pernah memindahkannya lagi.

Tuan Edrin Mauly mati dua jam sesudah menerima janji izin tebang hutan takhta.

Dari sebelas orang yang dipaksa menelan arang dan susu kapur oleh Evangeline dengan tangannya sendiri, empat orang hidup. Ketujuh yang lain termasuk dalam hitungan sembilan belas itu, dan Evangeline mengingat urutan ketujuhnya sampai bertahun-tahun kemudian, karena ia sendiri yang memutuskan urutan siapa yang ditolong lebih dulu.

Ia memutuskannya menurut siapa yang paling mungkin bertahan, dan keputusan itu benar menurut setiap ukuran yang bisa dipakai siapa pun.

Ia tetap menghitungnya setiap malam selama bertahun-tahun sesudahnya.

Ia menghitungnya sendiri, dua kali, berjalan di antara meja dengan ujung kainnya diangkat supaya tidak menyeret abu, dan pada hitungan kedua angkanya tetap sembilan belas, dan ia tetap menghitungnya sekali lagi.

Liora Haleth sampai di aula pada sepertiga akhir seperempat jam itu.

[[tokoh:liora]]

Ia datang dari sayap utara dengan rambut masih basah dan tanpa sepatu, dan ia masuk ke aula itu, berhenti di ambang pintu selama satu tarikan napas, lalu berkata satu hal yang terdengar sampai ke tempat Evangeline berdiri.

[[gambar:aula-jamuan]]

“Kapur gosok.”

“Apa?”

“Baunya,” kata Liora. “Yang di lorong dapur empat bulan lalu. Saya tidak bisa menempatkannya karena saya mencari bau orang, dan itu bukan bau orang. Itu bau gudang kapur gosok dicampur tinta besi.”

Evangeline berdiri di tengah aula yang berisi pakaian kosong di belasan kursi, menatap perempuan tersebut, dan mengerti seluruh kalimat itu dalam waktu kurang dari satu detik, dan ia mengerti juga, pada detik yang sama, bahwa ia sudah membaca empat ratus permintaan pengangkatan pelayan dapur selama empat bulan dan tidak satu kali pun memeriksa siapa yang mengurus gudang kapur gosoknya.

“Siapa yang memegang gudang itu?” tanyanya kepada kepala pelayan.

Kepala pelayan tidak menjawab.

Kepala pelayan tidak menjawab karena jawabannya ada di seluruh gedung itu selama seratus tahun, dan karena di gedung itu tidak ada orang yang pernah menganggap gudang kapur gosok sebagai sesuatu yang dipegang seseorang.

“Juru tulis,” kata Evangeline. “Gudang kapur gosok masuk anggaran rumah tangga. Anggaran rumah tangga disusun juru tulis sejak Tahun Perjanjian 11.”

“Disusun,” kata sebuah suara dari galeri atas, “dan diperiksa, dan disalin dua kali.”

Seluruh aula menengadah.

Dua ratus wajah, dan setiap wajah mengenalinya. Namanya sudah dibacakan sebagai buronan di empat puluh enam wilayah sejak Musim Tunas, dan ia berdiri di galeri itu seperti juru tulis yang tidak pernah pergi.

Lucan Ferrant berdiri di galeri lantai dua, di tempat Nyonya Sabine Ostred berdiri seratus tahun sebelumnya sambil menunggu mantelnya, dengan kedua tangan di tepi pagar batu, berpakaian seperti yang selalu ia pakai, rapi, tanpa lambang, tanpa senjata.

[[tokoh:lucan]]

Di aula besar Vaernholm pada malam itu ada dua ratus orang, dan tidak ada satu pun dari dua ratus orang itu yang bergerak selama beberapa saat.

“Tangkap dia,” kata Evangeline.

Delapan orang bergerak ke arah tangga galeri. Lucan Ferrant tidak melihat ke arah mereka sekali pun.

“Tuan Putri bertanya siapa yang memegang gudang itu,” katanya, dengan nada yang biasa ia pakai untuk melaporkan pembelian minyak lampu. “Saya ingin menjawabnya sebelum saya pergi, karena pertanyaan itu jawabannya bagus.”

“Saya tidak ingin mendengar apa pun dari Anda.”

“Anda ingin,” katanya. “Anda akan memikirkannya setiap malam sepanjang sisa hidup Anda kalau Anda tidak mendengarnya sekarang, dan saya tahu persis bahwa Anda akan memikirkannya, karena saya sudah menyusun berkas untuk Anda selama seratus tahun dan saya tahu apa yang Anda kerjakan di kepala Anda pada jam ketiga setelah tengah malam.”

Orang-orang Evangeline sudah sampai di tangga galeri.

“Gudang kapur gosok dipegang oleh orang yang menyusun anggarannya, karena di gedung ini tidak ada yang pernah memeriksa barang yang harganya di bawah dua keping perak,” kata Lucan Ferrant. “Itu saja. Seratus tahun, dua keping perak. Saya tidak memerlukan racun langka dan saya tidak memerlukan satu pun orang di dalam dapur Anda. Saya hanya memerlukan satu gudang yang tidak dianggap siapa pun.”

“Mengapa?”

Pertanyaan itu keluar dari mulutnya tanpa izinnya sendiri, dan sesudahnya ia menghabiskan bertahun-tahun untuk menyesali bahwa ia menanyakannya di depan dua ratus orang.

Lucan Ferrant memikirkannya sebentar. Itu yang paling buruk. Ia memikirkannya sebentar, seperti orang yang ingin menjawab dengan tepat, bukan dengan cepat.

“Saya lahir di gedung ini,” katanya. “Dari seorang pelayan yang tidak dicatat sebagai warga, dan yang harganya empat keping perak ketika ia mati. Selama seluruh hidup saya tidak ada satu orang pun di gedung ini yang pernah bertanya siapa ayah saya, dan saya ingin Tuan Putri memperhatikan bahwa Tuan Putri juga tidak pernah bertanya, dan Tuan Putri adalah orang yang menghitung jumlah langkah kaki setiap orang di gedung ini.”

Evangeline tidak mengatakan apa-apa.

“Saya tidak akan mengatakan bahwa kaum saya jahat, karena itu kalimat kosong,” katanya. “Saya akan mengatakan bahwa kaum kita berumur empat ratus sampai delapan ratus tahun, tidak bisa mati karena lapar, tidak pernah demam, tidak pernah kehilangan anak, dan hidup di atas orang yang mengalami keempat hal itu setiap generasi, dan bahwa dalam empat ratus tahun tidak ada satu pun pasal di gedung ini yang berubah karenanya. Yang seperti itu tidak bisa diperbaiki, Tuan Putri. Yang seperti itu hanya bisa dihabiskan.”

“Dan empat belas pelayan manusia di gedung ini?”

“Saya menghitungnya,” kata Lucan Ferrant. “Saya menghitung semuanya. Saya tidak pernah mengatakan bahwa saya tidak akan membayar apa pun.”

Orang pertama sampai di ujung galeri.

Lucan Ferrant melepaskan tangannya dari pagar batu itu, dan sebelum ia melangkah mundur ke dalam bayangan lorong di belakangnya, ia mengatakan satu hal lagi, dan yang terakhir ini ia katakan dengan melihat lurus ke bawah, ke tempat Evangeline berdiri, dan bukan kepada siapa pun yang lain di aula itu.

“Dua puluh enam hari lagi, Tuan Putri. Hitung sendiri.”

Mereka menggeledah gedung itu sampai pagi untuk kedua kalinya dalam satu tahun.

Kali ini yang menggeledah bukan penjaga, melainkan pemegang wilayah yang masih hidup, karena tidak ada satu pun dari mereka yang bersedia menunggu di satu ruangan bersama orang lain sampai pagi.

Mereka menemukan lorong pelayan yang papannya dilepas dan dipasang kembali di tiga tempat. Mereka menemukan gudang kapur gosok yang isinya tinggal setengah dan yang lantainya dipel bersih, satu-satunya lantai bersih di seluruh lantai bawah. Mereka tidak menemukan Tuan Lucan Ferrant, dan mereka tidak menemukan satu pun jejak yang bisa diikuti werewolf, karena di sepanjang lorong itu ada potongan-potongan lantai tempat bau berhenti seluruhnya.

Pada pagi hari, Evangeline berdiri di aula besar dengan sembilan belas tumpuk pakaian kosong yang belum dipindahkan dan dengan dua belas pemegang wilayah yang masih hidup berdiri di belakangnya, menunggu perintah.

Ia memberikan tiga perintah.

Gerbang ditutup dan tidak dibuka untuk siapa pun, termasuk untuk pemegang wilayah yang ingin pulang. Seluruh cangkir tembaga di gedung itu dilebur. Dan seluruh pelayan manusia dikumpulkan di halaman dalam, dihitung, lalu dibayar upah empat bulan dan dikeluarkan dari gerbang sebelum tengah hari, dua ratus enam belas orang, dengan surat jalan.

“Tuan Putri,” kata salah seorang pemegang wilayah, “siapa yang akan mengerjakan gedung ini?”

“Kita,” katanya.

Dua belas pemegang wilayah vampir, berumur antara tiga ratus dan enam ratus tahun, mengerjakan dapur Istana Vaernholm mulai sore hari itu, dan tidak satu pun dari mereka pernah menyalakan tungku seumur hidupnya, dan tungku pertama yang mereka nyalakan mengisi seluruh lantai bawah dengan asap karena cerobongnya tidak dibuka.

Sesudah mereka pergi, ia tinggal sendirian di aula itu sampai lewat tengah hari.

Ia sudah seratus tahun memegang satu hal di dalam kepalanya mengenai orang itu, dan hal itu adalah bahwa ia tahu persis bentuk orang itu, dan bahwa justru karena ia tahu persis bentuknya, orang itu berguna, dan bahwa pada hari orang itu berbelok, ia akan melihatnya datang dari jauh.

Seratus tahun, dan ia tidak pernah bertanya siapa ayah orang itu.

Liora Haleth masih berdiri di ujung aula, tanpa sepatu, dengan kaki yang kotor karena lantai batu dan abu, dan tidak mengatakan apa pun, dan tidak pergi.

Evangeline tidak menoleh kepadanya.

“Dua puluh enam hari,” katanya.

“Saya dengar.”

“Dia tidak pernah menyebut angka yang salah seumur hidupnya.”
`
  },
  {
    id: 35,
    label: "Chapter 35",
    judul: "Serigala di Aula Istana",
    waktu: "Hari kelima puluh tiga sampai hari ketujuh puluh delapan Musim Terang, Tahun Perjanjian 110",
    tempat: "Dunhollow, lalu gerbang dan Aula Besar Istana Vaernholm",
    sudut: "Ash kept by Liora",
    gambar: "gerbang-api",
    sisi: "abu",
    cuaca: "bara",
    musik: "perang",
    latar: "api",
    teks: String.raw`
Liora berkuda pulang ke Dunhollow pada hari kelima puluh empat dan berdiri di depan dewan kaumnya pada hari keenam puluh dua.

[[tokoh:liora]]

Ia menyampaikan empat hal, berurutan, tanpa membaguskan satu pun.

Bahwa ada satu orang yang sudah membunuh lima puluh empat vampir, sembilan belas manusia, satu anak gembala Morrowyn bernama Senna Rennet, dan satu penunggang Morrowyn bernama Hadric.

Bahwa orang itu menyebutkan dua puluh enam hari di depan dua ratus saksi.

Bahwa gerbang Vaernholm tidak akan bertahan, karena gerbang itu dibangun untuk menahan orang yang datang dari luar, sedangkan orang ini tahu setiap papan lantai di dalamnya.

Dan bahwa ia meminta dua ratus orang.

Dewan kaum Dataran Morrowyn menolaknya dengan sebelas suara berbanding dua.

Oren Vance yang menyampaikan penolakan tersebut, karena itu tugasnya, dan ia menyampaikannya sambil berdiri, dan ia tidak melihat ke lantai sekali pun.

[[tokoh:oren]]

“Kami tidak berutang satu nyawa pun kepada gedung itu,” katanya. “Mereka menahan Anda sembilan tahun. Mereka mengembalikan Anda dengan cara yang tidak akan saya ulangi di ruangan ini. Dan sekarang kita diminta mengubur anak-anak kita supaya tembok mereka tetap berdiri.”

“Yang di jalur orang itu berikutnya bukan tembok mereka.”

“Anda tidak tahu itu.”

“Saya tahu cara dia menghitung,” kata Liora. “Dia menghabiskan yang paling besar lebih dulu, karena yang paling besar yang paling sulit. Sesudah Vaernholm jatuh, yang tersisa di dunia ini adalah dua belas pemegang wilayah yang tercerai-berai dan satu wilayah di sebelah timur kita, dan setiap kali dia mengejar vampir yang berpencar, dia akan lewat tempat kita.”

“Maka kita tutup perbatasan.”

“Dengan apa? Hidung? Dia berjalan melewati hidung saya di jarak setengah jengkal, Oren. Di lorong yang saya hafal.”

Ruangan itu diam.

“Tutup perbatasan,” kata Oren Vance akhirnya, “dan biarkan mereka saling menghabiskan. Itu keputusan dewan.”

Liora berdiri di tengah ruangan itu dan menyadari bahwa ia akan melakukan hal yang ia tahu salah menurut aturannya sendiri, dan bahwa ia akan melakukannya dengan sadar, dan bahwa ia tidak akan pernah bisa mengatakan kemudian bahwa ia tidak tahu.

“Saya mengerti keputusan dewan,” katanya. “Saya tidak akan memerintahkan satu orang pun.”

Ia berjalan keluar dari rumah dewan dan berdiri di lereng Petak Atas pada sore hari itu, di tempat seorang anak berumur delapan tahun pernah menjadi abu di dalam bajunya sendiri, dan ia berbicara kepada siapa pun yang datang mendengarkan.

Ia berbicara selama kira-kira seperempat jam. Ia tidak menjanjikan apa pun, tidak menyebut kehormatan, dan tidak sekali pun menyebut kata vampir sebagai alasan. Ia menyebutkan Senna Rennet, Hadric, dan empat orang di dalam satu rumah di Harrowfield yang keranjang bayinya masih bergoyang ketika angin masuk.

Yang ia sebutkan adalah pagar.

“Kalian semua tahu bagaimana pagar di petak atas dikerjakan,” katanya. “Kalau papan yang satu lepas, kita tidak menunggu sampai domba keluar. Kita tidak berdiri di dalam kandang sambil berkata bahwa papan itu bukan papan kita. Kita memasangnya kembali, dan kita memasangnya meskipun yang punya papan itu belum pernah menolong kita memasang papan kita sendiri.”

Ia berhenti sebentar.

“Dan kalian semua tahu apa yang terjadi di petak atas pada Musim Luruh yang lalu,” katanya. “Senna Rennet berumur delapan tahun dan dia tidak keluar dari pagar siapa pun. Dia ada di dalam pagar kita, di lereng kita, sebelum petang. Saya sudah memeriksa pagarnya sendiri. Pagarnya tidak rusak.”

Tidak ada yang menjawabnya.

“Saya tidak akan memerintahkan satu orang pun,” katanya. “Saya berangkat besok pagi dari jalan batu di depan rumah dewan. Siapa pun yang ada di sana akan saya bawa, dan siapa pun yang tidak ada di sana tidak akan saya tanyakan alasannya, sekarang maupun kapan pun sesudahnya. Itu saja.”

Ia turun dari lereng itu dan pulang ke rumahnya dan tidak berbicara kepada siapa pun malam itu, dan ia tidak bisa memperkirakan satu pun dari apa yang akan terjadi pada pagi harinya, karena ia sudah tujuh puluh satu tahun memegang keputusan di desa itu dan masih belum bisa memperkirakan hal semacam itu.

Ilsa Rennet berdiri di jalan batu itu pada pagi harinya.

Perempuan itu sudah menjual kedua kambingnya pada Musim Kelam dan berhenti menggembala di petak atas, dan ia tidak membawa senjata apa pun, dan ketika Liora membuka mulut untuk mengatakan bahwa ia tidak boleh ikut, perempuan itu menjawab lebih dulu.

“Saya tidak ikut berkelahi,” katanya. “Saya memasak. Tujuh puluh orang perlu makan dan tidak satu pun dari kalian pernah memasak untuk tujuh puluh orang.”

Ia ikut.

Tujuh puluh empat orang berangkat bersama Liora pada pagi itu.

Oren Vance ada di antara mereka.

Begitu juga sembilan orang dari sebelas orang yang memberikan suara menolak di rumah dewan sehari sebelumnya, yang merupakan hal yang tidak pernah bisa Liora jelaskan kepada siapa pun di luar Dataran Morrowyn, dan yang tidak perlu dijelaskan kepada siapa pun di dalamnya.

“Anda memilih menentang ini di depan dewan,” kata Liora, di jalan, pada hari kedua.

“Saya masih menentangnya.”

“Lalu mengapa Anda di sini?”

“Karena tujuh puluh tiga orang kaum saya ada di sini,” kata Oren Vance, “dan karena kalau saya tinggal di rumah, saya tidak akan bisa melihat satu pun dari mereka lagi tanpa merasa bahwa saya menyuruh mereka berangkat sendirian.” Ia menatap jalan di depannya. “Jangan salah paham, Pemegang Keputusan. Kalau kita pulang, saya akan membawa ini ke dewan, dan saya akan menuntut Anda menjawabnya.”

“Itu memang seharusnya.”

Mereka sampai di Vaernholm pada hari ketujuh puluh dua Musim Terang, enam hari sebelum batas yang disebutkan Lucan Ferrant.

Gerbang utara dibuka untuk mereka oleh dua belas pemegang wilayah vampir yang mengerjakannya sendiri, karena di gedung itu sudah tidak ada seorang pun pelayan manusia sejak Evangeline mengumpulkan seluruhnya di halaman dalam pada pagi sesudah jamuan dan mengirim mereka keluar dengan upah empat bulan di tangan masing-masing.

[[tokoh:evangeline]]

Dua ratus enam belas pelayan manusia keluar dari gedung itu pada hari kelima puluh tiga Musim Terang, dan tidak satu pun dari mereka tahu bahwa mereka adalah satu-satunya orang di seluruh perkara tersebut yang dikeluarkan dari gedung itu tepat waktu.

Enam hari itu adalah enam hari paling aneh yang pernah Liora jalani di gedung itu.

Tujuh puluh empat werewolf tidur di halaman dalam Istana Vaernholm, karena tidak ada satu pun dari mereka yang mau tidur di dalam tembok, dan dua belas pemegang wilayah vampir yang tersisa berjalan melewati mereka setiap pagi dan tidak tahu harus berkata apa, dan sebagian besar memilih tidak berkata apa-apa sama sekali.

Seorang anak werewolf berumur lima belas tahun bernama Davin, yang berangkat tanpa izin ibunya, bertanya kepada Liora pada hari kedua apakah benar bahwa vampir tidak bisa mencium bau apa pun, dan ketika Liora mengiyakan, anak itu berkata, “Jadi mereka tidak tahu kalau mereka bau?” dan seluruh halaman tertawa untuk pertama kalinya sejak mereka berangkat.

Evangeline memperlakukan ketujuh puluh empat orang itu dengan cara yang Liora tidak pernah bisa jelaskan kepada kaumnya sesudahnya.

Ia tidak berterima kasih kepada satu pun dari mereka.

Ia memeriksa tempat tidur mereka pada malam pertama dan memerintahkan jerami diganti karena jeraminya lembap. Ia memerintahkan dapur dijalankan oleh dua belas bangsawan yang tidak pernah memasak seumur hidup mereka, dan hasilnya tidak bisa dimakan, dan ia memakan hasilnya sendiri di depan mereka setiap pagi meskipun ia tidak bisa mencicipi apa pun, supaya tidak ada yang berani mengeluh. Dan pada hari keempat ia berdiri di halaman dalam dan menyampaikan kepada ketujuh puluh empat orang itu, seperti orang yang sedang membacakan anggaran, letak setiap pintu pelayan, setiap papan lantai yang bisa dilepas, dan setiap lorong di bawah gedung itu.

Ia memerintahkan gudang obat dibuka dan seluruh isinya dibagi ke empat titik di halaman, karena luka bakar harus ditangani di tempat orangnya jatuh dan bukan di tempat obatnya disimpan.

Ia memerintahkan empat puluh enam panji wilayah diturunkan lagi dari aula besar dan disimpan di gudang sayap timur, karena kain yang tergantung di ruangan tempat orang akan bertarung hanyalah bahan bakar yang digantung rapi.

Ia memerintahkan seluruh minyak lampu di gedung itu dikeluarkan dari dalam tembok dan ditumpuk di satu lubang di luar gerbang timur, dan ia berdiri di sana sampai tumpukan terakhir dihitung.

Dan pada malam ketiga, ia membawa seluruh orang Morrowyn ke halaman dalam dan membentangkan denah lantai bawah gedung itu, tiga lembar kertas besar, di atas tanah.

“Dia masuk lewat salah satu dari ini,” katanya. “Saya tidak tahu yang mana. Hafalkan semuanya.”

“Kami tidak bisa membaca denah Anda,” kata seseorang.

“Maka saya akan menggambarnya di tanah,” katanya, dan ia berlutut di tanah halaman dalam Istana Vaernholm dengan kain jamuannya dan menggambar seluruh lantai bawah gedung itu dengan sepotong ranting, selama hampir tiga jam, dan menjawab setiap pertanyaan sampai orang terakhir berhenti bertanya.

[[gambar:istana]]

Malam itu, Liora menulis satu kalimat di lembarnya.

[[kertas:catatan liora]]

*Dia tidak pernah berterima kasih kepada siapa pun seumur hidupnya, dan dia berlutut di tanah selama tiga jam.*

[[/kertas]]

Mereka datang pada malam hari ketujuh puluh delapan, satu jam sesudah tengah malam, dan mereka datang dari dua arah sekaligus.

Dari luar, kira-kira dua ratus orang manusia bersenjata, dengan busur silang, tombak pendek, dan guci tanah liat bercap dua garis bersilang di dalam lingkaran. Mereka datang ke gerbang utara dengan obor dan dengan tangga, dan mereka berteriak satu sama lain dengan logat jalan dagang selatan, dan mereka mengira mereka sedang menyerbu rumah seorang bangsawan yang menimbun gandum.

Dan dari dalam, lewat lorong di bawah dapur bawah, pintunya dibuka dari sisi yang seharusnya tidak bisa dibuka dari situ.

Liora bertahan di gerbang utara selama dua jam.

Ia tidak mengingat dua jam itu sebagai pertempuran. Ia mengingatnya sebagai pekerjaan: menarik tangga, mematahkan tangga, menyeret orang yang terbakar menjauh dari guci yang belum pecah, berteriak supaya tidak ada yang mengejar keluar gerbang, berteriak lagi karena sembilan orang tetap mengejar keluar gerbang, dan empat dari sembilan orang itu tidak kembali.

Ia mengingat bahwa manusia-manusia itu berhenti menyerang ketika werewolf pertama berubah wujud di bawah cahaya obor mereka.

Ia mengingat bahwa sesudah berhenti, sebagian dari mereka berteriak dengan cara yang tidak ia dengar dari manusia mana pun seumur hidupnya, dan bahwa sebagian lagi berlutut di tanah, dan bahwa sebagian kecil tetap maju karena sudah dibayar di muka.

Ia mengingat Mabry.

Mabry, yang berbicara kira-kira enam kalimat dalam delapan hari perjalanan ke Lereng Bakau, dan yang berangkat sendirian ke arah barat sebelum subuh dengan satu kuda cadangan sehingga kabar mengenai Celah Batu Kembar sampai ke Dataran Morrowyn sama sekali, tidak ada di gerbang utara malam itu.

Ia berangkat dari gerbang barat pada sore hari ketujuh puluh delapan untuk membawa kabar kepada dewan kaumnya, sendirian, seperti ia selalu dikirim sendirian karena ia yang paling cepat. Ia tidak sampai ke Dunhollow, dan tidak pernah sampai ke mana pun sesudahnya.

Mereka menunggunya di jalan barat, di luar jangkauan penciuman siapa pun di gerbang utara.

Minyak lampu tanah hitam membakar lebih lama, dan menempel.

Liora menemukannya pada jam ketiga, delapan ratus langkah dari tembok, ketika ia keluar memeriksa sisi barat atas permintaannya sendiri.

Yang ia ingat dari bagian itu bukan apinya. Yang ia ingat adalah bahwa perempuan itu sudah berhenti bergerak sebelum Liora sampai, dan bahwa kuda cadangannya masih berdiri di sisi jalan, terikat, tidak terluka, menunggu dengan tenang sebagaimana kuda menunggu orang yang akan kembali.

Di dalam, Evangeline bertahan di aula besar bersama dua belas pemegang wilayah dan tiga puluh werewolf.

Liora baru melihat bagian itu ketika ia masuk pada jam keempat, dan yang ia lihat adalah satu-satunya hal yang ia ceritakan kepada kaumnya ketika mereka menuntutnya menjelaskan mengapa ia pernah menyuruh orang Morrowyn mati untuk vampir.

Aula besar Istana Vaernholm berisi serigala sebesar kuda yang bertarung berdampingan dengan dua belas bangsawan vampir berumur empat ratus tahun, di bawah empat puluh enam kait panji yang kosong, di samping meja panjang yang dua lingkaran pucatnya tidak pernah bisa dihilangkan.

Dan di tengah aula itu, Tuan Putri Caelrath mengerjakan hal yang paling tidak masuk akal dari semuanya.

Ia tidak bertarung di barisan depan, padahal ia yang paling kuat di ruangan itu.

Ia berdiri di tengah dan menghitung.

Itu hal yang paling tidak masuk akal karena setiap orang di aula itu, werewolf maupun vampir, bisa melihat bahwa satu orang di barisan depan akan menahan lebih banyak daripada satu orang di tengah ruangan, dan karena orang yang paling kuat di ruangan itu memilih mengerjakan hal yang bisa dikerjakan oleh siapa pun yang bisa berhitung.

Mereka baru memahaminya menjelang subuh, ketika tidak ada barisan yang patah sepanjang malam itu.

Ia menghitung pintu, menghitung orang, menghitung berapa lama setiap barisan bertahan, dan setiap kali satu titik hampir patah, ia memindahkan empat atau lima orang ke titik tersebut sebelum titik itu patah, bukan sesudahnya.

“Pintu dapur, enam orang, sekarang,” katanya. “Tangga barat akan patah dalam dua ratus hitungan. Jangan kirim yang muda ke sana, kirim yang berat.”

“Kami tidak punya yang berat lagi,” kata Oren Vance, dengan darah di sepanjang sisi kiri wajahnya.

“Kalau begitu saya,” katanya, dan pergi ke tangga barat, dan tangga barat bertahan.

Menjelang subuh, serangan dari luar berhenti.

Manusia yang tersisa berlari ke arah jalan selatan, dan tidak ada yang mengejar mereka, karena Liora melarangnya dengan suara yang membuat tiga orang berhenti di tengah langkah.

Di halaman dalam, mereka menghitung.

Dua puluh tiga werewolf mati. Tujuh pemegang wilayah vampir mati. Empat puluh satu werewolf terluka, sembilan di antaranya dengan luka bakar yang tidak akan sembuh dengan baik.

Dari dua ratus manusia yang datang dari luar, seratus dua puluh tiga mati di depan gerbang utara, dan tidak satu pun dari mereka membawa lambang apa pun, dan tidak satu pun dari mereka tahu apa yang mereka serang sebelum malam itu.

Liora memerintahkan ketiganya dihitung dengan cara yang sama, yaitu satu per satu, dan ia memerintahkan agar manusia yang mati di depan gerbang itu dikuburkan dan bukan ditumpuk, dan perintah itu membuat empat orang Morrowyn berhenti bekerja dan memandangnya.

“Mereka membakar Mabry,” kata salah seorang dari mereka.

“Delapan keping perak di muka,” kata Liora. “Delapan lagi kalau mereka pulang. Kuburkan mereka.”

Davin, anak berumur lima belas tahun yang berangkat tanpa izin ibunya, ada di antara dua puluh tiga nama itu.

Ia mati di tangga barat, pada barisan tempat Tuan Putri Caelrath sendiri memerintahkan supaya yang muda tidak dikirim.

Liora berdiri di halaman itu dengan tangan yang gemetar karena kelelahan dan menghitung dua puluh tiga nama di kepalanya, satu per satu, karena ia tidak mau menghitungnya di kertas.

Oren Vance berdiri di sebelahnya dan tidak mengatakan apa-apa selama beberapa saat.

“Mabry punya dua anak,” katanya akhirnya.

“Saya tahu.”

“Saya yang akan memberi tahu mereka. Bukan Anda.” Ia mengusap wajahnya dan darahnya berpindah ke lengannya. “Anda akan menuliskan nama kedua puluh tiga orang ini, Pemegang Keputusan, dan Anda akan membacakannya di depan dewan kita, dan Anda akan membacanya sendiri sampai habis.”

“Ya.”

Dan pada saat itulah seseorang di lantai dua berteriak, dan ketika mereka menengadah, sayap timur Istana Vaernholm sudah menyala dari dalam, di tiga tempat sekaligus, dan ketiga tempat itu adalah tiga tempat yang paling jauh satu sama lain di seluruh gedung itu.

Serangan di gerbang utara bukan serangannya.

Serangan di gerbang utara adalah dua ratus orang yang dibayar di muka supaya seluruh isi gedung itu berdiri di gerbang utara sepanjang malam.
`
  },
  {
    id: 36,
    label: "Chapter 36",
    judul: "Istana yang Runtuh Semalam",
    waktu: "Subuh sampai siang hari ketujuh puluh sembilan Musim Terang, Tahun Perjanjian 110",
    tempat: "sayap timur dan reruntuhan Istana Vaernholm",
    sudut: "Ash kept by Evangeline",
    gambar: "istana-terbakar",
    sisi: "vaernholm",
    cuaca: "bara",
    musik: "perang",
    latar: "api",
    teks: String.raw`
Tembok Istana Vaernholm terbuat dari batu, dan karena itulah selama empat ratus tahun tidak ada orang di gedung itu yang pernah takut api.

Batunya memang tidak terbakar. Yang terbakar adalah semua yang ada di dalam batu itu, yaitu lantai papan, panel dinding, tangga, langit-langit, rangka atap, dan empat ratus tahun kertas.

Evangeline mengerti seluruh malam itu pada saat ia melihat ketiga titik apinya, karena ketiga titik itu adalah tiga tempat yang paling jauh satu sama lain di seluruh gedung itu, dan karena tidak ada satu orang pun yang bisa menyalakan ketiganya dalam satu malam yang sama.

[[tokoh:evangeline]]

Ketiganya tidak dinyalakan malam itu.

Tidak ada seorang pun yang menyalakan api di gedung tersebut pada malam itu, dan itulah sebabnya tidak ada seorang pun yang bisa dituduh, dan itulah bagian yang paling lama Evangeline pikirkan sesudahnya.

Api yang dinyalakan orang bisa dihentikan dengan menangkap orangnya. Api yang sudah menunggu di rongga atap selama berminggu-minggu hanya memerlukan satu malam ketika seluruh isi gedung berdiri di satu tempat yang sama, dan malam itu disediakan oleh dua ratus orang manusia yang dibayar di muka dengan perak yang tidak bisa dilacak.

Seluruh pertempuran di gerbang utara, kedua puluh tiga werewolf, ketujuh pemegang wilayah, dan tiga jam yang dihabiskan Evangeline untuk memindahkan orang dari satu titik ke titik lain dengan ketepatan yang tidak pernah meleset, adalah satu baris di dalam perhitungan orang lain.

Ketiganya sudah disiapkan berminggu-minggu sebelumnya, di rongga atap, dengan guci minyak yang ditumpuk di bawah kain, dan dengan lilin pendek yang dipasang di atas tali kapas yang dilumuri minyak, karena lilin pendek habis pada waktu yang bisa dihitung dan tali kapas berminyak membakar sepanjang dirinya sendiri.

Ia tahu persis cara itu.

Ia tahu persis cara itu karena cara tersebut ada di dalam berkas pencegahan kebakaran Vaernholm, pasal kesembilan, yang disusun ulang oleh juru tulis pada Tahun Perjanjian 11.

Ia memberikan enam perintah dalam dua menit pertama, dan keenamnya benar, dan keenamnya terlambat.

Air dari sumur dalam ke sayap timur. Panel dinding lorong tengah dirobohkan supaya api tidak menyeberang. Dua belas orang ke kandang untuk mengeluarkan kuda. Yang terluka dipindahkan ke halaman dalam, bukan ke aula. Pintu gudang obat dibuka dan isinya dikeluarkan semuanya. Dan tidak ada satu orang pun yang naik ke lantai tiga.

Tiga orang naik ke lantai tiga.

Mereka naik karena di lantai tiga ada tujuh orang terluka yang dipindahkan ke sana pada jam kedua, atas perintahnya sendiri, ketika lantai tiga masih adalah tempat paling aman di gedung itu.

Sepuluh orang yang naik dan yang ada di atas tidak turun.

Ketujuh orang yang terluka itu dipindahkan ke lantai tiga karena lantai tiga punya dua tangga, jendela besar, dan jarak paling jauh dari kedua pintu yang bisa ditembus dari luar, dan karena pada jam kedua pertimbangan itu adalah pertimbangan yang paling waras yang bisa diambil siapa pun di gedung itu.

Evangeline sendiri yang mengambilnya. Ia mengambilnya dengan cepat, di tengah pertempuran, dan ia mengambilnya dengan benar.

Ketiga orang yang naik untuk menjemput mereka adalah dua bangsawan vampir yang tidak memegang wilayah dan seorang werewolf perempuan dari Dunhollow bernama Hesta Dunn, yang sepanjang enam hari sebelumnya mengerjakan pancang dan tangga di gerbang utara, dan yang pada malam pertama menolak tidur di dalam tembok seperti seluruh kaumnya.

Tangga timur patah ketika mereka bertiga sudah sampai di lantai tiga.

Evangeline berdiri di halaman dalam dan melihat jendela-jendela lantai tiga itu menyala satu per satu dari kiri ke kanan, dan ia tidak mengalihkan pandangannya, dan ia tidak memerintahkan siapa pun naik lagi, dan keputusan untuk tidak memerintahkan siapa pun naik lagi adalah keputusan kedua yang ia ambil dengan benar malam itu.

Evangeline berdiri di halaman dalam Istana Vaernholm pada jam kelima dan melakukan satu-satunya hal yang pernah ia pelajari dengan benar seumur hidupnya, yaitu menghitung apa yang masih bisa diselamatkan dan melepaskan sisanya tanpa menawar.

Ruang arsip tidak bisa diselamatkan. Empat ratus tahun berkas, sebelas ruangan, termasuk setiap daftar hadir, setiap berkas kematian, setiap entri orang hilang, dan setiap pasal yang pernah menjadi alasan apa pun di gedung itu.

Ia melepaskannya.

Aula besar tidak bisa diselamatkan. Empat puluh enam kait panji. Meja panjang tempat ia duduk di ujungnya selama seratus tahun sambil menghitung kepala.

Ia melepaskannya.

Lalu ia berjalan ke sayap timur, melewati dua orangnya sendiri yang mencoba menghentikannya, dan tidak satu pun dari keduanya berani memegang lengannya.

Ia melepaskan seluruh gedung itu dalam waktu kurang dari seperempat jam, satu bagian demi satu bagian, dengan cara yang sama persis dengan cara ia dulu memutuskan urutan siapa yang ditolong lebih dulu di aula besar, dan ia melakukannya tanpa berhenti dan tanpa menoleh ke belakang.

Sayap barat tidak bisa diselamatkan. Di lantai empat, di sisi yang menempel pada sayap itu, ada ruangan penuh buku yang bertumpuk di lantai, di kursi, dan di jendela.

Ia berdiri menghadap sayap barat selama waktu yang kira-kira cukup untuk menarik napas tiga kali, yang bagi seseorang yang tidak memerlukan napas adalah ukuran waktu yang ia pilih sendiri tanpa menyadarinya.

Lalu ia berbalik membelakanginya.

Ada satu ruangan di seluruh gedung itu yang tidak ia lepaskan.

Ruang kain ada di lantai bawah sayap timur, dan lantai bawah sayap timur masih bisa dimasuki pada jam kelima, dan tidak akan bisa dimasuki pada jam keenam.

Di dalam ruang kain itu ada tiga puluh empat peti tembaga dalam tujuh baris, satu peti kayu biasa di ujung baris ketujuh, dan Tuan Lucan Ferrant, yang berdiri di antara pintu dan baris keempat seperti orang yang sudah menunggu cukup lama dan tidak keberatan menunggu sedikit lagi.

[[tokoh:lucan]]

“Saya menghitung Anda akan sampai di sini pada jam kelima,” katanya. “Saya memberi diri saya kelonggaran setengah jam.”

Evangeline tidak menjawabnya dan tidak melambat.

Ia lebih cepat daripada orang itu. Ia selalu lebih cepat daripada orang itu. Dalam seratus tahun ia tidak pernah bertemu satu pun vampir di gedung itu yang lebih cepat daripada dirinya, dan Lucan Ferrant bukan pengecualian, dan Lucan Ferrant tahu itu lebih baik daripada siapa pun.

Jadi Lucan Ferrant tidak melawan kecepatannya.

Ia melangkah mundur dua langkah ke tempat yang sudah ia siapkan, dan di tempat tersebut lantai papan ruang kain itu sudah dilepas dan dipasang kembali tanpa paku, dan Evangeline menginjaknya dengan seluruh kecepatannya.

Ia jatuh sejauh satu setengah tombak ke lorong pelayan di bawahnya, bersama papan, bersama sebagian peti, dan mendarat dengan bahu kiri lebih dulu.

Ketika ia mengangkat wajahnya, orang itu sudah berdiri di tepi lubang tersebut, melihat ke bawah.

“Jangan bangun dulu,” katanya. “Saya akan mengatakan tiga hal, lalu saya pergi.”

“Turun ke sini dan katakan.”

“Tuan Putri,” katanya, hampir sabar, “saya sudah seratus tahun menyusun kalimat untuk Anda. Saya tidak akan menyusun yang terakhir dari jarak yang bisa Anda jangkau.”

Di atas, langit-langit lorong itu sudah panas, dan abu kertas mulai turun lewat lubang itu seperti sesuatu yang lain.

“Yang pertama. Saya tidak akan membunuh Anda malam ini, dan saya ingin Anda mengerti bahwa itu bukan belas kasihan dan bukan kelemahan.” Ia berbicara dengan nada yang dipakai orang untuk membacakan anggaran. “Vampir yang berpencar sulit dihitung. Dua belas pemegang wilayah yang lari ke dua belas arah akan memakan waktu saya tiga puluh tahun, dan saya tidak punya tiga puluh tahun. Vampir yang punya pemimpin berkumpul. Selama Anda hidup, mereka akan datang ke tempat Anda berada, dan mereka akan datang sendiri, dan saya tidak perlu mencari satu pun dari mereka.”

Evangeline berdiri.

“Yang kedua. Berkas Anda sudah tidak ada. Seluruhnya. Mulai besok pagi tidak ada satu lembar pun di dunia ini yang membuktikan bahwa Caelrath pernah punya empat puluh enam wilayah, atau bahwa ada dua ratus tiga puluh satu orang di aula pada satu malam di Tahun Perjanjian 10, atau bahwa seorang bangsawan bernama Casimir Dren pernah hilang.” Ia berhenti sebentar. “Yang tersisa hanya apa yang diingat orang. Dan yang paling banyak mengingat di antara kita semua, Tuan Putri, adalah Anda dan saya.”

“Dan yang ketiga?”

Lucan Ferrant memandangnya cukup lama.

“Yang ketiga, saya ingin Anda tahu bahwa saya tidak pernah membenci Anda,” katanya. “Anda nama terakhir di daftar saya, dan saya menyusun daftar itu menurut urutan kegunaan, bukan menurut kemarahan. Saya mengerjakan Anda terakhir karena Anda paling berguna hidup-hidup. Kalau Anda ingin membenci saya, silakan, tetapi jangan mengira ada apa-apa di antara kita. Tidak pernah ada apa-apa di antara kita. Saya menyusun berkas Anda selama seratus tahun dan Anda tidak pernah sekali pun menanyakan nama ibu saya.”

[[gambar:ruang-kain]]

Lalu ia melangkah mundur dari tepi lubang itu dan hilang di dalam asap, dan Evangeline mendengar langkahnya selama kira-kira enam langkah, lalu tidak mendengar apa pun lagi, karena di sepanjang lorong itu ada potongan-potongan lantai tempat segalanya berhenti.

Evangeline berdiri sendirian di lorong pelayan tersebut sesudah langkah itu habis, di bawah langit-langit yang sudah panas, dengan abu kertas yang turun lewat lubang di atasnya.

Abu kertas dari ruang arsip Caelrath turun ke lorong pelayan Istana Vaernholm selama hampir satu jam pada subuh hari itu, dan sebagian darinya adalah daftar hadir malam ketujuh belas Musim Luruh, Tahun Perjanjian 10, dan sebagian lagi adalah berkas pengasingan yang tidak pernah memuat satu nama tertentu, dan tidak ada satu pun cara untuk membedakan yang satu dari yang lain.

Ia tidak mencoba naik lewat lubang itu.

Ia duduk di lantai lorong itu dengan punggung ke dinding batu, dengan bahu kiri yang tidak bisa dipakai, dan mengerjakan satu-satunya hal yang masih bisa ia kerjakan pada saat itu, yaitu mengingat urutan peti di ruang kain di atasnya, baris demi baris, dari kiri ke kanan, dengan nama dan tanggal pada setiap kertas kecilnya.

Ia sampai pada baris keempat, peti keempat dari kiri, dan berhenti di sana.

Lalu ia mengulanginya dari awal.

Ia mengulanginya empat kali, dan pada pengulangan keempat urutannya masih sama persis dengan pengulangan pertama, yang berarti kepalanya masih bekerja sebagaimana mestinya, yang merupakan satu-satunya hal yang bisa ia pastikan mengenai dirinya sendiri pada jam itu.

Liora menemukannya di lorong pelayan di bawah ruang kain pada jam keenam.

Ia menemukannya karena ia mengikuti satu-satunya bau di seluruh gedung yang ia hafal lebih baik daripada bau dirinya sendiri, dan karena bau itu, untuk pertama kalinya dalam seratus sepuluh tahun, hampir tertutup oleh bau darah.

“Bahu kiri,” kata Evangeline. “Dan ada sesuatu di punggung saya yang tidak perlu Anda lihat.”

“Bisa berjalan?”

“Bisa.”

“Jangan bohong kepada saya malam ini.”

“Tidak bisa,” kata Evangeline.

Mereka naik lewat tangga pelayan di ujung utara, dan di tengah tangga itu Evangeline berhenti dan berbalik, dan Liora berdiri di bawahnya dan tahu persis apa yang akan dikatakan orang itu sebelum ia mengatakannya.

“Peti-peti itu.”

“Tiga puluh empat peti tembaga dan satu peti kayu, di ruangan yang langit-langitnya akan jatuh dalam seperempat jam.”

“Saya tahu berapa banyak. Saya yang menyusunnya.”

Mereka naik lagi ke ruang kain.

Mereka mengerjakannya selama kira-kira sepuluh menit, berdua, di ruangan yang langit-langitnya sudah bersuara, dan dalam sepuluh menit itu mereka tidak berbicara sama sekali kecuali dua kali, dan kedua kalinya untuk menyebutkan nomor baris.

Liora membawa keluar peti kayunya sendiri dan empat peti tembaga.

Evangeline membawa keluar lima, dengan satu bahu yang tidak bisa dipakai.

Dua puluh lima peti tembaga tertinggal di ruang kain di lantai bawah sayap timur Istana Vaernholm, dan tembaga meleleh pada panas yang jauh lebih rendah daripada yang dicapai gedung itu pada jam kedelapan, dan pada pagi hari isinya sudah tidak bisa dibedakan dari abu lantai papan, abu panel dinding, abu empat ratus tahun kertas, dan abu sepuluh orang yang naik ke lantai tiga.

Tidak ada pasal dalam seluruh hukum Caelrath yang mengatur apa yang harus dilakukan apabila abu seorang pemegang wilayah hilang untuk kedua kalinya, karena tidak ada orang dalam lima ratus tahun yang pernah menduga bahwa hal semacam itu perlu diatur.

Api berhenti sendiri pada tengah hari karena tidak ada lagi yang bisa dibakar.

Yang hilang dari gedung itu, menurut hitungan yang disusun Evangeline sendiri pada sore hari itu di atas satu lembar kertas yang dipinjamnya dari seorang werewolf, ada tujuh.

Empat ratus tahun arsip. Empat puluh enam panji wilayah. Sembilan puluh tiga ruangan yang lantainya jatuh ke ruangan di bawahnya. Dua puluh lima peti tembaga berisi abu pemegang wilayah yang tidak pernah dikirim pulang. Seluruh daftar nama pelayan manusia yang pernah bekerja di gedung itu, termasuk keempat belas yang mati pada Musim Luruh, yang tidak pernah disalin ke mana pun karena daftar giliran dapur dibakar pada akhir setiap bulan supaya lemari dapur tidak penuh.

Yang keenam, ruangan penuh buku di lantai empat, yang bertumpuk di lantai, di kursi, dan di jendela, dengan kertas lepas terselip di antaranya.

Yang ketujuh tidak ia tuliskan.

Liora membaca keenam baris itu dari balik bahu kanannya, yang merupakan bahu yang masih bisa dipakai, dan ia tidak menanyakan yang ketujuh.

Ia tidak menanyakannya karena ia sudah berdiri di lorong lantai empat pada subuh hari itu, di depan pintu ruangan penuh buku tersebut, dan karena ia tahu persis apa lagi yang ada di dalam ruangan itu selain buku, yaitu papan dan arang di sudut dekat jendela yang sudah seratus delapan tahun tidak dipindahkan oleh siapa pun.

Yang berdiri pada siang hari ketujuh puluh sembilan Musim Terang, Tahun Perjanjian 110, adalah tembok batu Istana Vaernholm, utuh, kosong di dalamnya, dengan langit kelihatan dari dalam gerbang utara.

Di halaman dalam, mereka menghitung lagi.

Penghitungan itu dikerjakan di tanah yang sama dengan tanah tempat seseorang berlutut dengan kain jamuannya empat malam sebelumnya untuk menggambar denah lantai bawah gedung tersebut, dan gambar itu masih ada di tanah pada pagi hari itu, dan tidak ada satu pun dari seratus delapan orang di halaman itu yang menginjaknya.

Sepuluh orang mati dalam kebakaran, tujuh di antaranya sudah terluka sejak malam. Dua puluh tiga werewolf mati semalam, dan tiga lagi mati pada pagi itu, sehingga angkanya dua puluh enam. Dari dua belas pemegang wilayah yang hadir sejak awal, lima masih berdiri.

Sebelas pemegang wilayah lain masih hidup di suatu tempat di luar sana, tersebar di sebelas arah, dan setiap satu dari mereka adalah orang yang sudah dihitung oleh seseorang menurut urutan kegunaan.

Salah seorang dari kelima pemegang wilayah itu, Nyonya Kalder, yang pada malam jamuan berteriak bahwa racun itu dari Tuan Putri sendiri, mendatangi Evangeline di halaman pada siang hari itu dan berdiri di depannya dan tidak tahu harus berkata apa.

[[tokoh:marisse]]

“Tuan Putri,” katanya akhirnya, “kami turut—”

“Jangan.”

“Tuan Putri kehilangan—”

“Nyonya Kalder,” kata Evangeline, “ada seratus delapan orang di halaman ini dan delapan puluh satu di antaranya kehilangan sesuatu semalam yang tidak bisa diganti. Saya tidak akan berdiri di tengah halaman saya sendiri dan menerima belasungkawa seperti janda. Pergi tolong hitung air di sumur dalam.”

Perempuan itu pergi menghitung air di sumur dalam.

Evangeline berdiri sendirian di halaman itu sesudahnya, menghadap gerbang utara, dengan sembilan peti tembaga di tanah di belakangnya dan satu peti kayu yang bukan miliknya, dan dengan punggung yang tidak ia perlihatkan kepada siapa pun selama empat jam berikutnya.

Ia tidak menangis di halaman itu, dan ia tidak menangis pada malam berikutnya, dan sejauh yang pernah diketahui siapa pun ia tidak pernah menangis untuk gedung itu sama sekali.

Yang ia lakukan, pada sore hari itu, adalah berjalan mengelilingi seluruh tembok dari dalam, satu kali, pelan, dengan satu bahu yang tidak bisa dipakai.

Liora melihatnya dari gerbang dan mengerti apa yang sedang dikerjakannya, dan tidak memberi tahu siapa pun.

Ia sedang menghitung langkah.
`
  },
  {
    id: 37,
    label: "Chapter 37",
    judul: "Yang Tersisa di Pagi Hari",
    waktu: "Hari kedelapan puluh sampai hari kesembilan puluh satu Musim Terang, Tahun Perjanjian 110",
    tempat: "reruntuhan Vaernholm, jalan barat, dan Dunhollow",
    sudut: "Ash kept by Liora",
    gambar: "reruntuhan",
    sisi: "abu",
    cuaca: "abu",
    musik: "duka",
    latar: "angin",
    teks: String.raw`
Mereka bekerja selama tiga hari di dalam tembok yang sudah tidak ada isinya.

Hari pertama untuk yang masih hidup. Empat puluh satu werewolf terluka dan sembilan di antaranya dengan luka bakar, dan luka bakar pada werewolf sembuh lambat dan sembuh jelek, dan tiga dari sembilan orang itu tidak akan berubah wujud lagi seumur hidup mereka.

Hari kedua untuk yang mati.

Itu hari yang paling pendek dari ketiganya, dan bukan karena pekerjaannya sedikit.

Kaum Dataran Morrowyn mengubur orangnya di tanah, dan di tanah wilayahnya sendiri kalau bisa, dan tidak bisa pada hari itu, sehingga mereka menguburnya di luar gerbang barat Vaernholm, di lereng yang menghadap jalan pulang, dua puluh enam lubang yang digali oleh tangan yang sudah dua malam tidak tidur.

Liora berdiri di barisan paling belakang, sebagaimana yang harus dilakukan pemegang keputusan, dan membacakan kedua puluh enam nama itu sampai habis, dan tidak satu pun ia bacakan dari kertas.

[[tokoh:liora]]

Mabry Dunn. Hadric sudah dikubur di Celah Batu Kembar, jadi namanya ia bacakan juga, yang membuat angkanya dua puluh tujuh di mulutnya meskipun lubangnya dua puluh enam.

Davin, anak berumur lima belas tahun yang bertanya apakah vampir tahu bahwa mereka bau, dan yang berangkat tanpa izin ibunya.

Hesta Dunn, kakak perempuan Mabry Dunn, yang naik ke lantai tiga untuk menjemput tujuh orang yang bukan kaumnya, dan yang namanya terpaksa dibacakan pada hari yang sama dengan nama adiknya.

Garrow Haleth, sepupu jauh Liora dari petak bawah, yang sepanjang perjalanan ke Vaernholm mengeluhkan pelananya dan yang pada malam itu bertahan di pintu dapur selama satu jam lebih lama daripada yang bisa diminta siapa pun.

Dan dua puluh dua nama lain, yang seluruhnya Liora bacakan dengan nama keluarga, nama petak asalnya, dan pekerjaan yang ditinggalkannya, karena itulah yang dilakukan pemegang keputusan Dataran Morrowyn di depan lubang, dan karena orang yang hanya disebut namanya akan terdengar seperti satu dari dua puluh enam.

Pembacaan itu memakan waktu hampir satu jam.

Lima pemegang wilayah vampir yang tersisa berdiri di belakang barisan Morrowyn selama satu jam itu, tanpa diminta, tanpa mengatakan apa pun, dengan kain penutup kepala karena matahari sudah tinggi, dan Liora tidak pernah bisa memutuskan apakah mereka berdiri di sana karena menghormati orang yang dikubur atau karena tidak ada satu pun tempat lain di dunia ini yang masih bersedia menerima mereka.

Hari ketiga untuk abu.

Itu hari yang paling panjang dari ketiganya.

Tidak ada peti tembaga di seluruh reruntuhan itu selain sembilan yang mereka keluarkan dari ruang kain, dan tembaga tidak bisa dibuat dalam tiga hari. Jadi abu tujuh pemegang wilayah dan sepuluh orang yang mati di lantai tiga dikumpulkan ke dalam guci tanah liat dari dapur bawah, satu-satunya ruangan di gedung itu yang isinya tidak bisa terbakar.

Evangeline mengawasi seluruh pengumpulan itu sendirian, dan tidak mengizinkan satu pun guci diisi tanpa ia melihatnya, dan menuliskan nama di sisi setiap guci dengan arang.

[[tokoh:evangeline]]

Pekerjaan itu memerlukan sembilan jam dan dikerjakan dengan sekop kayu, sapu, dan tangan.

Abu dari sebuah gedung yang terbakar bercampur dengan abu kayu, abu kertas, abu kain, dan arang, dan tidak ada cara di dunia ini untuk memisahkan yang satu dari yang lain. Evangeline mengerjakannya menurut tempat dan bukan menurut isinya. Lantai tiga, sudut barat laut, satu guci. Lantai tiga, sudut timur, satu guci. Tangga timur, dua guci, karena tangga timur patah dengan tiga orang di atasnya.

Ia menuliskan nama di sisi guci-guci itu dengan arang, dan nama yang ia tuliskan bukan selalu nama satu orang.

Pada guci kesembilan belas ia menuliskan tiga nama sekaligus, dan ia berdiri sambil memegang guci itu untuk waktu yang cukup bagi Liora, yang berdiri di seberang reruntuhan tangga itu, untuk menghitung sampai empat puluh.

“Saya tidak tahu yang mana,” katanya ketika Liora mendekat.

“Maka tulis ketiganya.”

“Saya sudah menulis ketiganya. Itu bukan masalahnya.” Ia meletakkan guci tersebut di barisan. “Masalahnya adalah bahwa salah satu dari ketiganya akan dikirim ke keluarga yang salah, dan keluarga itu akan menyimpannya selama dua ratus tahun, dan tidak ada satu pun orang di dunia ini yang akan pernah mengetahuinya, termasuk saya.”

Liora tidak menjawabnya, karena tidak ada jawaban untuk hal itu, dan karena ia sudah mulai memahami bahwa orang itu tidak sedang meminta satu pun jawaban.

Arang yang dipakai menulis nama-nama itu diambil dari runtuhan ruangan penuh buku yang jatuh dari lantai empat, karena itu arang yang paling dekat, dan Evangeline tidak menyebutkan hal itu kepada siapa pun, dan Liora, yang berdiri cukup dekat untuk melihat dari mana orang itu mengambilnya, juga tidak.

Pada sore hari ketiga, lima pemegang wilayah yang tersisa berkumpul di halaman dan menanyakan hal yang memang harus ditanyakan.

“Ke mana Tuan Putri akan pergi?”

“Itu bukan urusan kalian,” kata Evangeline. “Urusan kalian adalah membawa orang kalian pulang ke wilayah kalian masing-masing besok pagi, lewat lima jalan yang berbeda, dan tidak satu pun dari kalian memberi tahu yang lain jalan mana.”

“Tuan Putri, kalau kami berpencar—”

“Kalau kalian berpencar, dia memerlukan tiga puluh tahun. Kalau kalian berkumpul di satu tempat bersama saya, dia memerlukan satu malam.” Ia melihat kelimanya satu per satu. “Saya sudah mendengarnya dari mulutnya sendiri di bawah lantai ruang kain. Dia membiarkan saya hidup supaya kalian datang kepada saya. Jadi jangan datang kepada saya.”

Malam itu Liora menemukannya di gerbang utara, sendirian, dengan satu buntalan dan satu kuda.

“Ke mana?”

“Ke tempat yang tidak Anda ketahui, supaya Anda tidak bisa memberi tahu siapa pun.”

“Sendirian.”

“Sendirian adalah seluruh gagasannya, ya.”

“Dengan bahu kiri yang tidak bisa dipakai dan punggung yang Anda tutupi dari semua orang selama tiga hari.”

“Saya sudah hidup seratus tujuh belas tahun, Nyonya Haleth. Saya tahu berapa lama tubuh saya sembuh.”

Liora berdiri di antara orang itu dan gerbangnya, seperti ia pernah berdiri di antara orang lain dan sebuah pintu di ruang arsip, dan kali ini ia tidak berniat minggir.

“Perhitungan Anda salah,” katanya.

“Jelaskan.”

“Dia tidak memerlukan tiga puluh tahun untuk sebelas orang yang berpencar, dia memerlukan tiga puluh tahun dan dia tahu dia tidak punya tiga puluh tahun. Dia mengatakannya kepada Anda sendiri. Itu berarti dia akan mempercepatnya. Dan satu-satunya cara mempercepat perburuan sebelas orang yang bersembunyi di sebelas tempat adalah dengan membuat mereka keluar sendiri, dan satu-satunya hal yang bisa membuat vampir keluar dari persembunyiannya adalah kabar bahwa Tuan Putri Caelrath ditemukan mati sendirian di suatu tempat.”

Evangeline tidak mengatakan apa-apa.

“Anda sendirian adalah hadiah untuk dia,” kata Liora. “Anda di tempat yang dijaga empat ratus werewolf bukan.”

“Kaum Anda akan menolak.”

“Ya.”

“Dewan Anda sudah menolak satu kali, dan Anda tetap membawa tujuh puluh empat orang, dan dua puluh enam di antaranya ada di lereng barat sana.” Suaranya rata. “Anda akan membawa pulang penyebab kedua puluh enam lubang itu dan menaruhnya di tengah desa Anda sendiri.”

“Penyebab kedua puluh enam lubang itu sedang berjalan ke arah timur dengan sembilan belas berkas curian,” kata Liora.

“Kaum Anda tidak akan membedakannya.”

“Tidak.”

“Dan Anda tetap akan melakukannya.”

“Ya.”

“Mengapa?”

Dan di situlah Liora Haleth, yang sudah seratus sepuluh tahun tidak pernah kalah dalam pertengkaran dengan orang itu, berdiri di gerbang utara Istana Vaernholm dan tidak menjawab pertanyaan yang paling mudah di antara semuanya.

“Karena perhitungan Anda salah,” katanya.

Oren Vance menerimanya dengan cara yang membuat segalanya lebih buruk daripada kalau ia marah.

[[tokoh:oren]]

“Baik,” katanya.

“Oren.”

“Saya bilang baik, Pemegang Keputusan. Anda tidak meminta izin dewan untuk tujuh puluh empat orang. Saya tidak melihat alasan Anda akan meminta izin dewan untuk satu orang.” Ia mengikat pelananya tanpa melihat kepada Liora. “Saya akan berkuda di depan rombongan. Bukan karena saya setuju. Karena kalau saya di belakang, saya akan melihat punggungnya sepanjang sembilan hari, dan saya tidak yakin dengan apa yang akan saya pikirkan kalau saya melihat punggungnya sepanjang sembilan hari.”

Lima pemegang wilayah itu berangkat pada pagi berikutnya, lewat lima jalan yang berbeda, seperti yang diperintahkan kepada mereka.

Empat dari kelimanya mematuhi perintah itu sampai habis.

Yang kelima, Nyonya Kalder, berhenti di gerbang utara dan menanyakan satu hal kepada Liora Haleth, bukan kepada Tuan Putri Caelrath, dan ia menanyakannya dengan suara yang cukup rendah untuk tidak terdengar dari halaman.

“Dia akan ikut dengan kalian?”

“Dia ikut.”

“Kalau dia ikut, jangan biarkan dia menghitung.” Perempuan itu merapikan tali pelananya. “Saya sudah empat ratus tahun di dewan gedung itu. Saya pernah melihat dia pada umur tujuh belas tahun, di aula yang sekarang sudah tidak ada, pada malam ketika empat belas orang menuntut dia diwalikan. Dia berdiri di depan keempat belas orang itu dan menyebutkan nama keempat belasnya tanpa membaca.”

[[gambar:dunhollow]]

“Saya ada di aula itu,” kata Liora.

“Kalau begitu Anda tahu persis apa yang dia kerjakan kalau tidak ada lagi yang bisa dihitung.”

Ia naik ke kudanya dan pergi lewat jalan kelima, dan Liora tidak mengerti kalimat terakhir itu sampai tujuh bulan kemudian, di lumbung berlantai tanah di ujung timur desanya sendiri.

Mereka berangkat pada hari kedelapan puluh tiga Musim Terang.

Tiga puluh sembilan werewolf yang masih bisa berkuda, sembilan yang dibawa dengan usungan, satu vampir, dan sembilan peti tembaga beserta dua puluh satu guci tanah liat yang diikat di atas dua kereta.

Evangeline berkuda sendiri sepanjang sembilan hari, dengan satu bahu yang tidak bisa dipakai, dan tidak meminta berhenti sekali pun, dan Liora memperhatikan bahwa orang itu selalu mengatur kudanya supaya berada di sisi kiri rombongan, karena sisi kiri rombongan adalah sisi yang paling jauh dari kedua kereta.

Pada malam keempat, mereka berkemah di tepi Sungai Vren.

Liora menemukannya duduk di batu di tepi air, agak jauh dari api, menghadap arah yang salah.

“Vren,” kata Evangeline.

“Ya.”

“Perjanjiannya dinamai dari sungai ini.”

“Pasal keempat belas,” kata Liora. “Sandera perdamaian adalah tanggung jawab pribadi pemegang gedung tempat ia ditahan.”

“Anda hafal pasalnya.”

“Saya menghabiskan empat bulan di ruang arsip Anda.”

“Ruang arsip saya sudah tidak ada.” Evangeline melempar sesuatu yang kecil ke air. “Mulai sekarang satu-satunya tempat pasal keempat belas masih ada adalah di kepala tiga orang, dan dua dari tiga orang tersebut ada di tepi sungai ini.”

Liora duduk di batu yang lain, kira-kira lima langkah darinya.

Mereka tidak berbicara selama mungkin seperempat jam.

“Anak itu,” kata Evangeline akhirnya. “Yang bertanya apakah kami tahu bahwa kami bau.”

“Davin.”

“Davin.” Ia mengulangnya sekali, seperti orang yang sedang memasukkan sesuatu ke tempat yang sudah disediakan. “Berapa umurnya?”

“Lima belas.”

“Dan dia berangkat tanpa izin ibunya.”

“Ya.”

“Ibunya ada di Dunhollow.”

“Ya.”

Evangeline mengangguk satu kali dan tidak menanyakan apa pun lagi mengenai hal itu, dan tujuh hari kemudian, pada hari kedua Musim Luruh, ketika seorang perempuan yang tidak ia kenal meludah ke tanah di depan kakinya di jalan desa, ia melangkah melewatinya tanpa mengatakan apa-apa.

Mereka masuk Dunhollow pada sore hari kesembilan puluh satu Musim Terang, hari terakhir musim itu.

Tidak ada yang keluar menyambut.

Itu bukan kebetulan dan bukan kelalaian. Kabar sudah sampai empat hari sebelumnya lewat penunggang, dan seluruh desa tahu persis apa yang akan masuk lewat jalan utara pada sore itu, dan seluruh desa memutuskan dengan caranya sendiri bahwa pintu-pintu akan tertutup.

[[lokasi:jalan-utara]]

Mereka melewati tiga puluh rumah dengan daun jendela tertutup pada sore hari di akhir musim panas.

Di ujung jalan, di depan rumah dewan, ada kira-kira empat puluh orang yang menunggu, dan keempat puluh orang itu datang bukan untuk menyambut rombongan melainkan untuk menerima sembilan usungan dan daftar nama, dan sebagian besar dari mereka sudah tahu nama mana yang akan mereka dengar.

Liora membacakannya untuk kedua kalinya, di depan rumah dewan Dunhollow, dari barisan paling belakang.

Kali ini pembacaan tersebut memakan waktu lebih singkat, karena di Dunhollow ia tidak perlu menyebutkan petak asal dan pekerjaan yang ditinggalkan, karena setiap orang yang berdiri di jalan itu sudah mengetahui keduanya untuk setiap nama.

Sesudah nama terakhir, tidak ada satu orang pun yang melihat ke arahnya.

Seluruh empat puluh orang itu melihat ke satu tempat yang sama, yaitu ke sosok yang berdiri di sisi kiri rombongan dengan satu bahu yang tidak bisa dipakai, dan pada saat itu Liora mengerti bahwa ia baru saja melakukan sesuatu yang tidak bisa diperbaiki dengan penjelasan apa pun yang pernah ia susun.

Dewan bersidang pada malam itu juga, dan sidang tersebut berlangsung sampai lewat tengah malam, dan Liora menjawab setiap pertanyaan.

Mereka tidak mencabut kedudukannya. Tujuh puluh satu tahun sebagai pemegang keputusan tidak dicabut dalam satu malam, dan ada enam orang di ruangan itu yang pulang hidup-hidup dari Vaernholm karena perempuan itu.

Mereka memutuskan empat hal.

Pertanyaan yang paling lama dibahas bukan pertanyaan mengenai keamanan.

Pertanyaan yang paling lama dibahas diajukan oleh seorang perempuan tua dari petak bawah yang kehilangan cucunya di tangga barat, dan pertanyaan tersebut berbunyi apakah benar bahwa vampir itu sendiri yang memerintahkan supaya yang muda tidak dikirim ke tangga barat.

Liora menjawab bahwa itu benar.

Perempuan itu menanyakan siapa yang akhirnya dikirim ke sana.

Liora menjawab bahwa yang pergi ke tangga barat adalah vampir itu sendiri, dan bahwa tangga barat bertahan, dan bahwa cucunya sudah berada di sana sebelum perintah itu sampai.

Perempuan tua itu duduk kembali dan tidak mengajukan pertanyaan lain sepanjang sisa sidang tersebut, dan ia tidak memaafkan siapa pun malam itu, dan empat puluh tahun kemudian ia masih adalah satu-satunya orang di Dunhollow yang tidak pernah sekali pun menyebut vampir itu dengan sebutan apa pun selain dia.

Vampir itu tidak boleh masuk rumah siapa pun di Dunhollow. Vampir itu tidak boleh berada di dalam jarak dua ratus langkah dari sekolah. Vampir itu tidak boleh diberi makan dari jatah desa, melainkan dari jatah pribadi Liora Haleth. Dan apabila satu orang Morrowyn mati karena hal apa pun yang berhubungan dengan vampir itu, Liora Haleth akan berdiri di depan dewan dan menyerahkan kedudukannya sendiri.

“Diterima,” kata Liora.

“Satu lagi,” kata Oren Vance. “Dia tidur di mana?”

Lumbung Kedua Dunhollow berdiri di ujung timur desa, dua puluh langkah dari rumah terdekat, dengan atap yang diganti enam lembar sirapnya tiga musim lalu, lantai tanah, satu pintu, dan satu jendela tinggi tanpa daun jendela.

Mereka membersihkan setengahnya pada malam itu, dan memasang tirai kain tebal di jendela tingginya karena matahari pagi masuk lurus ke dalam, dan membawa masuk satu dipan kayu, satu meja, satu kendi, dan satu lampu.

Evangeline Veyra berdiri di tengah lumbung itu dengan buntalannya dan memandang seluruh ruangan itu satu kali, pelan, dari lantai tanahnya sampai ke rangka atapnya.

Lalu ia berkata, “Baunya seperti kambing.”

“Memang pernah ada kambing.”

“Berapa lama?”

“Enam puluh tahun.”

“Enam puluh tahun kambing,” kata Evangeline, “lalu saya.”

Liora berdiri di pintu lumbung itu dan menyadari, dengan perasaan yang tidak bisa ia jelaskan kepada satu orang pun di desa tersebut, bahwa ini adalah kalimat pertama yang ia dengar dari mulut orang itu dalam dua belas hari yang bukan perintah, bukan perhitungan, dan bukan nama orang mati.

“Selamat malam, Tuan Putri,” katanya.

“Tidak ada yang selamat soal malam ini.”

Liora menutup pintu lumbung itu dari luar, tidak menguncinya, dan berjalan pulang ke rumahnya sendiri di seberang desa, dan untuk sepanjang sisa malam itu ia berbaring di tempat tidurnya dan mendengarkan, seperti yang bisa dilakukan oleh seseorang yang mendengar segalanya, orang yang mengeluh tentang bau kambing di lumbung di ujung timur desanya.
`
  },
  {
    id: 38,
    label: "Chapter 38",
    judul: "Tamu Paling Menyebalkan",
    waktu: "Hari pertama sampai hari kelima puluh delapan Musim Luruh, Tahun Perjanjian 110",
    tempat: "Lumbung Kedua dan desa Dunhollow, Dataran Morrowyn",
    sudut: "Ash kept by Liora",
    gambar: "lumbung-luar",
    sisi: "morrowyn",
    cuaca: "daun",
    musik: "dataran",
    latar: "malam",
    teks: String.raw`
Dalam dua puluh hari pertama, Evangeline Veyra mengeluhkan dua puluh enam hal.

[[tokoh:evangeline]]

Liora tidak bermaksud menghitungnya. Ia menghitungnya karena ia sudah seratus sepuluh tahun hidup di dekat orang yang menghitung segalanya, dan kebiasaan itu menular seperti logat.

[[tokoh:liora]]

Ia mengeluhkan baunya, yang kambing. Lalu baunya yang jerami. Lalu baunya yang asap kayu, yang menurutnya lebih buruk daripada kambing karena menempel di kain.

Ia mengeluhkan matahari, yang masuk lurus lewat jendela tinggi dari jam kedua sampai jam keempat meskipun tirainya sudah dipasang, dan yang tidak membunuhnya tetapi membuat kulitnya terasa seperti kertas yang dijemur.

Ia mengeluhkan anak-anak, yang berteriak di jalan pada jam ketujuh pagi, setiap pagi, dan yang menurutnya berteriak tanpa alasan.

Ia mengeluhkan dipan kayunya, yang terlalu pendek enam jari.

Ia mengeluhkan jalan desa, yang berlumpur. Lalu jalan desa yang mengering, yang berdebu. Lalu, pada hari ketujuh belas, ia mengeluhkan bahwa di Dunhollow tidak ada orang yang memperbaiki jalan dengan benar, dan ia menjelaskan selama seperempat jam cara memperbaiki jalan tanah dengan lapisan kerikil dan kemiringan dua jari setiap satu tombak, dan tiga minggu kemudian Liora mendapati bahwa jalan di depan rumah dewan sudah diperbaiki persis seperti itu oleh orang-orang yang bersumpah bahwa itu gagasan mereka sendiri.

Dan ia mengeluhkan darahnya.

Itu yang paling sering, dan yang paling pantas.

Di Dunhollow tidak ada darah manusia dan tidak akan pernah ada, dan Liora menyampaikan hal itu pada hari pertama dengan satu kalimat, dan Evangeline menerimanya tanpa berdebat sama sekali, yang membuat Liora curiga selama dua hari.

Jadi yang ada adalah darah hewan dari pemotongan, dikumpulkan di kendi, dari kambing dan dari sapi.

“Ini seperti minum tanah,” kata Evangeline pada hari kelima.

“Itu satu-satunya yang ada.”

“Saya tidak minta diganti. Saya hanya ingin Anda tahu bahwa ini seperti minum tanah, karena kalau saya tidak mengatakannya, Anda akan mengira saya menyukainya.”

Darah hewan tidak cukup untuk vampir, dan kedua orang itu mengetahuinya, dan tidak satu pun dari keduanya menyebutkannya selama lima puluh delapan hari itu.

Yang terjadi pada vampir yang hanya minum darah hewan bukan kematian. Yang terjadi adalah pengeringan yang pelan, yang mulai dari penyembuhan. Bahu kiri Evangeline Veyra, yang menurut hitungannya sendiri seharusnya sembuh dalam tiga pekan, masih belum bisa mengangkat kendi pada hari keempat puluh.

Liora menghitung hari-hari itu juga, diam-diam, dengan cara yang sama seperti ia dulu menghitung musim dingin pertamanya di gedung itu, dan pada hari ketiga puluh ia pergi ke rumah pemotongan dan meminta darah dari pemotongan pagi dan bukan dari pemotongan sore, karena darah yang baru lebih baik daripada darah yang sudah berdiri setengah hari.

Ia tidak mengatakannya kepada siapa pun dan ia tidak mengatakannya kepada Evangeline.

Evangeline mengetahuinya pada hari pertama perubahan itu, karena ia mengetahui segalanya mengenai kendi itu, dan yang ia katakan pada malam itu adalah bahwa darahnya sekarang terasa seperti tanah yang basah dan bukan seperti tanah yang kering, dan bahwa ia tidak yakin yang mana dari keduanya yang lebih buruk.

Ia meminumnya setiap hari selama seluruh musim itu, sampai habis, tanpa menyisakan setetes pun, dan ia mengeluhkannya setiap hari, dan Liora akhirnya mengerti bahwa kedua hal itu tidak saling membatalkan.

Pada hari keenam, Liora menyadari bahwa keluhan-keluhan itu punya jam.

Seluruhnya disampaikan pada malam hari, sesudah Liora datang membawa kendi, dan tidak satu pun disampaikan pada pagi atau siang, meskipun matahari yang masuk lewat jendela tinggi itu masuk pada jam kedua sampai jam keempat dan meskipun anak-anak yang berteriak di jalan berteriak pada jam ketujuh pagi.

Ia juga menyadari hal kedua, yang memerlukan waktu lebih lama.

Tidak satu pun dari dua puluh enam keluhan itu mengenai Dunhollow sebagai desa, mengenai kaum Haleth sebagai kaum, atau mengenai werewolf sebagai werewolf. Semuanya mengenai benda. Bau, matahari, dipan, lumpur, debu, kendi, jendela, dan satu keluhan panjang pada hari ketujuh belas mengenai ketiadaan satu pun jendela berkaca di seluruh desa itu.

Seorang perempuan yang sudah seratus tujuh belas tahun menghina orang dengan ketepatan yang tidak pernah meleset, tinggal selama lima puluh delapan hari di tengah kaum yang mengubur dua puluh enam orangnya karena dirinya, dan tidak satu kali pun menghina kaum itu.

Liora menuliskan hal itu di lembarnya pada hari kedua puluh dan tidak menunjukkannya kepada siapa pun.

Desa itu membenci Evangeline dengan cara yang tertib.

Tidak ada yang melemparinya. Tidak ada yang mengancamnya. Orang Dataran Morrowyn tidak begitu, dan Oren Vance tidak akan mengizinkannya, dan Oren Vance menegaskan hal itu di rumah dewan pada hari ketiga dengan satu kalimat yang Liora hormati seumur hidupnya.

[[tokoh:oren]]

“Dia tamu yang kita benci,” katanya. “Dia tetap tamu. Siapa pun yang menyentuhnya berurusan dengan saya, dan saya menentang kehadirannya lebih keras daripada kalian semua.”

Jadi yang dilakukan desa itu adalah hal lain.

Mereka mengerjakan kebencian itu dengan ketertiban yang sama seperti mereka mengerjakan pagar dan parit, yaitu bersama-sama, tanpa diperintahkan, dan dengan pembagian tugas yang tidak pernah dibicarakan oleh siapa pun.

Tidak ada rumah di Dunhollow yang menutup daun jendelanya ketika Evangeline lewat, karena menutup daun jendela berarti takut. Yang mereka lakukan adalah membukanya lebar-lebar dan tetap mengerjakan pekerjaan mereka di dalamnya tanpa mengangkat wajah.

Tidak ada satu pun orang yang berhenti bekerja ketika ia lewat, karena berhenti bekerja berarti memberinya perhatian.

Dan tidak ada anak di desa tersebut, selama lima puluh delapan hari itu, yang dilarang keluar rumah oleh orang tuanya, karena melarang anak keluar rumah berarti mengakui bahwa desa itu sudah bukan desa mereka lagi.

Mereka berhenti berbicara ketika ia lewat. Mereka memindahkan anak-anak ke sisi jalan yang lain, pelan-pelan, tanpa terburu-buru, supaya terlihat jelas bahwa itu dilakukan dengan sengaja. Di pasar hari kelima, seorang penjual menutup keranjangnya dengan kain ketika Evangeline berhenti tiga langkah dari situ, dan Evangeline berdiri di depan keranjang tertutup itu selama beberapa saat, lalu berkata, “Saya tidak makan bawang,” dan berjalan terus.

Ilsa Rennet, nenek Senna, meludah ke tanah di depan kakinya di jalan utara pada hari kedua.

Evangeline melangkah melewatinya tanpa mengatakan apa pun.

Itu satu-satunya kali dalam seluruh musim tersebut ia tidak membalas siapa pun, dan Liora, yang melihatnya dari jarak dua puluh langkah, mengerti mengapa, dan tidak pernah membicarakannya dengan orang itu sekali pun.

Ibu Davin tidak meludah.

Namanya Hanne Dunn, dan ia sepupu Mabry Dunn dan Hesta Dunn, sehingga pada musim itu ia kehilangan tiga orang dari satu rumah yang sama, dan ia tetap mengerjakan giliran parit atasnya setiap pekan sebagaimana sebelumnya.

Ibu Davin datang ke Lumbung Kedua pada hari kesebelas, sore hari, sendirian, dan berdiri di depan pintu yang terbuka selama mungkin satu menit penuh, dan Evangeline berdiri di dalam dan menunggu, dan keduanya tidak mengatakan satu patah kata pun.

Lalu perempuan itu mengatakan satu kalimat, dan kalimatnya bukan pertanyaan dan bukan tuduhan.

“Dia menuruti perintah Anda di tangga itu.”

“Tidak,” kata Evangeline. “Dia sudah di sana sebelum perintah saya sampai. Kalau dia menuruti perintah saya, dia tidak akan ada di tangga itu sama sekali.”

Perempuan itu mengangguk satu kali.

“Terima kasih,” katanya.

“Untuk apa?”

“Karena tidak membohongi saya.”

Lalu perempuan itu pulang. Ia tidak menjelaskannya lebih jauh, dan tidak pernah berbicara kepada Evangeline Veyra satu kali pun sesudah hari itu, dan tetap mengerjakan giliran parit atasnya setiap pekan.

Pada hari kedua puluh sembilan, tiga anak laki-laki berumur dua belas sampai empat belas tahun menumpuk jerami di luar dinding timur Lumbung Kedua pada malam hari dan menyalakannya.

Liora mengetahuinya pada pagi hari dari bau, bukan dari laporan.

Dinding timur lumbung itu hangus setinggi satu tombak. Jeraminya sudah dipadamkan dengan tanah, dan tanahnya diratakan kembali, dan satu-satunya alasan mengapa Liora bisa memastikan bahwa itu dipadamkan oleh satu orang dan bukan oleh tiga adalah karena jejak tangan di tanah itu semuanya berukuran sama.

“Anda tidak melaporkannya.”

“Melaporkan apa?” kata Evangeline, yang sedang duduk di dipan terlalu pendek enam jari itu sambil memeriksa bahu kirinya sendiri.

“Tiga anak membakar dinding tempat Anda tidur.”

“Tiga anak membakar jerami di luar dinding papan lumbung yang lantainya tanah. Kalau mereka ingin membakar tempat saya tidur, mereka harus masuk lewat pintu, dan mereka tidak berani masuk lewat pintu.” Ia menurunkan lengan bajunya. “Anak yang tidak berani masuk lewat pintu bukan ancaman, Nyonya Haleth. Itu anak yang marah. Di Vaernholm, anak yang marah dikirim ke ruang bawah. Lihat hasilnya.”

[[gambar:jalan-utara]]

“Saya harus tahu nama mereka.”

“Mengapa? Supaya Anda bisa menghukum tiga anak kaum Anda sendiri demi satu vampir, dua bulan sesudah Anda mengubur dua puluh enam orang?” Evangeline berdiri. “Anda sudah cukup bodoh untuk satu tahun. Jangan tambah.”

Liora tidak pernah mengetahui nama ketiga anak itu.

Ia mengetahui satu hal lain mengenai malam itu, dua musim kemudian, dari seseorang yang menyebutkannya tanpa sengaja.

Jerami di luar dinding timur itu tidak dipadamkan dengan tanah oleh ketiga anak itu.

Jerami itu dipadamkan oleh seseorang yang keluar dari dalam lumbung dengan satu bahu yang tidak bisa dipakai, memakai kain jamuan yang merupakan satu-satunya kain yang ia bawa keluar dari gedung itu, dan orang tersebut meratakan tanahnya kembali sesudahnya supaya tidak ada yang melihat bekasnya pada pagi hari.

Liora tidak pernah menanyakannya kepada orang itu.

Ia memeriksa kain itu pada kesempatan pertama yang ia dapatkan, dan di salah satu sudutnya ada bagian yang hangus seluas telapak tangan, dan orang itu memakainya sampai habis musim dingin tanpa pernah sekali pun mengeluhkan bagian yang hangus itu, meskipun ia mengeluhkan segala hal lain mengenai kain itu.

Dewan bersidang setiap dua belas hari sepanjang musim itu, dan pada setiap sidang Oren Vance membacakan daftar.

Daftar itu berjudul akibat, dan Oren Vance menyusunnya sendiri dengan tulisan tangannya yang terlalu besar, dan ia membacakannya dengan suara yang sama setiap dua belas hari, tanpa menambahkan satu pun kata di luar isinya.

Liora tidak pernah meminta daftar itu dihentikan.

Ia tidak memintanya dihentikan karena daftar itu merupakan satu-satunya hal yang menahan desanya dari melakukan hal yang lebih buruk daripada memindahkan anak ke sisi jalan yang lain, dan karena orang yang menulis daftar akibat setiap dua belas hari adalah orang yang sedang menahan dirinya sendiri juga.

Pada sidang keenam, satu baris di dalam daftar itu berbunyi bahwa jalan di depan rumah dewan sudah tidak menggenang lagi sejak Musim Luruh.

Oren Vance membacakannya dengan suara yang sama persis dengan suara yang ia pakai untuk membacakan baris-baris lainnya, lalu menutup daftarnya, dan tidak ada satu orang pun di ruangan tersebut yang menanyakan mengapa baris itu ada di dalam daftar akibat.

Daftar itu tidak dibuat-buat. Itu bagian yang membuat Liora tidak bisa membantahnya. Setiap hal di dalamnya benar-benar terjadi.

Tiga keluarga memindahkan tempat tidur anak mereka ke ruang dalam. Dua orang berhenti mengirim anak ke sekolah karena jalan ke sekolah melewati ujung timur desa, meskipun jarak dua ratus langkah dipatuhi dengan cermat. Empat belas orang mengajukan permintaan tertulis agar vampir itu dipindahkan ke luar batas desa. Seorang perempuan tua di jalan selatan berhenti tidur pada malam hari.

Pada sidang keempat, Oren Vance menutup daftarnya dan menanyakan satu hal kepada Liora di depan seluruh dewan.

“Apa yang dia berikan kepada kita, Pemegang Keputusan?”

Liora tidak menjawab.

Ia tidak menjawab karena satu-satunya jawaban yang bisa ia berikan pada hari itu adalah bahwa jalan di depan rumah dewan sudah diperbaiki dengan kemiringan dua jari setiap satu tombak, dan karena jawaban itu akan terdengar seperti lelucon di ruangan yang berisi enam orang yang kehilangan anak.

Malam itu, di Lumbung Kedua, Evangeline menanyakan hasil sidang, sebagaimana yang selalu ia lakukan, dengan nada orang menanyakan cuaca.

“Oren bertanya apa yang Anda berikan kepada kami.”

“Dan Anda diam.”

“Ya.”

“Bagus,” kata Evangeline. “Jangan pernah membela saya di ruangan itu. Anda akan kehilangan dewan Anda dalam satu musim, dan dewan Anda adalah satu-satunya hal yang membuat empat ratus orang di sini tetap mendengarkan Anda. Kalau Anda harus memilih antara membela saya dan menjaga ruangan itu, jaga ruangan itu. Setiap kali. Tanpa ragu.”

“Saya tidak suka diatur soal dewan saya sendiri.”

“Saya tahu. Anda tetap akan melakukannya, karena saya benar.”

Hari kelima puluh delapan Musim Luruh adalah hari terburuk Liora sepanjang musim itu.

Pagi harinya ia menerima surat dari Nyonya Kalder, dibawa penunggang, berisi satu kalimat yang mengabarkan bahwa dua pemegang wilayah vampir di sebelah tenggara ditemukan mati dengan cara yang itu, di dua tempat yang berjarak sembilan hari perjalanan, dalam selang dua hari.

Siangnya ia menghabiskan empat jam di rumah dewan.

Empat jam itu menghasilkan satu keputusan, dan keputusan itu adalah bahwa dewan akan bersidang lagi dua belas hari kemudian.

Sorenya ia pergi ke lereng Petak Atas, sendirian, dan berdiri di sana sampai matahari habis.

Malamnya ia datang ke Lumbung Kedua, duduk di lantai tanah dengan punggung ke dinding, dan Evangeline mulai berbicara mengenai jendela tinggi yang tirainya tidak cukup tebal.

“Untuk satu malam saja,” kata Liora, “bisakah Anda diam?”

Evangeline tidak diam.

Ia berbicara selama hampir satu jam, tanpa berhenti sekali pun, dan Liora, yang pada mulanya tidak mendengarkan, mendengarkan mulai dari kalimat kelima.

“Di Dunhollow ada seratus dua puluh sembilan bangunan,” katanya. “Delapan puluh enam rumah tinggal, dan dari delapan puluh enam rumah itu, enam puluh satu punya dua pintu dan dua puluh lima punya satu. Yang punya satu pintu semuanya di jalan selatan, karena jalan selatan dibangun belakangan oleh orang yang tidak memikirkannya.”

“Anda—”

“Jangan memotong, saya belum selesai. Sekolah punya tiga pintu dan dua puluh empat anak pada jam sekolah, dan tiga pintunya semua mengarah ke dalam desa, sehingga anak-anak itu tidak punya satu pun jalan keluar yang tidak melewati jalan utama. Itu harus diperbaiki. Saya sudah memilih tempatnya di dinding utara, dan tukang kayu Anda yang bernama Kell bilang itu pekerjaan dua hari.”

“Anda berbicara dengan Kell Maret?”

“Saya berbicara dengan tiga puluh satu orang di desa ini selama dua bulan, Nyonya Haleth, dan dua puluh delapan di antaranya tidak menjawab saya. Kell Maret menjawab, karena Kell Maret lebih mencintai sambungan kayu daripada membenci saya.” Ia melanjutkan tanpa jeda. “Ada empat jalan masuk ke desa ini dan sebelas celah di pagar ternak yang cukup lebar untuk dilewati orang. Sumur ada dua, dan keduanya di tempat terbuka. Lumbung pertama, yang isinya gandum seluruh desa untuk satu musim dingin, berdinding papan, bukan batu, dan berdiri tujuh langkah dari rumah terdekat. Kalau saya ingin menghabiskan tempat ini, saya tidak akan menyentuh satu orang pun. Saya akan membakar lumbung pertama pada malam keempat puluh Musim Kelam dan pulang.”

Liora duduk di lantai tanah itu dan tidak mengatakan apa pun.

“Jarak dari jalan utara ke sekolah dua ratus dua puluh langkah,” kata Evangeline. “Dari lumbung ini ke sekolah dua ratus empat puluh. Dewan Anda menetapkan dua ratus. Saya mengukur keduanya pada hari kedua supaya tidak ada satu orang pun di desa ini yang bisa mengatakan bahwa saya melanggarnya, dan saya berjalan memutar lewat parit setiap kali saya ke jalan barat, dan itu menambah tiga ratus langkah, dan saya melakukannya dua kali sehari selama lima puluh delapan hari.”

Ia berhenti.

“Anda sudah boleh menyuruh saya diam sekarang,” katanya.

Liora tidak menyuruhnya diam.

Ia duduk di lantai tanah Lumbung Kedua Dunhollow, di ujung timur desanya sendiri, dan menyadari bahwa selama lima puluh delapan hari ini seluruh desanya menghitung berapa banyak yang telah diambil orang itu dari mereka, dan bahwa orang tersebut, selama lima puluh delapan hari yang sama, menghitung berapa banyak pintu yang dimiliki anak-anak mereka.
`
  },
  {
    id: 39,
    label: "Chapter 39",
    judul: "Nama yang Kembali Diucapkan",
    waktu: "Hari kedelapan sampai hari kelima puluh satu Musim Kelam, Tahun Perjanjian 110",
    tempat: "Dunhollow, Dataran Morrowyn",
    sudut: "Ash kept by Liora",
    gambar: "dipan",
    sisi: "morrowyn",
    cuaca: "salju",
    musik: "dongeng",
    latar: "angin",
    teks: String.raw`
Demam itu mulai pada hari kedelapan Musim Kelam, di jalan selatan, pada dua rumah yang bersebelahan.

Pada hari kesebelas ada sembilan orang, enam di antaranya anak-anak.

Di Dataran Morrowyn, demam pada awal musim dingin bukan hal aneh. Setiap kaum punya orang yang mengurusnya, dan kaum Haleth punya Maret, perempuan berumur lebih dari lima ratus tahun yang merebus akar dan yang sudah benar sekitar seratus tahun berturut-turut.

Maret bilang itu demam musim.

Maret sudah mengurus demam musim di Dunhollow sejak sebelum Liora lahir, dan Maret belum pernah salah mengenai demam musim, dan Liora menerima keterangan itu seperti ia menerima keterangan Maret selama tujuh puluh satu tahun, yaitu tanpa memeriksanya.

[[tokoh:liora]]

Yang dikerjakan desa itu adalah yang selalu dikerjakannya. Air hangat, kain basah di dahi, jendela ditutup, dan anak-anak yang belum sakit dipindahkan tidur ke rumah saudara di jalan lain.

Pada hari kedua belas, dua dari sembilan orang itu panasnya turun, dan hal itu menguatkan keterangan Maret, dan Liora berhenti memikirkannya sama sekali selama satu hari penuh karena pada hari itu ada dua pagar yang harus diperiksa di petak atas dan satu pertengkaran mengenai batas tanah yang sudah berumur enam puluh tahun.

Ia kemudian memikirkan hari itu berkali-kali, dan yang paling lama ia pikirkan bukan pagar dan bukan pertengkaran itu, melainkan kenyataan bahwa ia menyebutkan angka sembilan orang di Lumbung Kedua pada hari ketiga belas hanya karena ia kehabisan hal lain untuk dikeluhkan malam itu.

Pada hari ketiga belas, Liora berdiri di Lumbung Kedua dan menyebutkan angkanya sambil memikirkan hal lain, seperti orang menyebutkan cuaca.

“Sembilan orang. Enam anak. Maret bilang demam musim.”

Evangeline berhenti di tengah kalimat yang sedang ia ucapkan mengenai tirai jendela.

[[tokoh:evangeline]]

“Berapa lama sampai panasnya turun?”

“Tiga sampai empat hari.”

“Dan yang sembilan ini?”

“Yang pertama sudah lima hari.”

Evangeline berdiri dari dipannya.

“Di jalan mana?”

“Selatan. Dua rumah bersebelahan, lalu menyebar ke empat rumah lagi di jalan yang sama.”

“Satu jalan saja?”

“Sejauh ini.”

“Sumur yang mana yang dipakai jalan selatan?”

Liora membuka mulutnya untuk menjawab, dan tidak menjawab.

“Nyonya Haleth,” kata Evangeline, dengan nada yang pernah ia pakai untuk memerintahkan delapan ratus orang memperlihatkan lengannya, “sumur yang mana.”

“Sumur kedua. Yang di ujung selatan.”

“Bawa saya ke sana sekarang, dan jangan beri tahu siapa pun ke mana kita pergi, karena kalau empat ratus orang berkumpul di sekeliling sumur itu malam ini, saya tidak bisa bekerja.”

Ia bekerja di sumur kedua selama kira-kira dua jam, pada malam hari, dengan lampu yang dipegang Liora.

Ia tidak bisa mencium apa pun dan tidak bisa mencicipi apa pun. Itu yang membuat Liora menonton seluruh dua jam itu tanpa mengatakan sepatah kata pun, karena yang ia tonton adalah seseorang yang memeriksa air dengan cara yang tidak terpikirkan oleh siapa pun yang punya hidung.

Ia menimba. Ia menuangkan airnya ke mangkuk tanah liat putih dan memiringkannya ke cahaya dan melihat apa yang tertinggal di dasarnya. Ia mencelupkan sepotong kain putih dan menjemurnya di atas lampu sampai kering dan memeriksa warnanya. Ia memasukkan air itu ke mulutnya sendiri, menahannya, lalu meludahkannya, dan mengatakan bahwa air itu membuat bagian dalam mulutnya terasa seperti kertas, dan bahwa air yang bersih tidak melakukan itu.

Lalu ia menyuruh Liora mencium tanah di sisi utara sumur itu, bukan airnya.

“Di sini,” kata Liora, setelah empat langkah. “Di bawah. Sesuatu yang mati.”

Ia sudah melewati tanah itu ratusan kali dalam tujuh puluh satu tahun, dan ia tidak pernah sekali pun berjalan di atasnya sambil mencium, karena tidak ada alasan bagi pemegang keputusan untuk mencium tanah di sisi utara sumur desanya sendiri sampai ada yang menyuruhnya.

Mereka menggali pada pagi harinya, berenam dengan empat orang Oren Vance, dan pada kedalaman satu setengah tombak mereka menemukan bangkai seekor sapi muda yang jatuh ke dalam celah batu di tepi parit atas, di titik tempat air parit atas merembes ke arah sumur kedua.

[[tokoh:oren]]

Sapi itu bukan perbuatan siapa pun. Tidak ada racun, tidak ada tangan, tidak ada orang yang berjalan melewati hidung siapa pun. Itu hanya seekor sapi yang jatuh ke celah pada suatu malam Musim Luruh di tempat yang tidak dilihat orang.

Mereka mengangkat bangkai itu keluar dengan tali dan papan selama hampir tiga jam, dan sesudah bangkainya keluar tidak ada satu pun dari keenam orang itu yang berbicara selama beberapa saat.

Celah batunya tidak terlihat dari permukaan karena tertutup rumput, dan air dari celah itu merembes ke sisi utara sumur kedua, dan sumur kedua dipakai oleh dua belas rumah di jalan selatan dan tidak oleh satu rumah pun di jalan lain.

Maret, yang berdiri di tepi galian itu dengan kedua tangan di dalam lengan bajunya, melihat bangkai itu lebih lama daripada siapa pun di sana.

“Saya yang bilang demam musim,” katanya.

“Iya,” kata Liora.

“Saya sudah lima puluh tahun mengatakannya dan selama lima puluh tahun saya selalu benar.”

“Iya.”

Perempuan tua itu mengangguk satu kali dan pulang ke rumahnya, dan sejak hari itu, setiap kali ada yang demam di Dunhollow, hal pertama yang ia tanyakan adalah sumur mana yang dipakai rumah itu, dan ia tidak pernah menyebutkan dari siapa ia belajar menanyakannya.

“Bagaimana Anda tahu harus mencari di sumur?” tanya Oren Vance, di tepi galian, dengan lumpur sampai lutut.

“Karena sembilan orang sakit di satu jalan dan tidak di jalan lain,” kata Evangeline. “Penyakit tidak memilih jalan. Air memilih jalan.”

“Itu tetap tidak menjelaskan bagaimana Anda tahu.”

Evangeline membersihkan tangannya dengan kain.

“Sesudah jamuan itu,” katanya, “saya menghabiskan dua puluh hari di ruang arsip saya sendiri membaca seluruh berkas racun yang pernah disusun Caelrath, dari depan ke belakang, dua kali. Saya mempelajari setiap cara seseorang bisa memasukkan sesuatu ke dalam tubuh orang lain tanpa menyentuh orang itu, karena saya ingin tahu persis apa yang dilakukan kepada sembilan belas orang di meja saya.” Ia menyerahkan kain kotor itu kepada Oren Vance, yang menerimanya tanpa berpikir. “Berkas itu sudah terbakar seluruhnya. Yang tersisa ada di kepala saya. Jangan mengira itu kebaikan, Tuan Vance. Itu sisa.”

Lalu ia berjalan pulang ke lumbung, dan kaum Haleth menimbun celah batu itu dan memindahkan saluran parit atas tujuh langkah ke barat, dan di jalan selatan tidak ada lagi orang sakit sesudah hari kedua puluh dua.

Kecuali satu.

Satu yang tersisa itu bukan kesalahan siapa pun, dan itulah yang membuatnya paling sulit ditanggung oleh orang-orang di jalan selatan.

Anak laki-laki berumur enam tahun di rumah terakhir di jalan selatan, yang sudah delapan hari demam ketika sumurnya ditutup, dan yang pada hari kedua puluh empat masih panas dan sudah berhenti minum.

Namanya Odric Rennet.

Ia berumur enam tahun, dan ia adik Senna Rennet, dan ia satu-satunya anak yang tersisa di rumah terakhir di jalan selatan.

Maret sudah berhenti datang ke rumah itu pada hari kedua puluh dua, karena di Dataran Morrowyn orang yang mengurus demam tahu kapan harus berhenti datang, dan karena berhenti datang adalah cara memberitahukan sesuatu kepada keluarga tanpa mengucapkannya.

Neneknya Ilsa Rennet, yang meludah ke tanah di depan kaki Evangeline Veyra di jalan utara pada hari kedua Musim Luruh, dan yang cucunya yang lain menjadi abu di dalam bajunya sendiri di lereng Petak Atas pada Musim Luruh setahun sebelumnya.

Liora tidak memberi tahu Evangeline.

Ia juga tidak memberi tahu Ilsa Rennet bahwa sumur yang ditutup pada malam itu ditemukan oleh seseorang yang tidak bisa mencium, tidak bisa mencicipi, dan tidak pernah sekali pun melihat anak perempuan yang menjadi abu di lereng Petak Atas.

Itu keputusan yang ia ambil dengan sadar, dan ia mengambilnya karena ia tidak sanggup membayangkan kedua orang itu berada di ruangan yang sama.

Evangeline mengetahuinya pada hari kedua puluh lima dari Kell Maret, tukang kayu, satu-satunya orang di Dunhollow yang masih menjawab kalau diajak bicara.

Ia datang ke rumah terakhir di jalan selatan pada sore hari itu dan berdiri di luar pintu.

Ia tidak masuk. Dewan Dataran Morrowyn melarang vampir itu masuk rumah siapa pun di Dunhollow, dan selama tiga malam berikutnya Evangeline Veyra berdiri di luar pintu rumah Ilsa Rennet, di tanah, di luar, pada Musim Kelam, dan berbicara lewat ambang pintu yang terbuka.

[[gambar:dunhollow-malam]]

“Cucu Anda tidak demam lagi,” katanya pada malam pertama. “Panasnya memang masih ada, tapi yang membunuhnya sekarang bukan panasnya. Dia berhenti minum sejak kemarin. Kalau dia tidak minum sampai besok malam, dia akan mati pada hari ketiga, dan panas itu tidak ada hubungannya lagi dengan apa pun.”

“Dia tidak mau minum,” kata Ilsa Rennet.

“Tentu saja tidak mau. Anak yang begitu tidak akan pernah mau. Anda tidak perlu membuatnya mau, Anda perlu memasukkannya.” Dan ia menjelaskan caranya: air dengan garam dan madu, dalam takaran yang ia sebutkan dua kali supaya tidak salah, satu sendok setiap seperempat jam, sepanjang malam, dengan kepala anak itu dimiringkan ke kiri, bukan ditegakkan, karena anak yang ditegakkan akan tersedak dan orang yang melihat anak tersedak akan berhenti.

“Setiap seperempat jam?”

“Setiap seperempat jam, sampai pagi, lalu seterusnya. Dan Anda tidak boleh tidur, dan Anda tidak boleh menyerahkannya kepada orang lain, karena orang lain akan merasa kasihan dan berhenti pada tengah malam.” Ia berhenti. “Anda tidak akan merasa kasihan. Saya sudah melihat Anda meludah di jalan. Orang yang bisa melakukan itu kepada orang yang tidak bisa membalas adalah orang yang cukup keras kepala untuk tidak tidur selama tiga malam.”

Ilsa Rennet berdiri di ambang pintunya dan tidak mengatakan apa-apa.

“Jam berapa sekarang?” kata Evangeline.

“Lewat lonceng ketujuh.”

“Maka sendok pertama sekarang. Saya akan menghitungkan seperempat jamnya dari sini, karena saya tidak percaya Anda bisa menghitung.”

Ia berdiri di luar pintu itu sampai subuh, tiga malam berturut-turut, dan setiap seperempat jam ia mengatakan satu kata, dan kata itu adalah “sekarang”.

Dan selama tiga malam tersebut ia menghina perempuan itu sembilan kali, dengan tepat, mengenai rumahnya yang berbau, mengenai caranya memegang sendok, mengenai jalan selatan yang dibangun oleh orang yang tidak memikirkannya, dan satu kali mengenai orang yang menyalahkan air sumur kepada siapa pun kecuali kepada dirinya sendiri yang tidak pernah memeriksa parit atas.

Odric Rennet mulai minum sendiri pada pagi hari ketiga.

Panasnya turun pada hari kedua puluh sembilan, dan pada hari ketiga puluh ia sudah duduk di ambang pintu rumah terakhir di jalan selatan sambil memperhatikan orang lewat, seperti anak berumur enam tahun yang baru sembuh selalu duduk di ambang pintu dan memperhatikan orang lewat.

Ia tidak tahu siapa yang berdiri di luar pintu itu selama tiga malam, dan tidak ada seorang pun di rumah itu yang pernah memberitahukannya kepadanya.

Ilsa Rennet tidak berterima kasih kepada siapa pun.

Ia tidak berterima kasih pada pagi ketiga, dan ia tidak berterima kasih pada hari-hari sesudahnya, dan ia tidak menyebutkan kejadian itu kepada seorang pun di Dunhollow selama sisa hidupnya.

Apa yang ia lakukan adalah berhenti berjalan lewat jalan utara.

Ia mulai memakai jalan timur, yang lebih jauh seratus langkah dan yang melewati ujung timur desa, dan ia memakainya setiap hari, dan ia tidak pernah berhenti di depan Lumbung Kedua dan tidak pernah menoleh ke arahnya.

Liora memperhatikan hal itu pada minggu kedua dan tidak mengerti artinya selama hampir sebulan.

Yang membuatnya mengerti adalah Oren Vance, yang menyebutkannya tanpa sengaja di rumah dewan sambil membicarakan hal lain.

“Ilsa lewat jalan timur sekarang,” katanya. “Setiap pagi. Dia berjalan lewat sana supaya orang melihat bahwa dia berjalan lewat sana.”

“Mengapa?”

Oren Vance memandangnya dengan wajah orang yang heran bahwa hal sejelas itu perlu ditanyakan.

“Karena tiga anak membakar jerami di dinding timur pada Musim Luruh, Pemegang Keputusan, dan karena sekarang ada satu orang di desa ini yang berjalan melewati dinding tersebut setiap pagi, dan karena anak siapa pun yang berpikir untuk mengulanginya sekarang harus memperhitungkan kemungkinan bahwa Ilsa Rennet akan melihatnya.”

Ia menutup daftarnya.

“Saya masih menentang kehadirannya,” katanya. “Saya hanya memberitahukan apa yang sedang terjadi di desa saya sendiri.”

Tetapi pada hari ketiga puluh satu Musim Kelam, ketika Evangeline keluar dari lumbung pada sore hari dan kembali pada malamnya, dinding timur Lumbung Kedua yang hangus setinggi satu tombak sudah diganti dengan papan baru, dipasang rapi, dengan sambungan yang hanya bisa dibuat oleh satu orang di desa itu, dan di Dunhollow tidak ada satu pun orang yang mengaku membayar Kell Maret untuk pekerjaan itu.

Musim Kelam di Dataran Morrowyn lebih buruk daripada di Vaernholm.

Itu hal yang pernah Liora katakan kepada dirinya sendiri seratus enam tahun sebelumnya, di kamar tanpa jendela di lantai empat, sebagai alasan untuk tidak membuang sehelai kain tebal.

Pada hari keempat puluh sembilan Musim Kelam, angin berubah arah dan suhu turun dalam satu malam, dan Lumbung Kedua, yang berlantai tanah, berjendela tinggi tanpa daun jendela, dan tidak berperapian karena lumbung yang berisi jerami tidak pernah dibangun dengan perapian, menjadi tempat yang tidak bisa ditinggali oleh apa pun yang pernah hidup.

Evangeline tidak meminta apa pun pada malam itu.

Ia mengeluhkan anginnya, dengan tepat, selama kira-kira seperempat jam. Keluhannya mengenai arah angin itu dan bukan mengenai dinginnya. Liora duduk di lantai tanah itu, mendengarkan seluruhnya, dan mengerti persis apa yang sedang tidak dikatakan kepadanya.

Vampir tidak mati karena dingin. Itu benar, dan Evangeline menyebutkannya dua kali malam itu tanpa diminta, yang merupakan satu-satunya kali Liora pernah mendengarnya menyebutkan dua kali satu hal yang benar.

Liora pulang ke rumahnya sendiri di seberang desa pada malam itu, dan berdiri di ruang depannya sendiri selama beberapa saat, dan tidak menyalakan lampu.

Lalu ia membuka peti di sudut ruangan.

Di dalam peti itu ada abu Sabine Ostred di dalam guci tanah liat, surat Oren Vance, dua utas tali kulit bersimpul, dan sehelai selimut wol kasar yang ditenun rapat dengan cara yang sudah tidak dipakai orang sekarang, dengan pinggiran yang sudah dijahit ulang lima kali dengan benang yang tidak pernah betul-betul cocok, dan dengan bagian di tengah yang menipis sampai hampir tembus pandang.

Ia belum pernah memakainya sekali pun selama seratus enam tahun.

Ia membawanya ke Lumbung Kedua dan meletakkannya di dipan yang terlalu pendek enam jari itu, dan tidak mengatakan apa-apa, dan berbalik untuk pergi.

Ia sampai di pintu ketika suara di belakangnya berbicara.

“Baunya kandang.”

Liora berhenti.

“Jangan berterima kasih,” kata Evangeline Veyra, “saya tidak mencucinya.”

Di luar, angin Musim Kelam Dataran Morrowyn membentur dinding timur Lumbung Kedua yang papannya masih baru.

Liora berdiri di pintu itu dengan punggung menghadap ke dalam ruangan dan tidak berbalik, karena kalau ia berbalik ia tidak akan sanggup mengatakan apa pun sama sekali.

“Itu memang bau kandang, Eva,” katanya.

Lalu tidak ada yang berbicara.

Tidak ada yang berbicara selama mungkin setengah menit, yang di dalam sebuah lumbung berlantai tanah pada malam Musim Kelam merupakan waktu yang sangat lama, dan Liora mendengar seluruh setengah menit itu, karena ia mendengar segalanya, dan yang ia dengar adalah seseorang di belakangnya yang sedang mengatur napasnya sendiri dengan hitungan yang jelas sudah dilatih selama seratus tahun.

Ia tidak berbalik.

Ia membuka pintu lumbung itu dan keluar ke dalam angin dan menutupnya kembali dari luar, dan ia berdiri di tanah beku di luar pintu itu cukup lama sebelum berjalan pulang.

Dan dari tanah beku di luar pintu itu, ia mendengar bunyi wol kasar ditarik di atas dipan kayu, satu kali, pelan, sampai ke dagu.

Sesudah itu tidak ada bunyi apa pun lagi dari dalam lumbung itu sampai pagi.
`
  },
  {
    id: 40,
    label: "Chapter 40",
    judul: "Harga yang Tidak Ia Katakan",
    waktu: "Hari kelima puluh dua Musim Kelam, Tahun Perjanjian 110, sampai hari kesembilan belas Musim Tunas, Tahun Perjanjian 111",
    tempat: "Lumbung Kedua, Dunhollow",
    sudut: "Ash kept by Evangeline",
    gambar: "garam",
    sisi: "morrowyn",
    cuaca: "salju",
    musik: "duka",
    latar: "angin",
    teks: String.raw`
Kabar itu datang pada hari kelima puluh dua Musim Kelam, tiga hari sesudah malam ketika seseorang memanggilnya dengan nama yang sudah seratus tahun tidak dipakai siapa pun di dunia ini.

Evangeline membaca surat itu dua kali, lalu melipatnya, lalu duduk di dipan yang terlalu pendek enam jari dan tidak bangun selama kira-kira satu jam.

[[tokoh:evangeline]]

Dua pemegang wilayah lagi. Dua yang pertama, pada Musim Luruh, mati di sebelah tenggara, dan dua yang ini di arah yang sama, tetapi lebih dekat, bergerak dari tenggara ke barat laut.

Ia mengambil arang dan menggambar di lantai tanah lumbung itu.

Ia menggambar setiap tempat kematian yang ia ketahui sejak gedung itu jatuh, dengan tanggalnya, dan ia menggambarnya menurut jarak sebenarnya dan bukan menurut ingatannya, karena orang yang menggambar menurut ingatannya akan menggambar apa yang sudah ia simpulkan.

Lalu ia duduk di lantai dan memandangi gambar itu.

Garisnya tidak lurus. Garis itu melengkung, dan lengkungannya memutar, dan setiap kali Evangeline menghubungkan titik-titik tersebut menurut tanggalnya, lengkungan itu kembali ke satu tempat yang sama di tengah, sebagaimana tali yang digulung ke arah dalam.

Tempat di tengah itu adalah Dunhollow.

Ia duduk di lantai tanah itu sampai lampunya habis.

Sesudah itu ia mengerjakan hal yang sudah ia tunda selama lima bulan, yaitu menyusun apa yang sebenarnya dilakukan orang itu.

Ia menyusunnya dengan cara yang diajarkan kepadanya oleh ayahnya sendiri, yaitu dengan tidak memulai dari niat orangnya.

Fakta pertama. Tidak pernah ada setetes pun darah di dalam lingkaran.

Fakta kedua. Di meja Halvard Kesh ada setengah cangkir darah yang bukan milik Halvard Kesh, menetes di tiga tempat, dengan jarak yang mengatakan bahwa yang meneteskannya sedang bergerak.

Fakta ketiga. Tangan kiri Halvard Kesh utuh sampai pergelangan, lalu berhenti, sebagaimana warna berhenti pada tepi kain yang dicelup setengah. Begitu juga tangan Casimir Dren seratus lima tahun sebelumnya.

Fakta keempat. Pekerjaannya memerlukan waktu, dan kalau diganggu, hasilnya tidak selesai.

Fakta kelima. Peti abu Casimir Dren diberi tanggal sembilan hari sebelum orangnya hilang.

Fakta keenam, yang selama lima bulan ia simpan tanpa mau meletakkannya di sebelah kelima fakta yang lain, karena fakta keenam itu bukan mengenai mayat melainkan mengenai seorang anak berumur delapan tahun yang ibunya mati karena seorang tamu wilayah mengambil terlalu banyak dalam satu malam.

Evangeline meletakkan keenamnya berdampingan di lantai tanah Lumbung Kedua Dunhollow dan mendapat satu kesimpulan, dan kesimpulan itu membuatnya tertawa satu kali, pendek, tanpa suara, di ruangan kosong.

Seratus tahun ia menyangka ada alat.

Ia menyangkanya karena ia sendiri yang menyuruh orang mencari alat itu, setiap tahun, selama seratus tahun, dengan anggaran yang disusun dan diperiksa dan disalin dua kali oleh satu orang yang sama.

Seluruh Caelrath menyangka ada alat. Dewan mencari racun, mencari api, mencari pisau, mencari ilmu dari seberang laut. Mereka menghukum mati Maelis Corr dan seorang bangsawan berumur empat ratus tujuh belas tahun karena keduanya dianggap memiliki alat itu.

Tidak pernah ada alat.

Orang itu mengambilnya. Itu saja. Ia mengambil semuanya, sampai habis, termasuk yang terakhir, dan yang tertinggal sesudah seseorang diambil sampai ke tetes terakhirnya adalah abu di dalam pakaiannya sendiri. Baunya hilang karena baunya ikut diambil. Lingkarannya pucat karena yang di dalam lingkaran itu ikut diambil. Tangan Halvard Kesh berhenti di pergelangan karena pekerjaannya terganggu, dan setengah cangkir darah di atas meja itu tertumpah karena untuk pertama kalinya dalam lima puluh tiga kali ada yang membuatnya terburu-buru.

Ia menguji kesimpulan itu dengan satu-satunya cara yang masih tersisa baginya sesudah ruang arsipnya habis terbakar, yaitu dengan mengingat.

Empat puluh enam kematian yang pernah ia periksa sendiri. Ia menjalaninya satu per satu di dalam kepalanya, di lantai tanah lumbung itu, selama tiga malam, dan ia mencari satu saja yang membantah kesimpulan itu.

Tuan Bercel Thorne, yang mati di meja jamuan pada Musim Luruh bersama Nyonya Serine Ovain. Pintu selatan aula itu terbuka sesudah keduanya mati, dan Lucan Ferrant masuk dengan berkas di tangannya, dan malam itu tidak ada yang bertanya di mana ia berdiri sepuluh detik sebelumnya. Abu keduanya Evangeline timbang sendiri. Delapan kati empat ons dan tujuh kati satu ons, dari dua orang yang berat badannya semasa hidup berbeda tiga puluh kati.

Abu orang yang mati dengan cara lain masih berbau, dan beratnya mengikuti orangnya.

Abu orang yang mati di dalam lingkaran pucat tidak berbau apa-apa, dan beratnya hampir sama untuk siapa pun, karena yang membuatnya berbeda sudah diambil lebih dulu.

Ia tidak pernah sekali pun, dalam seratus tahun, meletakkan kedua kenyataan itu berdampingan, karena di gedung tersebut keduanya dicatat dalam dua jenis berkas yang berbeda, oleh satu tangan yang sama.

Ia menemukan bahwa tidak ada satu pun yang membantah.

Lalu ia melakukan hal yang paling tidak ingin ia lakukan dari seluruh pekerjaan itu, yaitu mengingat sebuah dongeng yang pernah ia ceritakan kepada seorang anak werewolf berumur tiga belas tahun di kamarnya sendiri, mengenai darah yang disimpan dan yang dipegang oleh orang yang tidak mau melepaskan.

Ia menceritakannya waktu itu karena dongeng tersebut menakutkan dan karena anak itu tidak bisa tidur.

Ia mengerti, di lantai tanah Lumbung Kedua Dunhollow, bahwa dongeng seperti itu tidak disusun dari kekosongan, dan bahwa di dalam kaumnya darah memang mengerjakan sesuatu, dan bahwa ada satu orang yang sudah seratus tahun mengerjakan kebalikannya dengan sangat tekun.

Ia bukan vampir.

Ia juga bukan manusia.

Ia adalah sesuatu yang lahir di gedung itu dari seorang pelayan manusia yang tidak dicatat sebagai warga, pada suatu tahun yang tidak dicatat siapa pun, dan selama lebih dari seratus tahun tidak ada satu orang pun di seluruh Caelrath yang pernah bertanya siapa ayahnya, termasuk putri mahkota yang menghitung jumlah langkah kaki setiap orang di gedung itu.

Evangeline duduk di lantai tanah itu dan mengerti, dengan ketepatan yang tidak memberinya kelegaan sedikit pun, bahwa dirinya sendiri adalah salah satu alasan mengapa hal ini ada.

Sesudah itu ia bekerja selama enam belas hari.

Yang ia kerjakan adalah mencari cara membunuh sesuatu yang tidak bisa dilawan dengan kecepatan, tidak bisa dilacak dengan penciuman, dan tidak bisa dikepung, karena ia bisa berjalan melewati empat ratus werewolf di dalam potongan udara yang tidak berbau.

Ia sampai pada jawabannya pada hari kesebelas, dan menghabiskan lima hari berikutnya untuk mencari jawaban yang lain, dan tidak menemukan satu pun.

Jawabannya ada di berkas racun Caelrath yang sudah terbakar seluruhnya dan yang masih ada di dalam kepalanya.

Ada tujuh belas bahan di dunia ini yang mematikan bagi kaumnya. Lima belas di antaranya membunuh dengan cepat dan karenanya tidak berguna, karena yang mati akan mati sebelum diambil. Satu di antaranya tidak bisa dibuat di luar gedung yang sudah tidak ada.

Dan satu, yang disebut di berkas sebagai garam kelabu, dibuat dari tiga bahan yang ada di setiap desa yang punya pandai besi dan perebus akar, dan bekerja dengan cara yang berbeda dari keenam belas yang lain.

Garam kelabu tidak membunuh dengan menyerang. Garam kelabu menumpuk. Dalam takaran kecil ia tidak melakukan apa-apa selama berhari-hari, lalu menumpuk di dalam tubuh, di dalam darah, di setiap bagian yang mengalir, dan bertahan di sana. Yang meminumnya dalam takaran kecil selama enam minggu akan mati pada minggu ketujuh.

Dan siapa pun yang mengambil tubuh itu sampai habis, termasuk tetes terakhirnya, akan mengambil seluruh tumpukan enam minggu itu dalam satu kali.

Evangeline membaca kembali seluruh perhitungan itu di dalam kepalanya empat kali, pada empat malam yang berbeda, mencari kesalahannya.

Tidak ada kesalahannya.

Syaratnya ada tiga, dan ketiganya jelas.

Pertama, orang itu harus mengambilnya sampai habis, bukan membunuhnya dengan cara lain, sehingga ia harus menjadi orang yang paling diinginkan orang tersebut di seluruh dunia, dan ia memang orang itu, karena orang tersebut sendiri yang mengatakan bahwa ia nama terakhir di daftarnya.

Kedua, garam kelabu itu harus sudah menumpuk penuh pada saat orang itu tiba, yang berarti ia harus mulai meminumnya sekarang, dan yang berarti bahwa pada hari orang itu tiba, ia akan sudah sekarat dengan atau tanpa kedatangannya.

Ketiga, tidak boleh ada satu orang pun yang tahu, karena satu-satunya cara rencana ini gagal adalah apabila ada seseorang yang cukup keras kepala untuk berdiri di antara dirinya dan orang itu, dan ia tinggal satu desa dengan seseorang yang pernah berdiri di antara dirinya dan sebuah gerbang, dan sebuah pintu ruang arsip, dan sebuah lubang di lantai ruang kain.

[[gambar:lumbung-luar]]

Ia mulai meminumnya pada hari keenam puluh sembilan Musim Kelam.

Takarannya satu ujung sendok kecil setiap pagi, dilarutkan ke dalam kendi darah kambing yang rasanya seperti tanah, sehingga tidak ada perubahan rasa yang bisa ia bedakan dari rasa yang sudah ia keluhkan setiap hari selama lima bulan.

Itu bagian dari perhitungannya juga. Ia sudah mengeluhkan kendi tersebut setiap hari sejak hari kelima Musim Luruh, dan karena itu tidak ada satu orang pun di Dunhollow yang akan curiga apabila ia mengeluhkannya lagi.

Pada minggu pertama tidak terjadi apa-apa.

Pada minggu kedua ia menyadari bahwa dirinya menghitung anak tangga rumah dewan ketika berjalan melewatinya, yang merupakan kebiasaan yang ia pakai sejak umur delapan tahun untuk memastikan bahwa kepalanya masih bekerja sebagaimana mestinya, dan ia berhenti menghitungnya dengan sengaja pada hari itu juga, karena orang yang memeriksa dirinya sendiri setiap hari akan terlihat seperti orang yang sedang menunggu sesuatu.

Pada minggu ketiga, luka di punggungnya yang sejak Vaernholm tidak pernah ia perlihatkan kepada siapa pun berhenti membaik, lalu mulai mundur.

Ia memeriksanya sendiri di lumbung itu dengan dua lampu dan sepotong kaca jendela yang dipinjamnya dari Kell Maret, dan sesudah memeriksanya ia duduk di dipan yang terlalu pendek enam jari dan menghitung sisa harinya, dan sisanya masih tiga puluh dua hari.

Ia tidak mengurangi takarannya.

Ia meminta tiga hal kepada Kell Maret, yang tidak bertanya untuk apa, karena Kell Maret tidak pernah bertanya untuk apa mengenai apa pun yang bisa dikerjakan dengan tangan.

Ia meminta satu hal kepada perempuan tua bernama Maret yang merebus akar, dengan mengatakan bahwa itu untuk tinta, dan perempuan itu memberikannya sambil mengatakan bahwa tinta dari akar itu akan memudar dalam sepuluh tahun, dan Evangeline menjawab bahwa sepuluh tahun sudah lebih dari cukup.

Dan ia meminta kertas serta tinta kepada Liora Haleth.

[[tokoh:liora]]

“Untuk apa?”

“Untuk lima surat kepada lima pemegang wilayah, yang isinya perintah supaya mereka berpencar lebih jauh lagi dan berhenti menulis kepada saya.”

Itu kalimat yang disusun dengan baik, karena kalimat itu benar.

Ia memang menulis kelima surat itu, dan mengirimkannya, dan isinya memang itu. Ia hanya tidak menyebutkan bahwa ia juga menulis surat keenam, yang ia simpan di bawah papan ketiga dari pintu di lantai tanah Lumbung Kedua, dan yang di bagian atasnya tertulis satu baris saja.

[[kertas:lipatan evangeline]]

*Untuk dibaca sesudahnya.*

[[/kertas]]

Surat keenam itu ia tulis dalam dua malam, dan ia merobek yang pertama.

Yang pertama ia robek karena isinya penjelasan, dan ia sudah hidup seratus tujuh belas tahun dengan satu keyakinan yang tidak pernah goyah sekali pun, yaitu bahwa penjelasan adalah hal yang diberikan orang kepada dirinya sendiri dan bukan kepada orang lain.

Yang kedua ia simpan.

Isinya tidak menyebutkan jalan utara, tidak menyebutkan Lucan Ferrant, dan tidak menyebutkan satu pun alasan.

Isinya adalah daftar.

Dua pertiga darinya adalah takaran, lama pemakaian, bahan, tempat membeli, dan harga yang pantas untuk tiap bahan. Sepertiga sisanya adalah hal-hal yang harus dikerjakan orang lain sesudahnya. Tempat sembilan peti tembaga dan dua puluh satu guci tanah liat harus dikirim, dengan nama wilayah dan nama orang yang harus menerimanya. Cara menyimpan abu, dan mengapa botol tanah liat lebih baik daripada botol kaca. Letak pintu keempat di dinding utara sekolah Dunhollow dan alasan mengapa pintu itu harus tetap tidak terkunci. Pagar petak atas, yang tidak rusak, dan sumurnya, yang harus diperiksa setiap musim.

Dan pada baris terakhir, satu kalimat yang bukan bagian dari daftar mana pun.

Ia meletakkannya di bawah papan lantai ketiga dari pintu, menimbunnya kembali dengan tanah, dan tidak pernah menyebutkannya kepada siapa pun.

Musim Tunas datang terlambat di Dataran Morrowyn, dan ketika akhirnya datang, Evangeline sudah berada di minggu keempat.

Minggu keempat terasa seperti kedinginan yang tidak berhubungan dengan udara. Pada minggu kelima, tangan kanannya mulai gemetar pada sore hari, dan ia mengatasinya dengan tidak mengangkat apa pun dengan tangan kanan di depan orang lain. Pada minggu keenam, ia berhenti bisa menghitung langkah kaki orang di luar lumbung, dan kehilangan itu membuatnya lebih takut daripada seluruh sisa perhitungannya.

Selama enam minggu itu ia mengeluh setiap hari.

Ia mengeluhkan darah kambing, yang seperti minum tanah. Ia mengeluhkan dipan yang terlalu pendek enam jari. Ia mengeluhkan anak-anak yang berteriak pada jam ketujuh pagi, dan matahari yang masuk lewat jendela tinggi, dan jalan yang berdebu, dan bau selimut wol kasar dari gudang lantai dasar Istana Vaernholm.

Ia mengeluh setiap hari dengan sengaja, dan ia mengeluh dengan takaran yang persis sama dengan takaran enam bulan sebelumnya, karena ia sudah menghitung bahwa satu-satunya hal yang akan membuat seseorang di seberang desa itu curiga adalah apabila ia berhenti.

Kabar mengenai desa Weltham sampai pada hari ketujuh belas Musim Tunas.

[[lokasi:weltham]]

Desa Weltham adalah desa werewolf kaum Teyr, sembilan hari perjalanan ke arah timur, dan yang mati di sana ada sebelas orang, dalam tiga malam, di dalam pakaian mereka sendiri, dengan lingkaran pucat di tanah selebar dua lengan dan dengan bau yang berhenti pada tepi yang lurus.

Pada hari kedelapan belas Musim Tunas, Liora Haleth berdiri di Lumbung Kedua dan membacakan kabar itu dengan suara yang ia jaga tetap rata, dan sesudah selesai, ia mengatakan satu kalimat.

“Dia bergerak ke arah kita.”

“Ya.”

“Sembilan hari.”

“Delapan,” kata Evangeline. “Jalan dari Weltham ke sini lebih pendek daripada jalan dari sini ke Weltham, karena parit atas.”

Liora duduk di lantai tanah dengan punggung ke dinding, di tempat yang sudah menjadi tempatnya selama tujuh bulan.

Mereka membicarakan hal-hal yang perlu selama satu jam. Pengungsian anak-anak ke lereng barat. Pintu keempat di dinding utara sekolah, yang sudah dipasang Kell Maret pada Musim Kelam. Lumbung pertama, yang berdinding papan dan berisi gandum seluruh desa, yang isinya sudah dipindahkan ke tiga tempat berbeda atas usul yang tidak diakui siapa pun sebagai usul vampir.

Lalu Liora pergi ke rumah dewan, dan Evangeline tinggal sendirian, dan hari itu adalah hari keempat puluh satu dari enam minggunya.

Malam terakhir yang terasa biasa adalah malam hari kesembilan belas Musim Tunas.

Liora datang membawa kendi, duduk di lantai, dan mengeluhkan dewannya. Evangeline mengeluhkan kendinya. Keduanya bertengkar selama seperempat jam mengenai apakah tirai jendela tinggi itu perlu diganti kain yang lebih tebal, dan pertengkaran itu tidak diselesaikan oleh siapa pun.

Menjelang pergi, Evangeline menanyakan satu hal.

“Kaum Anda,” katanya. “Kalau yang mati bukan orang kaum Anda. Misalnya orang yang mati di tanah Anda tetapi bukan dari kaum mana pun di Dataran Morrowyn.”

“Apa maksud Anda?”

“Apa yang kalian lakukan dengan abunya?”

Liora memikirkannya sebentar, dan menjawab seperti orang yang menjawab pertanyaan mengenai tata cara.

“Kami tidak mengubur abu orang luar di tanah kami,” katanya. “Kami tidak berhak. Abu orang luar disimpan sampai ada yang datang mengambilnya.”

“Disimpan oleh siapa?”

“Oleh pemegang keputusan.”

“Sampai kapan?”

“Sampai ada yang datang mengambilnya,” kata Liora. “Kalau tidak ada yang datang, ya sampai kapan pun.”

Evangeline mengangguk satu kali dan tidak mengatakan apa pun lagi mengenai hal itu.

Sesudah pintu itu tertutup dan langkah di luar menjauh, ia duduk di dipan yang terlalu pendek enam jari, di bawah selimut wol kasar yang baunya kandang, dan menyelesaikan hitungannya untuk malam itu.

Ia menyelesaikannya dengan arang, di lantai tanah, dengan dua angka.

Empat puluh dua hari sudah diminum.

Tujuh hari sampai orang itu tiba dari Weltham.

Dan hari ketujuh dari minggu ketujuh, yaitu hari ketika garam kelabu selesai mengerjakan bagiannya sendiri tanpa memerlukan bantuan siapa pun, jatuh pada hari yang sama.
`
  },
  {
    id: 41,
    label: "Chapter 41",
    judul: "Kalimat yang Sama",
    waktu: "Senja sampai pagi hari kedua puluh enam Musim Tunas, Tahun Perjanjian 111",
    tempat: "jalan utara dan ujung timur Dunhollow, Dataran Morrowyn",
    sudut: "Ash kept by Liora",
    gambar: "jalan-utara",
    sisi: "abu",
    cuaca: "abu",
    musik: "perang",
    latar: "angin",
    teks: String.raw`
Anak-anak sudah di lereng barat sejak dua hari sebelumnya, tujuh puluh sembilan orang, dengan dua belas perempuan dan empat laki-laki tua yang menjaga mereka.

Yang tinggal di Dunhollow ada delapan puluh satu orang, semuanya atas kemauan sendiri, karena Liora Haleth sudah berhenti memerintahkan siapa pun untuk urusan yang berhubungan dengan orang itu sejak hari ia berdiri di lereng Petak Atas pada Musim Terang.

[[tokoh:liora]]

Mereka menunggu selama tujuh hari.

Tujuh hari itu dikerjakan sebagaimana kaum Haleth mengerjakan segala sesuatu, yaitu dengan membagi giliran.

Dua puluh orang menjaga jalan utara, dua puluh menjaga jalan timur, dua puluh menjaga parit atas, dan dua puluh satu tidur. Giliran bertukar pada lonceng ketiga dan lonceng ketujuh. Ilsa Rennet memasak untuk kedelapan puluh satu orang itu dua kali sehari di dapur rumah dewan, dan tidak satu pun dari kedelapan puluh satu orang itu mengeluh mengenai masakannya, yang menurut Liora adalah satu-satunya hal yang paling aneh dari seluruh tujuh hari itu.

Evangeline keluar dari Lumbung Kedua satu kali setiap hari, pada senja, dan berjalan ke tiga titik jaga, dan memeriksa penempatan orangnya, dan mengubahnya tiga kali selama tujuh hari.

[[tokoh:evangeline]]

Pada hari kelima ia memindahkan empat orang dari parit atas ke tikungan jalan utara.

“Mengapa tikungan?” tanya Oren Vance.

[[tokoh:oren]]

“Karena jalan utara lurus selama empat ratus langkah lalu menikung sekali, dan orang yang berjalan kaki tanpa senjata akan memilih jalan yang bisa ia lihat ujungnya.”

“Dia bisa masuk lewat parit atas.”

“Dia bisa,” kata Evangeline. “Dia tidak akan. Dia sudah seratus tahun masuk lewat pintu pelayan, dan sekarang dia tidak perlu lagi, dan orang yang seumur hidupnya masuk lewat pintu belakang akan masuk lewat pintu depan pada satu kali terakhir.”

Ia benar mengenai hal itu, seperti ia benar mengenai hampir segala hal yang bisa dihitung, dan Liora memikirkan kebenaran itu berkali-kali pada tahun-tahun sesudahnya, karena pada hari kelima itu Evangeline sudah berada di minggu keenam dan sudah mengetahui persis bagaimana malam itu akan berakhir, dan ia tetap menghabiskan senja hari itu memindahkan empat orang ke tempat yang lebih aman.

Pada senja hari ketujuh, Liora sedang berdiri di jalan utara, kira-kira empat ratus langkah dari rumah pertama, ketika dunia berhenti berbau.

Ia sudah empat kali berdiri di tepi batas semacam itu, dan kelima kalinya merupakan satu-satunya kali ketika ia sudah menunggunya selama tujuh hari dan tetap tidak siap.

Batas itu melintang di jalan tanah tersebut, setajam tepi penggaris, dan di baliknya ada seseorang yang berjalan kaki dengan tenang, sendirian, tanpa senjata, berpakaian rapi tanpa lambang, sebagaimana ia selalu berpakaian.

“Nyonya Haleth,” kata Lucan Ferrant. “Saya ingin Anda tahu bahwa saya tidak datang untuk kaum Anda.”

[[tokoh:lucan]]

“Saya tahu.”

“Dan bahwa saya tetap akan mengambil siapa pun yang berdiri di antara saya dan dia, dan bahwa itu bukan ancaman melainkan keterangan.”

“Saya tahu itu juga.”

Delapan puluh satu orang menyerangnya pada senja itu.

Liora menuliskannya bertahun-tahun kemudian, satu kali saja, untuk arsip kaumnya sendiri, dalam enam baris, karena enam baris adalah panjang maksimum yang sanggup ia tulis mengenai hal tersebut.

Mereka tidak bisa menciumnya. Di dalam potongan udara yang ia bawa bersamanya, penciuman tidak berarti apa-apa, dan werewolf yang kehilangan penciumannya di dalam gelap adalah orang yang bertarung dengan mata.

Ia tidak melawan dengan kekuatan. Ia melangkah mundur, dan memutar, dan membiarkan mereka melewatinya, dan setiap kali ada yang terlalu dekat, ia memegangnya.

Memegang saja. Itu yang membuat tiga orang di jalan utara malam itu berhenti bertarung dan mulai berteriak, karena mereka melihat apa yang terjadi pada orang yang dipegang.

Bern Haleth, dua puluh dua tahun, yang bungsu dari sembilan bersaudara.

Dan Hanne Dunn, ibu Davin, yang kehilangan anaknya dan kedua sepupunya di Vaernholm pada musim panas sebelumnya, dan yang tetap mengerjakan giliran parit atasnya setiap pekan selama tujuh bulan sesudahnya, dan yang pada malam itu berdiri di giliran jalan utara karena ia sendiri yang memintanya.

Dan Oren Vance, yang berdiri di depan tiga orang yang lebih muda di tikungan jalan dan tidak mundur, dan yang pekerjaannya sepanjang tujuh puluh tahun adalah tidak mundur dari apa pun.

Lucan Ferrant memegang bahunya selama kira-kira lima hitungan, lalu melepaskannya, karena Liora menghantamnya dari samping dengan seluruh berat tubuhnya dalam wujud yang sudah tidak ia pakai sejak Celah Batu Kembar.

Oren Vance jatuh di jalan itu dengan lengan kiri yang berhenti di siku, seperti warna yang berhenti pada tepi kain yang dicelup setengah, dan ia masih hidup, dan dua orang menyeretnya ke parit.

Liora merobek sesuatu di punggung Lucan Ferrant pada malam itu.

Ia tahu karena ia merasakannya, dan karena sesudah itu ada bau darah di jalan tanah tersebut, satu-satunya bau di dalam seluruh potongan udara yang mati itu, dan baunya bukan bau vampir dan bukan bau manusia.

Lalu sesuatu memegang kaki belakangnya, dan Liora Haleth tidak pernah bisa menjelaskan kepada siapa pun apa yang terasa ketika sebagian dari dirinya diambil.

Yang bisa ia jelaskan hanya akibatnya. Kaki kanan belakangnya berhenti di atas lutut selama tiga hitungan, dan ketika ia kembali ke wujudnya sendiri di tanah jalan utara itu, kaki kanannya berhenti di pertengahan betis, dan tidak pernah tumbuh lagi seumur hidupnya.

Ia tidak pingsan. Hal itulah yang paling tidak ia maafkan dari dirinya sendiri selama puluhan tahun sesudahnya, karena orang yang pingsan tidak melihat apa pun.

Evangeline Veyra keluar dari Lumbung Kedua pada jam kedua malam itu.

Ia berjalan di jalan utara Dunhollow dengan dua tangan kosong, dan ia berjalan pelan, dan baru sesudah segalanya Liora mengerti bahwa ia berjalan pelan bukan karena memilih berjalan pelan.

Ia berhenti di sebelah Liora, melihat ke bawah satu kali, ke kaki yang berhenti di pertengahan betis.

Lalu ia melihat ke depan.

“Sudah selesai menghitung?” katanya kepada Lucan Ferrant.

“Delapan puluh satu orang,” kata Lucan Ferrant, dari dua puluh langkah di depan, dengan darahnya sendiri di punggungnya. “Dua. Saya pikir akan lebih banyak.”

“Mereka lebih baik daripada orang saya.”

“Ya,” katanya. “Itu yang selalu salah dengan perhitungan Tuan Putri.”

Evangeline berlutut di tanah di sebelah Liora.

Ia melakukannya dengan punggung tetap lurus, sehingga dari jauh tidak kelihatan bahwa ia berlutut, dan ia mengambil tangan kanan Liora dan membukanya dengan dua jari, telapak menghadap ke atas, sebagaimana orang membuka tangan anak kecil untuk meletakkan sesuatu di dalamnya.

Lalu ia menggigit pergelangan tangannya sendiri.

“Jangan,” kata Liora.

Darah itu jatuh ke telapak tangan Liora Haleth pada jam kedua malam hari kedua puluh enam Musim Tunas, Tahun Perjanjian 111, dan tidak banyak, mungkin dua puluh tetes, mungkin kurang.

“Dengarkan saya sekali ini saja,” kata Evangeline, pelan, hanya untuk mereka berdua. “Jangan dicuci.”

“Eva—”

Dan di situlah ia berdiri, dan menarik napas yang sebenarnya tidak ia perlukan, dan mengerjakan satu-satunya hal yang pernah ia kerjakan dengan benar dalam seluruh hidupnya ketika ia ingin seseorang selamat.

Ia berbicara dengan suara yang sampai ke seluruh jalan itu, yang sudah seratus tahun ia latih untuk sampai ke seluruh aula.

“Pergi, anjing. Jangan menoleh, dan jangan pernah kembali.”

Delapan puluh satu orang di jalan utara Dunhollow mendengarnya. Sebagian dari mereka sudah mendengar kalimat tersebut sebelumnya, dari mulut perempuan di tanah itu sendiri, pada malam-malam ketika ia mabuk atau marah atau terlalu lelah untuk menyimpannya, selama seratus tahun.

Liora tidak bergerak.

“Anda dengar saya?” kata Evangeline, lebih keras. “Bawa kaum Anda dan pergi. Anda sudah tidak berguna di jalan ini. Anda tidak berguna di gedung saya, Anda tidak berguna di Celah Batu Kembar, dan Anda tidak berguna sekarang. Anda hanya bisa mengubur orang. Pergi kubur orang Anda.”

“Tidak.”

“Kau selalu bodoh soal itu.”

Dan Liora Haleth, yang berbaring di tanah jalan utara desanya sendiri dengan kaki kanan yang berhenti di pertengahan betis dan dengan dua puluh tetes darah di telapak tangan kanannya yang ia kepalkan, mengerti seluruhnya pada saat itu juga, bukan pelan-pelan, bukan sesudahnya, melainkan pada saat itu juga, dan yang paling ia ingat dari seluruh malam tersebut adalah bahwa pengertian itu tidak terasa seperti kelegaan sama sekali.

Seratus tahun. Satu jam. Satu kalimat yang disusun dua hari sebelumnya, dengan baik, oleh anak berumur tujuh belas tahun, dan yang harus ia pakai dalam waktu kurang dari satu jam.

Dan sekarang kalimat yang sama, dari mulut yang sama, untuk alasan yang sama persis.

“Ya,” kata Liora. “Aku memang bodoh soal itu.”

Ia menggeser tubuhnya di tanah, dengan satu kaki yang berhenti di pertengahan betis, ke arah orang tersebut dan bukan menjauh.

“Dan kali ini aku tidak akan menurut, Eva.”

Evangeline Veyra berdiri di jalan tanah itu dan memandangnya dari atas.

Seluruh wajah orang tersebut tidak berubah. Liora memperhatikannya dengan seluruh perhatian yang masih ia miliki malam itu, dan sampai akhir hidupnya ia bersaksi bahwa wajah itu tidak berubah sedikit pun.

Yang berubah tangannya.

Tangan kiri Evangeline, yang sejak tadi tergantung di sisinya, bergerak sedikit dan berhenti, dan jari-jarinya menutup sampai ujungnya memucat, dan kemudian membuka lagi dengan perlahan, dalam hitungan yang jelas sudah dilatih.

[[gambar:peti-botol]]

“Baiklah,” katanya.

Lalu ia berbalik dan berjalan ke arah Lucan Ferrant.

Ia berjalan dua puluh langkah di jalan tanah tersebut, pelan, dengan punggung lurus, dan di langkah kesembilan ia berkata satu hal tanpa menoleh, dan ia mengatakannya dengan nada yang dipakai orang untuk mengeluhkan bau selimut.

“Jangan berterima kasih.”

Liora Haleth mendengarnya dari tanah, dan tidak menjawabnya, dan tidak pernah menjawabnya seumur hidupnya, dan pada tahun-tahun sesudahnya ia menyadari bahwa itulah satu-satunya permintaan yang pernah diajukan orang tersebut kepadanya dalam seratus tahun.

Liora mencoba berdiri tiga kali.

Tiga orang memegangnya pada percobaan ketiga, dan ketiganya menangis, dan ketiganya tetap memegangnya, karena pemegang keputusan kaum Haleth sudah memerintahkan mereka tujuh hari sebelumnya bahwa apa pun yang terjadi, tidak ada satu orang pun yang boleh maju ke arah orang itu setelah ia memegang seseorang.

Lucan Ferrant tidak terburu-buru.

Dan Liora melihatnya. Ia melihat seluruhnya, karena ia tidak pingsan.

Ia melihat bahwa pekerjaan itu memerlukan waktu, dan bahwa waktu tersebut melewati batas yang bisa ditanggung siapa pun yang menonton, dan bahwa pada sebagian besar waktu itu tidak ada suara sama sekali.

Ia melihat bahwa pada suatu saat, mungkin tiga perempat jalan, Lucan Ferrant berhenti, satu kali, seperti orang yang menemukan sesuatu yang tidak ada di dalam perhitungannya.

Dan ia melihat bahwa sesudah berhenti satu kali itu, orang tersebut menyelesaikannya.

Abu Evangeline Veyra jatuh ke jalan tanah utara Dunhollow di dalam pakaiannya sendiri, pada jam ketiga malam hari kedua puluh enam Musim Tunas, Tahun Perjanjian 111, dan di tanah di sekelilingnya ada lingkaran pucat selebar dua lengan, dan di dalam lingkaran tersebut tidak ada bau apa pun.

Lucan Ferrant berdiri di tengah jalan itu sesudahnya.

Ia menegakkan punggungnya dan merapikan lengan bajunya, sebagaimana ia selalu merapikan lengan bajunya, dan lalu ia berhenti bergerak.

“Oh,” katanya.

Ia duduk di tanah jalan tersebut. Bukan jatuh. Duduk, dengan hati-hati, seperti orang tua yang menurunkan dirinya ke bangku.

“Berapa lama?” katanya.

Liora tidak menjawabnya, karena Liora belum tahu jawabannya pada malam itu, dan baru mengetahuinya sembilan hari kemudian dari sepucuk surat di bawah papan ketiga dari pintu Lumbung Kedua.

“Berapa lama dia meminumnya,” kata Lucan Ferrant.

“Saya tidak tahu.”

Orang itu memikirkannya sebentar, sebagaimana orang yang ingin menjawab dengan tepat, bukan dengan cepat, dan kemudian ia tertawa satu kali, pendek, tanpa suara.

“Dia sudah sekarat waktu dia keluar dari lumbung itu,” katanya. “Saya pikir dia berjalan pelan karena bahunya.”

“Ya.”

“Rapi sekali,” kata Lucan Ferrant, dan nadanya adalah nada yang ia pakai selama seratus tahun untuk melaporkan pembelian minyak lampu di depan sembilan anggota Dewan Tinggi. “Saya mengagumi itu. Tolong catat bahwa saya mengagumi itu.”

“Saya pikir saya sudah memeriksa semuanya,” katanya sesudah agak lama. “Anggarannya, orangnya, jaraknya, harinya. Saya memeriksa semuanya dua kali.”

Liora tidak menjawabnya.

“Saya tidak memeriksa dia,” kata Lucan Ferrant, dan ia mengatakannya sebagaimana juru tulis mengatakan bahwa satu lembar hilang dari sebuah berkas.

Ia mati di jalan tanah tersebut kira-kira seperempat jam kemudian, dan ia tidak menjadi abu, dan tidak ada lingkaran pucat di bawahnya, dan baunya tidak hilang, dan pada pagi hari orang-orang kaum Haleth membawanya keluar dari wilayah mereka dengan kereta dan menguburnya di luar perbatasan, di tanah yang bukan tanah siapa pun, karena mereka tidak berhak mengubur orang luar di tanah mereka sendiri.

Tidak ada yang menulis namanya di atas lubang tersebut.

Liora menuliskannya sembilan tahun kemudian, sendirian, di arsip kaumnya sendiri, pada satu baris di bawah kedua nama yang lain, dengan keterangan tempat dan tanggal sebagaimana ia menuliskan setiap nama lain seumur hidupnya.

Ia menuliskannya bukan untuk memaafkan siapa pun.

Ia menuliskannya karena ia sudah menghabiskan empat bulan di sebuah gedung yang membakar daftar nama pelayan manusianya setiap akhir bulan supaya lemari dapurnya tidak penuh, dan karena ia sudah memutuskan, pada suatu malam di lorong lantai dua gedung tersebut, bahwa ia tidak akan pernah menjadi orang yang membiarkan satu nama pun hilang dari catatan karena nama itu tidak nyaman disimpan.

Orang-orang mengerjakan apa yang harus dikerjakan sesudah hal semacam itu, yaitu mengangkat yang masih hidup lebih dulu dan menghitung sesudahnya.

Oren Vance diangkat ke rumah dewan oleh empat orang dan tetap sadar sepanjang jalan dan mengomel sepanjang jalan juga, mengenai cara keempat orang itu memegangnya, yang menurutnya seperti cara orang memegang karung gandum basah. Bern Haleth dan Hanne Dunn ditutup dengan kain di tempat mereka jatuh, karena tidak ada satu pun di antara kedelapan puluh satu orang itu yang sanggup memindahkan mereka pada malam itu.

Tidak ada yang menyentuh pakaian yang tergeletak di tengah jalan.

Dua orang mendekatinya pada jam ketiga lebih, dengan kain di tangan, sebagaimana mereka mendekati Bern Haleth dan Hanne Dunn, dan Liora Haleth mengangkat tangannya satu kali dari tempatnya di tanah, dan kedua orang tersebut berhenti, dan tidak bertanya apa-apa, dan mundur.

Liora Haleth tinggal di jalan utara itu sampai pagi.

Ia menyuruh ketiga orang yang memegangnya untuk pergi, dan mereka pergi, dan ia menyuruh Kell Maret membawakannya dua hal, dan Kell Maret membawakannya tanpa bertanya untuk apa.

Yang pertama botol tanah liat kecil bertutup gabus, dari jenis yang dipakai perempuan tua bernama Maret untuk menyimpan rebusan akar.

Yang kedua peti kayu biasa yang isinya sudah dikosongkan.

Ia mengerjakannya sendirian, duduk di tanah, dengan satu kaki yang berhenti di pertengahan betis, selama hampir empat jam.

Ia membuka telapak tangan kanannya lebih dulu, yang sudah ia kepalkan selama lima jam, dan memiringkannya di atas mulut botol itu, dan menunggu sampai tetes terakhirnya masuk, dan tidak mengelap telapak tangannya ke apa pun sesudahnya.

Lalu ia mengumpulkan abu dari jalan tanah tersebut dengan kedua telapak tangannya, dari tanah dan dari sela batu dan dari lipatan pakaian yang tertinggal di sana, sebanyak yang bisa dikumpulkan, dan memasukkannya ke dalam peti kayu itu.

[[bukti:peti-dan-botol]]

Matahari naik ketika ia hampir selesai.

Ia duduk di jalan utara desanya sendiri dengan peti kayu di pangkuannya dan botol tanah liat kecil di dalam genggamannya, dan di seberang jalan ada delapan puluh satu orang kaumnya yang tidak satu pun mendekat dan tidak satu pun pulang, dan pada pagi itu tidak ada seorang pun di Dataran Morrowyn yang tahu harus mengatakan apa kepada perempuan tersebut.

Jadi tidak ada yang mengatakan apa-apa.

Dan Liora Haleth duduk di sana sampai mataharinya tinggi, sambil memegang dua benda, dan tidak menangis sama sekali pada pagi itu, karena hal itu datang kemudian, dan datang selama bertahun-tahun, dan tidak pernah datang pada waktu yang bisa ia hitung.
`
  },
  {
    id: 42,
    label: "Chapter 42",
    judul: "Yang Menolak Melepaskan",
    waktu: "Musim Tunas Tahun Perjanjian 111 sampai Musim Kelam Tahun Perjanjian 173",
    tempat: "Dunhollow, Vaernholm, dan tujuh wilayah di luar Dataran Morrowyn",
    sudut: "Ash kept by Liora",
    gambar: "peti-botol",
    sisi: "morrowyn",
    cuaca: "abu",
    musik: "duka",
    latar: "angin",
    teks: String.raw`
Surat keenam ditemukan pada hari kesembilan.

Kell Maret yang menemukannya, karena Kell Maret yang disuruh membongkar lantai tanah Lumbung Kedua papan demi papan, dan ia membawanya keluar tanpa membacanya, sebab ia tidak bisa membaca.

Di atas lipatan kertas itu ada satu baris tulisan tangan yang sudah Liora kenal sejak ia berumur sebelas tahun.

[[tokoh:liora]]

[[kertas:lipatan evangeline]]

*Untuk dibaca sesudahnya.*

[[/kertas]]

Suratnya pendek. Dua pertiga isinya mengenai takaran, lama pemakaian, bahan, tempat membeli, dan harga yang pantas untuk tiap bahan, disusun dalam urutan yang rapi, dengan catatan di pinggir bahwa pandai besi Dunhollow menjual besi tuanya terlalu murah dan sebaiknya diberi tahu.

Sepertiga sisanya mengenai hal-hal lain.

Evangeline Veyra menulis bahwa peti kayu sebaiknya tidak dibuka terlalu sering karena abu beterbangan. Bahwa botol tanah liat lebih baik daripada botol kaca karena kaca memanaskan isinya di bawah matahari. Bahwa orang Morrowyn menyimpan abu orang luar sampai ada yang mengambilnya, dan karena tidak akan ada yang datang mengambilnya, Liora tidak perlu merasa berutang kepada siapa pun soal itu. Bahwa pagar petak atas tidak rusak, dan bahwa sumurnya harus diperiksa setiap musim.

[[tokoh:evangeline]]

Dan pada baris terakhir, tanpa pengantar apa pun, tanpa satu kata yang bisa disalahartikan sebagai perpisahan:

[[kertas:surat evangeline]]

*Selimut itu saya pakai sampai malam terakhir. Jangan berterima kasih.*

[[/kertas]]

[[bukti:surat-keenam]]

Liora Haleth membaca surat itu di beranda rumahnya sendiri pada hari kesembilan, lalu melipatnya kembali, lalu duduk di sana sampai lewat tengah malam tanpa memanggil siapa pun.

Dewan kaum Haleth berkumpul empat belas hari kemudian.

Sebelas suara berbanding dua, sama persis seperti pemungutan suara pada Musim Terang, dengan dua suara yang sama pula.

Liora tidak menunggu hasilnya diumumkan. Ia berdiri di hadapan mereka dengan tongkat kayu yang dibuatkan Kell Maret dan dengan kaki kanan yang berhenti di pertengahan betis, dan ia menyerahkan kedudukannya sebelum ada yang sempat memintanya, seperti yang sudah ia terima tiga musim sebelumnya di ruangan yang sama.

Dua orang mati pada malam itu karena hal yang berhubungan dengan orang tersebut. Bern Haleth, dua puluh dua tahun. Dan Hanne Dunn, ibu Davin. Yang ketiga Oren Vance, yang hidup selama empat tahun lagi sesudahnya dengan lengan kiri yang berhenti di siku, dan yang selama empat tahun itu tidak pernah sekali pun menyalahkan siapa pun, yang justru membuat segalanya lebih berat.

“Anda tidak perlu menyerahkannya,” kata Nyonya Ilsa Rennet, yang menjadi pemegang keputusan sesudahnya. “Aturan itu Anda terima sendiri, pada malam ketika tidak ada seorang pun dari kami yang tahu apa yang akan terjadi.”

“Justru karena itu.”

Tahun pertama ia mengerjakan hal yang paling mudah, yaitu mengerjakan persis apa yang dikatakan dongeng.

Dongeng itu ia hafal dalam bentuk kalimat seorang anak berumur sebelas tahun yang menceritakannya di kamarnya sendiri pada malam badai Musim Kelam seratus tujuh tahun sebelumnya, dengan nada orang yang sedang memamerkan bahwa ia tahu sesuatu yang lawan bicaranya tidak tahu.

Abunya. Darahnya. Dan orang yang menolak melepaskan.

Ia meletakkan peti kayu dan botol tanah liat itu bersama-sama di lantai Lumbung Kedua pada malam pertama Musim Luruh Tahun Perjanjian 111, dan ia duduk di sebelahnya sepanjang malam, dan pada pagi hari abunya masih abu.

Ia mengulanginya dua belas kali pada tahun pertama.

Percobaan ketiga ia kerjakan di jalan utara, di tempatnya, karena menurut akalnya tempat seseorang menjadi abu barangkali ada hubungannya. Percobaan kelima ia kerjakan pada malam kedua puluh enam Musim Tunas, tepat satu tahun sesudah malam itu, karena menurut akalnya tanggal barangkali ada hubungannya. Percobaan kesembilan ia kerjakan dengan darahnya sendiri ditambahkan ke dalam botol tersebut, dan sesudah malam itu ia tidak pernah mengulanginya lagi, karena pada pagi harinya ia menyadari bahwa ia hampir saja merusak satu-satunya benda yang tidak bisa diganti.

Tidak ada satu pun dari kedua belas malam tersebut yang mengubah apa pun di dalam peti kayu itu.

Abu tetap abu. Suhu ruangan tidak berubah. Tidak ada angin, tidak ada suara, tidak ada apa pun yang bisa ia tuliskan sesudahnya sebagai tanda.

Yang paling sulit ditanggung justru bagian itu. Kegagalan yang disertai sesuatu, seperti peti yang menghangat atau lampu yang padam, masih bisa dikerjakan ulang dengan satu bagian yang diperbaiki. Kegagalan yang tidak disertai apa pun tidak memberi tahu orang bagian mana yang salah, dan orang semacam Liora Haleth, yang seumur hidupnya mengerjakan segala sesuatu dengan membagi giliran dan menghitung ulang, tidak punya cara untuk memperbaiki sesuatu yang tidak memberinya satu pun angka.

Ia mengulanginya pada malam-malam yang menurut hitungan kaumnya penting, dan pada malam-malam yang tidak penting sama sekali, dan di dalam lumbung, dan di luar lumbung, dan di jalan utara tempat orang itu mati, dan di tanah yang sudah tidak lagi berbau apa-apa sampai bertahun-tahun kemudian.

Pada tahun keempat ia berhenti menghitung percobaannya, karena menghitung percobaan membuat orang menghitung kegagalan.

Pada tahun ketujuh, Nyonya Ilsa Rennet datang ke Lumbung Kedua dan duduk di dipan yang terlalu pendek enam jari dan tidak berkata apa-apa selama hampir satu jam, dan kemudian berkata bahwa ada tiga keluarga di Dunhollow yang mulai menyuruh anak-anak mereka memutar lewat lereng apabila hendak ke timur.

“Mereka pikir saya gila,” kata Liora.

“Mereka pikir Anda sedang mengerjakan sesuatu yang tidak sepantasnya dikerjakan orang hidup,” kata Ilsa Rennet. “Dan sebagian dari mereka betul.”

“Odric bagaimana?”

“Odric empat belas tahun sekarang, dan sudah dua tahun ini memotong kayu untuk lumbung ini setiap Musim Luruh tanpa disuruh siapa pun.” Perempuan itu berdiri. “Cucu saya mati di lereng Petak Atas, Nyonya Haleth. Cucu saya yang satu lagi hidup karena ada orang yang berdiri di luar pintu saya tiga malam. Saya tidak akan pernah menyuruh Anda berhenti. Tetapi saya akan bilang satu kali, dan sesudah itu tidak lagi.”

Ia berhenti di ambang pintu lumbung itu.

“Dia sudah tenang. Anda yang belum.”

Liora Haleth tidak menjawabnya pada malam itu, dan tetap tidak menjawabnya pada tahun kedelapan, dan pada tahun kesembilan ia berangkat ke wilayah pertama dari tujuh wilayah itu dengan tongkat kayu dan dua kantong garam, yang merupakan satu-satunya jawaban yang pernah ia berikan untuk kalimat itu.

Pada tahun kedua belas, Liora Haleth berangkat ke Vaernholm.

Perjalanannya enam belas hari dengan kaki yang seperti itu, dan yang ia temukan di sana adalah sebuah gedung yang sudah empat ratus tahun lebih tua daripada seluruh desa Morrowyn digabungkan, dengan sayap timur yang runtuh dan sayap barat yang terbakar habis dan halaman batu yang ditumbuhi rumput setinggi lutut.

Ruang arsip tidak ada lagi. Enam ribu lembar daftar rumah tangga Caelrath, pembelian minyak lampu, nama pelayan, anggaran kapur gosok, seluruhnya abu di bawah atap yang jatuh, bercampur dengan abu sembilan belas orang yang mati diracun di aula.

Ia tinggal di gedung itu selama empat puluh satu hari.

Ia menemukan ruang kain, yang atapnya tinggal langit dan lantainya tinggal di satu sudut, tetapi dinding batunya masih berdiri. Ia menemukan koridor sayap utara dan menghitung langkahnya dan mendapati bahwa jumlahnya persis seperti yang ia hafal pada umur sebelas tahun. Ia menemukan ujung aula tempat seorang anak berumur delapan tahun pernah duduk di kursi yang terlalu besar, dengan kaki yang belum sampai ke lantai, dan memandang rendah semua orang yang berdiri di sekelilingnya.

Ia tidur di ruang kain itu selama empat puluh satu malam, di sudut yang lantainya masih ada, dengan mantelnya sendiri, dan pada malam-malam itu ia menyusun kembali gedung tersebut di dalam kepalanya ruangan demi ruangan seperti orang menyusun ulang sebuah daftar yang hilang.

Ia menemukan sayap barat dan tidak masuk, karena pintunya sudah tidak ada dan lantainya tinggal setengah, dan karena ia mendapati bahwa dirinya tetap tidak mau masuk ke sana meskipun sekarang sudah tidak ada aturan di dunia ini yang melarangnya.

Pada hari kesembilan belas ia mulai memeriksa isi ruang kain itu. Rak-raknya hangus. Keempat belas peti kain di rak paling bawah sudah tidak ada lagi, dan ia menghabiskan dua hari penuh di ruangan itu mengayak lantainya dengan kain tipis, dan yang ia dapatkan hanya abu kayu, abu kain, dan abu atap, yang tidak bisa dibedakan dari abu yang lain oleh siapa pun yang masih hidup.

Yang tidak ia temukan satu lembar pun tulisan mengenai abu, darah, atau dongeng istana.

Sesudah Vaernholm ia mencari yang masih hidup.

Ia mengerjakannya dengan cara yang sama dengan cara ia mengerjakan segala sesuatu, yaitu dengan menyusun daftar lebih dulu dan baru kemudian berjalan, karena orang yang berjalan tanpa daftar akan berjalan dua kali ke tempat yang sama.

[[gambar:reruntuhan]]

Masalahnya, seluruh arsip yang bisa dipakai untuk menyusun daftar semacam itu sudah menjadi abu di bawah atap yang jatuh ke lantai dua, dan yang tersisa hanya ingatan orang.

Enam belas orang. Itu angka yang ia susun sendiri selama tiga tahun dari kabar, catatan dewan, dan cerita pedagang: lima pemegang wilayah yang berdiri di halaman pada pagi sesudah penyerbuan, dan sebelas lagi yang tersebar di tempat-tempat yang tidak tercatat sebagai wilayah mana pun.

Ia menemukan sembilan dari enam belas orang itu dalam lima puluh tahun.

Lima orang lainnya sudah mati sebelum ia sampai, dan dua tidak pernah ia temukan sama sekali, dan kedua nama itu tetap berada di dalam daftarnya dan tidak pernah ia coret.

Pencarian itu bukan perjalanan panjang yang satu, melainkan tiga puluh sembilan perjalanan pendek, sebagian besarnya tidak menghasilkan apa-apa, seluruhnya dikerjakan dengan tongkat kayu dan dengan kaki yang berhenti di pertengahan betis.

Ia menumpang kereta pedagang apabila ada kereta pedagang. Ia membayar dengan kulit, dengan garam, dan dua kali dengan pekerjaan. Ia tidur di gudang, di lumbung, dan satu kali selama sebelas hari di bangsal belakang sebuah rumah sakit manusia di kota pesisir, karena di sana tidak ada yang bertanya mengapa seorang perempuan yang kelihatan masih muda berjalan dengan tongkat dan tidak pernah menua.

Di tujuh wilayah itu ia memakai satu nama yang bukan namanya sendiri, dan nama itu ia ambil dari daftar pelayan manusia Vaernholm yang pernah ia baca pada umur seratus sepuluh tahun, karena nama di dalam daftar yang sudah dibakar tidak akan dicari siapa pun.

Empat menolak berbicara dengannya. Dua tidak tahu apa-apa. Satu, seorang laki-laki yang tinggal di atas toko kain di kota manusia di pesisir selatan dan yang sudah tujuh puluh tahun berpura-pura menjadi manusia, menangis ketika mendengar nama Evangeline Veyra dan tidak bisa berhenti selama hampir setengah jam, dan sesudahnya hanya bisa mengatakan bahwa Tuan Putri pernah menolak menandatangani sesuatu yang akan membuatnya mati, dan bahwa ia tidak pernah tahu alasannya.

Dua orang memberinya sesuatu.

Yang pertama berkata bahwa dongeng itu lebih tua daripada Wangsa Veyra, dan bahwa di Caelrath hal itu diceritakan kepada anak-anak bukan sebagai harapan melainkan sebagai peringatan, dengan cara yang sama seperti orang tua manusia menceritakan sumur kepada anak yang suka memanjat.

Yang kedua Nyonya Marisse Kalder.

[[tokoh:marisse]]

Liora menemukannya pada Musim Luruh Tahun Perjanjian 173, di sebuah rumah batu kecil di lereng utara bekas wilayah Thorne, enam puluh dua tahun sesudah malam di jalan utara Dunhollow. Perempuan itu salah satu dari dua belas yang selamat dari jamuan, dan satu-satunya dari dua belas itu yang masih hidup, dan ia sudah sangat lama tidak berbicara dengan siapa pun selain pelayan manusianya sendiri.

“Saya tahu siapa Anda,” katanya. “Anda yang mengirimkan surat itu ke wilayah saya sembilan kali.”

“Sebelas kali.”

“Dua di antaranya tidak sampai.” Perempuan itu duduk. “Dia membuat saya hidup, Nyonya Haleth. Dia mengeluarkan saya dari aula itu dengan kerah baju saya sendiri sambil mengatakan hal-hal yang tidak pantas saya ulangi, dan saya tidak pernah sempat berterima kasih. Jadi tanyakan.”

Liora menanyakannya.

Nyonya Marisse Kalder mendengarkan seluruhnya, dari dongeng di kamar Tuan Putri sampai dua belas percobaan pada tahun pertama sampai peti kayu dan botol tanah liat yang sekarang berada di dalam tas di kaki Liora, dan ia tidak tertawa sekali pun, yang sudah adalah hal yang jarang.

Kemudian ia berkata bahwa dongeng itu benar.

Ia berkata bahwa ibunya menceritakannya kepadanya pada umur enam tahun, dan bahwa ibunya mendengarnya dari neneknya, dan bahwa di dalam versi yang ia dengar ada tiga bagian, sedangkan anak berumur sebelas tahun yang menceritakannya kepada Liora jelas hanya mengetahui dua.

Bagian ketiga bukan syarat tambahan. Bagian ketiga akibat.

“Abu tidak ingat apa pun,” kata Nyonya Marisse Kalder. “Itu sebabnya hal itu disimpan sebagai peringatan dan bukan sebagai harapan. Yang kembali, kembali dari awal, Nyonya Haleth. Dari awal sekali. Dengan umur ketika darahnya pertama kali menjadi darah vampir, dan tanpa satu hari pun di belakangnya.”

Ruangan itu dingin dan berbau asap kayu basah, dan di luar ada manusia tua yang sedang memasukkan kambing ke kandang sambil mengomel.

“Berapa umurnya?” kata Liora.

“Dia lahir seperti kami semua, dan darahnya berubah pada tahun kedelapan. Saya hadir pada malam itu. Seluruh Dewan Tinggi hadir pada malam itu.” Perempuan itu memandangnya. “Anda mengerti apa yang saya katakan?”

“Ya.”

“Saya tidak yakin Anda mengerti. Jadi saya akan mengatakannya dengan cara yang tidak sopan, sekali saja, karena Anda sudah berjalan enam puluh dua tahun dan Anda berhak mendapat kalimat yang jelas.” Nyonya Kalder mencondongkan badannya. “Yang Anda simpan di dalam tas itu bisa menjadi anak berumur delapan tahun. Anak itu tidak akan mengenal Anda. Anak tersebut tidak akan tahu bahwa ia pernah mengusir Anda, tidak akan tahu bahwa ia pernah mati untuk desa Anda, dan tidak akan pernah bisa diberi tahu, karena memberitahunya sama saja dengan menyerahkan beban seratus tahun kepada orang yang tidak pernah menjalaninya. Seluruh seratus tahun itu akan menjadi milik Anda sendirian. Sampai Anda mati.”

Liora Haleth duduk di rumah batu itu tanpa menjawab apa pun.

“Dan kalau saya tidak melakukannya,” katanya akhirnya, “dia tetap abu.”

“Ya.”

“Kalau begitu tidak ada yang perlu saya pikirkan.”

Nyonya Kalder menuliskan bagian ketiganya untuknya malam itu juga, di atas kertas yang sudah menguning, dengan tangan yang gemetar karena umur dan bukan karena hal lain, dan pada pagi hari ia berdiri di pintu dan mengatakan satu hal terakhir.

“Dia akan mengeluh,” katanya. “Dia selalu mengeluh. Pada umur delapan tahun, dia mengeluh tentang segala sesuatu di gedung itu, dan tidak ada satu orang pun yang mau mendengarkannya.”

Perjalanan pulang memakan waktu dua puluh dua hari.

Kamar itu, pada Musim Kelam Tahun Perjanjian 173, sudah bukan lumbung lagi.

Kell Maret dan ketiga anaknya mengerjakannya enam puluh tahun sebelumnya, dan sekarang cucu Kell Maret yang datang setiap Musim Luruh untuk memeriksa atapnya. Dindingnya papan. Lantainya papan, kecuali papan ketiga dari pintu, yang sengaja tidak pernah dipaku rapat, karena pada hari kamar itu selesai Liora memindahkan surat keenam dari lantai tanah Lumbung Kedua ke bawah papan tersebut, dan sejak itu tidak pernah memindahkannya lagi.

[[lokasi:kamar-ujung-timur]]

Di dalamnya ada ranjang kayu yang terlalu pendek enam jari untuk orang dewasa, yang tidak pernah diperbaiki karena pemiliknya dulu mengeluhkannya setiap hari sampai hari terakhirnya.

Di kaki ranjang itu ada selimut wol kasar berwarna kelabu, dilipat dua, yang tidak pernah dipindahkan dari sana selama enam puluh dua tahun dan tidak pernah dicuci selama enam puluh dua tahun, dan yang baunya tinggal bau wol tua dan debu dan kayu, karena bau kandang hilang dalam kurang dari sepuluh tahun dan Liora Haleth mengetahui hari persisnya bau itu habis.

Di atas meja kecil di sebelah ranjang ada peti kayu biasa dan botol tanah liat kecil bertutup gabus.

Ia masuk ke kamar itu pada malam hari keenam Musim Kelam, Tahun Perjanjian 173, dengan kertas menguning dari Nyonya Kalder di dalam kantong mantelnya.

Pintunya macet sedikit, karena kayunya memuai sejak dua musim lalu, dan ia mengangkatnya dengan lutut sebagaimana ia selalu mengangkatnya.

Ia berumur seratus delapan puluh dua tahun. Ia berjalan dengan tongkat. Rambutnya masih hitam, dan yang berubah pada dirinya sejak malam di jalan utara itu hanya cara berjalannya. Dua generasi kaum Haleth sudah lahir dan tumbuh sesudah malam itu tanpa pernah melihat wajah Evangeline Veyra, dan orang-orang yang pernah melihatnya sudah lama berhenti menyebutkannya.

Ia duduk di tepi ranjang yang terlalu pendek enam jari dan membaca kertas itu sekali lagi, meskipun ia sudah menghafalnya di jalan.

Lalu ia membuka peti kayunya.
`
  },
  {
    id: 43,
    label: "Chapter 43",
    judul: "Kamu Siapa?",
    waktu: "Malam hari keenam sampai pagi hari ketujuh Musim Kelam, Tahun Perjanjian 173",
    tempat: "kamar di ujung timur Dunhollow, Dataran Morrowyn",
    sudut: "Ash kept by Liora",
    gambar: "kamar-malam",
    sisi: "morrowyn",
    cuaca: "salju",
    musik: "dongeng",
    latar: "malam",
    teks: String.raw`
Bagian ketiga tidak memerlukan apa pun yang tidak ada di dalam kamar tersebut.

Itu hal pertama yang membuat Liora Haleth hampir tertawa di rumah batu Nyonya Kalder dua puluh dua hari sebelumnya, dan yang membuatnya hampir marah sepanjang perjalanan pulang, karena selama enam puluh dua tahun ia sudah berjalan ke tujuh wilayah di luar Dataran Morrowyn untuk mencari sesuatu yang sejak awal berada di dalam tasnya sendiri.

[[tokoh:liora]]

Abu di dalam wadah yang tidak berlubang.

Darah orang itu, yang diberikan ketika ia masih hidup dan bukan diambil sesudahnya.

Dan orang yang menolak melepaskan, yang harus mengatakannya.

Itu bagian yang tidak diketahui anak berumur sebelas tahun di kamarnya sendiri seratus enam puluh sembilan tahun yang lalu, dan mungkin itu sebabnya ia berhenti menceritakannya pada bagian kedua dan langsung menuduh Liora mengantuk.

Harus dikatakan dengan suara. Harus disebut namanya. Dan harus dikatakan sebagai penolakan, bukan sebagai permintaan, karena dongeng tersebut tidak mengenal permintaan.

Liora menuang darah dari botol tanah liat itu ke dalam peti kayu pada malam hari keenam Musim Kelam, Tahun Perjanjian 173, sedikit demi sedikit, dengan tangan yang tidak setenang yang ia inginkan.

Dua puluh tetes, mungkin kurang, yang sudah enam puluh dua tahun tidak mengering karena darah vampir tidak mengering di dalam wadah tertutup, dan yang sekarang masuk ke dalam abu dan hilang di dalamnya seperti air masuk ke dalam pasir.

Lalu ia mengiris telapak tangan kanannya sendiri dengan pisau dapur, di tempat yang sama dengan tempat darah itu jatuh pada jam kedua malam di jalan utara, dan membiarkannya menetes ke dalam peti tersebut sampai hitungan yang disebutkan di kertas menguning itu terpenuhi.

Dan kemudian ia duduk di lantai papan kamar tersebut dan tidak bisa mengatakan apa-apa selama hampir satu jam.

Enam puluh dua tahun ia tidak pernah menyebut nama itu dengan suara.

Ia menuliskannya. Ia memikirkannya setiap hari, beberapa hari ratusan kali. Ia menjawab orang-orang yang bertanya tentang “orang itu” atau “vampir itu” atau “Tuan Putri” tanpa pernah sekali pun membetulkan istilah mereka.

[[tokoh:evangeline]]

Tetapi ia tidak pernah mengucapkannya, karena pada suatu titik di tahun ketiga atau keempat ia mendapati bahwa mengucapkan nama tersebut dengan suara di dalam kamar kosong membuat kamarnya terasa lebih kosong daripada sebelumnya, dan ia memutuskan bahwa ia tidak sanggup membayar harga itu dua kali.

Sekarang ia harus membayarnya.

“Evangeline,” katanya.

Suaranya keluar dengan salah. Terlalu pelan, dan pecah di tengah, seperti suara orang yang sudah lama tidak memakai sebuah kata.

Ia menarik napas dan mengulanginya.

“Evangeline Veyra. Aku tidak akan melepaskanmu.”

Tidak ada apa-apa.

Ia sudah tahu bahwa tidak akan ada apa-apa pada saat itu juga, karena di kertas menguning tersebut tertulis bahwa hal ini memakan waktu, dan bahwa waktunya tidak bisa ditentukan, dan bahwa satu-satunya yang diketahui dengan pasti adalah bahwa orang yang menungguinya tidak boleh pergi dari ruangan itu.

Jadi ia tidak pergi.

Ia duduk di lantai papan itu dengan punggung bersandar ke kaki ranjang yang terlalu pendek enam jari, dengan peti kayu terbuka di pangkuannya, dan ia menunggu.

Lilinnya habis pada jam keempat dan ia tidak menggantinya.

Ia mengulangi kalimat itu setiap kali suaranya terasa cukup kuat untuk mengulanginya, kira-kira sekali setiap setengah jam, dan ia mengatakannya dengan cara yang sama persis setiap kali, karena di dalam kertas menguning tersebut tidak ada keterangan mengenai berapa kali dan ia memutuskan bahwa sesuatu yang tidak diterangkan sebaiknya tidak diubah-ubah.

Di antara pengulangan tersebut ia berbicara dengan cara yang lain.

Ia menceritakan bahwa pagar petak atas sudah diperbaiki tiga kali sejak surat keenam itu, dan bahwa sumurnya diperiksa setiap musim sebagaimana diperintahkan, dan bahwa Odric Rennet menjadi pemegang keputusan sesudah neneknya dan memegangnya selama dua puluh tiga tahun, lalu menyerahkannya kepada cucunya dua tahun yang lalu, dan sekarang kembali memotong kayu setiap Musim Luruh tanpa disuruh siapa pun. Ia menceritakan bahwa sekolah itu masih berdiri, bahwa pintu keempatnya masih pintu buatan Kell Maret, dan bahwa anak-anak Dunhollow masih diajari membaca dengan arang di atas papan karena papan dan arang jauh lebih murah daripada kertas.

Ia tidak menceritakan satu pun dari hal tersebut dengan harapan bahwa hal itu akan didengar.

Ia menceritakannya karena ia sudah enam puluh dua tahun tidak punya siapa pun yang berminat mendengar laporan semacam itu disampaikan dengan lengkap, lambat, dan tanpa dipotong, dan karena perempuan berumur seratus delapan puluh dua tahun yang duduk sendirian di lantai papan pada jam keempat malam Musim Kelam tidak kehilangan apa pun dengan mengerjakannya.

Angin Musim Kelam masuk lewat celah di bawah pintu yang macet karena kayunya memuai sejak dua musim lalu, dan di luar ada suara-suara yang sudah ia kenal selama seratus delapan puluh dua tahun, yaitu kambing, dan atap, dan jauh di lereng barat seekor anjing kaum Rennet yang selalu menggonggong pada jam yang sama setiap malam tanpa alasan.

Pada suatu jam yang tidak ia catat, Liora Haleth tertidur.

Itu hal yang tidak pernah ia maafkan dari dirinya sendiri untuk kedua kalinya dalam hidupnya.

Yang membangunkannya bukan cahaya dan bukan suara besar.

Yang membangunkannya adalah berat di pangkuannya yang berubah.

Ia membuka matanya di dalam gelap, di lantai papan kamar tersebut, dan peti kayu di pangkuannya terasa lebih ringan daripada sebelumnya, dan ia tidak mengerti hal itu selama kira-kira tiga hitungan.

Lalu sesuatu di atas ranjang di belakangnya menarik napas.

Liora Haleth tidak berbalik.

Ia duduk di lantai itu dengan peti kayu kosong di pangkuannya dan tidak berbalik selama mungkin dua puluh hitungan, karena di dalam dua puluh hitungan tersebut hal itu masih bisa menjadi apa saja, dan ia sudah enam puluh dua tahun hidup di antara dua kemungkinan dan tahu persis berapa harganya ketika salah satunya ditutup.

Napas kedua. Lalu gerakan kain.

Lalu suara yang sangat kecil, yang tidak berkata apa-apa, hanya suara orang yang bangun di tempat yang tidak ia kenali.

Ia berbalik.

Anak itu duduk di atas ranjang kayu tersebut dengan selimut wol kelabu yang ditarik sampai ke dagunya, karena selimut itu memang satu-satunya benda di ranjang tersebut, dan ia memandang ke arah Liora dengan mata yang sudah terbiasa dengan gelap sejak detik pertama.

Rambutnya terang. Tingginya setinggi anak kaum Haleth yang berumur enam tahun, karena vampir selalu lebih kecil daripada werewolf pada umur yang sama.

Wajahnya wajah yang Liora hafal.

Bukan wajah yang ia hafal dari seratus tahun pertengkaran di aula, di koridor, di jalan, di tenda, di gerbang. Wajah yang ia hafal dari aula Istana Vaernholm pada suatu siang Musim Luruh, Tahun Perjanjian 1, ketika seorang anak sandera berumur sepuluh tahun masuk sendirian dan melihat siapa yang duduk di kursi di ujung ruangan.

Seratus tujuh puluh dua tahun yang lalu.

Liora Haleth mencoba berdiri dan tidak bisa, karena kakinya yang kanan berhenti di pertengahan betis dan tongkatnya ada di sisi lain kamar tersebut, jadi ia tetap duduk di lantai itu, dan mungkin hal itu justru yang menyelamatkan seluruh malam itu, karena anak tersebut tidak melihat orang asing berdiri di atasnya di dalam gelap.

Anak itu melihat perempuan asing yang duduk di lantai.

“Kamu siapa?” katanya.

Suaranya suara anak-anak. Tinggi, jelas, dan tidak ramah sedikit pun, dan di dalam dua patah kata itu sudah ada nada yang Liora kenal sejak kalimat pertama yang pernah ia dengar dari mulut itu, nada orang yang menganggap bahwa pertanyaannya wajib dijawab.

Nada tersebut masih utuh. Seluruh seratus tahun itu hilang, dan nada tersebut tidak hilang satu pun bagiannya, dan hal itu adalah hal paling kejam yang pernah terjadi kepada Liora Haleth seumur hidupnya.

Liora Haleth membuka mulutnya.

Tidak ada yang keluar.

“Aku tanya kamu siapa,” kata anak itu.

Ia mengatakannya dengan cara orang yang sudah terbiasa diberi jawaban apabila ia mengulangi pertanyaannya, dan yang mendapati malam itu bahwa hal tersebut tidak berlaku lagi di mana pun ia sekarang berada.

Dan di lantai papan kamar di ujung timur Dunhollow, pada suatu jam sebelum pagi di hari ketujuh Musim Kelam Tahun Perjanjian 173, perempuan yang pernah berdiri di jalan utara desanya sendiri sambil melihat seseorang diambil sampai habis dan tidak menangis sama sekali pada pagi itu, akhirnya menangis.

[[gambar:dunhollow-malam]]

Ia menangis tanpa suara, karena ia tidak ingin menakuti anak itu, dan ia gagal, karena anak tersebut langsung mundur sampai punggungnya menempel ke dinding papan dan menarik selimut itu lebih tinggi.

“Kenapa kamu begitu?”

“Maaf,” kata Liora.

“Jangan di sini.” Anak itu melihat ke pintu, lalu ke jendela yang tinggi, lalu ke pintu lagi, dan Liora mengenali urutan tersebut karena urutan itu sama persis seperti urutan yang dipakai orang yang sedang menghitung jalan keluar. “Di mana ini?”

“Ini kamarmu.”

“Bukan.” Suaranya naik. “Bukan kamarku. Kamarku tidak begini. Kamarku—”

Anak itu berhenti.

Liora memperhatikannya dengan seluruh perhatian yang ia miliki malam itu, dan ia melihat hal tersebut terjadi, dan ia akan melihatnya lagi ratusan kali di tahun-tahun sesudahnya dan tidak pernah terbiasa.

Anak itu berhenti karena ia hendak mengatakan bagaimana kamarnya, dan mendapati bahwa tidak ada apa-apa di sana.

Bukan lupa. Liora sudah melihat orang lupa. Orang yang lupa akan mencari, lalu mengeluh karena tidak menemukannya.

Anak itu tidak mencari. Ia hanya berhenti, sebagaimana orang berhenti di tepi lantai yang tidak ada lanjutannya.

“Namamu siapa?” kata Liora.

Ia tidak bermaksud menanyakannya. Pertanyaan tersebut keluar sendiri.

Anak itu memandangnya lama sekali.

“Aku tidak mau bilang,” katanya akhirnya, seperti orang yang baru saja memutuskan bahwa cara terbaik untuk menutupi sesuatu adalah dengan bersikap kurang ajar, dan Liora Haleth menunduk ke peti kayu kosong di pangkuannya dan menekan kedua tangannya ke mulutnya sendiri.

Malam itu berjalan selama kira-kira empat jam lagi sesudahnya.

Anak itu tidak mau turun dari ranjang. Liora tidak mencoba memaksanya, dan tidak mendekat, dan tetap duduk di lantai di tempat yang sama sepanjang waktu itu, dan menjawab setiap pertanyaan yang diajukan kepadanya dengan jawaban yang sependek mungkin, karena jawaban panjang membuat anak itu curiga.

Ia bertanya banyak sekali, dan ia bertanya dengan cara yang membuat Liora harus memegangi lututnya sendiri supaya tidak memberikan jawaban yang salah.

Pertanyaannya bukan pertanyaan anak yang ketakutan. Pertanyaan anak yang ketakutan berputar di satu tempat dan diulang-ulang sampai dijawab. Pertanyaan anak ini bergerak maju, satu per satu, dan setiap jawaban yang ia terima dipakainya untuk menyusun pertanyaan berikutnya, dan pada pertanyaan kedelapan Liora mendapati bahwa dirinya sedang diperiksa.

Ia bertanya apakah ini rumah sakit. Ia bertanya apakah Liora yang membawanya ke sini. Ia bertanya di mana orang-orangnya, dan ketika Liora bertanya siapa yang ia maksud dengan orang-orangnya, ia marah, karena ia tidak tahu, dan ia marah dengan cara yang sangat dikenal Liora, yaitu dengan menghina.

“Kamu tua sekali,” katanya. “Dan kakimu cuma satu. Dan bajumu bau.”

“Iya.”

“Kenapa kamu tidak marah?”

“Karena betul semua.”

Anak itu diam sebentar.

“Aku haus,” katanya, dengan nada yang berbeda.

Liora Haleth sudah menyiapkan hal tersebut enam puluh dua tahun sebelumnya dan memperbaruinya setiap minggu selama enam puluh dua tahun tanpa pernah satu minggu pun terlewat, dan ia menunjuk ke meja kecil di sebelah ranjang, tempat ada gelas tanah liat yang isinya diganti setiap hari kelima oleh pemuda kaum Rennet yang tidak pernah bertanya untuk apa.

Anak itu meminumnya dengan dua tangan, seperti anak-anak, sampai habis, dan sesudahnya napasnya mulai teratur dan punggungnya tidak lagi menempel ke dinding.

“Gelasnya bau,” katanya sesudah gelas tersebut kosong, dengan nada yang biasa saja, bukan sebagai keluhan melainkan sebagai keterangan.

“Iya.”

“Kenapa tidak dicuci?”

“Dicuci setiap minggu selama enam puluh dua tahun,” kata Liora. “Tanah liatnya yang bau. Tanah liat dari sini memang begitu.”

Anak itu memandang gelas tanah liat tersebut sebentar, lalu meletakkannya di lantai di sebelah ranjang, dengan hati-hati, pada jarak yang bisa ia jangkau lagi tanpa turun.

Menjelang pagi ia tertidur duduk, lalu bangun lagi dengan kaget, lalu tertidur duduk lagi.

Pada akhirnya ia berbaring, menghadap ke dinding, dengan selimut wol kelabu itu ditarik sampai ke telinganya.

Ia tidak mengeluhkan selimut tersebut.

Itu bagian yang paling lama tinggal di dalam diri Liora Haleth dari seluruh malam itu, lebih lama daripada pertanyaan tersebut, lebih lama daripada wajah di dalam gelap, lebih lama daripada peti kayu yang mendadak ringan di pangkuannya.

Selimut itu memang sudah tidak berbau kandang sejak lebih dari lima puluh tahun yang lalu. Tetapi anak itu tidak mengeluhkan apa pun tentangnya. Tidak tentang wolnya yang kasar, tidak tentang debunya, tidak tentang ranjang yang terlalu pendek enam jari, yang dulu dikeluhkan setiap hari oleh seseorang yang berbaring di ranjang yang sama persis.

Ia hanya memakainya, karena ia kedinginan, sebagaimana anak mana pun.

Dan selimut itu dikeluhkan setiap hari selama enam tahun oleh orang yang sekarang memakainya tanpa mengatakan apa-apa, dan satu-satunya orang di dunia ini yang masih mengetahui hal tersebut adalah perempuan berumur seratus delapan puluh dua tahun yang duduk di lantai papan di hadapannya dengan peti kayu kosong di pangkuan.

Dan Liora mengerti dengan sangat jelas, di lantai papan itu, bahwa seratus tahun tersebut sekarang berada di satu tempat saja di seluruh dunia, dan tempat itu adalah dirinya sendiri, dan tidak ada satu orang pun yang bisa diajak mengingatnya bersama-sama sampai hari ia mati.

Dua kali pada jam-jam terakhir sebelum pagi, anak tersebut bangun dan memeriksa ruangan itu dari tempatnya di ranjang, tanpa turun, hanya dengan kepalanya.

Pintu dulu. Lalu jendela yang tinggi. Lalu pintu lagi.

Kedua kalinya Liora menghitung urutan itu sampai selesai, dan kemudian menutup matanya di lantai papan itu, karena urutan tersebut diajarkan kepada seorang anak berumur delapan tahun di dalam sebuah gedung yang sekarang sudah menjadi reruntuhan, seratus tujuh puluh dua tahun yang lalu, oleh orang yang tidak pernah mengatakan kepada siapa pun mengapa ia mengajarkannya.

Matahari masuk lewat jendela tinggi kamar tersebut pada jam yang sudah ia hafal selama enam puluh dua tahun.

Anak itu bangun karena cahayanya, dan berbalik, dan mendapati bahwa perempuan itu masih duduk di lantai di tempat yang sama persis, dan Liora melihat sesuatu di wajahnya yang bukan takut.

“Kamu tidak pergi,” kata anak itu.

“Tidak.”

“Semalaman?”

“Semalaman.”

Anak itu memikirkannya dengan cara yang membuat seluruh wajahnya berkerut, dan kemudian ia duduk, dan menarik selimut itu ke pangkuannya, dan mengajukan pertanyaan yang sama untuk keempat kalinya, kali ini tanpa marah dan tanpa curiga, hanya sebagai pertanyaan.

“Kamu siapa?”

Liora Haleth sudah memikirkan jawabannya selama empat jam.

Ia sudah membuang jawaban yang benar, karena jawaban yang benar memerlukan seratus tahun dan sebuah perjanjian dan sebuah gedung yang sudah runtuh dan sebuah malam di jalan utara, dan karena tidak ada satu kalimat pun di dalam bahasa mana pun yang bisa menyerahkan hal tersebut kepada anak berumur delapan tahun tanpa menghancurkannya.

Ia sudah membuang jawaban yang mudah, karena ia tidak akan berbohong kepada orang ini dua kali.

Jadi ia memberikan satu-satunya jawaban yang tersisa, yang kebetulan juga merupakan satu-satunya pekerjaan yang pernah ia kerjakan dengan benar sepanjang hidupnya, dan yang selama seratus tujuh puluh dua tahun tidak pernah sekali pun diakui oleh siapa pun di dunia ini, termasuk oleh orang yang ia kerjakan.

“Aku kakakmu,” katanya.

Anak itu memandangnya.

“Oh,” katanya.

Lalu ia berbaring lagi, membelakangi jendela, dengan selimut wol kelabu itu di atas bahunya.

“Kalau begitu jangan duduk di lantai,” katanya. “Kelihatannya bodoh.”

Dan ia tidur lagi sampai lewat tengah hari, dan Liora Haleth tetap duduk di lantai papan itu sampai lewat tengah hari juga, sambil memegang peti kayu kosong, sambil menangis sampai habis untuk pertama dan terakhir kalinya di hadapan orang itu.
`
  },
  {
    id: 44,
    label: "Chapter 44",
    judul: "Selimut Ini Bau",
    waktu: "Musim Kelam Tahun Perjanjian 173 sampai Musim Luruh Tahun Perjanjian 177",
    tempat: "Dunhollow, Dataran Morrowyn",
    sudut: "Ash kept by Liora",
    gambar: "dunhollow-pagi",
    sisi: "morrowyn",
    cuaca: "daun",
    musik: "bara",
    latar: "sungai",
    teks: String.raw`
Dewan kaum Haleth berkumpul pada hari kesembilan, karena sembilan hari adalah waktu yang diperlukan untuk memanggil pemegang wilayah dari lereng barat di tengah Musim Kelam.

Nyonya Senna Rennet yang memimpin pertemuan itu. Umurnya dua puluh delapan tahun, cucu Odric Rennet, dan dinamai menurut kakak perempuan kakeknya sendiri, yaitu anak gembala berumur delapan tahun yang mati di lereng Petak Atas tiga puluh enam tahun sebelum ia lahir, dan ia belum pernah sekali pun dalam hidupnya melihat vampir.

[[tokoh:senna]]

“Jadi yang di lumbung itu,” katanya, “anak kecil.”

“Ya.”

“Dan dia itu dia.”

“Bukan,” kata Liora Haleth. “Dia bukan dia. Itu yang paling penting untuk dimengerti sebelum kalian memutuskan apa pun.”

[[tokoh:liora]]

Pemungutan suaranya berlangsung sampai pagi, dan hasilnya sembilan berbanding empat, dan keempat suara yang menolak datang dari keluarga yang masih menyimpan nama Bern Haleth di atas lemari mereka, yang menurut Liora adalah alasan yang tidak bisa dibantah oleh siapa pun, dirinya paling tidak.

Pertemuan tersebut berlangsung sebelas jam, dan sebelas jam itu bukan sebelas jam perdebatan mengenai apakah anak itu berbahaya, melainkan mengenai siapa yang menanggung akibatnya apabila ternyata iya.

Tuan Corwen Haleth, yang berumur delapan puluh tahun dan kehilangan seorang sepupunya pada malam di jalan utara, berbicara paling lama dan paling tenang di antara semuanya.

“Saya tidak menuntut anak itu,” katanya. “Saya menuntut keterangan. Kalau pada suatu hari dia berdiri di jalan yang sama dengan jalan itu dan mengerjakan apa yang dikerjakan orang tersebut, siapa yang akan berdiri di depan dewan dan berkata bahwa keputusan malam ini keputusannya?”

“Saya,” kata Liora Haleth.

“Anda akan mati jauh sebelum dia.”

“Maka tuliskan nama saya di bawah keputusannya,” katanya. “Orang yang sudah mati tetap bisa dibaca namanya di arsip. Itu gunanya arsip.”

Aturannya tiga, dan ketiganya disusun oleh Nyonya Rennet sendiri.

Anak itu tidak boleh diberi tahu siapa dirinya dulu sebelum umurnya cukup untuk menanggungnya, dan yang memutuskan kapan umur tersebut tiba bukan Liora, melainkan dewan. Anak itu harus sekolah bersama anak-anak lain. Dan Liora Haleth harus mengambil kembali kedudukan yang ia serahkan enam puluh dua tahun sebelumnya, karena, kata Nyonya Rennet di hadapan seluruh dewan, orang yang mau mengasuh anak vampir di tengah desa werewolf sebaiknya juga mau menanggung akibatnya di hadapan desa itu.

Liora menolak kedudukan itu dua kali dan menerimanya pada kali ketiga.

Ia menerimanya sesudah Nyonya Rennet mengatakan satu hal kepadanya di beranda dewan, dengan suara yang cukup pelan sehingga tidak satu pun dari kedua belas orang lainnya mendengarnya.

“Kalau bukan Anda, maka saya,” kata perempuan itu. “Dan saya tidak mengenal anak tersebut sama sekali. Saya hanya mengenal apa yang dikerjakan Tuan Putri Caelrath di gedungnya sendiri, dan dua puluh enam nama di arsip kami yang masuk ke sana karena gedung itu.”

[[tokoh:evangeline]]

Anak itu tidak punya nama selama dua puluh enam hari.

Liora memanggilnya dengan cara yang dipakai orang untuk memanggil siapa pun yang belum punya nama, yaitu dengan tidak memanggilnya sama sekali, dan anak itu menyadarinya pada hari keempat dan mulai marah pada hari kedelapan.

“Semua orang punya nama,” katanya. “Anak-anak di sungai itu punya nama. Kambing kamu punya nama. Kenapa aku tidak?”

“Kamu punya.”

“Apa?”

Liora Haleth sudah menyiapkan jawaban ini selama dua puluh enam hari dan tetap merasa tidak siap ketika harus mengucapkannya.

“Evangeline,” katanya. “Namamu Evangeline.”

Anak itu mengulanginya satu kali di dalam mulutnya, pelan, seperti orang mencicipi makanan yang belum pernah ia makan.

“Panjang sekali,” katanya. “Aku tidak mau. Aku mau yang pendek.”

“Terserah kamu.”

Anak itu memandangnya dengan curiga, seperti ia memandang apa pun yang diberikan kepadanya tanpa syarat, dan kemudian mengucapkannya sekali lagi, lebih keras, untuk dirinya sendiri.

“Eva saja.” Anak itu memutuskannya dalam waktu kurang dari tiga hitungan, seperti orang yang menganggap urusan itu sekarang sudah selesai dan tidak akan dibahas lagi. “Panggil aku Eva.”

Liora Haleth berdiri di dalam kamar itu dan tidak mengatakan apa-apa selama beberapa saat.

“Kenapa?” kata anak itu.

“Tidak apa-apa.”

“Kamu begitu lagi. Mukamu.”

“Iya,” kata Liora. “Maaf.”

Empat tahun berikutnya adalah pekerjaan.

Ia sudah mengerjakan pekerjaan itu satu kali, lebih dari seratus enam puluh tahun sebelumnya, di dalam gedung yang tidak mengizinkannya mengerjakannya, secara diam-diam, tanpa pernah diakui oleh satu orang pun, termasuk oleh orang yang menerimanya.

Sekarang ia mengerjakannya terang-terangan, dengan izin dewan, dan hal itu ternyata jauh lebih sulit.

Anak itu tidak bisa makan makanan manusia dan tidak bisa makan makanan werewolf. Darah yang ia perlukan tidak banyak, kira-kira satu cangkir setiap tiga hari pada umur delapan tahun, dan Dunhollow memecahkan persoalan itu dengan cara yang paling tidak bermartabat yang bisa dibayangkan, yaitu dengan menyembelih kambing lebih awal dan mengantre secara sukarela.

Delapan belas orang dewasa mendaftar pada tahun pertama. Tiga puluh satu pada tahun kedua.

Daftar itu disusun oleh Liora sendiri, dengan tangan, dalam urutan abjad, dengan kolom untuk tanggal dan kolom untuk jumlah, dan ia memeriksanya setiap akhir bulan dan tidak pernah membakarnya.

Aturannya ia buat lebih ketat daripada yang diminta siapa pun. Tidak ada yang boleh memberi dua kali dalam satu bulan. Tidak ada yang boleh memberi apabila sedang sakit, sedang hamil, atau berumur kurang dari dua puluh tahun. Dan setiap orang yang mendaftar harus mendaftar di hadapan dua saksi, supaya tidak ada satu pun nama di dalam daftar itu yang bisa diperdebatkan kemudian sebagai nama yang masuk tanpa kemauan sendiri.

Anak itu tidak pernah diberi tahu nama-nama tersebut, karena menurut aturan pertama dewan ia belum boleh diberi tahu apa pun, dan karena menurut Liora seorang anak yang mengetahui bahwa tiga puluh satu orang dewasa bergiliran menjaganya tetap hidup akan tumbuh menjadi orang yang menghitung utang.

Yang ia tahu hanya bahwa cangkirnya selalu ada di meja pada pagi hari ketiga, dan bahwa cangkir itu tidak pernah satu kali pun terlambat selama empat tahun.

Anak itu membenci kambing dan mengatakannya setiap kali.

Ia membenci kambing pada minggu pertama, pada bulan keenam, dan pada tahun keempat, dengan kalimat yang nyaris sama setiap kali, dan tidak satu kali pun ia menolak meminumnya.

Pada pagi hari pertama sekolah, Liora menyelipkan sepotong tali kulit ke dalam sepatu kiri anak itu, dengan simpul yang rumit di tengahnya, dan mengatakan bahwa artinya ada orang Dunhollow di dekatnya. Anak itu berkata bahwa talinya mengganjal. Ia memakainya sampai talinya putus.

Ia masuk sekolah pada Musim Tunas Tahun Perjanjian 174, dan pada hari keempat ia menggigit anak laki-laki bernama Harl Dunn, dan pada hari kelima Liora Haleth berdiri di halaman sekolah itu di hadapan empat belas orang tua yang marah dan tidak membela anak itu sedikit pun.

“Dia salah,” katanya kepada mereka. “Dan dia akan minta maaf hari ini, di depan kalian semua, dan kalau dia melakukannya lagi dia tidak boleh masuk sekolah selama satu musim.”

Anak itu meminta maaf dengan wajah yang jelas-jelas mengatakan bahwa ia tidak menyesal sama sekali, dan sesudahnya ia tidak berbicara kepada Liora selama sembilan hari, dan pada hari kesepuluh ia masuk ke dapur dan berkata bahwa anak laki-laki itu lebih dulu mengatakan sesuatu tentang kakinya.

“Tentang kakiku?”

“Dia bilang kamu cacat karena vampir,” kata anak itu, sambil memandang ke lantai. “Jadi aku gigit.”

Liora Haleth duduk di bangku dapurnya tanpa mengatakan apa-apa.

“Lain kali bilang ke aku,” katanya akhirnya. “Jangan digigit.”

“Kenapa?”

“Karena aku memang cacat karena vampir,” kata Liora. “Dan karena kamu tidak perlu membela orang yang sudah selesai dibela.”

Anak itu tidak mengerti kalimat tersebut, dan Liora tidak menjelaskannya, dan hal itu menjadi kebiasaan di antara mereka berdua selama empat tahun.

Harl Dunn dan anak itu menjadi dua orang yang paling sering dikirim pulang bersama-sama dari sekolah Dunhollow selama tiga tahun sesudahnya, selalu karena hal yang sama, yaitu karena keduanya berdebat mengenai hal-hal yang menurut guru sekolah itu tidak termasuk ke dalam pelajaran mana pun.

Pada tahun keempat keduanya mengerjakan pembagian giliran menimba air itu bersama-sama dan menyerahkannya dalam satu lembar dengan dua tulisan tangan di atasnya.

Liora tidak pernah menyebut hal itu sebagai perdamaian kepada siapa pun, dan tidak pernah memujinya di depan anak itu, karena ia sudah mengetahui sejak lama apa yang terjadi pada orang semacam itu apabila dipuji untuk sesuatu yang belum ia akui sendiri sebagai kebaikan.

Ia belajar membaca pada umur sembilan tahun, cepat sekali, dengan cara yang membuat guru sekolah Dunhollow datang ke rumah untuk mengeluh bahwa anak itu sudah membaca seluruh isi lemari sekolah dalam lima bulan dan sekarang mulai membetulkan ejaan gurunya sendiri di depan kelas.

[[gambar:selimut]]

Ia tidak suka disentuh. Ia selalu memeriksa ruangan sebelum masuk, pintu dulu lalu jendela lalu pintu lagi, dan tidak pernah tahu bahwa ia melakukannya. Ia menghina orang ketika takut dan memuji orang ketika merasa bersalah, dan kedua hal itu dilakukannya dengan sangat buruk.

Ia menghitung segala sesuatu tanpa diminta. Jumlah anak tangga ke beranda dewan, jumlah pagar di petak atas, jumlah hari sampai Musim Tunas, jumlah orang di dalam ruangan mana pun yang ia masuki, dan ia menghitungnya dalam waktu yang terlalu singkat untuk disebut menghitung.

Pada umur sepuluh tahun ia memberi tahu guru sekolah Dunhollow bahwa pembagian giliran menimba air di sekolah itu salah, dan ia menerangkan alasannya dengan empat kalimat, dan ia benar, dan guru tersebut mengubahnya pada hari itu juga, lalu berjalan sampai ke rumah Liora pada sore harinya untuk mengatakan bahwa ia belum pernah dipermalukan dengan begitu sopan oleh anak berumur sepuluh tahun sepanjang tiga puluh tahun mengajar.

Dan ia mengeluh.

Ia mengeluh tentang kambing, tentang bau dapur, tentang hujan, tentang jalan ke sekolah yang menurutnya terlalu jauh padahal panjangnya tidak sampai enam ratus langkah, tentang kaum Rennet yang menurutnya berisik, tentang kursi, tentang sendok, tentang cuaca Musim Luruh di Dataran Morrowyn secara umum.

Pada tahun ketiga, Nyonya Senna Rennet berkata kepada Liora di beranda dewan bahwa desa sudah berhenti takut kepada anak itu, dan bahwa sebagian besar orang sekarang hanya menganggapnya menyebalkan.

“Itu kemajuan,” kata Liora.

“Itu kemajuan yang sangat besar, Nyonya Haleth.”

Perempuan itu duduk di beranda tersebut dan memandang ke lereng barat, tempat anak-anak kaum Haleth sedang mengerjakan sesuatu yang berisik di dekat sungai.

“Saya mau bertanya satu hal, dan saya bertanya sebagai pemegang keputusan, bukan sebagai cucu Odric Rennet,” katanya. “Apakah Anda membesarkan anak itu, atau Anda menunggu orang yang satunya?”

Liora Haleth memikirkannya cukup lama, karena pertanyaan itu adalah pertanyaan yang sudah ia ajukan kepada dirinya sendiri pada hampir setiap malam selama tiga tahun, dan karena ia tidak pernah sekali pun berhasil menjawabnya dengan jawaban yang ia percayai sepenuhnya.

“Dua-duanya,” katanya akhirnya. “Dan saya mengerjakan yang pertama dengan sungguh-sungguh, dan saya tidak akan berhenti mengerjakan yang pertama meskipun yang kedua tidak pernah datang. Itu yang bisa saya janjikan kepada dewan.”

“Itu cukup.”

“Itu tidak cukup,” kata Liora. “Tetapi itu yang ada.”

Satu kali, pada umur sebelas tahun, anak itu bertanya.

Mereka sedang berjalan pulang dari lereng barat pada sore hari Musim Tunas, pelan, karena kaki kanan Liora semakin buruk sejak dua tahun terakhir, dan anak itu sudah lama diam, yang merupakan tanda bahwa ia sedang menyusun sesuatu.

“Aku dulu jahat, ya?”

Liora Haleth berhenti di jalan tanah itu.

“Kenapa kamu bertanya begitu?”

“Karena semua orang tua di desa ini melihat aku dengan muka begitu,” kata anak itu. “Bukan takut. Yang satunya. Dan karena kalau aku tanya kamu tentang dulu, kamu selalu bilang nanti.”

Di jalan itu ada rumput Musim Tunas setinggi mata kaki dan di kejauhan ada dua orang yang sedang memperbaiki pagar, dan Liora Haleth memikirkan empat belas jawaban dan membuang tiga belas di antaranya.

“Kamu dulu keras kepala,” katanya. “Dan angkuh. Dan kamu menghina hampir semua orang yang kamu temui, termasuk aku, setiap hari, selama bertahun-tahun.”

Anak itu mendengarkannya dengan wajah yang semakin lama semakin masam.

“Jadi aku memang jahat.”

“Tidak,” kata Liora. “Kamu tidak jahat. Kamu cuma sangat susah disayangi, dan itu bukan hal yang sama.”

“Memangnya ada yang sayang?”

“Ada.”

“Siapa?”

“Nanti.”

“Kenapa nanti?”

“Karena kamu baru sebelas tahun.”

“Itu bukan alasan.”

“Bukan,” kata Liora. “Dan kamu sudah tahu itu, dan kamu tetap bertanya, dan itu sebabnya aku tidak akan menjawabnya hari ini.”

“Nanti,” kata Liora Haleth, dan anak itu mendorongnya dengan siku karena kesal, dan mereka berjalan pulang.

Keluhan itu disusun Liora di dalam kepalanya menjadi daftar, seperti ia menyusun segala sesuatu, dan daftar itu mencapai enam puluh satu butir pada akhir tahun keempat.

Tidak satu pun di antara keenam puluh satu butir itu adalah keluhan mengenai orang.

Ia mengeluhkan benda, cuaca, bau, jarak, dan makanan. Ia tidak pernah satu kali pun mengeluhkan seseorang di hadapan orang ketiga, dan Liora Haleth memperhatikan hal itu selama empat tahun tanpa pernah menyebutkannya, karena hal itu juga bukan hal yang diajarkan siapa pun kepadanya di Dunhollow.

Malam itu terjadi pada Musim Luruh Tahun Perjanjian 177.

Tidak ada yang istimewa pada malam tersebut. Hal itu yang selalu Liora ceritakan lebih dulu setiap kali ia menceritakannya kepada Nyonya Rennet, bahwa tidak ada apa-apa pada malam itu, tidak ada tanggal yang penting, tidak ada hal yang sedang diperingati, tidak ada apa pun.

Ia duduk di kursi di ruang depan rumahnya sendiri sampai larut, karena kakinya yang kanan sakit pada Musim Luruh dan karena berbaring membuatnya lebih sakit, dan ia tidak menyalakan perapian karena kayunya sedang disimpan untuk minggu depan.

Anak itu keluar dari kamarnya kira-kira pada jam kedua, dengan kaki telanjang di lantai papan, dengan rambut terang yang berantakan di satu sisi.

Umurnya dua belas tahun sekarang. Tingginya sudah sampai ke bahu Liora.

Ia berdiri di ambang pintu ruang depan itu dan memandang perempuan yang duduk di kursi tanpa perapian di tengah Musim Luruh, dan wajahnya berubah menjadi wajah yang sudah seratus tujuh puluh tahun dikenal Liora Haleth, yaitu wajah orang yang menemukan sesuatu yang menurutnya tidak masuk akal dan berniat menyampaikannya sekarang juga.

Ia masuk ke kamarnya lagi tanpa berkata apa-apa.

Ia keluar dengan selimutnya sendiri.

Lalu ia menyeberangi ruangan itu dan melemparkan selimut tersebut ke pangkuan Liora, dari jarak dua langkah, dengan tenaga yang sama sekali tidak perlu.

“Baunya kandang,” katanya. “Jangan berterima kasih, aku tidak mencucinya.”

Di ruang depan rumah itu ada bunyi angin di bawah pintu, dan jauh di lereng barat ada anjing kaum Rennet yang masih menggonggong pada jam yang sama setiap malam tanpa alasan, sebagaimana anjing kaum Rennet sudah menggonggong sejak sebelum Liora Haleth lahir.

Liora Haleth memegang selimut wol di pangkuannya dengan kedua tangan.

Lalu ia tertawa.

Ia tertawa dengan suara, keras, di dalam rumahnya sendiri pada jam kedua malam, sampai bahunya berguncang, sambil menangis pada saat yang sama, dan ia tidak bisa menghentikan salah satu dari keduanya selama hampir satu menit penuh.

Anak itu berdiri di tengah ruangan tersebut dengan tangan di sisi badannya dan memandanginya seperti orang memandangi kandang yang atapnya baru saja jatuh.

“Kenapa?” katanya. “Kamu kenapa?”

“Tidak apa-apa.”

“Itu bukan tidak apa-apa.” Anak itu melangkah satu langkah mendekat, lalu berhenti, karena ia memang tidak suka disentuh dan tidak suka menyentuh. “Aku cuma kasih selimut. Orang tidak begitu kalau cuma dikasih selimut.”

“Iya.”

“Jadi kenapa?”

Liora Haleth menarik selimut wol kasar yang dulu berbau kandang itu sampai ke dadanya, di kursi di ruang depan rumahnya sendiri, pada malam Musim Luruh Tahun Perjanjian 177, seratus tujuh puluh tiga tahun sesudah seorang anak berumur sebelas tahun melemparkan benda yang sama ke wajahnya di Istana Vaernholm dan pergi tanpa menoleh.

“Nanti,” katanya.

“Kamu selalu bilang nanti.”

“Iya,” kata Liora. “Dan suatu hari nanti itu akan datang, dan kamu akan menyesal pernah bertanya, dan kamu akan bilang bahwa aku bercerita terlalu panjang dan bahwa bagian tengahnya membosankan.”

Anak itu memikirkannya.

“Mungkin,” katanya.

Lalu ia pergi tidur, dan meninggalkan selimutnya di sana, dan tidak memintanya kembali keesokan paginya, dan tidak pernah memintanya kembali sesudah itu.
`
  },
  {
    id: 45,
    label: "Epilogue",
    judul: "Kenapa Kau Tidak Pernah Menurut?",
    waktu: "Malam hari ketiga puluh Musim Kelam, Tahun Perjanjian 199",
    tempat: "rumah pemegang keputusan kaum Haleth, Dunhollow, Dataran Morrowyn",
    sudut: "Ash kept by Liora",
    gambar: "perapian",
    sisi: "morrowyn",
    cuaca: "bara",
    musik: "bara",
    latar: "api",
    teks: String.raw`
Rumah itu rumah yang sama.

Atapnya sudah dua kali diganti dan dinding utaranya sudah diperbaiki tiga kali. Pintu kamar di ujung timur masih macet sedikit karena kayunya memuai sejak dua musim lalu dan masih harus diangkat dengan lutut. Tidak ada satu orang pun yang pernah memperbaikinya, karena pada suatu titik hal itu sudah berhenti menjadi kerusakan dan berubah menjadi kebiasaan rumah.

Dunhollow sendiri sudah tiga kali lebih besar daripada desa yang ditinggalkan seorang anak berumur sepuluh tahun pada hari ketiga Musim Luruh Tahun Perjanjian 1.

Ada dua sekolah sekarang. Ada jalan batu dari rumah dewan sampai ke jembatan, yang dikerjakan selama sebelas tahun oleh orang yang bergiliran menurut daftar. Petak atas masih petak atas, dan pagarnya masih diperiksa setiap musim, dan sumurnya masih diperiksa setiap musim, sebagaimana diperintahkan di dalam sepucuk surat yang hanya pernah dibaca oleh dua orang.

Di arsip kaum Haleth, di ruangan yang dibangun khusus untuk itu enam puluh tahun yang lalu, ada empat ratus tiga puluh tujuh nama yang ditulis dengan satu tangan yang sama, dari nama pertama sampai nama terakhir yang ia tuliskan sendiri tiga tahun sebelum malam itu.

Tidak ada satu nama pun yang hilang dari daftar tersebut karena nama itu tidak nyaman disimpan. Hal itu menjadi aturan tertulis kaum Haleth pada Tahun Perjanjian 120, dan pada Tahun Perjanjian 199 sudah hampir tidak ada seorang pun yang masih ingat bahwa aturan itu pernah diusulkan oleh satu orang saja dan sempat ditolak dua kali.

Liora Haleth berumur dua ratus delapan tahun.

[[tokoh:liora]]

Ia sudah tidak berjalan ke mana-mana sejak dua tahun terakhir, karena kaki kanannya tidak mau lagi menahan berat badannya. Dewan datang kepadanya sekarang, delapan orang di ruang depan setiap Musim Luruh, dengan sabar, dan ia sudah tiga kali meminta mereka memilih orang lain dan mereka sudah tiga kali menolak dengan alasan yang menurutnya sama sekali tidak masuk akal.

Malam itu ia duduk di kursinya di depan perapian yang menyala, karena kayunya sekarang selalu cukup, dengan selimut wol kasar berwarna kelabu yang sudah dua puluh dua tahun berada di kursi itu dan yang baunya tinggal bau wol tua dan asap.

Perempuan itu masuk kira-kira pada jam kedua, dengan kaki telanjang di lantai papan, seperti ia selalu berjalan di rumah itu sejak umur delapan tahun.

Tingginya sekarang sedikit lebih tinggi daripada Liora pada masa Liora masih bisa berdiri tegak. Rambutnya terang dan selalu rapi. Umurnya tiga puluh empat tahun menurut hitungan Dunhollow, dan ia berhenti tumbuh empat belas tahun yang lalu, pada tahun kedua puluh, sebagaimana seluruh kaumnya berhenti tumbuh pada tahun kedua puluh sejak sebelum ada perjanjian mana pun di dunia ini.

Liora Haleth menyaksikan hal itu terjadi dari kursi di ruang depan itu, selama dua tahun, tanpa mengatakan apa-apa kepada siapa pun, dan pada tahun kedua ia mendapati bahwa ia sedang menyaksikan satu-satunya hal di dalam hidupnya yang pernah ia saksikan dua kali dengan mata kepalanya sendiri.

Ia mengurus tiga hal di Dataran Morrowyn sekarang: arsip kaum Haleth, yang ia susun ulang seluruhnya dalam empat tahun dan yang menurut dewan sekarang adalah arsip terbaik di antara seluruh kaum; sekolah, tempat ia mengajar membaca dua hari dalam seminggu dan ditakuti oleh seluruh muridnya; dan perundingan dengan tiga kaum di sebelah timur, yang selalu dikirimi dia karena, kata Nyonya Rennet, tidak ada satu orang pun di seluruh dataran ini yang lebih sanggup membuat lawan bicara merasa bodoh tanpa melanggar satu pasal pun.

Di Dataran Morrowyn, orang sudah berhenti menoleh kepadanya di jalan sekitar sepuluh tahun yang lalu.

Hal itu memakan waktu enam belas tahun dan tidak pernah terjadi sepenuhnya di setiap tempat. Di Dunhollow ia dikenal sebagai orang yang menyusun arsip dan yang tidak pernah salah mengeja satu nama pun. Di desa-desa di sebelah utara ia masih dikenal sebagai vampir, dengan nada yang tidak ramah, oleh orang-orang tua yang mewarisi nada itu dari kakek mereka.

Ia tidak pernah membantah hal itu. Ia juga tidak pernah menjelaskan apa pun kepada siapa pun mengenai dirinya sendiri, dan menurut Liora Haleth itu adalah satu-satunya kebiasaan orang tersebut yang benar-benar tidak ia ajarkan kepadanya.

Tiga puluh satu orang dewasa di Dunhollow masih bergiliran setiap tiga hari. Daftarnya tidak pernah ia lihat. Ia sudah bertanya satu kali, pada umur enam belas tahun, dan jawabannya waktu itu satu kalimat pendek mengenai hal yang bukan urusannya, dan ia tidak pernah bertanya lagi.

Ia berhenti di ambang pintu ruang depan itu.

Liora mengenali cara berdirinya. Pintu dulu, lalu jendela, lalu pintu lagi.

Urutan itu tidak pernah berubah selama dua puluh enam tahun, dan tidak pernah satu kali pun orang itu menyadari bahwa ia mengerjakannya.

Liora sudah berhenti menghitungnya sekitar sepuluh tahun yang lalu, karena menghitung hal semacam itu adalah kebiasaan orang yang sedang mencari bukti, dan ia sudah tidak memerlukan bukti apa pun sejak lama.

“Kakak belum tidur.”

“Belum.”

Perempuan itu masuk dan duduk di lantai di sebelah kursi itu, dengan punggung bersandar ke kaki kursi, yang merupakan kebiasaan yang sudah dua puluh enam tahun diprotes oleh Liora Haleth dan yang tidak pernah berhenti dilakukannya.

Mereka diam cukup lama. Api di perapian itu bersuara dua kali.

Hal semacam itu sudah terjadi ribuan kali di ruangan tersebut dan tidak memerlukan satu patah kata pun dari siapa pun. Perempuan itu datang hampir setiap malam sejak Liora berhenti berjalan, selalu pada jam yang kira-kira sama, selalu tanpa diminta, dan selalu dengan alasan yang berbeda-beda, yang tidak satu pun di antaranya adalah alasan yang sebenarnya.

Pada tahun-tahun awal alasannya pekerjaan. Lalu alasannya cuaca. Lalu, selama kira-kira delapan tahun, alasannya kaki Liora, yang pada Musim Luruh selalu sakit dan yang menurut perempuan itu memerlukan seseorang untuk memeriksa apakah kayunya cukup.

Kayunya selalu cukup. Perempuan itu memeriksanya setiap malam.

Malam itu alasannya arsip. Ia membawa dua lembar daftar nama dan satu pertanyaan mengenai ejaan sebuah nama keluarga dari tahun kesembilan, dan ia meletakkan kedua lembar itu di lantai di sebelahnya dan tidak menyentuhnya lagi sampai pagi.

“Aku membaca surat keenam,” katanya.

Liora tidak bergerak.

Liora sudah tahu hal itu sejak empat tahun yang lalu.

Ia mengetahuinya dengan cara yang paling sederhana, yaitu karena papan ketiga dari pintu itu pada suatu pagi tidak berbunyi lagi ketika diinjak, dan karena satu-satunya cara papan itu berhenti berbunyi adalah apabila ada yang mengangkatnya dan memasangnya kembali dengan lebih rapi daripada orang yang memasangnya pertama kali.

Ia tidak pernah menyebutkannya selama empat tahun. Perempuan itu juga tidak. Keduanya tinggal di dalam rumah yang sama selama empat tahun itu sambil mengetahui hal yang sama dan tidak mengatakannya, dan kebiasaan semacam itu adalah satu-satunya warisan yang benar-benar berhasil diturunkan di antara mereka berdua.

Papan ketiga dari pintu di kamar ujung timur memang tidak pernah dipaku rapat selama delapan puluh enam tahun, dan tidak ada satu orang pun di rumah itu yang pernah dilarang membukanya, karena melarang berarti menjelaskan.

“Kapan?”

“Empat tahun yang lalu.” Perempuan itu memandang ke api. “Tulisannya tulisanku.”

“Iya.”

“Takarannya salah di dua tempat. Besi tuanya kebanyakan.”

“Mungkin.”

“Bukan mungkin. Aku sudah menghitungnya.” Ia menarik napas yang sebenarnya tidak ia perlukan, kebiasaan yang tidak diajarkan siapa pun kepadanya di Dunhollow dan yang tetap ia lakukan seumur hidupnya. “Aku menghitungnya selama empat tahun, Kak. Dan aku membaca seluruh arsip kaum ini, dan arsip kaum Rennet, dan sebelas surat yang Kakak kirim ke bekas wilayah Thorne, dan catatan dewan tahun seratus sebelas sampai seratus tujuh puluh tiga, seluruhnya, termasuk bagian yang Kakak coret.”

“Besi tua yang kebanyakan tidak akan membunuh siapa pun,” kata Liora.

“Tidak. Besi tua yang kebanyakan akan membuat takarannya meleset, dan takaran yang meleset akan membuat orang mengulanginya, dan orang yang mengulanginya akan mengira dirinya salah mengerjakan sesuatu yang sebenarnya sudah ia kerjakan dengan benar.” Ia memutar lembaran kertas di lantai itu dengan satu jari sampai letaknya lurus terhadap tepi papan. “Itu yang paling kejam dari surat tersebut. Bukan isinya.”

Liora Haleth tidak menjawab hal itu, karena hal itu sepenuhnya benar, dan karena ia sudah menghabiskan enam puluh dua tahun untuk mengetahuinya tanpa pernah berhasil menyusunnya menjadi satu kalimat.

“Aku sudah mengerjakannya ulang,” katanya. “Seluruhnya. Takarannya, bahannya, urutannya, dan bagian ketiga yang ditulis Nyonya Kalder di kertas itu. Aku menyalinnya ke dalam tiga berkas dan menyimpannya di tiga tempat yang berbeda.”

[[gambar:dunhollow-malam]]

“Kenapa tiga?”

“Karena gedung bisa terbakar,” katanya. “Aku tidak tahu dari mana aku tahu hal itu. Tetapi aku tahu.”

“Itu banyak sekali pekerjaan.”

“Aku juga memeriksa dua puluh tiga kuburan,” katanya. “Di tujuh wilayah. Aku tidak menggalinya. Aku hanya memeriksa catatannya, dan membandingkannya dengan daftar wilayah yang masih ada, dan menuliskan nama siapa saja yang tidak pernah masuk ke catatan mana pun.”

“Berapa?”

“Enam puluh tujuh.” Ia masih memandang api. “Pelayan manusia. Tidak satu pun dari keenam puluh tujuh orang itu ada di dalam arsip wilayah mana pun, karena daftar pelayan dibakar setiap akhir bulan supaya lemari dapurnya tidak penuh.”

Liora Haleth menutup matanya sebentar di kursi itu.

“Semuanya sudah kautuliskan?”

“Di arsip kita. Bukan di arsip mereka, karena arsip mereka sudah tidak ada.” Ia berhenti. “Aku tidak tahu nama belakang mereka. Aku cuma punya nama depan dan tempat.”

“Itu cukup.”

“Itu tidak cukup.”

“Memang tidak,” kata Liora. “Tetapi itu lebih banyak daripada yang pernah dikerjakan siapa pun di gedung itu selama empat ratus tahun.”

Perempuan itu tidak menjawab hal itu, dan api di perapian itu bersuara satu kali, dan di luar ada orang yang lewat di jalan batu dengan kereta yang satu rodanya berbunyi.

Perempuan itu mengangkat tangannya dan menempelkan telapak tangannya ke punggung tangan Liora Haleth yang berada di lengan kursi, sebentar saja, lalu menariknya lagi, karena ia memang tidak pernah suka menyentuh dan tidak pernah suka disentuh.

Tangan tersebut dingin, seperti tangan orang semacam itu selalu dingin, dan Liora Haleth tidak bergerak sedikit pun selama hal itu berlangsung, karena hal itu berlangsung mungkin tiga hitungan saja dan karena orang itu akan berhenti melakukannya untuk selama-lamanya apabila ada yang menanggapinya.

Di luar, angin Musim Kelam masuk lewat celah di bawah pintu, seperti ia selalu masuk lewat celah di bawah pintu rumah tersebut sejak rumah itu dibangun.

Di luar ada anak-anak kaum Rennet yang pulang terlambat dari lereng barat, dan suara mereka sampai ke ruang depan itu selama kira-kira setengah menit, lalu hilang di balik tikungan jalan batu.

Keduanya mendengarkan sampai suara itu habis.

“Anak Rennet yang paling kecil mematahkan pagar petak atas minggu lalu,” kata perempuan itu akhirnya.

“Aku dengar.”

“Dia memperbaikinya sendiri. Jelek sekali hasilnya.”

“Biarkan.”

“Aku sudah membiarkannya,” katanya. “Aku cuma memberitahunya bahwa pagar yang dipasang jelek akan patah lagi di tempat yang sama, dan bahwa kalau dia tidak mau mengerjakannya dua kali, lebih baik dikerjakan benar satu kali.”

“Itu kalimat siapa?”

Perempuan itu diam sebentar di lantai tersebut.

“Aku tidak tahu,” katanya. “Aku sering begitu. Ada kalimat yang keluar dari mulutku dan aku tahu persis bunyinya tetapi tidak tahu dari mana aku mendapatkannya.”

Liora Haleth memandang api di perapian itu dan tidak memberitahunya.

“Kakak tidak pernah cerita.”

“Tidak.”

“Sampai sekarang pun tidak.”

“Tidak.”

“Kenapa?”

Liora Haleth memikirkan jawabannya untuk kesekian kali dalam dua puluh enam tahun, dan jawabannya tetap sama seperti jawaban yang ia susun di lantai papan sebuah kamar pada pagi hari ketujuh Musim Kelam Tahun Perjanjian 173, ketika seorang anak berumur delapan tahun bertanya kepadanya siapa dia.

“Karena itu bukan punyamu,” katanya. “Itu punyaku.”

Ia sudah memeriksa jawaban itu berkali-kali selama dua puluh enam tahun sesudahnya, dari segala arah, dan selalu sampai pada kesimpulan yang sama, yaitu bahwa jawaban itu bukan kebaikan dan juga bukan kekejaman, melainkan satu-satunya hal yang masih sepenuhnya menjadi miliknya sendiri di seluruh dunia ini.

Seratus tahun pertengkaran. Satu malam di jalan tanah. Enam puluh dua tahun berjalan dengan tongkat ke tujuh wilayah. Semua itu ada di dalam ingatan satu orang saja, dan orang itu sudah memutuskan sejak lama bahwa beban semacam itu tidak diwariskan kepada siapa pun, paling tidak kepada orang yang justru menjadi sebabnya.

Ada satu hal lagi yang tidak pernah ia katakan kepada siapa pun, termasuk kepada dewan yang bertanya kepadanya dua kali dalam dua puluh enam tahun. Kalau malam itu dapat diulang, dan kalau ia diberi pilihan untuk pergi seperti yang diperintahkan kepadanya, ia akan tetap tinggal. Bukan karena ia merasa berjasa. Ia tinggal karena tidak ada tempat lain yang terpikir olehnya pada malam itu, dan karena orang yang menyuruhnya pergi adalah satu-satunya orang di dunia ini yang pernah mengatakan kepadanya bahwa namanya berarti abu yang disimpan supaya apinya bisa hidup lagi besok, lalu menertawakan arti itu selama seratus tahun, lalu mati sambil membuktikannya.

Api di perapian itu bersuara lagi. Di luar ada angin Musim Kelam, dan di lereng barat ada anjing yang menggonggong pada jam yang sama setiap malam tanpa alasan, keturunan kesekian dari anjing yang dulu menggonggong pada jam yang sama ketika Liora masih cukup muda untuk terganggu olehnya.

Perempuan itu tidak membantahnya, yang merupakan hal yang tidak pernah terjadi dalam dua puluh enam tahun, dan Liora menyadari hal itu terlambat kira-kira setengah menit.

Perempuan itu memandang api selama mungkin setengah menit.

Lalu ia berkata, dengan suara yang tidak keras sama sekali, dengan nada orang yang sedang mengeluhkan selimut:

“Waktu itu aku menyuruhmu pergi, Liora.”

Tangan Liora Haleth berhenti di lengan kursi itu.

Dua puluh enam tahun. Tidak sekali pun. Bukan di halaman sekolah, bukan di beranda dewan, bukan pada malam ia menggigit Harl Dunn, bukan pada malam-malam Musim Kelam ketika ia marah dan mengatakan hal-hal yang membuatnya tidak bisa tidur sampai pagi.

Kakak. Selalu Kakak, sejak hari kedua puluh enam, tanpa pernah diminta oleh siapa pun.

Di ruangan itu tidak ada yang berubah. Api tetap menyala. Angin tetap masuk lewat celah di bawah pintu. Anjing di lereng barat masih menggonggong pada jamnya.

Dan di lantai papan di sebelah kursi itu, dengan punggung bersandar ke kaki kursi dan wajah menghadap api, duduk seseorang yang baru saja memakai sebuah nama yang tidak pernah ia dengar dari siapa pun seumur hidupnya yang sekarang.

“Kenapa kau tidak pernah menurut?”

Di ruang depan rumah pemegang keputusan kaum Haleth, di ujung timur Dunhollow, pada malam hari ketiga puluh Musim Kelam Tahun Perjanjian 199, Liora Haleth menoleh ke samping, ke arah orang yang duduk di lantai di sebelah kursinya dengan punggung bersandar ke kaki kursi itu sebagaimana ia selalu duduk sejak umur delapan tahun.

Pertanyaan itu tidak diucapkan dengan nada menuduh, dan juga tidak dengan nada orang yang sedang menagih penjelasan.

Nadanya nada orang yang sedang mengeluhkan selimut, dan di seluruh dunia ini hanya ada satu orang yang mengetahui dengan tepat apa arti nada tersebut, dan orang itu sedang duduk di kursi di depan perapian dengan selimut wol kasar kelabu di pangkuannya.

Ia tidak bertanya sejak kapan, dan tidak bertanya seberapa banyak, dan tidak pernah bertanya kemudian, dan perempuan itu tidak pernah menjelaskannya kepada siapa pun selama sisa hidupnya yang panjang.

Api di perapian itu turun satu tingkat. Tidak ada yang bangkit untuk menambahkan kayu, meskipun kayunya cukup, dan meskipun keduanya tahu bahwa kayunya cukup.

Liora Haleth mengangkat tangannya dan meletakkannya di atas kepala orang itu, yang membiarkannya.

“Karena kau selalu bodoh soal itu, Eva,” katanya.

Dan selimut wol kasar berwarna kelabu itu masih ada di kursi tersebut pada pagi harinya, dan masih ada di sana bertahun-tahun sesudahnya, dan tidak pernah dicuci oleh siapa pun.
`
  }
];
