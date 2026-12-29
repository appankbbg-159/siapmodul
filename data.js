/* SiapAjar Fase A - data.js
   Berisi semua data/konfigurasi. Tampilan dan logika ada di index.html.
   Kalau file ini diubah, naikkan angka ?v= pada pemanggilnya di index.html. */
'use strict';

// ============================================================
// KONFIGURASI SUPABASE (isi sebelum upload ke GitHub)
// ============================================================
const SUPABASE_URL = 'https://zcpbblexnokqnrkabyba.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_yogry_dgt3sUzeGloPtvWw_SJmGwIXz'; // Publishable / Anon key Supabase
const SB_SESSION_KEY = 'siapajar_user_session_v2';

// ============================================================
// KONSTANTA UMUM
// ============================================================
const STORAGE_KEY = 'siapajar_fase_a_v1';

const DIMENSI_LIST = [
  'Keimanan & Ketakwaan terhadap Tuhan YME',
  'Kewargaan',
  'Penalaran Kritis',
  'Kreativitas',
  'Kolaborasi',
  'Kemandirian',
  'Kesehatan',
  'Komunikasi'
];

const HAMBATAN_LIST = [
  'Belum mengenal huruf / suku kata (Pra-membaca)',
  'Belum lancar berhitung benda konkret (1–20)',
  'Motorik halus menulis masih kaku',
  'Rentang fokus / konsentrasi pendek',
  'Pemalu / kesulitan komunikasi lisan',
  'Butuh instruksi visual & bertahap satu langkah'
];

const MAPEL_NAMES = {
  bindo: 'Bahasa Indonesia',
  mtk: 'Matematika',
  pancasila: 'Pendidikan Pancasila',
  pjok: 'PJOK',
  senirupa: 'Seni Rupa',
  pai: 'Pendidikan Agama Islam & Budi Pekerti'
};

const BULAN_NAMES = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

