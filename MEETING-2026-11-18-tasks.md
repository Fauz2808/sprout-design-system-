# Meeting 2026-11-18 (Selasa 17 Nov US): WAU, sitter + date night review, playdate besok, LeagueApps API

Hadir: Tony, Mohit, Ahmad. Syed tidak ikut.
Sumber: `MEETING-2026-11-18-transcript.vtt` (salinan dari `~/Downloads/Sprout Engagement and Family Planning Flows Transcription.vtt`).
Lanjutan dari `MEETING-2026-11-17-tasks.md`. **Dikerjakan di Codex:** spec lengkap per task ada di `HANDOFF-CODEX-2026-11-18.md`.

## Prioritas (Ahmad)

| # | Task | Kenapa urutan ini | Selesai kalau |
|---|---|---|---|
| 1 | **J1** Kartu "When do you need a sitter?": hari tidak pernah kosong + ganti Starts/Ends | Tony: orang kelewat pilih hari, lalu "why can't I hit next?"; Starts/Ends dia tidak suka | Hari terisi otomatis; 2 varian jam di review page, Ahmad pilih satu |
| 2 | **J3** "Text Dana the plan" buka sheet pesan | Kecil; Tony: "I would actually text them" | Tap = sheet Messages ke Dana berisi plan, bukan cuma "Sent" |
| 3 | **J2** Sprout ikut di thread SMS sitter | Tony: AI tahu siapa yang bisa, tidak perlu isi Free / Can't | Balasan sitter masuk sendiri; booking dikirim Sprout di thread; tombol "Mark it" tetap sebagai cadangan |
| 4 | **J4** Pesan sitter di Class Group Chat + Share a sitter | Tony mau lihat apa yang parent lain terima dan cara mereka kirim sitter | Route HP Priya di chat kelas, share sitter tersimpan atau isi baru |
| 5 | **J6** Flow Playdate (urutan Tony) | Tony: "let's work on the Playdate one tomorrow" | Satu kartu (tanggal, jam, anak, tempat) → pilih teman sekelas → DM → konfirmasi → event + push 30 menit + Live Activity |
| 6 | **J5** Ajak sitter bikin profil (pesan + web HP, tanpa app) | Diminta di akhir meeting | Pesan Sprout di thread + halaman web: foto, nama, area, radius, bayar via Stripe |
| 7 | **J7** Kartu restoran: rating Google + tampilkan 5 tempat | Saran Mohit, Tony setuju; Tony mau lebih dari 3 | Rating di kartu + menu sheet; 5 kartu, yang tidak cocok diberi alasan 1 baris |
| – | **J8** Plan a birthday | Tony: "this one's gonna be hard… play around" | Diparkir hari ini. Catatan saja |

## Yang terjadi

1. **Weekly active users** [04:23–08:30]: dashboard baru Mohit. 24 aktif minggu ini = 27% dari semua parent. Tony baru
   menambah user minggu lalu, jadi angka ini mungkin lebih tinggi dari biasanya. Yang sudah sambung email: 100% aktif,
   tapi baru 3 orang. Patokan (WAU dibanding semua parent di sekolah): bagus 15–25%, sangat bagus 35%. Target: kalau
   jarak email vs non-email besar, fokus bikin setup email makin mudah. Angka jadi "nyata" setelah verifikasi Google.
2. **Kompetitor** [09:10–12:45]: Tony tunjukkan situs home AI assistant (open source, jalan lokal, mental load
   keluarga). Ahmad: lihat ide animasinya. Mereka tidak punya network effect; Sprout punya (kelas, parent lain).
   Tony: "we don't have anything about emails on our site", mungkin bagus ditampilkan. Tony akan kirim link-nya.
3. **Book a sitter (review)** [13:17–21:23]: Tony suka. Yang dia minta:
   - Satu bagian UI di kartu waktu tidak dia suka. **Ahmad konfirmasi: kolom Starts / Ends.** [13:43]
   - **Tambahkan Sprout ke SMS** (thread bertiga) supaya AI tahu siapa yang bisa; kartu Free / Can't hilang. Ahmad:
     input manual tetap ada untuk jaga-jaga kalau pesan tidak terbaca. [16:39–17:56]
   - Booking: "you could just say book. Great. Booked." **Ahmad: Sprout yang kirim booking di thread.** [18:04]
   - Sprout di thread bisa ajak sitter bikin profil + aktifkan pembayaran. Tanpa app. [18:19–19:17]
   - "Text Dana the plan": munculkan sheet pesan yang sama, benar-benar kirim teks. [19:17–19:48]
   - Sitter yang ditanya tersimpan di My sitters (Ahmad demo, sudah jalan). Label "Priya's sitter" bagus. [19:49–21:00]
4. **Network effect** [21:00–21:50]: tanya class group = sitter terpercaya tanpa kerja dari kita. Kalau sitter punya
   profil + pembayaran, bayar lewat Sprout, Sprout bisa ambil potongan kecil.
