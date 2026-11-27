# Meeting 2026-11-27 (Kamis 26 Nov US, Thanksgiving): review website A/B/C, App Store, Assist

Sumber: [transkrip](MEETING-2026-11-27-transcript.vtt). Timestamp mengikuti file VTT (mulai 07:40). Hadir: Tony, Mohit, Ahmad.

## Keputusan

- **Website: Version B jadi dasar, ambil bagian terbaik dari C.** Tony: C “kind of a lot”, tidak ada header di bagian atas, langsung masuk room parent, dua UI Daily Brief berbeda. B lebih mudah dibaca. Arah akhirnya “this version incorporating some of what we have in this version”. 35:14–35:25, 45:56–46:26.
- **Room parent keluar dari website.** “Doing room parents is gonna be too confusing. Like, I'm even confused.” Toggle Parents / Room parents dan kartu “Run your class in one place” dari C tidak dibawa. 12:51–13:14, 16:36–17:12.
- **Carpool: satu kali saja, Live Activity dipertahankan.** C memuat carpool dua kali (How it works dan Assist), terlalu banyak. Live Activity “the cherry on top”, parent yang melihatnya bilang “woah”. 24:02–25:10, 31:28–32:35.
- **Mental load (#problem) tetap.** Tempo animasi otomatis lebih enak daripada scroll scrubbing; Tony dapat keluhan “the scrolling thing feels weird” dari orang yang mencoba website. 30:06–30:54.
- **App Store: disetujui**, satu perubahan urutan (lihat task 3). 36:00–37:43.
- **Class chat baru disetujui** (“the new chat looks really good”). 07:43–08:16.
- **Babysitter versi pendek disetujui**, semua muat di layar. 41:09–41:25.

## 1. Website (dasar: `home-v3-carpool.html`)

| | Bagian | Perubahan |
|---|---|---|
| [x] | Hero · `#home` | Hapus tombol **Join Sprout** di hero; badge App Store dan Google Play jadi CTA. Bawa baris chip berganti dari C (“Sprout keeps the week, the class and the carpools in one place”) ke hero B, dan tambah item: birthdays, class, sports. Foto dan label parent tetap. 25:45–27:17, 27:48–28:21. |
| [x] | Daily Brief · `#brief` | Ganti dengan cerita Gmail dari C, disatukan: header “Sprout carries the mental load”, subheader “Connect your email”, inbox Gmail memilih email sekolah, coach, dan pesta (sale tetap di inbox), lalu item masuk ke **UI Daily Brief app yang utuh**. Di bawahnya “One brief, both parents”. Section dipadatkan, bukan ditambah. 14:08–19:45, 29:19–30:12. |
| [x] | Kartu ulang tahun Ava | Di C kartunya beda dari UI app karena ukuran. Pakai kartu yang sama dengan app. 17:28–17:42. |
| [x] | Bagian rusak di `#brief` | Tony menunjuk sesuatu di section ini “This is broken”, Ahmad mengiyakan. Cek 26 Nov malam (Chrome 800 × 600): panel foto gelap di belakang HP terlihat seperti kotak hitam. Ahmad konfirmasi apa yang rusak. 29:38–29:42. |
| [x] | Assist · `#assist` | Judul tetap “What can Sprout take off your plate?”, tambah “Introducing Sprout Assist” dan “Sprout Assist handles the back-and-forth for playdates, babysitters and carpools.” Coming next: date nights, tutors, summer camp (Tony tidak menyebut sports registration). 30:54–31:28. |
| [x] | Carpool · `#carpool-live` | Tetap seperti B: demo carpool di Assist, lalu Live Activity. Jangan bawa demo “Sprout handles the back-and-forth” dari C (dobel). 24:37–25:10, 31:28–32:35. |
| [x] | Community · `#community` | Ambil kartu Directory dan Class Chat dari section “one message away” di C, taruh di B. Buang foto di section B supaya ada ruang. Chip minat pakai emoji seperti di app, lebih dari tiga minat. 32:35–34:10. |
| [x] | Penutup · `#join` | Pakai foto B (sekolah, parent, dan anak), bukan busur kartu C. Foto terlalu gelap: terangkan, teks tetap terbaca, seperti treatment putih yang lebih terang. 25:10–25:35, 34:10–35:13. |
| [x] | Deploy | [Link review B](https://sprout-reach-scene-iteration.vercel.app/home-v3-carpool.html), dideploy 27 Nov. Kirim ke Tony masih terpisah. |

Hasil 27 Nov (dicek di Chrome 1440 × 900, 393 × 852, 320 × 568; tanpa scroll samping; konsol link publik bersih):

- **Hero:** tombol Join Sprout di hero hilang, badge App Store dan Google Play jadi tombol utama (tinggi 50 px). Baris chip C di bawah judul; chip terakhir berganti carpools, birthdays, sports, sitters, playdates (`data-words`, ikon clay `event` untuk birthdays). Join Sprout di header tetap.
- **Daily Brief:** satu section. Judul, lalu “Connect your email.” dan “One brief, both parents.” sebagai dua subjudul. Desktop: inbox Gmail di samping HP Daily Brief asli. Gmail tersambung, Sprout membaca, email picture day dan field trip terbang ke To-Do List, undangan Aisha masuk sebagai kartu undangan app. Sale tetap di inbox; email yang dipindah diberi label “In your brief”. Di bawah 1100 px inbox menimpa bagian bawah HP lalu turun hilang setelah semua masuk, jadi animasinya terlihat dalam satu layar. Main sekali; setelah itu to-do bisa diketuk (ringkasan, form, email asli, Mark as done). Panel foto gelap di belakang HP (yang tampak rusak) sudah tidak ada. `home-merge.js`, `home-merge.css`.
- **Assist:** “Introducing Sprout Assist. It handles the back-and-forth for playdates, babysitters and carpools.” Tampil juga di HP. Coming next tidak diubah (masih termasuk sports registration).
- **Community:** foto piknik dan layar chat list diganti dua tile C: Directory (profil Aisha langsung terbuka) dan Class Chat. Minat pakai emoji, lima per parent (Aisha: Cooking, Yoga, Hiking, Book Club, Baking). Data minat ada di `home-v3.js`, jadi A dan C ikut berubah.
- **Penutup:** foto sekolah yang sama, sekarang terang dan jernih. Bayangan gelap tipis hanya di tengah di belakang teks putih (jauh lebih ringan dari sebelumnya). Versi pertama memakai lapisan krem di seluruh foto; Ahmad menolaknya (“broken”) karena foto jadi berkabut.
- Version C tetap di URL-nya sendiri dan masih berjalan dengan file bersama yang diubah.

Belum jelas, tanya Tony kalau perlu: tombol **I'm a room parent** di nav tidak disinggung. Keputusan room parent di atas hanya soal isi halaman.

## 2. Assist prototype

- [ ] **Playdate: pecah langkah pertama jadi dua.** Langkah pertama terlalu panjang sampai harus gulir. Layar 1: “Plan a playdate for Jake”, anak, tanggal, jam. Layar 2: lanjutannya (tempat dan siapa yang diajak). Sisanya sudah muat. Total sekitar dua klik. [Prototype](https://sprout-assist-tasks.vercel.app/playdate/), sumber `08 - Generated Screens/AI Assist/task-first-assist/app/flows.js`. 42:38–45:37.
- [ ] **Jawab pertanyaan Tony soal share sitter.** Kalau saya salah satu dari sepuluh anggota kelas Ms. Taylor dan tidak melakukan apa-apa, apakah saya melihat “Priya shared sitters” di grup? Aturan 25 Nov: sitter dibagikan privat ke yang bertanya dan tersimpan di sitter milik yang membagikan, jadi anggota lain tidak melihat apa-apa. Kalimat terakhir Tony ambigu (“I don't want it to supplement it with who's already shared sitters”). Konfirmasi ke Tony sebelum mengubah apa pun. 39:36–40:19.

## 3. App Store

- [ ] Tukar slide 5 dan 6: Directory (“Discover the names, faces, and stories of all parents”) dulu, baru Class Chat (“All your class details, in one place”). Buat dari versi terbaru (`screenshots-v40-people.html`) sebagai V41, ekspor iPhone 6.9″ dan 6.3″. 37:06–37:37.

## Task orang lain

- **Mohit:** modul babysitter selesai dan dites dengan nomor uji AS. Kirim video dan build ke Tony. 08:30–08:49.
- **Mohit:** group SMS tidak bisa lewat AWS SNS (group = MMS); hanya Twilio. Akun Twilio lama (atas nama Nightfall Sports) ditolak karena dianggap situs judi, jadi perlu akun baru. Mohit kirim ke Tony apa saja yang dibutuhkan untuk mulai proses Twilio. Alasan Tony: sitter lebih percaya pesan dari parent yang mereka kenal di group chat daripada nomor otomatis. 08:49–11:37.
- **Mohit:** mulai Playdates besok kalau Tony tidak punya feedback babysitter. 11:36–11:47.
- **Tony:** tes build babysitter hari ini, lalu kirim feedback website tambahan malam ini atau besok. 11:22–11:37, 46:00–46:29.

## Dari 26 Nov yang terjawab

- [x] Pilih A, B, atau C: B jadi dasar, ambil bagian C (keputusan di atas).
- Hero dengan anak sebagai default: tidak dibahas, masih terbuka.
