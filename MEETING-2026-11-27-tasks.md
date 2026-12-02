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
- **Mental load (Ahmad, 27 Nov):** subjudul dipendekkan jadi “And somehow it all lives in your head.” Daftar panjang dihapus karena notifikasi di sekitar foto sudah menunjukkannya. Di HP, judul, subjudul, notifikasi, dan foto sekarang muat dalam satu layar.
- **Notifikasi mental load di HP (Ahmad, 27 Nov):** “Spirit week schedule (Mon = pajama day)” turun dua baris dan tertimpa kartu berikutnya. Sekarang pengirim “PTA · Spirit week”, pesan “Monday is pajama day”; di HP pesan selalu satu baris (posisi berjarak 62 px). Di bawah 380 px kartu boleh selebar 96% dengan huruf 12,5 px. Ke-14 notifikasi diukur di 393 dan 320 px: tidak ada yang terpotong, tinggi kartu ±51 px. Berlaku juga untuk A dan C (`home-v3.js`/`.css`).
- **Copy Daily Brief (Tony, DM 27 Nov 10:21):** “still too much text… between the multiple screens + animation and the text it’s a lot.” Diganti persis kalimat Tony: “Connect your email.” / “Sprout connects to your email and turns them into family to-dos in your daily brief.” dan “One brief, both parents.” / “Just open Sprout and each parent sees all the family to-dos, events, and activities.” Bagian kedua tidak lagi abu-abu (Tony: “why some of it is greyed out”), pill “Tap a to-do to open it” dihapus. Di HP, HP Daily Brief sekarang mulai ±340 px dari atas section. Dicek 1440 × 900 dan 393 × 852, dideploy.
- **Profil direktori (Ahmad, 27 Nov):** Aisha Rahman diganti Sarah Baker (`assets/assist/mem-sarah.webp`, sudah dipakai di DM chat). Anak: Emma, 6, 1st Grade dan Henry, 8, 3rd Grade, foto dipotong dari potret anak di App Store (`orbit-hd/kid-yard.png`, `boy-suit.png`) ke `assets/kids/`. Nama dipilih agar tidak bentrok dengan keluarga lain di halaman (Ava, Owen, Lily, Theo, Leo, Jake). Hanya di B; A dan C masih Aisha. Back ke daftar dan Message dicek, dideploy.
- **Hero (Ahmad, 27 Nov):** baris chip di bawah judul diganti dari Playfair ke Inter 16–19 px, putih 88%, chip tetap tebal, dua baris seimbang. Judul “It takes a village…” sekarang satu-satunya suara besar di hero. Dicek 393 × 852 dan 1440 × 900, dideploy.
- **Badge store di HP (Ahmad, 27 Nov):** Google Play turun ke baris kedua di HP sempit. Di bawah 520 px kedua badge sekarang satu baris dan mengecil bersama (maks 44 px). Dicek: 320 px = 128 × 38, 375 dan 393 px = 150 × 44, tanpa scroll samping. Dideploy.
- Version C tetap di URL-nya sendiri dan masih berjalan dengan file bersama yang diubah.

Tombol **I'm a room parent** di nav: tetap (Ahmad, 27 Nov). Keputusan room parent di atas hanya soal isi halaman.

## 2. Assist prototype