5. **Date night (review)** [22:04–26:23]: Tony suka ("I could really use this"). Mohit: pakai Google Places API untuk
   restoran (foto, kadang menu, rating), tidak perlu master data sendiri. Mohit: tampilkan rating. Tony: nanti minta
   parent memberi rating setelahnya ("parents love this place"). Tony mau lebih dari 3 tempat untuk dilihat.
6. **Pembayaran sitter** [26:43–27:27]: Ahmad tanya PayPal/kartu/dll. Tony: **Stripe, sitter isi rekening bank, uang
   langsung ke sitter**; mungkin potongan kecil, belum pasti.
7. **SSC Kids / LeagueApps** [27:30–35:20]: Tony ketemu Mark besok malam. Opsi: agent isi form vs. partner kasih akses
   API registrasi. Public API LeagueApps = data situs, program, jadwal, tanpa registrasi. Private API = registrasi,
   member, roster, pembayaran (perlu key). Mohit daftar pakai akunnya sendiri besok, cek apa yang gratis dan apa yang
   perlu diminta ke Mark.
8. **Sitter, lanjutan** [36:06–38:35]: hari di kartu waktu tidak terpilih padahal jam terpilih, orang bisa kelewat.
   Tony mau lihat **apa yang parent terima di chat kelas** dan cara mereka memberi info: pilih sitter tersimpan
   (mis. Taylor) lalu Share, atau isi nama + nomor + detail.
9. **Playdate** [38:59–42:18]: urutan Tony: playdate → tanggal + jam + anak yang mana + tempat (default rumah, bisa
   taman / makan siang / lainnya) dalam satu UI → pilih teman dari kelas anak itu → DM lewat Sprout ke parent itu →
   parent itu dapat kartu playdate: Confirm / Suggest another time / balas pesan → kalau confirm: detail konfirmasi,
   event dibuat, push 30 menit sebelum + Live Activity. **Dikerjakan hari ini.**
10. **Birthday** [42:18–44:56]: jangan diketik. Pilih anak siapa, kalender + jam cepat, siapa diundang, lokasi → kartu
    event. Copy link untuk undang orang di luar kelas. Generator cover AI. Saran tempat pesta (seperti date night),
    atau "mau saya bantu booking tempat?". "This one's gonna be hard." Diparkir.
11. **To-do label** [45:23–45:56]: to-do lama yang sudah dicentang muncul lagi di HP Tony. Mohit: label dari build lama;
    update app.
12. **Verifikasi Google** [45:56–46:16]: belum. Mohit kirim reminder lagi besok.
13. **Profil sitter** [46:50–47:48]: tunjukkan pesan ke sitter untuk bikin profil dan pengalamannya. Tanpa download
    app. Web HP: upload foto, nama, lokasi, seberapa jauh mau menyetir (radius pekerjaan).

## Task Ahmad (dikerjakan di Codex, spec: `HANDOFF-CODEX-2026-11-18.md`)

- [x] **J1** Kartu waktu sitter: hari terisi otomatis + 2 varian pengganti Starts / Ends (Ahmad pilih)
  Ahmad pilih B (From / Until). Sudah jadi kontrol waktu standar di `/sitter-v3/` dan `/playdate/`, dengan Jumat, 31 Juli terpilih otomatis.
  Papan review `/sitter-date-night/` sekarang menampilkan B saja.
- [x] **J3** "Text Dana the plan" membuka sheet pesan
  Sheet Messages ke Dana menampilkan isi rencana, dengan konfirmasi kirim atau pengingat saat ditutup. Coba `/sitter-v3/` dan `/date-night-v3/`.
- [x] **J2** Sprout di thread SMS sitter: balasan otomatis, booking dikirim Sprout, "Mark it" cadangan
  Balasan masuk otomatis dan Sprout mengirim detail booking dalam simulasi thread. Coba `/sitter-v3/`, `/sitter-v3-none/`, dan `/date-night-v3/`.
- [x] **J4** Class Group Chat: pesan permintaan sitter + Share a sitter (HP Priya)
  Chat Priya memakai potongan CHAT-10. Bagikan Taylor atau isi sitter lain tanpa menampilkan nomor di chat. Coba `/sitter-class-chat/`.
  Pilihan Someone else memakai formulir yang sama dengan Add a sitter, termasuk tarif opsional, avatar, dan platform pesan.
- [x] **J6** Playdate: satu kartu → teman sekelas → DM → konfirmasi → event + push + Live Activity
  Rencana, DM, jawaban, dan konfirmasi lengkap di `/playdate/`, `/playdate-new-time/`, `/playdate-cant/`, dan `/playdate-invite/`. Demo Clock memicu pengingat 30 menit sebelumnya dan menutup Live Activity 15 menit sesudahnya.
  Di `/playdate/`, orang tua bisa pilih Maya, Jake, atau keduanya, lalu undang satu teman dari kelas yang ditampilkan.
