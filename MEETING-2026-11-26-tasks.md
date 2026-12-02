# Task Sprout, 26 November 2026

Sumber: [transkrip meeting](</Users/ahmadfauzanazhim/Downloads/Babysitter SMS and Product Design Updates Transcription.vtt>), komentar tertulis Tony, dan 16 screenshot dari Ahmad. Nomor gambar mengikuti urutan lampiran. Kotak di bawah menandai pekerjaan yang masih terbuka. Urutan pengerjaan adalah usulan.

## 1. Link review dan registrasi LeagueApps

- [ ] Kirim ulang secara privat dua link website yang kemarin sulit dibuka Tony, beserta link prototype registrasi LeagueApps. Dua versi website dari [report 25 Nov](REPORT-2026-11-25.md) adalah [A, tanpa demo Assist](https://sprout-reach-scene-iteration.vercel.app/home-v3.html) dan [B, dengan demo carpool](https://sprout-reach-scene-iteration.vercel.app/home-v3-carpool.html). Pastikan Tony bisa langsung membuka halaman yang dimaksud di HP. Meeting 11:12–12:14, 19:15–19:47, 23:13–23:33.
- [x] Deploy kedua versi website ke link review yang sama untuk tes iPhone Ahmad. HTML publik cocok dengan versi lokal. Di browser dengan emulasi iPhone, kedua halaman terbuka tanpa login, Daily Brief dan profil Aisha bisa dibuka, dan demo carpool di versi B berjalan otomatis.
- [x] Cek layar Create Account di HP saat **New password** otomatis mendapat fokus dan keyboard terbuka. Catat apakah field aktif dan aksi untuk lanjut bisa dijangkau. Nama depan, nama belakang, dan email sudah terisi dan tetap bisa dikoreksi. Keputusan OTP: ambil kode otomatis bila tersedia dari Gmail yang terhubung, sediakan input manual bila email berbeda atau kode tidak terbaca. Meeting 21:46–24:30.

Hasil cek 26 Nov:

- [x] Kedua URL website mengembalikan HTTP 200 tanpa login dan terbuka di Chrome pada 393 × 852. Versi A menampilkan tiga pilihan Assist. Versi B menampilkan demo Carpool dengan “One ride, Saturday at 9:30.” Konsol kedua halaman bersih dari error saat dibuka. Pengiriman ke Tony masih terpisah.
- [x] Di [prototype registrasi](https://sprout-ssc-kids-prototype.vercel.app/), buka **Soccer sign-ups open → Register Jake → Create account**. Sheet “Set your password” langsung memfokuskan New password. Nama depan, nama belakang, dan email terisi dan dapat diedit.
- [x] Perbaiki tombol Create account yang sebelumnya terpotong 9 px saat tinggi layar efektif 500 px. Di build lokal, isi sheet bisa digulir dan tombol tetap di bawah. Rute: Soccer sign-ups open → Register Jake → Create account.
- Uji ulang pada lebar 393 px dengan tinggi 852, 500, 400, dan 340 px. Tinggi tombol 44 px dengan ruang 20 px di bawah, dan New password tetap fokus serta terlihat. Simulasi visual viewport terpisah pada layar 393 × 852 menggeser area terlihat ke y=65–465; tombol ada di y=401–445. Validasi kolom kosong, pendaftaran demo, pesan gagal sign-in, dan simpan password pengganti berjalan. Tidak ada error konsol selama pengecekan.
- [x] Deploy perbaikan ke [link prototype yang sama](https://sprout-ssc-kids-prototype.vercel.app/). HTML dari URL publik identik dengan build yang diuji.
- [x] Ahmad menguji prototype di iPhone dan mengonfirmasi seluruh tombol Create account tetap terlihat saat keyboard terbuka. Rute: Soccer sign-ups open → Register Jake → Create account.

## 2. Website

| | Bagian | Perubahan yang diminta |
|---|---|---|
| [x] | Hero · #5, #14 | Buat headshot AI orang yang sama dengan foto hero, menghadap depan, mata terlihat tanpa kacamata hitam. Geser label Ben Carter agar ransel terlihat. Menambahkan anak ke foto masih usulan. |
| | Hasil cek hero | Empat foto profil frontal dari referensi Dan, Jess, Grace, dan Ben siap di kedua versi lokal. Label Ben dipindah ke bagian dada sehingga ransel terlihat. Cek hero di home-v3.html dan home-v3-carpool.html pada 1440 × 900 dan 393 × 852. |
| [x] | Mental load → Daily Brief · #1–3 | Jadikan “It’s a lot to keep track of” dan “Sprout carries the mental load” dua section mandiri. Pada section pertama, pertahankan ikon notifikasi dan beri tiap notifikasi tempat yang terbaca. Notifikasi lama memudar sebelum yang baru muncul di tempatnya. Tujuh posisi adalah contoh desktop dari referensi, bukan target untuk HP. Meeting 15:23–19:07. |
| | Hasil cek mental load | Di kedua versi lokal, buka #problem untuk notifikasi dan #brief untuk Daily Brief. Delapan notifikasi bergantian di empat posisi desktop atau dua posisi HP. Semua pesan tampil tanpa bertumpuk. Reduced motion, email asli, dan Mark as done lolos uji. |
| [x] | Isi Daily Brief · #2–3 | Tampilkan dua to-do dari email. Pertahankan formulir picture day sebagai contoh yang kuat. Ganti “Reply about Thursday’s carpool” dan “Pick up Jake from soccer” dengan satu tugas kedua yang punya tindakan jelas. Keduanya bisa dibuka untuk membaca ringkasan, membuka formulir, melihat email asli, lalu Mark as done. Coba muat undangan ulang tahun sebagai item acara tersendiri. |
| | Hasil cek Daily Brief | Di home-v3.html#brief dan home-v3-carpool.html#brief, header menampilkan kedua orang tua. Formulir picture day dan izin kunjungan museum masing-masing punya ringkasan, PDF contoh, email asal, dan Mark as done. Undangan Ava muat tepat di bawah daftar pada 393 × 852 dan 1440 × 900. |
| [x] | Class chat dan directory · #4, #10–11 | Dari Member Directory, buka profil lengkap dengan foto dan nama parent, nama, usia, foto tiap anak, minat parent, dan tombol Message. Gunakan profil pada #11 untuk melengkapi cerita class chat di website. Ganti “Water” dan “Kid-Friendly” dengan minat yang memang dipakai di produk. |
| | Hasil cek direktori | Di home-v3.html#community dan home-v3-carpool.html#community, ketuk Aisha atau Mike untuk membuka profil keluarga. Foto dan usia anak tampil bersama hobi. Cooking dan Yoga menggantikan dua label lama pada contoh website. Message membuka percakapan demo untuk parent yang dipilih. Diuji pada 393 × 852, 320 × 568, dan 1440 × 900. |
| [x] | Demo Assist · #12, #15–16 | Demo bergerak sendiri saat section terlihat. Pada mobile, tampilkan judul pengantar sebelum pilihan Playdate, Babysitter, Carpool. Judul desktop “What can Sprout take off your plate?” sudah memberi konteks ini. |
| | Hasil cek Assist | Di home-v3-carpool.html#assist, demo berjalan otomatis sampai Priya mengonfirmasi, berhenti sementara saat keluar layar, lalu lanjut saat terlihat lagi. Judul mobile muncul sebelum tiga pilihan. Diuji di Chrome pada 393 × 852 dan 1440 × 900, termasuk uji reduced motion di HP. |
| [x] | CTA penutup · #13 | Coba judul “When parents bond, childhoods flourish”. Pindahkan pesan bahwa Sprout gratis untuk parent ke subjudul. Feedback ini merujuk pada section Join Sprout di akhir halaman. |
| | Hasil cek CTA penutup | Di home-v3.html#join dan home-v3-carpool.html#join, subjudul “Sprout is free for parents.” tampil tepat di bawah judul baru. Judul muat dalam tiga baris di HP (393 × 852) dan dua baris di desktop (1440 × 900). |
| [x] | Jalur instalasi | Saat pengecekan website, verifikasi Join Sprout menampilkan QR di desktop dan membuka store sesuai perangkat di HP. Perilaku ini sudah disepakati pada 20:20–21:01. |
| | Hasil cek Join Sprout | Di home-v3.html dan home-v3-carpool.html#join, tombol di header, hero, dan penutup lolos uji. Di desktop, kedua QR pada dialog berhasil dipindai dari tangkapan layar. Dengan emulasi iPhone, Apple mengarahkan ke App Store untuk Sprout. Dengan emulasi Android, halaman Sprout di Google Play terbuka. |

**Eksplorasi setelah demo carpool** (#15). Tony mengusulkan section tersendiri yang memperlihatkan Carpool Live Activity sesudah Priya mengonfirmasi perjalanan. Cari tampilan Live Activity yang sudah disetujui sebelum menentukan isi section.

- [x] Cek referensi. [Frame Prod yang tercatat Dev Ready](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg?node-id=16197-376133) menampilkan **Sprout Event**, Texas Longhorns Softball, ETA, Chat, dan Directions. [Demo carpool sebelumnya](<01 - Website/sprout-reach-scene-iteration/review/shots/c7-driving.png>) memperlihatkan kartu lock screen orang tua dengan nama pengemudi, hitung mundur pickup, dan posisi kendaraan. Usulan untuk B: setelah Priya mengonfirmasi, gunakan pola demo itu untuk penjemputan Jake di rumah sampai tiba di soccer. Ahmad sudah menyetujui tampilan versi Priya.

- [x] Tambahkan Carpool Live Activity setelah konfirmasi Priya di Version B, pada `home-v3-carpool.html#carpool-live`. Kartu lock screen lama menampilkan Priya mendekat, Jake menuju soccer, lalu drop-off. Ketiga status terverifikasi pada 393 × 852 dan 320 × 667 (reduced motion). [Screenshot mobile](<01 - Website/sprout-reach-scene-iteration/review/shots/carpool-live-version-b-mobile.png>).

- [x] Animasikan kendaraan pada kartu yang disetujui. Di `home-v3-carpool.html#carpool-live`, kendaraan berhenti di rumah Jake sebelum berangkat ke soccer. Status drop-off muncul saat kendaraan tiba. Animasi siap ditinjau di preview lokal.

- [x] Deploy animasi yang disetujui ke [preview Version B](https://sprout-reach-scene-iteration.vercel.app/home-v3-carpool.html#carpool-live). Pada emulasi 393 × 852, tautan langsung membuka kartu dan animasi berjalan sampai Jake tiba di soccer.

- [x] Carpool Live Activity selesai. Ahmad menguji [Version B di iPhone](https://sprout-reach-scene-iteration.vercel.app/home-v3-carpool.html#carpool-live) dan menyetujui hasilnya.

**Cek panjang flow Assist.** Tony menarik permintaan awal untuk mengecilkan carpool. Periksa Babysitter lebih dulu pada ukuran HP 393 × 852. Temukan langkah persis saat parent melihat pilihan tetapi harus menggulir balik untuk membaca pertanyaannya. Bila perlu cek flow Assist lain. Perbaikan hanya untuk langkah yang menunjukkan masalah itu.

- [x] Cek mobile 393 × 852 di [prototype Babysitter](https://sprout-assist-tasks.vercel.app/book-a-sitter-saved/). Setelah **Looks right → Who should I ask?**, pertanyaan dan tiga pilihan sitter terlihat bersama, tetapi hari, jam, dan nama anak sudah lewat. Gulir satu layar ke atas untuk membacanya, lalu turun lagi untuk memilih. Saat membandingkan Alex dan Sam setelah mereka membalas, pertanyaan dan kedua tombol booking terlihat bersama. Usulan untuk kartu pemilihan sitter: tampilkan ringkasan jadwal dan anak di atas nama sitter. [Screenshot saat memilih](<08 - Generated Screens/AI Assist/task-first-assist/verification/2026-11-26-sitter-choice.jpg>).

- [x] Tambahkan tanggal, jam, dan nama anak di atas pilihan sitter pada **Who should I ask?**. Di build lokal, buka **/book-a-sitter-saved/ → Looks right**. Pada 393 × 852, ringkasan, tiga sitter, dan tombol Ask terlihat sekaligus untuk Maya dan Jake maupun Jake saja setelah hari dan jam diganti. [Screenshot sesudah perubahan](<08 - Generated Screens/AI Assist/task-first-assist/verification/2026-11-26-sitter-booking-details.png>).

- [x] Deploy ke [link prototype Babysitter yang sama](https://sprout-assist-tasks.vercel.app/book-a-sitter-saved/). Verifikasi publik 393 × 852: setelah **Looks right**, ringkasan jadwal, nama anak, tiga sitter, dan tombol Ask terlihat sekaligus untuk dua pilihan jadwal.

- [x] **Babysitter selesai.** Ahmad menguji langkah **Who should I ask?** di iPhone dan menyetujui tampilannya.

## 3. Screenshot App Store dan UI class chat

- [x] **Chatify · eksplorasi UI Class Chat 25 Nov.** Ahmad mengonfirmasi Tony menyetujui layout header ringkas dengan nama kelas, jumlah anggota, dan tab Chat, Calendar, Updates, Links. [Prototype asli](<08 - Generated Screens/Chat/subgroup-chat-compact.html>) tersedia di [laporan tim](REPORT-2026-11-26.html#chatify). Slide 5 V38 memperlihatkan penyesuaian foto guru di sebelah nama kelas.
- [x] Revisi [preview Chatify](<08 - Generated Screens/Chat/subgroup-chat-compact.html>): foto Miss Taylor di kiri nama kelas dan jumlah anggota. Keempat tab memakai ikon dan label dalam satu baris. Diuji pada lebar 393 dan 320 px, serta pada preview di laporan tim.
- [x] Deploy [Chatify](https://sprout-chatify-preview.vercel.app/) dan tambahkan tautan ke laporan tim. Preview memakai ikon clay untuk Chat, Calendar, Updates, dan Links. Foto Miss Taylor, empat tab, serta navigasi kembali sudah diuji pada lebar 393 dan 320 px.
- [x] Sesuaikan ikon tab dengan ilustrasi Sprout Assist. Calendar memakai aset asli `app/assets/illus/week.webp`; Chat, Updates, dan Links memakai ilustrasi baru dengan referensi yang sama. [Preview publik](https://sprout-chatify-preview.vercel.app/) dan laporan diperbarui. Empat tab diuji pada 393 dan 320 px.
- [x] Uji ukuran 24 px dengan inset 1 px untuk empat ikon tab dan pensil Edit bergaya clay. Di [Chatify](https://sprout-chatify-preview.vercel.app/), target Edit 44 × 44 px. Save dan Cancel lolos uji pada preview publik.
- [x] Siapkan [varian Back clay 24 px](https://sprout-chatify-preview.vercel.app/?back=clay) untuk dibandingkan dengan tombol Back saat ini. Kembali ke daftar chat dan buka ulang kelas berhasil dari keempat tab pada lebar 393 dan 320 px. Pilihan visual menunggu review Ahmad.
- [x] Revisi [varian Back clay](https://sprout-chatify-preview.vercel.app/?back=clay): panah dan alas sage menjadi satu ilustrasi 35 px dengan area sentuh 44 × 44 px. Navigasi diuji dari empat tab pada lebar 393 dan 320 px. Menunggu review visual Ahmad.

| | Gambar | Perubahan yang diminta |
|---|---|---|
| [x] | Gmail · #6–7 | Geser foto latar ke atas agar wajah ibu terlihat. Ahmad mengonfirmasi bahwa komentar Tony merujuk ke kartu email “Picture day is Thursday!” dari Miss Taylor di #7. Cocokkan tampilan slide dengan referensi produk sebelum memilih pengganti. |
| | Hasil Gmail | Ahmad menyetujui V28 slide 2 setelah mengecek [frame School emails di Figma](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg?node-id=14369-25491). Slide memakai School updates dari email Apex Fun Run. Kartu memakai judul asli dari Figma, warna teks #4D525B, radius, dan bayangan sesuai referensi. Jarak judul, nama acara, dan deskripsi diperbesar, sementara padding atas dan bawah dikurangi. Deskripsi dua baris dan lebar kedua kartu sudah dicek pada kedua ukuran. To-do dari Lincoln PTA meminta orang tua mendaftar sebagai relawan paling lambat 22 Okt. Crop foto ibu tetap seperti V24. Ekspor: [iPhone 6.9″](<08 - Generated Screens/App Store/exports/v28/2.png>) dan [iPhone 6.3″](<08 - Generated Screens/App Store/exports/v28/iphone-6.3/02.png>). |
| [x] | Assist · #8 | Naikkan screenshot HP sampai ikon Playdate, Babysitter, dan Carpool lebih terlihat di belakang ayah dan anak. Jika masih tertutup, coba hilangkan baris sesi “Pick up where you left off” dari komposisi screenshot. |
| | Hasil Assist | V35 slide 4 menampilkan “Plan something” langsung di bawah pengantar. Baris sesi dihapus. Playdate, Babysitter, dan Carpool terlihat penuh. Date night dan Birthday tampil lebih redup di belakang ayah dan anak. Siap untuk review Ahmad: [iPhone 6.9″](<08 - Generated Screens/App Store/exports/v35/4.png>) dan [iPhone 6.3″](<08 - Generated Screens/App Store/exports/v35/iphone-6.3/04.png>). |
| [x] | Revisi Assist V36 | Menu lengkap tampil sesuai urutan prototype, termasuk sesi aktif, sembilan pilihan, dan Accounts and cards. Jarak di dalam menu dirapatkan agar posisi HP dan keluarga tetap sama. [iPhone 6.9″](<08 - Generated Screens/App Store/exports/v36/4.png>) dan [iPhone 6.3″](<08 - Generated Screens/App Store/exports/v36/iphone-6.3/04.png>). |
| [x] | Koreksi Assist V37 | Slide 4 memakai layar asli prototype pada skala dan jarak asli, termasuk sesi aktif dan semua ikon. Baris bawah tertutup keluarga atau berada di luar area foto. [iPhone 6.9″](<08 - Generated Screens/App Store/exports/v37/4.png>) dan [iPhone 6.3″](<08 - Generated Screens/App Store/exports/v37/iphone-6.3/04.png>). |
| [x] | Assist V38 | Ahmad menyetujui V38. Slide 4 memakai halaman Assist tanpa sesi aktif. Plan something langsung mengikuti pengantar dengan jarak asli. Sembilan tile tetap pada ukuran asli di belakang keluarga. [iPhone 6.9″](<08 - Generated Screens/App Store/exports/v38/4.png>) dan [iPhone 6.3″](<08 - Generated Screens/App Store/exports/v38/iphone-6.3/04.png>). |
| [x] | Family Daily Brief · #9, juga #2–3 di website | Tampilkan foto kedua parent di header **To-Do List** untuk keluarga yang sudah terhubung. Targetnya header daftar bersama, sementara sapaan “Morning, Dana” tetap bersifat personal. |
| | Hasil Family Daily Brief | V32 slide 3 menampilkan foto Dana dan Tony di header To-Do List. Sapaan “Morning, Dana” tetap sama. Mask mengikuti detail rambut dan bahu pada foto asli. Kontras baris tugas di belakang keluarga diturunkan. Bagian bawah layar kini menyatu bertahap dengan lantai. Disetujui Ahmad: [iPhone 6.9″](<08 - Generated Screens/App Store/exports/v32/3.png>) dan [iPhone 6.3″](<08 - Generated Screens/App Store/exports/v32/iphone-6.3/03.png>). |
| [x] | Class chat · #10 | Coba header class chat baru yang lebih ringkas dengan foto guru di sebelah kiri “Miss Taylor’s Class”. Jumlah anggota dan tab Chat, Calendar, Updates, Links tetap terlihat. Gunakan foto guru yang sudah ada atau portrait AI untuk contoh. Terapkan header terpilih pada screenshot kelas. Meeting 12:29–14:48. |
| | Hasil Class Chat | V33 slide 5 memakai header dan tab dari subgroup-chat-compact. Foto guru ada di kiri “Miss Taylor’s Class”. Teks “10 members” dan keempat tab terlihat pada kedua ukuran. Disetujui Ahmad: [iPhone 6.9″](<08 - Generated Screens/App Store/exports/v33/5.png>) dan [iPhone 6.3″](<08 - Generated Screens/App Store/exports/v33/iphone-6.3/05.png>). |
| [x] | Profil · #11 | Perbarui dua minat yang ditandai Tony pada screenshot sumber agar profil yang dipakai di website dan App Store konsisten. |
| | Hasil profil | V34 slide 6 menampilkan Cooking dan Yoga dengan ikon minat Sprout. Disetujui Ahmad: [iPhone 6.9″](<08 - Generated Screens/App Store/exports/v34/6.png>) dan [iPhone 6.3″](<08 - Generated Screens/App Store/exports/v34/iphone-6.3/06.png>). |

- [x] Enam slide App Store dikumpulkan sesuai urutan untuk review Ahmad. [Paket iPhone](<08 - Generated Screens/App Store/exports/v38/full-set/Sprout App Store - iPhone Review V38.zip>) berisi 12 PNG ukuran penuh dan dua lembar pratinjau.

## Hasil scan sebelum kirim ke Tony (Claude, 26 Nov sore)

Scan semua task di atas terhadap chat Tony, transkrip, dan link live. Empat masalah diperbaiki dan dideploy.

- [x] **Profil di direktori langsung terlihat.** Tony bilang daftar direktori “isn’t enough to show our rich profiles”, tapi profil sebelumnya hanya muncul kalau Aisha diketuk. Sekarang kartu di `#community` langsung menampilkan profil Aisha: foto, Ava dan Zain dengan foto dan usia, minat, tombol Message. **Member Directory** kembali ke daftar, dan Mike terbuka di kartu yang sama. Message tetap membuka chat. Diuji di kedua versi pada 393 × 852, 320 × 568, dan 1440 × 900; kartu tidak menabrak section Join. `home-v3.js`, `home-v3.css`.
- [x] **Tanggal carpool disamakan dengan Daily Brief.** Brief “Tuesday, October 7”, sedangkan demo carpool dan Live Activity sebelumnya “Saturday, August 1”. Sekarang Sabtu, 11 Oktober di picker, pesan ke team chat, kartu Priya, dan lock screen. Hanya salinan vendor di website yang digeser (`vendor/assist-story/export.py` menerapkan pergeseran yang sama saat diekspor ulang); prototype Assist bersama tidak berubah. Demo jalan sampai “Priya drives Jake”.
- [x] **Isi chat kelas diganti percakapan parent asli.** Slide 5 App Store dan Chatify sebelumnya memakai teks placeholder UI kit (Floyd Miles, Guy Hawkins, “Yoow What is up everyone”, “can’t wait to golfing”). Sekarang Jessica Lane (room parent), Mike Johnson, Emily Carter, dan Aisha Rahman membahas class party Jumat dan formulir field trip, dengan foto yang sama seperti di website. Guru tidak ikut chat. [Chatify](https://sprout-chatify-preview.vercel.app/) dideploy ulang.
- [x] **Dana sama di semua slide.** Avatar Dana di header Assist slide 4 sebelumnya berambut merah, sedangkan di slide 2 dan 3 berambut cokelat gelap. Diganti dengan Dana dari slide 3 (`assets/figma/assist-fresh-home-dana.png`).
- [x] **V39.** Slide 4 dan 5 diekspor ulang dari [screenshots-v39-people.html](<08 - Generated Screens/App Store/screenshots-v39-people.html>); slide 1, 2, 3, dan 6 identik piksel dengan V38. [Paket iPhone V39](<08 - Generated Screens/App Store/exports/v39/full-set/Sprout App Store - iPhone Review V39.zip>). Ekspor sekarang `export-v22.mjs --version 39 [--device iphone63]` lalu `make-review-set.py 39`.
- [x] [Laporan tim](REPORT-2026-11-26.html) diperbarui ke V39, profil direktori, tanggal carpool, dan chat baru.
- [ ] Ahmad cek di iPhone: `home-v3.html#community` dan slide 4 serta 5 V39.
- [x] Konfirmasi ke Tony: foto Tony dipakai sebagai suami Dana di slide 3 dan 4 (persona prototype “Morning, Tony”). Screenshot App Store bersifat publik. Disetujui Ahmad 27 Nov.

Masih terbuka dari scan, tidak diubah: kendaraan Live Activity berupa bus kuning padahal Priya menyetir mobil; avatar suami di header To-Do website menghadap samping; slide 3 “Monday, July 27” dengan to-do labu Oktober; judul penutup tanpa titik; catatan Ahmad di meeting 20:15 (“description too long”) belum jelas deskripsi yang mana; flow Playdate belum dicek untuk masalah gulir balik.

## Eksplorasi website lanjutan (26 Nov malam)

Dideploy ke [link review](https://sprout-reach-scene-iteration.vercel.app/home-v3.html), kedua versi.

- [x] **Notifikasi: tujuh posisi mengelilingi foto** (pilihan A). Desktop tujuh posisi di sekitar dan di tepi foto, HP empat (dua di tepi atas, dua di tepi bawah). Satu posisi berganti setiap 1,9 detik dalam urutan acak, 15 notifikasi. Tidak menabrak teks, tidak saling tumpuk, tanpa scroll samping pada 1440, 1024, 820, dan 393 px. Wajah ibu tetap terlihat di HP.
- [x] **Hero dengan anak, sebagai varian** [`?hero=kid`](https://sprout-reach-scene-iteration.vercel.app/home-v3.html?hero=kid). Ava (6) berdiri di sebelah Ben dan memegang ransel. Edit gpt-image 2.5 (ElevenLabs), 1280 × 720, jadi lebih rapat dan lebih lembut daripada foto asli 2400 px. Hero default tidak berubah. Di HP hanya label Dan dan Grace, sama seperti hero asli.
- [x] **Live Activity pakai mobil Carpool** (dari tile Assist), bukan bus. Pin lokasi tertutup avatar Priya di kartu; di lintasan kecil pin masih terlihat. Copy section dipersingkat.
- [x] **Daily Brief:** avatar suami di header To-Do kini foto depan (edit dari foto dapur). Deskripsi section dipersingkat menjadi satu kalimat.
- [ ] Mobil clay tanpa pin: generate ulang besok (batas harian gambar ElevenLabs free tier habis).
- [x] Ahmad pilih: hero dengan anak jadi default atau tidak. Tidak, hero sekarang tetap (27 Nov).

## Website Version C (26 Nov malam)

Referensi: jackandjill.ai, graphicalui.com, mojo-app.com, joi.software, dan skiff.com (arsip Wayback 3 Nov 2023; situs sekarang hanya pengumuman akuisisi Notion). [Moodboard dan rencana](<01 - Website/sprout-reach-scene-iteration/version-c/moodboard.html>).

- [x] [Version C](https://sprout-reach-scene-iteration.vercel.app/home-v3-c.html) dibangun dengan rekomendasi yang disetujui Ahmad: strip foto parent dengan label, dua kartu audiens (parent dan room parent), ring notifikasi tetap, tanpa baris video.
  - Hero: judul Tony, satu kalimat dengan chip ikon clay; chip terakhir berganti carpools, sitters, playdates.
  - How it works: toggle Parents / Room parents, tiga langkah masing-masing dengan satu momen UI yang berjalan sendiri. Langkah 2 Parents adalah Daily Brief interaktif (ringkasan, formulir, email asli, Mark as done).
  - Bento layar asli: Daily Brief, Directory (profil Aisha langsung terbuka), Class Chat baru, Events.
  - Assist: bidang warna Playdate dan Babysitter, lalu Carpool dengan demo otomatis dan Live Activity dari Version B (Sabtu, 11 Oktober).
  - Penutup: kartu minggu itu dalam busur di belakang “When parents bond, childhoods flourish.”; di HP baris kartu bergerak.
  - Diuji pada 1440, 393, dan 320 px, serta reduced motion: tanpa error, tanpa scroll samping. Semua momen diputar dan dicek dengan screenshot.
- [ ] Baris video parent menunggu klip UGC yang boleh dipakai publik.
- [x] Ahmad cek di iPhone, lalu pilih A, B, atau C untuk dikirim ke Tony. Tony memutuskan 26 Nov US: B jadi dasar, ambil bagian C ([MEETING-2026-11-27-tasks.md](MEETING-2026-11-27-tasks.md)).

## 4. Tindak lanjut Mohit dan Tony

- **Mohit** melaporkan SMS dua arah dari nomor Sprout sudah disiapkan untuk nomor AS. Balasan sitter dibaca otomatis. Kontak sitter yang dibagikan dari class chat sudah masuk privat ke Assist. Langkah booking/payment terakhir masih dikerjakan. Mohit menargetkan build pertama untuk dites Tony pada pagi berikutnya. Tony akan mengecek kirim SMS, balas, dan apakah Assist mengenali balasan di nomor AS. Meeting 02:55–06:37.
- **Mohit** akan mengecek apakah parent, sitter, dan Sprout bisa berada dalam satu percakapan di ponsel mereka. Tony ingin parent bisa ikut menjawab agar sitter mengenali permintaannya. Kemampuan group text masih belum dipastikan. Setelah babysitter, giliran Playdate. Meeting 06:37–10:51.
- **Google verification** sudah diajukan dengan video, penjelasan tertulis, dan akun uji. Tim menunggu balasan. Investigasi CAPTCHA untuk registrasi juga masih terbuka di sisi Mohit. Meeting 09:19–10:14, 24:34–25:40.

## Referensi UI email

- Kartu yang ditandai Tony ada di [komposisi App Store V22](<08 - Generated Screens/App Store/screenshots-v22-people.html>).
- [Direktori referensi Gmail](<SPROUT VIDEO/Video 7 - Sprout Assist/email-homework/ref/>) memuat [School updates](<SPROUT VIDEO/Video 7 - Sprout Assist/email-homework/ref/3-B2-1-school-emails.png>) dan [Pick your to-dos](<SPROUT VIDEO/Video 7 - Sprout Assist/email-homework/ref/4-B2-2-pick-todos.png>). [Brief](<SPROUT VIDEO/Video 7 - Sprout Assist/email-homework/BRIEF.md>) mencantumkan sumber Figma `13997:20086`.