- [x] **Playdate: pecah langkah pertama jadi dua.** Langkah pertama terlalu panjang sampai harus gulir. Layar 1: “Plan a playdate for Jake”, anak, tanggal, jam. Layar 2: lanjutannya (tempat dan siapa yang diajak). Sisanya sudah muat. Total sekitar dua klik. [Prototype](https://sprout-assist-tasks.vercel.app/playdate/), sumber `08 - Generated Screens/AI Assist/task-first-assist/app/flows.js`. 42:38–45:37.
  - [x] Dibangun lokal 27 Nov (`X.flows.playdate` di `app/sitter-v3.js`). Kartu 1 “Plan a playdate for Jake”: anak, hari, Quick options, From, Until, Next; judul ikut anak yang dipilih. Kartu 2 “Where should they play?”: Our place / A park / Lunch spot / Somewhere else, pickup, “Next · Pick a parent”. Pada 393 × 852, pertanyaan Sprout dan seluruh kartu 1 terlihat tanpa gulir. Flow dicek sampai undangan ke Elena (taman + pickup terbawa), konsol bersih.
  - [x] Disetujui Ahmad dan dideploy 27 Nov ke [prototype Playdate](https://sprout-assist-tasks.vercel.app/playdate/). Link publik dicek pada 393 × 852 dan desktop: kartu 1 muat tanpa gulir, kartu 2 muncul setelah Next.
- [ ] **Jawab pertanyaan Tony soal share sitter.** Kalau saya salah satu dari sepuluh anggota kelas Ms. Taylor dan tidak melakukan apa-apa, apakah saya melihat “Priya shared sitters” di grup? Aturan 25 Nov: sitter dibagikan privat ke yang bertanya dan tersimpan di sitter milik yang membagikan, jadi anggota lain tidak melihat apa-apa. Kalimat terakhir Tony ambigu (“I don't want it to supplement it with who's already shared sitters”). Konfirmasi ke Tony sebelum mengubah apa pun. 39:36–40:19.

## 3. App Store

- [x] Tukar slide 5 dan 6: Directory (“Discover the names, faces, and stories of all parents”) dulu, baru Class Chat (“All your class details, in one place”). Buat dari versi terbaru (`screenshots-v40-people.html`) sebagai V41, ekspor iPhone 6.9″ dan 6.3″. 37:06–37:37.
  - Hasil 27 Nov: [screenshots-v41-people.html](<08 - Generated Screens/App Store/screenshots-v41-people.html>) = V40 dengan dua entri `SLIDES` ditukar. Slide 5 Parent Profile, slide 6 Class Chat. Dicek piksel: V41 1–4 identik dengan V40 1–4, V41 5 = V40 6, V41 6 = V40 5, di 6.9″ dan 6.3″. [Paket review V41](<08 - Generated Screens/App Store/exports/v41/full-set/Sprout App Store - iPhone Review V41.zip>). `make-review-set.py` memberi nama sesuai urutan baru mulai V41. Video slide 1 (folder `animated/` V40) tetap berlaku karena slide 1 tidak berubah.

## Task orang lain

- **Mohit:** modul babysitter selesai dan dites dengan nomor uji AS. Kirim video dan build ke Tony. 08:30–08:49.
- **Mohit:** group SMS tidak bisa lewat AWS SNS (group = MMS); hanya Twilio. Akun Twilio lama (atas nama Nightfall Sports) ditolak karena dianggap situs judi, jadi perlu akun baru. Mohit kirim ke Tony apa saja yang dibutuhkan untuk mulai proses Twilio. Alasan Tony: sitter lebih percaya pesan dari parent yang mereka kenal di group chat daripada nomor otomatis. 08:49–11:37.
- **Mohit:** mulai Playdates besok kalau Tony tidak punya feedback babysitter. 11:36–11:47.
- **Tony:** tes build babysitter hari ini, lalu kirim feedback website tambahan malam ini atau besok. 11:22–11:37, 46:00–46:29.

## Dari 26 Nov yang terjawab

- [x] Pilih A, B, atau C: B jadi dasar, ambil bagian C (keputusan di atas).
- [x] Hero dengan anak sebagai default: tidak. Hero sekarang sudah bagus (Ahmad, 27 Nov).

## Keputusan Ahmad (27 Nov sore)

- Tombol “I’m a room parent” di header website tetap.
- App Store V41 disetujui apa adanya. Tile Date night/Birthday di slide 4 dan tanggal “Monday, July 27” di slide 3 dibiarkan untuk sekarang.
- Foto Tony sebagai suami Dana di slide 3 dan 4 App Store boleh.
- Hero website tetap seperti sekarang (tanpa anak).

## Figma (Codex, 27 Nov)

- [x] Peta dua baris Assist dan salinan kondisi awal tersimpan di `out/figma-handoff-2026-11-27/`.
- [x] Sembilan frame Playdate terpasang. Delapan frame lama masuk Archive. Kedua tile Home membuka [Playdate](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg?node-id=16340-95300).
- [ ] Verifikasi visual menyeluruh untuk varian Assist lama. Perbedaan yang terkonfirmasi ada di `flow-comparison.md`.
- [x] Class Chat ditempatkan di Design (Prod). [Buka frame baru](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg?node-id=16710-87635). CHAT-10 lama dipindahkan ke Archive.
- [x] Bagian Playdate 22 Nov beserta kartu About masuk Archive. Keempat frame Playdate tetap bersama. BS·25 dipindahkan ke Book a sitter.
- [x] Task entry Assist diperbaiki di Design (Prod). Sembilan tile rata, bayangan tambahan dihapus, indikator iOS atas dan bawah terlihat. Hasil render dicek pada 393 × 852.
- [x] Percakapan subgroup kosong dan aktif, serta tab Calendar, Updates dan Links sudah diperbarui. Header pada 19 variasi terkait memakai desain saat ini. Frame lama dipindahkan ke Archive.
- [x] Preview chat di onboarding INTRO-08 memakai Class Chat terbaru. Instance lama ada di Archive.
- [x] BS·04 memuat tanggal, jam dan kedua anak di atas tiga sitter. Tautan dari Looks right dan ke langkah berikutnya terverifikasi.
- [x] Website v3 ada di Landing Page (Joinsprout.co), delapan bagian desktop dan delapan bagian ponsel. Kedua demo Assist berisi konfirmasi Priya.