// ============================================================
// PRESET MAPEL: CP, TP, KKTP, contoh Modul Ajar
// ============================================================
// Bank Referensi Fase A (KepKa BSKAP 046/H/KR/2025 + Deep Learning 8-3-3-4)
const PRESETS = {
  bindo: {
    cp: [
      { elemen: 'Menyimak', rumusan: 'Memahami informasi dari teks nonsastra berbentuk teks aural (teks yang dibacakan dan/atau didengarkan) berupa percakapan yang berkaitan dengan diri, keluarga, dan/atau lingkungan sekitar; serta memahami pesan teks sastra berbentuk teks aural.' },
      { elemen: 'Membaca dan Memirsa', rumusan: 'Membaca kata-kata sederhana dengan fasih dari bacaan dan/atau tayangan yang dipirsa tentang diri, keluarga, kesehatan, dan lingkungan sekitar; serta memahami isi bacaan dan/atau tayangan yang dipirsa.' },
      { elemen: 'Berbicara dan Mempresentasikan', rumusan: 'Merespons dengan bertanya tentang sesuatu, menjawab, dan menanggapi komentar orang lain (teman, guru, dan orang dewasa) dengan baik dan santun dalam suatu percakapan tentang diri, keluarga, kesehatan, dan lingkungan; mengungkapkan perasaan dan gagasan secara lisan; serta menceritakan kembali isi informasi.' },
      { elemen: 'Menulis', rumusan: 'Menunjukkan keterampilan menulis permulaan dengan benar di atas kertas dan/atau melalui media digital; mengembangkan tulisan tangan yang semakin baik; dan menulis beberapa kalimat sederhana tentang diri, keluarga, dan lingkungan sekitar.' }
    ],
    tps: [
      { id: 'tp1', kode: 'BI-1.1', elemen: 'Menyimak', kelas: '1', smt: '1', jp: 12, materi: 'Bunyi Huruf & Perkenalan Diri', rumusan: 'Menyimak dan merespons percakapan sederhana tentang perkenalan diri serta membedakan bunyi huruf vokal dan konsonan awal.', prasyarat: true, dimensi: ['Komunikasi', 'Kemandirian'] },
      { id: 'tp2', kode: 'BI-1.2', elemen: 'Membaca dan Memirsa', kelas: '1', smt: '1', jp: 16, materi: 'Suku Kata (ba-bi-bu-be-bo) & Gambar', rumusan: 'Membaca suku kata dan kata sederhana berpola KV-KV tentang anggota tubuh dan keluarga berbantuan kartu gambar.', prasyarat: true, dimensi: ['Penalaran Kritis', 'Komunikasi'] },
      { id: 'tp3', kode: 'BI-1.3', elemen: 'Menulis', kelas: '1', smt: '2', jp: 14, materi: 'Menulis Permulaan & Kalimat Sederhana', rumusan: 'Menulis huruf tegak/lepas dengan posisi duduk dan pegang pensil benar serta menyusun 2–3 kata menjadi kalimat sederhana.', prasyarat: false, dimensi: ['Kemandirian', 'Kreativitas'] },
      { id: 'tp4', kode: 'BI-2.1', elemen: 'Membaca dan Memirsa', kelas: '2', smt: '1', jp: 16, materi: 'Teks Cerita & Tanda Baca Titik/Tanya', rumusan: 'Membaca nyaring teks pendek 4–6 kalimat tentang kegiatan sehari-hari dengan intonasi tepat dan memahami isi pesan cerita.', prasyarat: false, dimensi: ['Penalaran Kritis', 'Komunikasi'] },
      { id: 'tp5', kode: 'BI-2.2', elemen: 'Berbicara dan Mempresentasikan', kelas: '2', smt: '2', jp: 14, materi: 'Menceritakan Pengalaman & Lingkungan', rumusan: 'Menceritakan kembali isi teks sastra atau pengalaman pribadi tentang menjaga kebersihan lingkungan dengan bahasa yang santun.', prasyarat: false, dimensi: ['Komunikasi', 'Kolaborasi', 'Kewargaan'] }
    ],
    kktp: [
      { indikator: 'Mengidentifikasi bunyi huruf dan membaca suku kata berpola KV-KV', dasar: 'Mampu menunjuk 3–5 huruf vokal/konsonan dengan bimbingan guru', cukup: 'Mampu membaca suku kata terpisah dengan bantuan kartu gambar', baik: 'Mampu membaca kata sederhana (2 suku kata) secara mandiri', mahir: 'Mampu membaca kalimat sederhana 3–4 kata dengan lancar dan intonasi tepat' },
      { indikator: 'Menulis kata dan kalimat sederhana tentang diri/keluarga', dasar: 'Mampu menebalkan huruf dan menyalin 1–2 kata dengan bimbingan', cukup: 'Mampu menulis 2–3 kata sederhana meski ukuran huruf belum seragam', baik: 'Mampu menulis 1 kalimat sederhana dengan jarak kata yang rapi', mahir: 'Mampu menulis 2–3 kalimat sederhana dengan huruf kapital dan tanda titik tepat' }
    ],
    modul: {
      judul: 'Mengenal Suku Kata & Cerita Bergambar tentang Keluargaku',
      alokasi: '2 x 35 Menit (1 Pertemuan)',
      model: 'Metode SAS (Struktural Analitik Sintetik) & Shared Reading Big Book',
      karakterMateri: 'Materi faktual dan prosedural pengenalan kesadaran fonemik, penggabungan suku kata (KV-KV), serta pemahaman teks aural/visual tentang keluarga.',
      dimensi: ['Komunikasi', 'Kemandirian', 'Kolaborasi'],
      lintas: 'Pendidikan Pancasila (Mengenal anggota keluarga & aturan di rumah) dan Seni Rupa (Menggambar anggota keluarga).',
      pemantik: 'Siapa saja yang tinggal di rumahmu pagi ini? Yuk kita lihat gambar besar ini—huruf apa yang paling depan dari kata "IBU"?',
      kemitraan: 'Kolaborasi teman sebaya (tutor berpasangan) dan keterlibatan orang tua membacakan 1 cerita pendek 5 menit di rumah.',
      lingkungan: 'Sudut baca kelas dengan karpet nyaman, papan kartu kata magnet/flanel, dan suasana bebas rasa takut salah.',
      digital: 'Alternatif Luring: Kartu suku kata bergambar & Big Book cetak. Jika daring/proyektor tersedia: video lagu alfabet/suku kata.',
      awal: '1. Berkesadaran: Guru menyapa hangat, mengecek perasaan siswa dengan roda emosi (senang/semangat/mengantuk), dan mengajak latihan napas pelan 3 kali ("Tarik napas cium bunga, hembuskan tiup lilin").\n2. Menggembirakan: Menyanyikan lagu "A-I-U-E-O" sambil menepuk pundak teman.\n3. Asesmen awal cepat: Menunjukkan 3 kartu huruf (b, m, a) untuk memetakan siswa yang sudah siap dan yang perlu pendampingan.',
      memahami: '1. Guru membacakan Big Book "Pagi di Rumah Rara" dengan ekspresi suara yang menarik (Bermakna).\n2. Siswa mengamati gambar dan menjawab pertanyaan lisan sederhana tentang tokoh cerita.\n3. Guru mempraktikkan metode SAS: Kalimat utuh ("Ini ibu") -> diurai menjadi kata ("ini", "ibu") -> diurai menjadi suku kata ("i-ni", "i-bu") -> disusun kembali.',
      mengaplikasi: '1. Siswa berkelompok sesuai hasil pemetaan kesiapan (tanpa memberi label negatif).\n2. Permainan "Berburu Kartu Suku Kata": Siswa mencari pasangan suku kata yang sesuai dengan gambar benda di sekitar kelas.\n3. Kelompok berpasangan menyusun kata pada papan kata dan membacakannya bergantian.',
      merefleksi: '1. Siswa menempelkan stiker bintang pada gambar wajah (paham / masih butuh latihan) di papan refleksi.\n2. Guru menanyakan: "Kata baru apa yang paling kamu suka hari ini? Bagaimana perasaanmu saat bermain kartu?"\n3. Doa penutup dan pesan literasi bersama orang tua di rumah.',
      difKonten: 'Siswa berkemampuan rendah fokus pada 2 huruf konsonan (b, m) + vokal (a, i, u) dengan kartu bergambar berukuran besar dan tekstur huruf timbul/pasir.',
      difProses: 'Guru mendampingi kelompok kecil (meja pendampingan) dengan instruksi satu langkah demi satu langkah, menirukan bunyi mulut bersama-sama, dan jeda gerak tiap 10 menit.',
      difProduk: 'Siswa kemampuan rendah menunjukkan pemahaman dengan menjodohkan kartu gambar-kata atau menebalkan titik-titik kata, bukan menulis kalimat panjang.',
      lkpdA: 'Mencocokkan gambar (ibu, ayah, bola, buku) dengan kartu kata awal, lalu menebalkan 4 kata putus-putus sambil mengeja pelan bersama guru.',
      lkpdB: 'Melengkapi suku kata yang hilang pada 5 gambar bertema keluarga dan menyalinnya ke buku tulis bergaris.',
      lkpdC: 'Menyusun 4 kata acak menjadi kalimat sederhana dan menulis 2 kalimat cerita tentang kegiatan bersama keluarga.',
      asesAwal: 'Ceklis lisan 1 menit: mengenal 5 huruf vokal dan menggabungkan 2 suku kata sederhana (ba-ju, ma-ma).',
      asesFormatif: 'Lembar observasi saat permainan kartu suku kata (kemampuan mengidentifikasi bunyi awal dan kerja sama).',
      asesSumatif: 'Unjuk kerja membaca 5 kata sederhana & LKPD berdiferensiasi. Tindak lanjut: Siswa skor <40% mengikuti klinik baca 10 menit sebelum pulang dengan kartu SAS.',
      refleksiGuru: 'Apakah siswa berkemampuan rendah terlihat nyaman dan tidak tertekan? Media kartu mana yang paling membantu mereka mengenali suku kata?'
    }
  },
  mtk: {
    cp: [
      { elemen: 'Bilangan', rumusan: 'Menunjukkan pemahaman dan memiliki intuisi bilangan (number sense) pada bilangan cacah sampai 100; membaca, menulis, menentukan nilai tempat, membandingkan, mengurutkan, serta melakukan komposisi dan dekomposisi bilangan; melakukan operasi penjumlahan dan pengurangan menggunakan benda-benda konkret sampai 20; serta memahami pecahan setengah dan seperempat.' },
      { elemen: 'Aljabar', rumusan: 'Menunjukkan pemahaman makna simbol matematika "=" dalam suatu kalimat matematika yang terkait dengan penjumlahan dan pengurangan bilangan cacah sampai 20 menggunakan gambar; serta mengenal, meniru, dan melanjutkan pola bukan bilangan (gambar, warna, bunyi/gerakan).' },
      { elemen: 'Pengukuran', rumusan: 'Membandingkan panjang dan berat benda secara langsung, dan membandingkan durasi waktu; mengukur dan mengestimasi panjang benda menggunakan satuan tidak baku.' },
      { elemen: 'Geometri', rumusan: 'Mengenal berbagai bangun datar (segitiga, segiempat, segibanyak, lingkaran) dan bangun ruang (balok, kubus, kerucut, dan bola); melakukan komposisi dan dekomposisi bangun datar; serta menentukan posisi benda terhadap benda lain.' },
      { elemen: 'Analisis Data dan Peluang', rumusan: 'Mengurutkan, menyortir, mengelompokkan, membandingkan, dan menyajikan data dari banyak benda dengan menggunakan turus dan piktogram paling banyak 4 kategori.' }
    ],
    tps: [
      { id: 'tp1', kode: 'MTK-1.1', elemen: 'Bilangan', kelas: '1', smt: '1', jp: 16, materi: 'Membilang Benda Konkret 1–20', rumusan: 'Membilang, membaca, menulis, dan mengurutkan bilangan cacah 1 sampai 20 menggunakan benda konkret (stik es krim/batu/kancing).', prasyarat: true, dimensi: ['Penalaran Kritis', 'Kemandirian'] },
      { id: 'tp2', kode: 'MTK-1.2', elemen: 'Bilangan', kelas: '1', smt: '1', jp: 18, materi: 'Penjumlahan & Pengurangan s.d. 20', rumusan: 'Melakukan operasi penjumlahan dan pengurangan bilangan sampai 20 dengan bantuan benda konkret dan garis bilangan sederhana.', prasyarat: true, dimensi: ['Penalaran Kritis', 'Kolaborasi'] },
      { id: 'tp3', kode: 'MTK-1.3', elemen: 'Geometri', kelas: '1', smt: '2', jp: 12, materi: 'Bangun Datar di Sekitar Kelas', rumusan: 'Mengenal dan mengelompokkan bangun datar (segitiga, segiempat, lingkaran) dari benda-benda nyata di lingkungan sekolah.', prasyarat: false, dimensi: ['Kreativitas', 'Komunikasi'] },
      { id: 'tp4', kode: 'MTK-2.1', elemen: 'Bilangan', kelas: '2', smt: '1', jp: 18, materi: 'Nilai Tempat & Bilangan s.d. 100', rumusan: 'Menentukan nilai tempat puluhan dan satuan serta membandingkan bilangan cacah sampai 100 menggunakan ikatan stik puluhan.', prasyarat: false, dimensi: ['Penalaran Kritis', 'Kemandirian'] },
      { id: 'tp5', kode: 'MTK-2.2', elemen: 'Bilangan', kelas: '2', smt: '2', jp: 14, materi: 'Pecahan Setengah & Seperempat', rumusan: 'Menunjukkan pemahaman pecahan setengah dan seperempat melalui kegiatan membagi kertas lipat atau makanan sama banyak.', prasyarat: false, dimensi: ['Penalaran Kritis', 'Kolaborasi'] }
    ],
    kktp: [
      { indikator: 'Membilang dan menulis lambang bilangan 1–20 dengan benda konkret', dasar: 'Mampu membilang 1–10 dengan menunjuk benda satu per satu (korespondensi 1-1)', cukup: 'Mampu membilang 1–20 namun masih tertukar saat menulis lambang 12–19', baik: 'Mampu membilang dan menulis bilangan 1–20 dengan tepat secara mandiri', mahir: 'Mampu membilang, menulis, membandingkan, dan mengurai bilangan 1–20' },
      { indikator: 'Menyelesaikan penjumlahan sederhana sampai 20', dasar: 'Menjumlahkan 1–10 menggunakan benda konkret dengan bimbingan guru', cukup: 'Menjumlahkan sampai 15 dengan menghitung semua benda dari awal', baik: 'Menjumlahkan sampai 20 dengan teknik menghitung maju (counting on)', mahir: 'Menyelesaikan soal cerita penjumlahan sampai 20 dengan 2 cara berbeda' }
    ],
    modul: {
      judul: 'Penjumlahan Seru Sampai 20 dengan Stik Warna & Papan Hitung',
      alokasi: '2 x 35 Menit (1 Pertemuan)',
      model: 'Pendekatan CPA (Concrete–Pictorial–Abstract) & Bermain Peran Toko Kecil',
      karakterMateri: 'Konsep konseptual penggabungan dua kumpulan benda menjadi jumlah total (penjumlahan) melalui transisi benda nyata ke simbol matematika.',
      dimensi: ['Penalaran Kritis', 'Kolaborasi', 'Kemandirian'],
      lintas: 'Bahasa Indonesia (Membaca soal cerita pendek) & Pendidikan Pancasila (Jujur saat transaksi bermain toko).',
      pemantik: 'Ibu punya 6 permen, lalu Ayah memberi 4 permen lagi. Bagaimana cara paling cepat menghitung semua permennya tanpa salah hitung?',
      kemitraan: 'Orang tua diajak bermain hitung benda di dapur (sendok, buah) bersama anak.',
      lingkungan: 'Meja kelompok dilengkapi wadah manik-manik/stik es krim dan kartu angka 1–20.',
      digital: 'Luring penuh dengan manipulatif stik es krim, gelas angka, dan papan tulis mini.',
      awal: '1. Berkesadaran: Guru mengajak siswa tepuk fokus dan menghitung napas 1 sampai 5 bersama.\n2. Menggembirakan: Permainan "Tebak Jari" — guru mengangkat jari, siswa cepat menyebutkan jumlahnya.\n3. Asesmen awal: Meminta siswa mengambil 5 stik dari keranjang untuk mengecek korespondensi satu-satu.',
      memahami: '1. Tahap Konkret (Concrete): Siswa memegang 7 stik merah dan 5 stik biru, lalu menggabungkannya dalam satu gelas hitung.\n2. Tahap Gambar (Pictorial): Guru menggambar 7 lingkaran + 5 lingkaran di papan tulis dan mengenalkan arti simbol "+" dan "=".',
      mengaplikasi: '1. Permainan "Toko Mini Kelas": Siswa berbelanja 2 barang menggunakan kancing sebagai uang (jumlah total maks 20).\n2. Siswa menuliskan kalimat matematika hasil belanjanya pada lembar kerja sesuai level kesiapan.',
      merefleksi: '1. Siswa menceritakan cara mana yang paling mudah: menghitung dengan stik, gambar, atau jari.\n2. Guru memberi apresiasi atas usaha tiap anak, bukan hanya kecepatan menjawab.',
      difKonten: 'Siswa berkemampuan rendah menggunakan bilangan kecil (jumlah total maks 10) dan selalu disediakan wadah stik es krim berwarna kontras.',
      difProses: 'Bimbingan langsung tahap Konkret lebih lama sebelum pindah ke simbol angka; guru memandu menyentuh setiap stik sambil membilang suara keras.',
      difProduk: 'Siswa dapat menempelkan stiker jumlah benda atau melingkari angka jawaban yang sudah tersedia tanpa harus menulis banyak kalimat.',
      lkpdA: 'Menghitung gambar buah (maks 10), menempelkan lingkaran kertas sesuai jumlah, dan melingkari angka hasil penjumlahan.',
      lkpdB: 'Menyelesaikan 6 soal penjumlahan bergambar (1–20) dengan bantuan garis bilangan di bagian atas lembar.',
      lkpdC: 'Menyelesaikan 4 soal cerita kontekstual dan membuat 1 soal cerita penjumlahan sendiri untuk teman sebangku.',
      asesAwal: 'Observasi kemampuan membilang 1–10 dengan menunjuk benda secara tepat.',
      asesFormatif: 'Pengamatan langsung saat siswa menggunakan stik/kancing di permainan Toko Mini.',
      asesSumatif: 'Penyelesaian LKPD bertingkat. Tindak lanjut: Siswa yang masih menghitung salah pada 1–10 diberi latihan papan 10-frame selama 10 menit.',
      refleksiGuru: 'Apakah transisi dari stik konkret ke simbol angka terlalu cepat bagi kelompok perlu bimbingan?'
    }
  },
  pancasila: {
    cp: [
      { elemen: 'Pancasila', rumusan: 'Mengenal bendera negara, lagu kebangsaan, simbol dan sila-sila Pancasila dalam lambang negara Garuda Pancasila, dan menerapkan nilai-nilai Pancasila di lingkungan keluarga; serta mengenal para perumus Pancasila.' },
      { elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945', rumusan: 'Mengenal aturan di lingkungan keluarga; menceritakan contoh sikap mematuhi aturan di lingkungan keluarga; dan menunjukkan perilaku mematuhi aturan di lingkungan keluarga.' },
      { elemen: 'Bhinneka Tunggal Ika', rumusan: 'Mengidentifikasi dan menghargai identitas dirinya sesuai dengan jenis kelamin, hobi, bahasa, serta agama dan kepercayaan di lingkungan rumah dan sekolah.' },
      { elemen: 'Negara Kesatuan Republik Indonesia', rumusan: 'Mengenal karakteristik lingkungan tempat tinggal dan sekolah sebagai bagian dari wilayah Negara Kesatuan Republik Indonesia; serta mempraktikkan sikap dan perilaku menjaga lingkungan tempat tinggal dan sekolah.' }
    ],
    tps: [
      { id: 'tp1', kode: 'PP-1.1', elemen: 'Pancasila', kelas: '1', smt: '1', jp: 12, materi: 'Simbol Sila Pancasila', rumusan: 'Mengenal 5 simbol sila Pancasila pada Garuda Pancasila dan menghubungkannya dengan contoh sikap baik di rumah.', prasyarat: true, dimensi: ['Keimanan & Ketakwaan terhadap Tuhan YME', 'Kewargaan'] },
      { id: 'tp2', kode: 'PP-1.2', elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945', kelas: '1', smt: '2', jp: 12, materi: 'Aturan di Rumah & Sekolah', rumusan: 'Mengidentifikasi aturan sederhana di rumah dan kelas serta mempraktikkan sikap patuh aturan dengan gembira.', prasyarat: true, dimensi: ['Kemandirian', 'Kolaborasi'] },
      { id: 'tp3', kode: 'PP-2.1', elemen: 'Bhinneka Tunggal Ika', kelas: '2', smt: '1', jp: 12, materi: 'Keberagaman Teman di Sekolah', rumusan: 'Mengidentifikasi perbedaan hobi, ciri fisik, dan kebiasaan teman serta menunjukkan sikap saling menghargai.', prasyarat: false, dimensi: ['Kewargaan', 'Komunikasi'] },
      { id: 'tp4', kode: 'PP-2.2', elemen: 'Negara Kesatuan Republik Indonesia', kelas: '2', smt: '2', jp: 12, materi: 'Menjaga Lingkungan Sekolah', rumusan: 'Menceritakan karakteristik lingkungan sekolah dan mempraktikkan kerja bakti menjaga kebersihan kelas.', prasyarat: false, dimensi: ['Kolaborasi', 'Kewargaan', 'Kesehatan'] }
    ],
    kktp: [
      { indikator: 'Menyebutkan simbol sila Pancasila dan contoh penerapannya', dasar: 'Mampu menunjuk gambar bintang/rantai dengan bantuan isyarat guru', cukup: 'Mampu memasangkan 3–4 simbol Pancasila dengan bunyi silanya', baik: 'Mampu menyebutkan 5 simbol Pancasila dan 1 contoh sikap di rumah', mahir: 'Mampu menceritakan pengalaman pribadi menerapkan nilai Pancasila' }
    ],
    modul: {
      judul: 'Aku Anak Patuh Aturan & Mengenal Simbol Pancasila',
      alokasi: '2 x 35 Menit (1 Pertemuan)',
      model: 'Storytelling & Bermain Peran Kontekstual',
      karakterMateri: 'Penanaman nilai sikap dan pemahaman aturan sederhana yang langsung dipraktikkan di kelas dan rumah.',
      dimensi: ['Kewargaan', 'Kemandirian', 'Kolaborasi'],
      lintas: 'Bahasa Indonesia (Bercerita lisan tentang aturan di rumah).',
      pemantik: 'Apa yang terjadi di jalan raya kalau semua kendaraan tidak mau berhenti saat lampu merah?',
      kemitraan: 'Kartu "Bintang Kebaikan di Rumah" yang dicentang bersama orang tua.',
      lingkungan: 'Poster kesepakatan kelas bergambar yang mudah dipahami anak yang belum lancar membaca.',
      digital: 'Luring: Kartu gambar situasi "Patuh vs Tidak Patuh Aturan" & puzzle Garuda Pancasila.',
      awal: '1. Berkesadaran: Doa bersama dengan khidmat dan menyanyikan lagu Garuda Pancasila dengan sikap tegap.\n2. Menggembirakan: Permainan "Lampu Merah – Lampu Hijau" untuk melatih fokus dan kepatuhan aturan main.',
      memahami: '1. Guru menunjukkan 2 gambar besar: anak merapikan mainan vs anak membuang sampah sembarangan.\n2. Diskusi hangat: Mengapa kita perlu aturan di rumah dan di kelas? (Bermakna).',
      mengaplikasi: '1. Siswa berkelompok membuat "Poster Aturan Kelas" dengan menempel gambar kegiatan baik.\n2. Bermain peran singkat: antre mencuci tangan dan meminjam pensil teman dengan santun.',
      merefleksi: '1. Setiap siswa memilih 1 aturan yang akan ia jaga hari ini.\n2. Refleksi bersama: "Bagaimana perasaan kelas kita kalau semua saling membantu dan antre?"',
      difKonten: 'Menggunakan kartu bergambar tanpa teks panjang (ikon centang hijau dan silang merah) bagi siswa yang belum bisa membaca.',
      difProses: 'Pertanyaan diberikan secara lisan dengan pilihan ganda sederhana ("Yang baik gambar A atau B?"), tanpa mewajibkan menulis jawaban panjang.',
      difProduk: 'Siswa kemampuan rendah menempelkan stiker/gambar pada papan aturan atau memperagakan langsung sikap antre.',
      lkpdA: 'Mewarnai gambar anak yang mematuhi aturan di rumah dan memberi tanda centang pada 3 gambar perbuatan baik.',
      lkpdB: 'Menjodohkan gambar aturan dengan tempatnya (di rumah / di sekolah).',
      lkpdC: 'Menggambar 1 aturan kesepakatan keluarga dan menceritakan alasannya secara lisan di depan kelompok.',
      asesAwal: 'Tanya jawab lisan tentang kegiatan pagi sebelum berangkat sekolah.',
      asesFormatif: 'Observasi sikap antre, mendengar saat teman bicara, dan kerja sama selama membuat poster.',
      asesSumatif: 'Hasil penempelan kartu situasi & unjuk sikap. Tindak lanjut: Pembiasaan positif berulang dengan pengingat visual.',
      refleksiGuru: 'Apakah aturan kelas yang disepakati sudah dipahami oleh seluruh siswa termasuk yang kesulitan membaca?'
    }
  },
  pjok: {
    cp: [
      { elemen: 'Terampil Bergerak', rumusan: 'Mempraktikkan keterampilan gerak fundamental dan menerapkannya dalam berbagai situasi gerak yang berbeda; mengeksplorasi berbagai cara menggerakkan tubuh; serta memanipulasi objek dengan bagian tubuh dan dalam ruang yang berbeda.' },
      { elemen: 'Belajar melalui Gerak', rumusan: 'Mentaati peraturan untuk menumbuhkan fair play di dalam berbagai aktivitas jasmani; menerapkan strategi kolaborasi ketika berpartisipasi dalam aktivitas jasmani.' },
      { elemen: 'Bergaya Hidup Aktif', rumusan: 'Berpartisipasi di dalam berbagai aktivitas jasmani dan mengeksplorasi manfaatnya bagi kesehatan dan kebugaran.' },
      { elemen: 'Memilih Hidup yang Menyehatkan', rumusan: 'Mengenali gaya hidup aktif dan sehat, manfaat komponen makanan bergizi seimbang, dan informasi gizi pada produk makanan, serta mengenali situasi dan potensi yang berisiko terhadap kesehatan dan keselamatan.' }
    ],
    tps: [
      { id: 'tp1', kode: 'PJ-1.1', elemen: 'Terampil Bergerak', kelas: '1', smt: '1', jp: 12, materi: 'Gerak Lokomotor (Jalan, Lari, Lompat)', rumusan: 'Mempraktikkan gerak dasar lokomotor berjalan, berlari, dan melompat dengan koordinasi tubuh yang seimbang dalam permainan sederhana.', prasyarat: true, dimensi: ['Kesehatan', 'Kemandirian'] },
      { id: 'tp2', kode: 'PJ-1.2', elemen: 'Terampil Bergerak', kelas: '1', smt: '2', jp: 12, materi: 'Gerak Non-Lokomotor & Keseimbangan', rumusan: 'Mempraktikkan gerak menekuk, mengayun, dan berdiri satu kaki dengan aman dan gembira.', prasyarat: false, dimensi: ['Kesehatan', 'Kreativitas'] },
      { id: 'tp3', kode: 'PJ-2.1', elemen: 'Belajar melalui Gerak', kelas: '2', smt: '1', jp: 12, materi: 'Gerak Manipulatif Bola & Fair Play', rumusan: 'Mempraktikkan melempar dan menangkap bola besar secara berpasangan sambil mematuhi aturan main.', prasyarat: false, dimensi: ['Kolaborasi', 'Kesehatan'] },
      { id: 'tp4', kode: 'PJ-2.2', elemen: 'Memilih Hidup yang Menyehatkan', kelas: '2', smt: '2', jp: 12, materi: 'Senam Irama & Makanan Bergizi', rumusan: 'Mempraktikkan gerak berirama sederhana dan mengenali pilihan makanan bergizi seimbang sehari-hari.', prasyarat: false, dimensi: ['Kesehatan', 'Kemandirian'] }
    ],
    kktp: [
      { indikator: 'Koordinasi gerak lokomotor berjalan dan melompat melewati rintangan rendah', dasar: 'Berjalan lurus dengan bantuan garis/tanda dan bimbingan guru', cukup: 'Berjalan dan melompat dua kaki namun masih sering kehilangan keseimbangan', baik: 'Berjalan, berlari pelan, dan melompat dengan koordinasi baik', mahir: 'Melakukan rangkaian gerak lokomotor dengan lincah dan membantu teman' }
    ],
    modul: {
      judul: 'Petualangan Gerak Lokomotor: Jalan, Lari & Lompat Katak',
      alokasi: '2 x 35 Menit (1 Pertemuan)',
      model: 'Pembelajaran Berbasis Permainan Tradisional & Sirkuit Sederhana',
      karakterMateri: 'Keterampilan psikomotorik dasar anak Fase A melalui aktivitas jasmani yang aman dan menggembirakan.',
      dimensi: ['Kesehatan', 'Kolaborasi', 'Kemandirian'],
      lintas: 'Matematika (Menghitung jumlah lompatan 1–10) & Bahasa Indonesia (Mendengarkan instruksi gerak).',
      pemantik: 'Bagaimana cara katak berpindah tempat dari satu daun ke daun lainnya tanpa jatuh ke air?',
      kemitraan: 'Mengajak orang tua melakukan jalan pagi atau senam bersama 15 menit di akhir pekan.',
      lingkungan: 'Halaman sekolah/lapangan yang rata, aman dari benda tajam, ditandai simpai atau kapur warna.',
      digital: 'Luring penuh dengan peluit, simpai/tali rafia, dan cone sederhana.',
      awal: '1. Berkesadaran: Mengecek kondisi kesehatan siswa dan mengajak merasakan detak jantung sebelum bergerak.\n2. Pemanasan Menggembirakan: Permainan "Ikuti Gerak Hewan" (jalan bebek, lompat kelinci).',
      memahami: 'Guru mencontohkan posisi lutut saat mendarat agar tidak sakit (menekuk lutut sedikit) dan menjelaskan batas area aman.',
      mengaplikasi: 'Sirkuit 3 Pos: Pos 1 Jalan di garis lurus, Pos 2 Lari zig-zag pelan, Pos 3 Lompat katak masuk ke lingkaran simpai.',
      merefleksi: 'Pendinginan sambil duduk melingkar, menarik napas dalam, dan menyebutkan bagian tubuh mana yang terasa kuat hari ini.',
      difKonten: 'Jarak lompatan dan tinggi rintangan diturunkan khusus pada jalur alternatif bagi siswa yang motoriknya masih kaku atau pemalu.',
      difProses: 'Siswa diperbolehkan melangkah lebar terlebih dahulu sebelum melompat dengan dua kaki, didampingi guru atau teman sebaya.',
      difProduk: 'Penilaian ditekankan pada keberanian mencoba dan kemajuan pribadi, bukan kecepatan paling cepat.',
      lkpdA: 'Melingkari gambar gerakan berjalan dan melompat yang aman (penilaian di kelas).',
      lkpdB: 'Mengurutkan 3 gambar tahapan lompat katak (siap – melompat – mendarat).',
      lkpdC: 'Mencatat berapa kali lompatan yang berhasil dilakukan tanpa keluar lingkaran.',
      asesAwal: 'Cek kesiapan fisik, sepatu/alas kaki aman, dan keseimbangan berdiri 5 detik.',
      asesFormatif: 'Ceklis observasi koordinasi dan sportivitas saat bergiliran di sirkuit.',
      asesSumatif: 'Unjuk kerja praktik gerak lokomotor. Tindak lanjut: Latihan keseimbangan berjalan di garis lurus secara bertahap.',
      refleksiGuru: 'Apakah semua siswa aktif bergerak tanpa ada yang merasa minder atau tertinggal?'
    }
  },
  senirupa: {
    cp: [
      { elemen: 'Mengalami', rumusan: 'Mengamati, mengenal, merekam, dan menuangkan pengalaman kesehariannya secara visual dengan menggunakan garis pijak dan proporsi meskipun masih berdasarkan penglihatan sendiri.' },
      { elemen: 'Menciptakan', rumusan: 'Menciptakan karya seni rupa dengan menggunakan berbagai bahan, alat, dan prosedur dasar (menggambar, mewarnai, menggunting, menempel) secara aman.' },
      { elemen: 'Merefleksikan', rumusan: 'Mengenali dan menceritakan fokus dari karya yang diciptakan atau dilihatnya (dari teman sebaya maupun karya seni) secara sederhana.' },
      { elemen: 'Berpikir dan Bekerja Artistik', rumusan: 'Menunjukkan kesadaran terhadap prosedur penggunaan alat dan bahan seni secara bertanggung jawab serta menjaga kebersihan area kerja.' },
      { elemen: 'Berdampak', rumusan: 'Menciptakan karya sendiri yang sesuai dengan perasaan atau minatnya dan bermanfaat bagi lingkungan sekitar.' }
    ],
    tps: [
      { id: 'tp1', kode: 'SR-1.1', elemen: 'Mengalami', kelas: '1', smt: '1', jp: 10, materi: 'Unsur Garis, Bentuk & Warna', rumusan: 'Mengidentifikasi berbagai jenis garis (lurus, lengkung, zig-zag) dan warna primer dari benda di lingkungan sekitar.', prasyarat: true, dimensi: ['Kreativitas', 'Kemandirian'] },
      { id: 'tp2', kode: 'SR-1.2', elemen: 'Menciptakan', kelas: '1', smt: '2', jp: 12, materi: 'Kolase Bahan Alam / Kertas', rumusan: 'Membuat karya kolase sederhana menggunakan sobekan kertas atau daun kering dengan rapi dan aman.', prasyarat: false, dimensi: ['Kreativitas', 'Kesehatan'] },
      { id: 'tp3', kode: 'SR-2.1', elemen: 'Merefleksikan', kelas: '2', smt: '1', jp: 12, materi: 'Menggambar Ekspresif & Cerita Karya', rumusan: 'Menggambar pengalaman liburan atau lingkungan rumah dengan warna cerah dan menceritakan karya secara lisan.', prasyarat: false, dimensi: ['Komunikasi', 'Kreativitas'] },
      { id: 'tp4', kode: 'SR-2.2', elemen: 'Berdampak', kelas: '2', smt: '2', jp: 12, materi: 'Karya Hiasan Kelas 3 Dimensi', rumusan: 'Menciptakan karya seni sederhana dari bahan bekas/alam sebagai hiasan kelas yang rapi.', prasyarat: false, dimensi: ['Kreativitas', 'Kolaborasi'] }
    ],
    kktp: [
      { indikator: 'Menggunakan unsur garis dan warna dalam karya gambar/kolase', dasar: 'Mampu memegang krayon/lem dan menempelkan 3–4 potongan besar dengan bantuan', cukup: 'Mampu membuat pola garis/kolase sederhana meski belum penuh', baik: 'Mampu mengombinasikan 3 jenis garis dan warna dengan rapi', mahir: 'Mampu menciptakan karya kreatif penuh detail dan menceritakan maknanya' }
    ],
    modul: {
      judul: 'Eksplorasi Garis & Kolase Daun Kering di Sekitar Sekolah',
      alokasi: '2 x 35 Menit (1 Pertemuan)',
      model: 'Project-Based Learning Sederhana (Pameran Mini Kelas)',
      karakterMateri: 'Keterampilan motorik halus dan ekspresi estetika anak melalui media alam yang mudah ditemukan.',
      dimensi: ['Kreativitas', 'Kemandirian', 'Komunikasi'],
      lintas: 'Bahasa Indonesia (Menceritakan isi karya) & Pendidikan Pancasila (Menjaga kebersihan kelas).',
      pemantik: 'Lihat daun-daun kering yang jatuh di halaman—bisa kita sulap jadi bentuk hewan apa ya?',
      kemitraan: 'Mengumpulkan daun kering/ranting kecil bersama orang tua dari halaman rumah.',
      lingkungan: 'Meja kerja beralas koran bekas dan pojok pajang "Galeri Karyaku".',
      digital: 'Luring: Daun kering, lem kertas, krayon, dan kertas gambar.',
      awal: '1. Berkesadaran: Mengamati bentuk urat daun dengan teliti selama 1 menit.\n2. Menggembirakan: Menggambar garis di udara mengikuti irama tepuk tangan guru.',
      memahami: 'Guru memperagakan cara menempel daun tanpa membuat kertas robek dan cara membedakan garis lurus serta lengkung.',
      mengaplikasi: 'Siswa menata daun kering menjadi bentuk ikan/kupu-kupu/pohon di kertas gambar, lalu menambahkan hiasan garis dengan krayon.',
      merefleksi: 'Galeri Berjalan (Gallery Walk): Siswa melihat karya teman dan menempelkan stiker senyum di karya favorit.',
      difKonten: 'Bagi siswa dengan motorik halus lemah, disediakan pola gambar besar (outline) dan potongan daun/kertas yang sudah siap tempel.',
      difProses: 'Guru membantu mengoleskan lem secukupnya jika anak masih kesulitan mengontrol botol lem.',
      difProduk: 'Karya dinilai dari keunikan ide dan kerapian sesuai kemampuan individu, bukan kemiripan dengan contoh guru.',
      lkpdA: 'Menempelkan 3–4 daun utuh pada pola gambar ikan yang sudah digambar guru.',
      lkpdB: 'Membuat kolase hewan/tumbuhan dari daun kering dan menambahkan bingkai garis warna.',
      lkpdC: 'Membuat kolase bertema pemandangan lengkap dengan latar belakang dan menuliskan judul karyanya.',
      asesAwal: 'Cek kemampuan memegang krayon dan menggunting/menyobek kertas dengan aman.',
      asesFormatif: 'Observasi ketekunan, cara menggunakan lem, dan kebersihan meja kerja.',
      asesSumatif: 'Hasil karya kolase dan cerita lisan 1–2 kalimat. Tindak lanjut: Latihan meremas plastisin/kertas untuk melatih otot jari.',
      refleksiGuru: 'Apakah waktu 70 menit cukup untuk proses menempel sekaligus membersihkan meja kerja?'
    }
  },
  pai: {
    cp: [
      { elemen: 'Al-Qur\'an dan Hadis', rumusan: 'Memahami huruf hijaiah berharakat, huruf hijaiah bersambung, Surah al-Fatihah, beberapa surah pendek Al-Qur\'an, dan hadis tentang kebersihan.' },
      { elemen: 'Akidah', rumusan: 'Memahami rukun iman, iman kepada Allah Swt., beberapa asmaulhusna, dan iman kepada malaikat.' },
      { elemen: 'Akhlak', rumusan: 'Memahami akhlak terhadap Allah Swt. dengan menyucikan dan memuji-Nya, serta akhlak terhadap diri sendiri dan sesama seperti berkata baik, jujur, kasih sayang, dan berbakti kepada orang tua.' },
      { elemen: 'Fikih', rumusan: 'Memahami rukun Islam, syahadatain, tata cara bersuci (wudu), salat fardu, azan, iqamah, zikir, dan doa setelah salat.' },
      { elemen: 'Sejarah Peradaban Islam', rumusan: 'Memahami kisah beberapa nabi dan rasul seperti Nabi Adam a.s., Nabi Nuh a.s., dan Nabi Muhammad saw. pada masa kanak-kanak.' }
    ],
    tps: [
      { id: 'tp1', kode: 'PAI-1.1', elemen: 'Al-Qur\'an dan Hadis', kelas: '1', smt: '1', jp: 12, materi: 'Huruf Hijaiah Berharakat & Surah Al-Fatihah', rumusan: 'Mengenal huruf hijaiah berharakat fathah, kasrah, dammah serta melafalkan Surah al-Fatihah dengan tartil.', prasyarat: true, dimensi: ['Keimanan & Ketakwaan terhadap Tuhan YME', 'Kemandirian'] },
      { id: 'tp2', kode: 'PAI-1.2', elemen: 'Akidah', kelas: '1', smt: '1', jp: 10, materi: 'Rukun Iman & Kasih Sayang Allah', rumusan: 'Menyebutkan 6 Rukun Iman secara berurutan dan menunjukkan sikap syukur atas ciptaan Allah.', prasyarat: false, dimensi: ['Keimanan & Ketakwaan terhadap Tuhan YME'] },
      { id: 'tp3', kode: 'PAI-1.3', elemen: 'Fikih', kelas: '1', smt: '2', jp: 12, materi: 'Rukun Islam & Tata Cara Wudu', rumusan: 'Mempraktikkan urutan tata cara bersuci (wudu) dengan benar dan tertib.', prasyarat: false, dimensi: ['Keimanan & Ketakwaan terhadap Tuhan YME', 'Kesehatan'] },
      { id: 'tp4', kode: 'PAI-2.1', elemen: 'Akhlak', kelas: '2', smt: '1', jp: 12, materi: 'Perilaku Terpuji: Jujur & Sayang Sesama', rumusan: 'Menjelaskan dan membiasakan sikap jujur serta berkata baik kepada orang tua, guru, dan teman.', prasyarat: false, dimensi: ['Keimanan & Ketakwaan terhadap Tuhan YME', 'Komunikasi', 'Kewargaan'] },
      { id: 'tp5', kode: 'PAI-2.2', elemen: 'Sejarah Peradaban Islam', kelas: '2', smt: '2', jp: 12, materi: 'Kisah Keteladanan Nabi Muhammad saw.', rumusan: 'Menceritakan kembali kisah masa kanak-kanak Nabi Muhammad saw. dan meneladani sifat jujurnya.', prasyarat: false, dimensi: ['Keimanan & Ketakwaan terhadap Tuhan YME', 'Komunikasi'] }
    ],
    kktp: [
      { indikator: 'Mengenal dan melafalkan huruf hijaiah berharakat fathah, kasrah, dammah', dasar: 'Mampu menirukan pelafalan 5–8 huruf hijaiah secara lisan bersama guru', cukup: 'Mampu membaca huruf hijaiah berharakat fathah dengan bantuan kartu huruf', baik: 'Mampu membaca huruf hijaiah berharakat fathah, kasrah, dammah dengan tepat', mahir: 'Mampu membaca rangkaian 2–3 huruf hijaiah berharakat dengan lancar' }
    ],
    modul: {
      judul: 'Cinta Al-Qur\'an: Mengenal Huruf Hijaiah Berharakat dengan Ceria',
      alokasi: '2 x 35 Menit (1 Pertemuan)',
      model: 'Talaqqi Musyafahah (Meniru Langsung) & Permainan Kartu Hijaiah',
      karakterMateri: 'Pengenalan makharijul huruf dasar dan tanda baca harakat secara bertahap dan menyenangkan.',
      dimensi: ['Keimanan & Ketakwaan terhadap Tuhan YME', 'Kemandirian', 'Kolaborasi'],
      lintas: 'Bahasa Indonesia (Membedakan bunyi huruf) & Seni Rupa (Mewarnai kaligrafi huruf hijaiah).',
      pemantik: 'Siapa yang tahu, mengapa huruf Alif bisa berbunyi "a", "i", atau "u"? Yuk kita lihat tanda garisnya!',
      kemitraan: 'Orang tua menyimak pelafalan 3 huruf hijaiah anak di rumah selama 5 menit sebelum tidur.',
      lingkungan: 'Ruang kelas bersih, poster huruf hijaiah berwarna, dan tempat duduk melingkar.',
      digital: 'Luring: Kartu flashcard hijaiah berharakat & papan tulis mini.',
      awal: '1. Berkesadaran: Membaca doa belajar bersama dengan tenang dan penuh harap.\n2. Menggembirakan: Menyanyikan lagu huruf hijaiah sambil bertepuk tangan.',
      memahami: '1. Guru mencontohkan bunyi harakat Fathah (mulut terbuka "a"), Kasrah (tersenyum "i"), Dammah (bibir membulat "u").\n2. Siswa menirukan gerakan bibir bersama-sama (Talaqqi).',
      mengaplikasi: '1. Permainan "Tebak Harakat": Guru menunjukkan kartu huruf, siswa menjawab sambil mempraktikkan gerakan tangan (atas=fathah, bawah=kasrah, depan=dammah).\n2. Kelompok berpasangan menyusun kartu 3 huruf berharakat.',
      merefleksi: 'Siswa bersama guru melafalkan ulang huruf yang dipelajari dan bersyukur bisa belajar membaca Al-Qur\'an.',
      difKonten: 'Siswa yang belum mengenal huruf difokuskan pada 4 huruf awal (Alif, Ba, Ta, Tsa) berharakat fathah saja terlebih dahulu.',
      difProses: 'Pendampingan talaqqi langsung tatap muka 1-on-1 agar anak melihat bentuk bibir guru saat melafalkan huruf.',
      difProduk: 'Penilaian lisan bertahap dan kegiatan mewarnai huruf hijaiah sebagai penguat memori visual.',
      lkpdA: 'Mewarnai huruf Alif, Ba, Ta berharakat fathah dan melafalkannya di hadapan guru.',
      lkpdB: 'Menjodohkan 6 huruf hijaiah dengan bunyi harakatnya (fathah/kasrah/dammah).',
      lkpdC: 'Menebalkan dan membaca 6 rangkaian 2 huruf hijaiah berharakat berbeda.',
      asesAwal: 'Mengetahui siswa yang sudah belajar Iqra/TPQ dan yang belum mengenal huruf sama sekali.',
      asesFormatif: 'Observasi ketepatan pelafalan dan gerakan tangan saat permainan Tebak Harakat.',
      asesSumatif: 'Tes lisan pelafalan 5 kartu huruf. Tindak lanjut: Bimbingan Iqra/kartu huruf 5 menit di awal jam istirahat.',
      refleksiGuru: 'Apakah metode gerakan tangan membantu siswa berkemampuan rendah membedakan fathah, kasrah, dan dammah?'
    }
  }
};

// ============================================================
// BANK REFERENSI TP
// ============================================================
const TP_REF_BANK = {
  bindo: {
    'Menyimak': [
      { materi: 'Menyimak Percakapan Diri & Keluarga', rumusan: 'Menyimak dan merespons informasi lisan dari teks percakapan sederhana tentang diri dan keluarga dengan sikap santun.', jp: 10, prasyarat: true, dim: ['Komunikasi', 'Kemandirian'] },
      { materi: 'Memahami Pesan Cerita Aural (Dongeng/Fabel)', rumusan: 'Mengidentifikasi tokoh dan pesan baik dari teks sastra yang dibacakan guru secara lisan.', jp: 12, prasyarat: false, dim: ['Penalaran Kritis', 'Komunikasi'] }
    ],
    'Membaca dan Memirsa': [
      { materi: 'Mengenal Huruf & Suku Kata KV-KV', rumusan: 'Mengenali bunyi huruf dan membaca suku kata sederhana berpola KV-KV berbantuan kartu kata bergambar.', jp: 14, prasyarat: true, dim: ['Kemandirian', 'Komunikasi'] },
      { materi: 'Membaca Nyaring & Memahami Gambar', rumusan: 'Membaca kata dan kalimat sederhana dengan lafal jelas serta menceritakan informasi dari gambar/tayangan yang dipirsa.', jp: 14, prasyarat: false, dim: ['Penalaran Kritis', 'Komunikasi'] }
    ],
    'Berbicara dan Mempresentasikan': [
      { materi: 'Bertanya & Menanggapi dengan Santun', rumusan: 'Mengajukan pertanyaan sederhana dan menanggapi komentar teman/guru menggunakan bahasa yang santun.', jp: 10, prasyarat: false, dim: ['Komunikasi', 'Kolaborasi'] },
      { materi: 'Menceritakan Kembali Pengalaman Diri', rumusan: 'Menceritakan kembali pengalaman sehari-hari di rumah atau sekolah secara lisan dengan percaya diri.', jp: 12, prasyarat: false, dim: ['Komunikasi', 'Kreativitas'] }
    ],
    'Menulis': [
      { materi: 'Menulis Permulaan & Menyalin Kata', rumusan: 'Menunjukkan cara memegang alat tulis yang benar, menebalkan huruf, dan menulis kata sederhana tentang diri dan keluarga.', jp: 12, prasyarat: true, dim: ['Kemandirian'] },
      { materi: 'Menulis Kalimat Sederhana', rumusan: 'Menulis 2–3 kalimat sederhana tentang kegiatan sehari-hari dengan huruf kapital awal kalimat dan tanda titik.', jp: 14, prasyarat: false, dim: ['Kreativitas', 'Komunikasi'] }
    ]
  },
  mtk: {
    'Bilangan': [
      { materi: 'Membilang & Mengenal Bilangan 1–20', rumusan: 'Membilang, membaca, menulis, dan mengurutkan bilangan cacah 1–20 menggunakan benda konkret.', jp: 14, prasyarat: true, dim: ['Penalaran Kritis', 'Kemandirian'] },
      { materi: 'Penjumlahan & Pengurangan s.d. 20', rumusan: 'Menyelesaikan operasi penjumlahan dan pengurangan sampai 20 menggunakan benda konkret dan gambar.', jp: 16, prasyarat: true, dim: ['Penalaran Kritis', 'Kolaborasi'] },
      { materi: 'Nilai Tempat Puluhan & Satuan (s.d. 100)', rumusan: 'Menentukan nilai tempat puluhan dan satuan serta membandingkan bilangan cacah sampai 100.', jp: 16, prasyarat: false, dim: ['Penalaran Kritis'] },
      { materi: 'Pecahan Setengah & Seperempat', rumusan: 'Mengenal pecahan setengah dan seperempat melalui kegiatan membagi benda atau kertas sama banyak.', jp: 12, prasyarat: false, dim: ['Penalaran Kritis', 'Kolaborasi'] }
    ],
    'Aljabar': [
      { materi: 'Makna Simbol "=" dalam Penjumlahan', rumusan: 'Memahami makna simbol "=" sebagai kesamaan nilai dalam kalimat matematika penjumlahan/pengurangan sampai 20.', jp: 10, prasyarat: false, dim: ['Penalaran Kritis'] },
      { materi: 'Pola Gambar, Warna & Gerakan', rumusan: 'Mengenal, meniru, dan melanjutkan pola berulang bukan bilangan (gambar, warna, atau bunyi/gerakan).', jp: 10, prasyarat: true, dim: ['Kreativitas', 'Penalaran Kritis'] }
    ],
    'Pengukuran': [
      { materi: 'Membandingkan Panjang & Berat Langsung', rumusan: 'Membandingkan panjang dan berat dua benda secara langsung (lebih panjang/pendek, lebih berat/ringan).', jp: 10, prasyarat: true, dim: ['Penalaran Kritis'] },
      { materi: 'Mengukur Panjang Satuan Tidak Baku', rumusan: 'Mengukur dan mengestimasi panjang benda di kelas menggunakan satuan tidak baku (jengkal, langkah, atau stik).', jp: 10, prasyarat: false, dim: ['Kemandirian', 'Kolaborasi'] }
    ],
    'Geometri': [
      { materi: 'Mengenal Bangun Datar Sekitar', rumusan: 'Mengenal dan mengelompokkan bangun datar (segitiga, segiempat, lingkaran) dari benda di sekitar.', jp: 10, prasyarat: true, dim: ['Kreativitas', 'Penalaran Kritis'] },
      { materi: 'Mengenal Bangun Ruang & Posisi Benda', rumusan: 'Mengenal bangun ruang (kubus, balok, bola, kerucut) dan menentukan posisi benda (atas, bawah, depan, belakang).', jp: 12, prasyarat: false, dim: ['Penalaran Kritis', 'Komunikasi'] }
    ],
    'Analisis Data dan Peluang': [
      { materi: 'Mengelompokkan Data & Piktogram Sederhana', rumusan: 'Mengurutkan, mengelompokkan banyak benda, dan menyajikan data sederhana dengan turus atau gambar (piktogram).', jp: 10, prasyarat: false, dim: ['Penalaran Kritis', 'Komunikasi'] }
    ]
  },
  pancasila: {
    'Pancasila': [
      { materi: 'Bendera, Lagu Kebangsaan & Simbol Pancasila', rumusan: 'Mengenal bendera Merah Putih, lagu Indonesia Raya, serta 5 simbol sila pada lambang Garuda Pancasila.', jp: 10, prasyarat: true, dim: ['Kewargaan', 'Keimanan & Ketakwaan terhadap Tuhan YME'] },
      { materi: 'Penerapan Nilai Pancasila di Keluarga', rumusan: 'Menceritakan dan mempraktikkan contoh sikap sesuai sila-sila Pancasila di lingkungan keluarga.', jp: 12, prasyarat: false, dim: ['Kewargaan', 'Kolaborasi'] }
    ],
    'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945': [
      { materi: 'Mengenal & Mematuhi Aturan di Rumah/Kelas', rumusan: 'Mengenal aturan sederhana di rumah dan kelas serta menunjukkan perilaku mematuhi aturan dengan tertib.', jp: 12, prasyarat: true, dim: ['Kemandirian', 'Kewargaan'] }
    ],
    'Bhinneka Tunggal Ika': [
      { materi: 'Mengenal Identitas Diri & Menghargai Teman', rumusan: 'Mengidentifikasi identitas diri (hobi, bahasa, ciri khas) dan menghargai perbedaan teman di sekolah.', jp: 12, prasyarat: false, dim: ['Kewargaan', 'Komunikasi'] }
    ],
    'Negara Kesatuan Republik Indonesia': [
      { materi: 'Menjaga Kebersihan Lingkungan Rumah & Sekolah', rumusan: 'Mengenal lingkungan tempat tinggal dan sekolah serta mempraktikkan sikap menjaga kebersihan bersama.', jp: 12, prasyarat: false, dim: ['Kolaborasi', 'Kesehatan', 'Kewargaan'] }
    ]
  },
  pjok: {
    'Terampil Bergerak': [
      { materi: 'Gerak Lokomotor (Jalan, Lari, Lompat)', rumusan: 'Mempraktikkan gerak dasar lokomotor berjalan, berlari, dan melompat dengan koordinasi seimbang.', jp: 12, prasyarat: true, dim: ['Kesehatan', 'Kemandirian'] },
      { materi: 'Gerak Non-Lokomotor & Manipulatif Bola', rumusan: 'Mempraktikkan gerak menekuk, mengayun, melempar, dan menangkap bola besar secara aman.', jp: 12, prasyarat: false, dim: ['Kesehatan', 'Kolaborasi'] }
    ],
    'Belajar melalui Gerak': [
      { materi: 'Fair Play & Kerja Sama Permainan', rumusan: 'Mentaati aturan permainan sederhana dan bekerja sama dengan teman secara sportif.', jp: 10, prasyarat: false, dim: ['Kolaborasi', 'Kewargaan'] }
    ],
    'Bergaya Hidup Aktif': [
      { materi: 'Berpartisipasi Aktif dalam Senam & Permainan', rumusan: 'Mengikuti aktivitas jasmani atau senam ceria bersama dan merasakan manfaat tubuh bugar.', jp: 10, prasyarat: true, dim: ['Kesehatan'] }
    ],
    'Memilih Hidup yang Menyehatkan': [
      { materi: 'Makanan Bergizi & Kebersihan Diri', rumusan: 'Mengenali makanan bergizi seimbang serta membiasakan cuci tangan dan menjaga keselamatan diri.', jp: 10, prasyarat: false, dim: ['Kesehatan', 'Kemandirian'] }
    ]
  },
  senirupa: {
    'Mengalami': [
      { materi: 'Mengenal Garis, Bentuk & Warna Primer', rumusan: 'Mengamati dan mengidentifikasi jenis garis (lurus, lengkung, zig-zag), bentuk, dan warna di sekitar.', jp: 10, prasyarat: true, dim: ['Kreativitas'] }
    ],
    'Menciptakan': [
      { materi: 'Kolase Bahan Alam / Kertas Warna', rumusan: 'Membuat karya kolase atau gambar sederhana menggunakan bahan alam/kertas warna secara aman dan rapi.', jp: 12, prasyarat: false, dim: ['Kreativitas', 'Kemandirian'] }
    ],
    'Merefleksikan': [
      { materi: 'Menceritakan Karya Sendiri & Teman', rumusan: 'Mengenali dan menceritakan bagian menarik dari karya sendiri atau karya teman secara sederhana.', jp: 10, prasyarat: false, dim: ['Komunikasi', 'Kreativitas'] }
    ],
    'Berpikir dan Bekerja Artistik': [
      { materi: 'Menggunakan Alat Seni dengan Aman & Rapi', rumusan: 'Menggunakan gunting, lem, dan krayon secara bertanggung jawab serta merapikan meja setelah berkarya.', jp: 8, prasyarat: true, dim: ['Kemandirian'] }
    ],
    'Berdampak': [
      { materi: 'Karya Hadiah / Hiasan Kelas', rumusan: 'Menciptakan karya seni sederhana yang bermanfaat sebagai hiasan kelas atau hadiah untuk keluarga.', jp: 10, prasyarat: false, dim: ['Kreativitas', 'Kolaborasi'] }
    ]
  },
  pai: {
    "Al-Qur'an dan Hadis": [
      { materi: 'Huruf Hijaiah Berharakat', rumusan: 'Mengenal dan melafalkan huruf hijaiah berharakat fathah, kasrah, dan dammah dengan benar.', jp: 12, prasyarat: true, dim: ['Keimanan & Ketakwaan terhadap Tuhan YME', 'Kemandirian'] },
      { materi: 'Surah Al-Fatihah & Hadis Kebersihan', rumusan: 'Melafalkan Surah al-Fatihah dengan tartil serta memahami pesan hadis tentang kebersihan.', jp: 12, prasyarat: false, dim: ['Keimanan & Ketakwaan terhadap Tuhan YME', 'Kesehatan'] }
    ],
    'Akidah': [
      { materi: 'Rukun Iman & Asmaulhusna', rumusan: 'Menyebutkan 6 Rukun Iman dan meneladani sifat kasih sayang Allah melalui Asmaulhusna.', jp: 10, prasyarat: false, dim: ['Keimanan & Ketakwaan terhadap Tuhan YME'] }
    ],
    'Akhlak': [
      { materi: 'Berkata Baik, Jujur & Hormat Orang Tua', rumusan: 'Membiasakan perilaku berkata baik, jujur, kasih sayang, dan berbakti kepada orang tua serta guru.', jp: 12, prasyarat: true, dim: ['Keimanan & Ketakwaan terhadap Tuhan YME', 'Komunikasi'] }
    ],
    'Fikih': [
      { materi: 'Rukun Islam & Tata Cara Wudu', rumusan: 'Menyebutkan 5 Rukun Islam dan mempraktikkan urutan tata cara bersuci (wudu) dengan tertib.', jp: 12, prasyarat: false, dim: ['Keimanan & Ketakwaan terhadap Tuhan YME', 'Kesehatan'] }
    ],
    'Sejarah Peradaban Islam': [
      { materi: 'Keteladanan Masa Kecil Nabi Muhammad saw.', rumusan: 'Menceritakan kembali kisah singkat masa kanak-kanak Nabi Muhammad saw. dan meneladani sifat jujurnya.', jp: 10, prasyarat: false, dim: ['Keimanan & Ketakwaan terhadap Tuhan YME', 'Komunikasi'] }
    ]
  }
};

// ============================================================
// BANK SINTAKS MODEL & PERMAINAN EDUKATIF
// ============================================================
const SINTAKS_BANK = {
  pbl: {
    nama: 'Problem Based Learning (PBL)',
    forMeeting: (topik, game, pertNo, totalPert) => {
      if (pertNo === 1) {
        return {
          sintaksLabel: 'PBL — Tahap 1 s.d. 3 (Orientasi & Penyelidikan Awal)',
          memahami: `[Sintaks 1 — Orientasi Masalah]: Guru menyajikan masalah nyata sehari-hari tentang "${topik}" lewat cerita bergambar/benda konkret (Bermakna).\n[Sintaks 2 — Mengorganisasi Belajar]: Siswa dibagi ke kelompok kecil heterogen sesuai asesmen awal; siswa berkemampuan rendah ditempatkan dekat meja pendampingan guru.`,
          mengaplikasi: `[Sintaks 3 — Membimbing Penyelidikan Awal]: Siswa mengeksplorasi contoh dasar "${topik}" menggunakan benda konkret/kartu sederhana sambil dibimbing satu langkah demi satu langkah.`,
          merefleksi: `[Refleksi Pertemuan 1]: Siswa menyebutkan 1 hal baru yang ditemukan tentang "${topik}" dan menempel stiker perasaan di papan kelas.`
        };
      }
      if (pertNo === 2 && totalPert >= 3) {
        return {
          sintaksLabel: 'PBL — Tahap 3 & 4 (Penyelidikan Lanjutan & Permainan)',
          memahami: `[Review & Penguatan Konsep]: Guru mengulas cepat temuan pertemuan 1 tentang "${topik}" dengan kartu visual agar siswa berkemampuan rendah siap melanjutkan.`,
          mengaplikasi: `[Sintaks 3 — Penyelidikan Kelompok Lanjutan]: Siswa memecahkan tantangan "${topik}" melalui ${game.inti}\n[Sintaks 4 — Mengembangkan Hasil Awal]: Kelompok menyusun hasil temuan mereka pada papan kerja/LKPD berdiferensiasi.`,
          merefleksi: `[Refleksi Pertemuan 2]: Kelompok saling berbagi 1 strategi pemecahan masalah yang paling mudah dipahami.`
        };
      }
      return {
        sintaksLabel: totalPert === 1 ? 'PBL — Lengkap (5 Sintaks)' : `PBL — Tahap 4 & 5 (Penyajian Karya & Evaluasi)`,
        memahami: totalPert === 1
          ? `[Sintaks 1 — Orientasi Masalah]: Guru menyajikan masalah nyata sehari-hari tentang "${topik}" lewat cerita/benda konkret.\n[Sintaks 2 — Mengorganisasi Belajar]: Siswa dibagi dalam kelompok heterogen dengan tutor sebaya.`
          : `[Pemantapan Konsep]: Guru memandu latihan cepat "${topik}" dan memastikan tiap kelompok siap menyajikan hasil kerja.`,
        mengaplikasi: `[Sintaks 4 — Mengembangkan & Menyajikan Hasil Karya]: Kelompok mempraktikkan "${topik}" lewat ${game.inti} lalu mempresentasikan hasilnya secara lisan/visual (siswa pemalu boleh menunjuk kartu).`,
        merefleksi: `[Sintaks 5 — Menganalisis & Mengevaluasi]: Guru dan siswa membahas kesimpulan "${topik}", mengerjakan asesmen formatif/sumatif ringan, serta memberi bintang apresiasi.`
      };
    }
  },
  pjbl: {
    nama: 'Project Based Learning (PjBL)',
    forMeeting: (topik, game, pertNo, totalPert) => {
      if (pertNo === 1) {
        return {
          sintaksLabel: 'PjBL — Tahap 1 s.d. 3 (Pertanyaan, Desain & Jadwal)',
          memahami: `[Sintaks 1 — Pertanyaan Mendasar]: Guru memantik rasa ingin tahu anak tentang "${topik}" dengan contoh karya nyata.\n[Sintaks 2 — Mendesain Perencanaan Proyek]: Siswa memilih alat/bahan aman dan mengenal langkah proyek sederhana.`,
          mengaplikasi: `[Sintaks 3 — Menyusun Jadwal & Uji Coba Awal]: Siswa mencoba langkah pertama proyek "${topik}" dengan pendampingan langsung guru bagi siswa yang motorik halusnya masih kaku.`,
          merefleksi: `[Refleksi Pertemuan 1]: Siswa menyimpan bahan proyek dengan rapi dan menyebutkan rencana kerja untuk pertemuan berikutnya.`
        };
      }
      if (pertNo === 2 && totalPert >= 3) {
        return {
          sintaksLabel: 'PjBL — Tahap 4 (Pelaksanaan Proyek & Permainan)',
          memahami: `[Pengingat Langkah Kerja]: Guru memperagakan ulang teknik merangkai/menyelesaikan karya "${topik}" secara bertahap.`,
          mengaplikasi: `[Sintaks 4 — Memonitor Keaktifan & Perkembangan Proyek]: Siswa melanjutkan pembuatan karya yang dipadukan dengan ${game.inti} Guru mendampingi kelompok perlu bimbingan.`,
          merefleksi: `[Cek Kemajuan Pertemuan 2]: Siswa menunjukkan progres karyanya dan saling memberi semangat.`
        };
      }
      return {
        sintaksLabel: totalPert === 1 ? 'PjBL — Lengkap (6 Sintaks)' : 'PjBL — Tahap 5 & 6 (Pameran Mini & Evaluasi)',
        memahami: totalPert === 1
          ? `[Sintaks 1–3 — Perencanaan Proyek]: Guru memantik pertanyaan mendasar tentang "${topik}", lalu siswa menyepakati desain dan langkah pembuatan karya.`
          : `[Persiapan Pameran Mini]: Siswa merapikan hasil karya "${topik}" dan menyiapkan 1 kalimat cerita tentang karyanya.`,
        mengaplikasi: `[Sintaks 5 — Menguji Hasil / Pameran Mini]: Siswa memajang karya dan mengikuti ${game.inti} untuk menguji pemahaman "${topik}".`,
        merefleksi: `[Sintaks 6 — Evaluasi Pengalaman Belajar]: Siswa berkeliling memberi stiker bintang pada karya teman, menceritakan bagian paling seru, dan menutup dengan doa.`
      };
    }
  },
  discovery: {
    nama: 'Discovery Learning',
    forMeeting: (topik, game, pertNo, totalPert) => {
      if (pertNo === 1) {
        return {
          sintaksLabel: 'Discovery — Tahap 1 s.d. 3 (Stimulasi & Pengumpulan Data)',
          memahami: `[Sintaks 1 — Pemberian Rangsangan]: Guru menunjukkan benda/gambar kejutan terkait "${topik}" (Menggembirakan).\n[Sintaks 2 — Identifikasi Masalah]: Siswa menebak dan mengajukan pertanyaan sederhana.`,
          mengaplikasi: `[Sintaks 3 — Pengumpulan Data]: Siswa mengamati benda konkret/kartu di sekitar kelas untuk mengumpulkan contoh awal tentang "${topik}".`,
          merefleksi: `[Refleksi Pertemuan 1]: Siswa menceritakan tebakan mana yang sudah terjawab hari ini.`
        };
      }
      if (pertNo === 2 && totalPert >= 3) {
        return {
          sintaksLabel: 'Discovery — Tahap 4 (Pengolahan Data & Permainan)',
          memahami: `[Mengingat Temuan Awal]: Guru mengajak siswa melihat kembali catatan/kartu temuan dari pertemuan 1 tentang "${topik}".`,
          mengaplikasi: `[Sintaks 4 — Pengolahan Data]: Siswa mengelompokkan dan membandingkan data "${topik}" melalui ${game.inti} dengan pendampingan khusus bagi siswa berkemampuan rendah.`,
          merefleksi: `[Refleksi Pertemuan 2]: Siswa menyebutkan pola atau kesamaan yang mereka temukan.`
        };
      }
      return {
        sintaksLabel: totalPert === 1 ? 'Discovery — Lengkap (6 Sintaks)' : 'Discovery — Tahap 5 & 6 (Pembuktian & Simpulan)',
        memahami: totalPert === 1
          ? `[Sintaks 1–2 — Stimulasi & Identifikasi]: Guru memberi rangsangan visual tentang "${topik}" dan memancing rasa ingin tahu siswa.`
          : `[Persiapan Pembuktian]: Guru menyiapkan kartu/benda uji untuk membuktikan temuan siswa tentang "${topik}".`,
        mengaplikasi: `[Sintaks 5 — Pembuktian (Verification)]: Melalui ${game.inti} siswa membuktikan kebenaran konsep "${topik}" bersama teman dan guru.`,
        merefleksi: `[Sintaks 6 — Menarik Simpulan (Generalization)]: Siswa menyimpulkan inti materi "${topik}" dengan kata-kata sendiri, mengisi refleksi senyum, dan doa.`
      };
    }
  },
  gbl: {
    nama: 'Game-Based Learning',
    forMeeting: (topik, game, pertNo, totalPert) => {
      if (pertNo === 1) {
        return {
          sintaksLabel: 'Game-Based — Level 1 (Konsep Dasar & Latihan Aturan)',
          memahami: `[Sintaks 1 — Pengenalan Konsep Dasar]: Guru mengenalkan ide pokok "${topik}" dengan benda nyata selama 10 menit.\n[Sintaks 2 — Simulasi Aturan Main]: Guru mencontohkan cara bermain "${game.nama}" secara pelan.`,
          mengaplikasi: `[Sintaks 3 — Bermain Level Dasar]: Siswa mencoba putaran pemanasan dengan soal/kartu paling mudah (Level Dasar) agar semua siswa termasuk yang kemampuan rendah merasa berhasil.`,
          merefleksi: `[Refleksi Pertemuan 1]: Siswa menyampaikan bagian permainan yang paling seru dan aturan yang harus diingat.`
        };
      }
      if (pertNo === 2 && totalPert >= 3) {
        return {
          sintaksLabel: 'Game-Based — Level 2 (Tantangan Berdiferensiasi)',
          memahami: `[Pemanasan Konsep]: Guru mengulas singkat cara bermain dan mengenalkan tantangan baru pada "${topik}".`,
          mengaplikasi: `[Sintaks 3 & 4 — Bermain Tantangan Berdiferensiasi]: ${game.inti} Setiap kelompok menyelesaikan kartu sesuai level kesiapan (A, B, atau C).`,
          merefleksi: `[Refleksi Pertemuan 2]: Diskusi singkat strategi kelompok dan saling memberi tepuk apresiasi.`
        };
      }
      return {
        sintaksLabel: totalPert === 1 ? 'Game-Based — Lengkap (5 Sintaks)' : 'Game-Based — Level Final (Turnamen Ceria & Evaluasi)',
        memahami: totalPert === 1
          ? `[Sintaks 1–2 — Konsep & Aturan]: Guru menjelaskan "${topik}" dengan peragaan konkret dan aturan main "${game.nama}".`
          : `[Aturan Turnamen Ceria]: Guru menjelaskan misi tantangan akhir "${topik}" yang mengutamakan kerja sama dan sportivitas.`,
        mengaplikasi: `[Sintaks 4 — Tantangan Akhir]: ${game.inti} Siswa mengerjakan misi akhir berdiferensiasi untuk membuktikan pemahaman "${topik}".`,
        merefleksi: `[Sintaks 5 — Umpan Balik, Apresiasi & Refleksi]: Guru memberi umpan balik positif, membagikan stiker bintang untuk semua tim, dan menutup pembelajaran.`
      };
    }
  },
  sas: {
    nama: 'Metode SAS (Struktural Analitik Sintetik)',
    forMeeting: (topik, game, pertNo, totalPert) => {
      if (pertNo === 1) {
        return {
          sintaksLabel: 'SAS — Tahap 1 & 2 (Struktur Utuh & Analisis)',
          memahami: `[Sintaks 1 — Struktur (Keseluruhan)]: Guru menampilkan gambar besar dan kalimat/konsep utuh tentang "${topik}" sambil membacakannya bersama-sama.`,
          mengaplikasi: `[Sintaks 2 — Analisis (Mengurai)]: Siswa berlatih mengurai kalimat/konsep utuh menjadi bagian kecil (kata -> suku kata / satuan kecil) berbantuan kartu visual besar.`,
          merefleksi: `[Refleksi Pertemuan 1]: Siswa melafalkan ulang bagian suku kata/konsep dasar yang paling diingat.`
        };
      }
      return {
        sintaksLabel: totalPert === 1 ? 'SAS — Lengkap (4 Sintaks)' : `SAS — Tahap 3 & 4 (Sintesis & Permainan Penguatan)`,
        memahami: totalPert === 1
          ? `[Sintaks 1 & 2 — Struktur & Analisis]: Guru menampilkan konsep utuh "${topik}" lalu membimbing siswa menguraikannya menjadi bagian-bagian kecil.`
          : `[Ulasan Analisis]: Guru menunjukkan kartu potongan bagian dari "${topik}" untuk mengingat kembali hasil penguraian pertemuan sebelumnya.`,
        mengaplikasi: `[Sintaks 3 — Sintesis (Menyusun Kembali)]: Siswa menyusun ulang bagian-bagian kecil menjadi kata/konsep utuh melalui ${game.inti} Guru mendampingi khusus siswa pra-membaca.`,
        merefleksi: `[Sintaks 4 — Penguatan & Refleksi]: Siswa membacakan/menyebutkan hasil susunannya dengan percaya diri, menempel stiker refleksi, dan doa penutup.`
      };
    }
  }
};

const GAME_BANK = {
  kartu_suku: {
    nama: 'Berburu Kartu Suku Kata & Gambar',
    model: 'Metode SAS (Struktural Analitik Sintetik) & Permainan Kartu Berpasangan',
    media: 'Kartu kata/suku kata bergambar ukuran besar (cetak/karton), papan flanel/magnet kelas.',
    inti: 'Permainan "Berburu Kartu": Siswa berkelompok mencari pasangan kartu gambar dan kartu kata/konsep yang tersebar di sudut kelas, lalu membacakannya bersama pasangan.',
    rendah: 'Fokus pada 3–4 kartu dengan warna berbeda dan gambar nyata yang familiar; guru memberi petunjuk bunyi awal/huruf pertama.',
    lkpdA: 'Menjodohkan 4 kartu gambar dengan kata/konsep dasar lalu menebalkan hurufnya dengan bantuan guru.'
  },
  ular_tangga: {
    nama: 'Ular Tangga Hitung & Tantangan',
    model: 'Game-Based Learning (Papan Ular Tangga Besar Lantai/Meja)',
    media: 'Papan ular tangga ukuran besar, dadu busa/karton, pion warna, dan kartu tantangan lisan.',
    inti: 'Permainan "Ular Tangga": Siswa melempar dadu besar secara bergiliran, melangkah sambil membilang keras, dan menjawab tantangan sederhana pada kotak yang diinjak.',
    rendah: 'Menggunakan 1 dadu angka 1–6 saja; jika berhenti di kotak tantangan, siswa menjawab secara lisan dengan bantuan benda konkret atau dibantu teman satu tim.',
    lkpdA: 'Melingkari angka atau gambar jawaban sesuai langkah ular tangga yang berhasil dilalui (maksimal 10).'
  },
  toko_mini: {
    nama: 'Bermain Peran Toko Mini Kelas',
    model: 'Role Playing Kontekstual & Pendekatan CPA (Concrete-Pictorial-Abstract)',
    media: 'Benda nyata di sekitar kelas (pensil, buku, buah mainan), label angka sederhana, kancing/stik sebagai alat tukar.',
    inti: 'Permainan "Toko Mini": Siswa bergantian menjadi penjual dan pembeli menggunakan kancing/stik untuk mempraktikkan konsep materi secara nyata dan santun.',
    rendah: 'Harga/jumlah dibatasi 1–10 dengan gambar benda di label; siswa didampingi teman sebaya saat menghitung alat tukar.',
    lkpdA: 'Menggambar atau menempelkan stiker benda yang dibeli beserta jumlah kancing yang digunakan.'
  },
  estafet_konkret: {
    nama: 'Estafet Benda Konkret (Stik / Kancing)',
    model: 'Pembelajaran Kinestetik & Kooperatif Tim Kecil',
    media: 'Stik es krim warna-warni, kancing/batu kecil, gelas plastik berlabel, dan keranjang estafet.',
    inti: 'Permainan "Estafet Benda": Tiap kelompok berlomba memindahkan dan mengelompokkan benda konkret ke dalam wadah sesuai instruksi materi dengan tertib.',
    rendah: 'Tugas dibagi menjadi satu langkah sederhana per giliran (ambil 3 stik lalu masukkan ke gelas) agar anak tidak kewalahan.',
    lkpdA: 'Menghitung isi gelas kelompoknya satu per satu sambil menunjuk benda dan mencocokkan dengan kartu angka.'
  },
  tebak_gerak: {
    nama: 'Tebak Gerak & Lampu Merah–Hijau',
    model: 'Active Learning (Kinestetik & Pengelolaan Diri)',
    media: 'Kartu lingkaran merah/kuning/hijau, peluit/tepuk tangan, dan kartu gambar situasi.',
    inti: 'Permainan "Lampu Merah–Hijau & Tebak Gerak": Saat guru mengangkat kartu hijau siswa bergerak/memperagakan konsep materi, saat kartu merah siswa mematung dan menjawab pertanyaan singkat.',
    rendah: 'Instruksi disampaikan dengan peragaan tubuh langsung oleh guru (modeling) sehingga anak yang belum bisa membaca tetap langsung paham.',
    lkpdA: 'Memberi tanda centang pada 3 gambar gerakan/sikap yang benar sesuai permainan tadi.'
  },
  papan_cocok: {
    nama: 'Papan Jodoh Cepat (Matching Board)',
    model: 'Discovery Learning Visual & Stasiun Belajar',
    media: 'Papan kardus berkolom, jepitan jemuran/velcro, dan kartu soal-jawaban bergambar.',
    inti: 'Permainan "Papan Jodoh": Siswa secara berpasangan memasangkan kartu pertanyaan/gambar dengan kartu pasangan yang tepat menggunakan jepitan warna.',
    rendah: 'Jumlah pasangan dikurangi (3 pasang saja) dengan warna latar senada sebagai petunjuk visual (color-coding).',
    lkpdA: 'Menarik garis lurus untuk memasangkan 4 gambar dengan pasangannya yang tepat.'
  },
  cerita_boneka: {
    nama: 'Panggung Boneka / Big Book Interaktif',
    model: 'Storytelling Dialogis & Pembelajaran Bermakna',
    media: 'Boneka tangan/kaus kaki sederhana atau buku cerita bergambar besar (Big Book).',
    inti: 'Permainan "Tebak Suara & Lanjut Cerita": Guru memainkan boneka tangan yang menghadapi masalah sehari-hari terkait topik, lalu siswa diajak berdialog membantu tokoh boneka.',
    rendah: 'Siswa cukup menjawab pertanyaan pilihan sederhana ("Setuju atau tidak?", "Pilih A atau B?") atau menirukan suara tokoh.',
    lkpdA: 'Mewarnai tokoh cerita dan menceritakan 1 hal yang disukai secara lisan kepada guru.'
  },
  galeri_karya: {
    nama: 'Galeri Berjalan & Stiker Bintang',
    model: 'Project-Based Learning Sederhana (Pameran Mini Kelas)',
    media: 'Kertas gambar, krayon, bahan alam/potongan kertas, dan stiker bintang kecil.',
    inti: 'Permainan "Galeri Berjalan": Siswa membuat karya mini terkait topik, memajangnya di meja, lalu berkeliling memberi stiker bintang apresiasi pada karya teman.',
    rendah: 'Disediakan pola garis dasar (template) yang besar agar siswa dengan motorik halus lemah tetap percaya diri menyelesaikan karyanya.',
    lkpdA: 'Melengkapi dan mewarnai pola gambar dasar sesuai topik lalu menempelkan stiker pada hasil karyanya.'
  }
};

// ============================================================
// DATA KALENDER: JP/MINGGU & LIBUR NASIONAL
// ============================================================
const PERMEN_JP_MINGGU = {
  bindo: { '1': 7, '2': 8 },
  mtk: { '1': 4, '2': 5 },
  pancasila: { '1': 4, '2': 4 },
  pjok: { '1': 3, '2': 3 },
  senirupa: { '1': 3, '2': 3 },
  pai: { '1': 3, '2': 3 }
};

// Hari libur nasional dan cuti bersama. Tambahkan daftar tahun berikutnya di sini setelah SKB terbit.
const LIBUR_NASIONAL = {
  // 2026 (semester 1): SKB 3 Menteri No. 1497/2025, 2/2025, 5/2025
  '2026-08-17': { jenis: 'Libur Nasional', ket: 'Proklamasi Kemerdekaan RI' },
  '2026-08-25': { jenis: 'Libur Nasional', ket: 'Maulid Nabi Muhammad saw.' },
  '2026-12-24': { jenis: 'Cuti Bersama', ket: 'Cuti Bersama Kelahiran Yesus Kristus' },
  '2026-12-25': { jenis: 'Libur Nasional', ket: 'Kelahiran Yesus Kristus (Natal)' },
  // 2027: SKB 3 Menteri No. 1205/2026, 3/2026, 2/2026
  '2027-01-01': { jenis: 'Libur Nasional', ket: 'Tahun Baru 2027 Masehi' },
  '2027-01-05': { jenis: 'Libur Nasional', ket: 'Isra Mikraj Nabi Muhammad saw. 1448 H' },
  '2027-02-05': { jenis: 'Cuti Bersama', ket: 'Cuti Bersama Tahun Baru Imlek 2578' },
  '2027-02-06': { jenis: 'Libur Nasional', ket: 'Tahun Baru Imlek 2578 Kongzili' },
  '2027-03-08': { jenis: 'Libur Nasional', ket: 'Hari Suci Nyepi Tahun Baru Saka 1949' },
  '2027-03-09': { jenis: 'Cuti Bersama', ket: 'Cuti Bersama Idulfitri 1448 H' },
  '2027-03-10': { jenis: 'Libur Nasional', ket: 'Hari Raya Idulfitri 1448 Hijriah' },
  '2027-03-11': { jenis: 'Libur Nasional', ket: 'Hari Raya Idulfitri 1448 Hijriah' },
  '2027-03-12': { jenis: 'Cuti Bersama', ket: 'Cuti Bersama Idulfitri 1448 H' },
  '2027-03-15': { jenis: 'Cuti Bersama', ket: 'Cuti Bersama Idulfitri 1448 H' },
  '2027-03-25': { jenis: 'Cuti Bersama', ket: 'Cuti Bersama Wafat Yesus Kristus' },
  '2027-03-26': { jenis: 'Libur Nasional', ket: 'Wafat Yesus Kristus' },
  '2027-03-28': { jenis: 'Libur Nasional', ket: 'Hari Kebangkitan Yesus Kristus (Paskah)' },
  '2027-05-01': { jenis: 'Libur Nasional', ket: 'Hari Buruh Internasional' },
  '2027-05-06': { jenis: 'Libur Nasional', ket: 'Kenaikan Yesus Kristus' },
  '2027-05-17': { jenis: 'Libur Nasional', ket: 'Hari Raya Iduladha 1448 Hijriah' },
  '2027-05-18': { jenis: 'Cuti Bersama', ket: 'Cuti Bersama Iduladha 1448 H' },
  '2027-05-19': { jenis: 'Cuti Bersama', ket: 'Cuti Bersama Waisak 2571 BE' },
  '2027-05-20': { jenis: 'Libur Nasional', ket: 'Hari Raya Waisak 2571 BE' },
  '2027-06-01': { jenis: 'Libur Nasional', ket: 'Hari Lahir Pancasila' },
  '2027-06-06': { jenis: 'Libur Nasional', ket: '1 Muharam Tahun Baru Islam 1449 H' },
  '2027-08-15': { jenis: 'Libur Nasional', ket: 'Maulid Nabi Muhammad saw.' },
  '2027-08-17': { jenis: 'Libur Nasional', ket: 'Proklamasi Kemerdekaan RI' },
  '2027-12-24': { jenis: 'Cuti Bersama', ket: 'Cuti Bersama Kelahiran Yesus Kristus' },
  '2027-12-25': { jenis: 'Libur Nasional', ket: 'Kelahiran Yesus Kristus (Natal)' },
  '2027-12-26': { jenis: 'Libur Nasional', ket: 'Isra Mikraj Nabi Muhammad saw. 1449 H' }
};

// ============================================================
// DATA RAPOR KURIKULUM MERDEKA FASE A
// ============================================================
const RAPOR_MAPEL_ORDER = ['pai', 'pancasila', 'bindo', 'mtk', 'pjok', 'senirupa'];

const AGAMA_LIST = ['Islam', 'Kristen', 'Katolik', 'Hindu', 'Buddha', 'Konghucu'];