- [x] **J5** Profil sitter: pesan di thread + web HP (foto, nama, area, radius, Stripe)
  Undangan pagi berikutnya dan lima tahap profil web tersedia di `/sitter-date-night/` pada grup J5. Stripe disimulasikan di `/sitter-profile/?s=pay`.
  Langkah pertama `/sitter-profile/` sekarang meminta nomor telepon dan pilihan iMessage atau WhatsApp.
  Setelah profil aktif, sitter bisa mengubah foto, nama, nomor, aplikasi pesan, area, dan radius. Perubahan tersimpan di browser. Preview Vercel: https://sprout-assist-tasks.vercel.app/sitter-profile/?s=done
- [x] **J7** Restoran: rating Google + 5 kartu
  Lima kartu dan pin menampilkan rating Google contoh serta alasan jika filter tidak cocok. Coba `/date-night-v3/` dengan rentang $60–$130 atau batas $100.
- [x] **J8** Birthday: pilih anak, waktu, undangan, lokasi, dan cover tanpa mengetik
  Review lokal di `/sitter-date-night/#birthday`: jam mulai saja, tiga rekomendasi awal dari lima tempat Austin, Google Maps, dan desain undangan public-share. Ketersediaan dicek lewat situs venue.
  Revisi tempat: lima foto lokasi asli, peta Sprout dengan pin foto, dan Google Maps yang mengikuti area peta. Layar detail memisahkan ketersediaan, fasilitas, dan makanan.
  Revisi undangan: satu kartu ringkas dengan cover 5:4 di atas, judul lebih kecil, dan detail waktu serta lokasi di bawah.
  Revisi lokasi Jakarta di `/birthdays/`: tiga rekomendasi awal dengan foto, dan Google Maps mengikuti venue yang dipilih.
  Perbaikan preview `/sitter-date-night/#birthday`: iframe dibuat saat masuk viewport dan observer menunggu body tersedia. Tiga pembukaan lokal dan satu cek Vercel lolos tanpa error konsol. Preview publik: https://sprout-assist-tasks.vercel.app/sitter-date-night/#birthday
  Jika `sitter-review.html` dibuka langsung dari disk, file mengalihkan browser ke preview Vercel dan mempertahankan bagian yang dipilih.
- [x] **Class event** di `/create-event/`: pilih kelas dan waktu, pilih venue dari rekomendasi Google Maps, lalu pilih salah satu dari tiga judul. Foto venue jadi cover otomatis dan bisa diganti sebelum kirim undangan simulasi. Preview lokal untuk Ahmad.
  Revisi judul: pilih saran atau **Write my own**. Saat edit, kolom judul terisi dari judul yang sedang dipakai.
  Kartu undangan Class event memakai layout dan ukuran cover yang sama dengan Birthday. Pensil tiap detail langsung membuka edit, lalu kartu yang sama diperbarui tanpa menambah pesan chat.
- [x] Tautan review di Vercel membuka langkah yang disebut di laporan, termasuk [percakapan sitter](https://sprout-assist-tasks.vercel.app/book-a-sitter-saved/?review=conversation) dan [pesan Dana](https://sprout-assist-tasks.vercel.app/book-a-sitter-saved/?review=dana). Daftar lengkap ada di README Sprout Assist.
- [x] Setelah Ahmad review: publish ke Vercel (`sprout-assist-tasks`)
  Produksi terverifikasi: https://sprout-assist-tasks.vercel.app/sitter-date-night/
- [ ] Kirim link ke Tony
- [ ] Saat Tony kirim link situs kompetitor: catat ide animasi

## Task orang lain

- **Mohit:** daftar LeagueApps pakai akun sendiri, cek public vs private API, apa yang perlu diminta ke Mark. Mulai riset
  arsitektur agent. Kirim reminder verifikasi Google. To-do label sudah di build baru (Tony perlu update app).
- **Tony:** ketemu Mark (SSC Kids) besok malam, bahas API key. Kirim link situs kompetitor. Pantau WAU sebagai baseline.

## Keputusan

- Sprout ikut di SMS sitter (thread per sitter: parent + sitter + Sprout). Sprout membaca balasan; input manual tetap
  sebagai cadangan. Booking dikirim Sprout di thread. (Mengubah E7, 17 Nov: dulu "Sprout tidak bisa baca SMS".)
- Pembayaran sitter: Stripe, sitter isi rekening, uang langsung ke sitter. Potongan Sprout: belum diputuskan.
- Profil sitter: web HP, tanpa app.
- Restoran: data dari Google Places (Mohit), rating ditampilkan.
- Playdate = flow berikutnya. Birthday menyusul, perlu dipikirkan Tony.

## Pertanyaan terbuka

- J2 (Mohit): apakah Sprout bisa ikut di chat WhatsApp dengan sitter, atau hanya SMS/iMessage?
- Potongan Sprout dari pembayaran sitter: ya / berapa? (Tony)
- Parent harus opt-in untuk berbagi sitter ke kelas? (dari 17 Nov, masih terbuka)
- Playdate: satu keluarga per undangan, atau boleh beberapa? (default: satu)
- Profil sitter: tarif ditampilkan di profil? (default: tidak, Tony tidak menyebut)
- Waktu ajakan profil ke sitter: setelah booking, atau pagi berikutnya setelah dibayar? (default: pagi berikutnya)
