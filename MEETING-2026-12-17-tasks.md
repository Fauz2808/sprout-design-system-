# Sprout | Rabu, 16 Desember 2026 (US)

Tony, Mohit (Ahmad tidak ikut) · [Transkrip rapat](MEETING-2026-12-17-transcript.vtt) · [Rapat sebelumnya](MEETING-2026-12-16-tasks.md) · [Laporan 16 Des](REPORT-2026-12-16.md)

**Inti untuk Ahmad.** Rapat pendek Tony dan Mohit soal TAC (uji keamanan CASA). Satu hal yang menyangkut Ahmad langsung: Tony belum melihat flow **bayar babysitter**. Live Activity babysitter sekarang diakhiri tombol "Pay Sam", dan Tony ingin tahu apa yang terjadi setelah tombol itu ditekan, dipecah jadi **V1 vs V2**. Halaman profil sitter belum dikirim ke sitter karena web-nya masih desain statis. Mohit yang mengerjakan bagian dinamisnya, 1 sampai 2 jam per hari di samping TAC. Tony juga memuji video Daily Brief Ahmad dan sudah meneruskannya ke beberapa orang. (03:37–04:13, 08:31–09:58)

## To-do Ahmad hari ini

- [x] **P1. Flow bayar babysitter, satu link untuk Tony, dipecah V1 vs V2.**
  - **Selesai 17 Des, live di [sprout-assist-tasks.vercel.app/pay-review/](https://sprout-assist-tasks.vercel.app/pay-review/).** Di atas ada tabel V1 vs V2 (ke mana uang mengalir, apa yang diisi sitter, apa yang ditekan orang tua, apa yang diterima sitter, apa yang diketahui Sprout, dan apa yang perlu disiapkan sebelum rilis), plus usulan: V1 ikut build setelah CASA. Di bawahnya ada dua baris dengan 4 ponsel per versi. HP Alex menerima link lewat SMS dan mengisi cara bayar. HP Tony jam 10:15 PM menampilkan Live Activity, Pay Alex, kartu bayar, lalu rating. Ada juga kasus Alex belum mengisi apa pun, dan SMS "Tony paid you" di HP Alex.
  - Semua ponsel memakai prototipe asli dengan parameter baru. Orang tua: `/pay-todo/?pay=v1|v2&setup=none` (`PAYV` di [sitter-v3.js](<08 - Generated Screens/AI Assist/task-first-assist/app/sitter-v3.js>)). Sitter: `/pay/?v=v1&s=thread|paid` ([sitter-pay.html](<08 - Generated Screens/AI Assist/task-first-assist/app/sitter-pay.html>)). Tanpa parameter, semuanya berjalan seperti sebelumnya (= V2). Halaman review: [pay-review.html](<08 - Generated Screens/AI Assist/task-first-assist/app/pay-review.html>).
  - Ikut diperbaiki: kartu bayar error kalau sitter tidak menerima pembayaran lewat Sprout, padahal jalur Venmo saja sudah ada sejak 22 Nov. Penyebabnya: tombol Pay sudah dihapus, tapi kodenya masih memasang handler ke tombol itu.
  - Diuji lokal dan live di 393 × 852: keempat kombinasi kartu bayar, setup V1 (Venmo + Cash → Finish) dan V2 (Chase lewat Stripe → Finish), serta SMS sesudah dibayar. Tidak ada galat konsol. Deploy diambil dari salinan bersih, jadi perubahan sesi lain yang belum di-commit dan belum live (`other-side.html`) tidak ikut terbawa. Belum di-commit.
  - ~~**Catatan:** Live Activity di prototipe masih memakai teks lama.~~ **Selesai 17 Des, live.** Kartu Live Activity babysitter dan date night di prototipe sekarang mengikuti desain 9 Des (board `16946:78694`):
    - Isi kartu: header "Sprout Babysitter" / "Sprout Date night", judul satu baris, satu track dengan titik berhenti tanpa penanda, tombol pil, dan ilustrasi 3D di kanan atas. Kartu 160 pt, krem, tidak transparan, tanpa jam di kanan.
    - Kesepuluh state BS-01..04 dan DN-01..06 dicek dengan skrip terhadap tabel handoff 9 Des: judul, tombol, dan persen isi track. Contohnya DN-04 jam 7:30 = 54%.
    - Aturan 9 Des "tidak ada push untuk update yang sudah tampil di Live Activity" sekarang dipakai: push "30 min before" dan "Alex is done" dihapus, dan kartu muncul dengan alert. Push "Morning of" tetap ada.
    - Langkah jam demo date night "last" dipindah ke 15 menit sebelum pulang, sesuai DN-05. Babysitter tetap 30 menit (BS-03).
    - Tombol "30 more min" (BS-03, DN-05) sengaja tidak dipasang karena masih usulan yang menunggu Tony dan belum ada flow-nya.
    - ~~Kartu carpool dan playdate masih versi lama.~~ **Selesai 17 Des, live.** Carpool dan playdate sekarang memakai kartu yang sama.
      - Carpool: CP-01..04 di HP Tony, track "Priya → Home 9:30 → Soccer", tanpa mobil di garis, art `carpool.webp` 56.
      - Playdate: PD-01..03 untuk host, track "Drop-off → Pick-up", tombol Add photos + Text Ana, art `club.webp` (treehouse).
      - Push "Carpool in 30 min" dan push 30 menit playdate dihapus. Kartu sekarang muncul dengan alert, dan CP-02 (1 menit lagi) juga alert. Langkah jam "Playdate on" dipindah ke tengah acara (PD-02 = 50%).
      - Ke-17 baris sisi Tony di board 9 Des cocok semua lewat skrip: judul, tombol, label track, dan persen isi.
      - Playdate di luar rumah (taman, tempat makan) tidak ada di board. Kartunya memakai copy PD, tapi sebelum mulai judulnya "Playdate in 30 min" dengan Directions.
      - Kode kartu lama (`laState`, `rideActivityTrack`) dihapus.
    - Ada galat dari deploy P1 tadi: `/other-side/` sempat live dalam keadaan rusak (HTML terpotong 2 KB). Sekarang sudah dikembalikan ke versi commit. Ke-85 file live dicek byte per byte sama dengan build lokal. Belum di-commit.
  - Kutipan Tony: "I need to look at that flow and see what we're kind of trying to do with paying the babysitter and maybe a v1 versus v2." (08:37–09:01)
  - **Yang sudah ada (22 Nov), tersebar di beberapa halaman:**
    - Sisi orang tua: kartu Pay di Assist, dengan jumlah yang bisa diubah, tip (persen atau dolar), "Or pay Sam another way", dan "Already paid (cash or Venmo)", lalu rating. Kode: `payCard()` di [sitter-v3.js:1019](<08 - Generated Screens/AI Assist/task-first-assist/app/sitter-v3.js:1019>).
    - Sisi sitter: SMS berisi link payout setelah booking terkonfirmasi (S7), lalu [/pay/](https://sprout-assist-tasks.vercel.app/pay/): booking, "Get paid through Sprout", Stripe (bank atau kartu debit), lalu cara lain (Venmo, Zelle, Cash App, PayPal, cash).
    - Profil sitter: [/sitter-profile/](https://sprout-assist-tasks.vercel.app/sitter-profile/) dan [/sitter-signup/](https://sprout-assist-tasks.vercel.app/sitter-signup/).
    - Live Activity: BS-04 / DN-06 "Hope it was a lovely night" + Pay Sam $112 ([handoff LA](<08 - Generated Screens/AI Assist/task-first-assist/HANDOFF-MOHIT-2026-12-09-live-activities.md>)).
    - Semua link di atas live (dicek 17 Des: `/pay/`, `/sitter-profile/`, `/sitter-signup/`, `/sitter-date-night/` = 200).
  - **Yang belum ada:** pemisahan V1/V2, dan satu halaman yang berjalan dari tombol Pay di Live Activity sampai uang diterima sitter. Aturan 19 Nov: kirim SATU link review yang mulai dari awal, bukan deep link per langkah.
  - **Usulan pemisahan (keputusan Tony):**
    - **V1, tanpa uang lewat Sprout.** Sitter mengisi cara bayarnya sendiri (Venmo, Zelle, Cash App, PayPal, cash) dari link SMS. Pay Sam membuka aplikasi itu dengan jumlahnya, atau cash = tandai sudah dibayar, lalu rating. Tidak perlu Stripe Connect, verifikasi identitas sitter, atau keputusan potongan Sprout (masih terbuka sejak 18 Nov).
    - **V2, lewat Sprout (Stripe).** Sitter menambah bank atau kartu debit. Orang tua bayar sekali tap dengan kartu tersimpan, plus tip. Sprout bisa mengambil potongan. Ini arah awal Tony (18 dan 19 Nov).
  - Kasus yang perlu ditunjukkan: sitter belum mengisi apa pun (V1: Pay Sam hanya menampilkan "Already paid" + minta Sam mengisi cara bayar); waktu tambahan 30 menit menaikkan jumlah ($112 ke $126); pembayaran di luar Sprout hanya tercatat kalau orang tua mengetuknya.
  - Cek: dari Live Activity Pay Sam sampai rating dalam satu alur, di 393 × 852, sisi orang tua dan sisi sitter berdampingan.
- [ ] **P2. Handoff profil sitter untuk Mohit, mengikuti pilihan P1.** Tony bertanya apakah sitter sudah dikirimi link untuk mengisi profil. Mohit: belum, web profil masih desain statis, bagian dinamisnya dia yang buat. Tony minta ini dikerjakan di waktu luang di luar TAC. Mohit: 1 sampai 2 jam per hari. (09:01–09:58)
  - Belum ada handoff Mohit untuk profil sitter (dicek: `HANDOFF-MOHIT-2026-12-07` = share sitter, `2026-12-09` = Live Activity).
  - Isi: teks SMS yang dikirim Sprout setelah booking terkonfirmasi, halaman mana saja dan urutannya, field yang wajib, apa yang disimpan per sitter, login dengan nomor + kode. Kalau Tony memilih V1, langkah Stripe tidak masuk build ini.
  - Kerjakan setelah Tony menjawab P1, supaya Mohit tidak membangun langkah yang nanti dibuang.
  - **Draft selesai 17 Des:** `08 - Generated Screens/AI Assist/task-first-assist/HANDOFF-MOHIT-2026-12-17-sitter-profile.md`. Isinya: 4 teks Sprout ke sitter (T1–T4, versi V1 dan V2), akun = nomor + kode, urutan halaman dan validasi tiap field, data per sitter, langkah payout dalam kolom V1 dan V2, tampilan di sisi parent, aturan profil publik, dan 6 pertanyaan terbuka (dua domain sprout.app vs joinsprout.co, masa berlaku link, ganti nomor tanpa verifikasi, aturan digit nomor beda, rate, hapus profil). Semua 19 link dicek 200 di live.
  - Prototype ikut diubah dan sudah di-deploy (266 file sama persis dengan build): profil sitter punya mode V1 (`?v=v1`), jadi tidak ada lagi teks "paid in Sprout". Cash App sekarang wajib diisi $cashtag. Sebelumnya sitter bisa selesai dengan kolom itu kosong.
  - Di-commit 17 Des, belum dikirim ke Mohit. Kirim setelah Tony memilih V1 atau V2, lalu hapus kolom yang tidak dipakai.
- [x] **R1. Laporan harian ke Tony, paling lambat 15 menit sebelum standup.** **Ditulis 17 Des:** [REPORT-2026-12-17.md](REPORT-2026-12-17.md), 11 poin, link utama pay-review. Belum dikirim, Ahmad yang posting. Format: "Sprout update, 17 Dec" + satu link + daftar bernomor ([aturan 14 Des](../.claude/projects/-Users-ahmadfauzanazhim-Sprout/memory/feedback-report-format-numbered-done.md)). Simpan sebagai `REPORT-2026-12-17.md`. Link utama hari ini = link review P1.

**Masih terbuka dari kemarin:**
- V2 (16 Des): pilihan suara perempuan di [sprout-voice-review.vercel.app](https://sprout-voice-review.vercel.app/) masih menunggu Tony. Video 23 Inbox Police sudah sampai [v3.mp4](<SPROUT VIDEO/Video 23 - Inbox Police/out/v3.mp4>).
- Tidak ada permintaan baru soal video. Tony bilang video Daily Brief "really good" dan konten seperti itu akan dibuat lebih banyak. (03:37–04:13)

## Tindak lanjut tim

| Pemilik | Status saat rapat | Waktu VTT |
| --- | --- | --- |
| Mohit | **Prioritas utama: TAC (CASA).** Baru dapat akses kemarin, sudah menjawab 2 sampai 3 assessment, sisanya mulai besok pagi. Sesi login TAC kedaluwarsa tiap 24 jam, jadi dia menambahkan Gmail-nya sendiri sebagai user. | 05:39–06:24, 06:28–07:14 |
| Mohit | Dua poin babysitter yang dibagikan Tony sudah selesai. Agent playdate sudah dipindah dari app ke server seperti babysitter. Carpool sedang dikerjakan, supaya tidak ada agent yang tersisa di sisi app. | 06:41–07:00 |
| Mohit | Profil sitter dinamis (web): 1 sampai 2 jam per hari, sisanya untuk CASA. Menunggu handoff P2. | 09:08–09:58 |
| Mohit | Deploy backend Jumat lalu sempat tertahan di antrean, itu sebabnya Live Activity tidak jalan waktu itu. Sekarang sudah jalan. | 07:28–07:40 |
| Tony | Menjalankan ulang tes babysitter hari ini. Live Activity baru dinilai "working well". | 07:14–07:28 |
| Tony | Meninjau flow bayar babysitter dari Ahmad (P1). | 08:31–09:01 |
| Tony | Mengatur rapat dengan TAC secepatnya. | 09:58–10:08 |

## Arah dari Tony

- **Target: siap rilis paling lambat awal tahun (Januari 2027).** TAC adalah syarat verifikasi Gmail. (07:40–08:00)
- Orang tua yang menghubungkan email angkanya "so much better". Jumlahnya masih kecil, tapi Tony menganggapnya tanda arah yang benar. Angka pasti menunggu setelah live. (08:00–08:26)

Status tindak lanjut setelah rapat belum dikonfirmasi.
