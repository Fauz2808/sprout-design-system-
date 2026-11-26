# Meeting 2026-11-19 (Rabu 18 Nov US): review sitter / date night / birthday / playdate, Assist home 8 tile, LeagueApps API + agent

Hadir: Tony, Mohit, Ahmad.
Sumber: `MEETING-2026-11-19-transcript.vtt` (salinan dari `~/Downloads/Sprout Product Review and Integration Planning Transcription.vtt`).
Lanjutan dari `MEETING-2026-11-18-tasks.md`. Prototype: `08 - Generated Screens/AI Assist/task-first-assist/`.

## Prioritas (Ahmad)

| # | Task | Kenapa urutan ini | Selesai kalau |
|---|---|---|---|
| 1 | **L1** Assist home: 8 tile + sesi berjalan | Tony 2x minta ("send it to me as soon as you can"), penutup meeting | `/assist/` default = grid baru, 2 grup × 4, sesi berjalan di atas |
| 2 | **L2** Satu link umum untuk review | Tony tidak bisa navigasi link per-langkah | Satu halaman, tiap flow mulai dari awal, urut |
| 3 | **L3** Book a sitter: tweak | Tony review langsung | Pilih sitter = langsung kirim; event di Daily Brief; Live Activity timer + Text / Pay; rating + bayar malam itu |
| 4 | **L4** Share sitter: lebih dari satu + detail | Tony: "it's only letting me share one sitter" | Pilih beberapa, tambah catatan, tersimpan ke sitter Priya |
| 5 | **L5** Playdate: satu anak, sapa parent, masuk DM | Tony review | Satu anak, baris parent ("Leo's mom"), opsi antar-jemput, tombol buka DM |
| 6 | **L6** Birthday: jam selesai, urutan, kategori tempat, cover | Tony review | Start + end, kelas dipilih saat kirim undangan, 3 kategori tempat, default dekat rumah, 9 cover + AI |
| 7 | **L7** Date night: jam selesai | "Why is it only starts at?" | Konfirmasi + kalender punya jam mulai dan selesai |
| 8 | **L8** Profil sitter: isi otomatis | Tony review | Nama + nomor dari thread; tanya foto, nama belakang, ZIP, radius, Stripe |
| 9 | **L9** Hero website: beberapa arah | "The one we currently have feels very AI" | Halaman review 4 arah hero (desktop + HP) |
| – | **L10** Onboarding: Gmail jadi langkah pertama | Tunggu verifikasi Google | Diparkir sampai verified |

## Yang terjadi

1. **Link review membingungkan** [03:22–06:35]: Tony klik link di laporan, semuanya terlihat sama, tidak tahu harus ke
   mana. "What's the point of all these links?" Playdate link tidak menampilkan Playdate. Ahmad: ganti jadi link umum,
   kirim langsung di DM dan update laporan.
2. **Share sitter** [03:58–04:36]: hanya bisa share satu sitter. Harus bisa share beberapa, tambah detail, dan
   tersimpan di akun sitter (daftar sitter si parent).
3. **Book a sitter** [06:35–17:00]:
   - Hari sudah terpilih: bagus.
   - Setelah pilih siapa yang ditanya (Casey, Taylor, Jordan), **langsung ke pesan**. Tidak perlu langkah "send to
     all three" lagi. [07:20]
   - Waiting for replies, Who should you book, "You pay Casey directly", You're booked: bagus.
   - **Booking masuk Daily Brief sebagai event** "Casey's babysitting" + lokasi + jam (Happening Today). [09:46–10:12]
   - Push "Casey is sitting tonight" ke **spouse** saja, bukan ke yang booking. Tony setuju. [10:43–11:05]
   - **Live Activity = timer selama jam sitter (9–12)**: sisa waktu sebelum harus pulang + tombol Text Casey. Bukan
     tracking lokasi sitter ("Casey's not gonna have location services on"). "Arrives in 30 minutes" boleh sebagai
     perkiraan. [11:50–13:30]
   - **Bayar + rating malam itu juga**, bukan pagi berikutnya ("They're gonna wanna get paid right after"). Minta
     rating + catatan (berguna untuk parent berikutnya). [13:30–14:31]
   - **Bayar lewat Sprout (Stripe)**. Di akhir Live Activity: tombol Pay Casey + Text Casey. [15:25–17:00]
4. **Date night** [17:00–18:46]: UI bagus. Konfirmasi hanya punya "starts at": **harus ada jam selesai**.
5. **Birthday** [18:28–30:34]:
   - **Start + end time wajib** ("parents don't want people to hang out for hours, they wanna time box it").
   - Pilih kelas (Miss Poole's class) **jangan di tengah**: selesaikan event dulu, kelas dipilih saat Send invites.
   - Where's the party: Our place, A park, Help me book a place: masuk akal.
   - Help me book a place: **3 kategori**: Birthday-friendly venues, Parks & playgrounds, Restaurants. (Hands-on fun,
     outdoors, food and fun dilebur.)
   - **Hapus "Where should I look?"**: default dekat rumah, peta dengan rumah, yang terdekat dulu, geser = makin jauh.
     Ahmad: boleh ketik nama area (mis. Austin, TX). Tony setuju. Use my location tidak perlu (booking jauh hari).
   - Booking venue sungguhan (reservasi area 20 orang) belum: sekarang cukup bantu cari + buat kartu event.
   - **Cover: 6 atau 9 pilihan**, satu opsi "Generate with AI". Ganti "Make 3 more". Kalau cuma 3, 70% pilih yang sama.
   - Copy link: copy + preview kartu, konfirmasi tersalin. Oke.
6. **Playdate** [30:34–36:36]:
   - **Satu anak saja**, tidak perlu banyak kelas.
   - Tempat: Our place, park, lunch oke. Tambah opsi **kami bisa jemput / antar**.
   - Baris teman: kita jarang punya foto anak. Tampilkan **foto + nama parent**, di bawahnya **"Leo's mom"**.
   - Setelah undangan terkirim: bisa **langsung masuk DM** dengan parent itu. Reply membuka keyboard: oke.
   - Tony: "Fucking awesome."
7. **Assist home** [36:36–44:32]: tidak mau "Create an event" sebagai pintu masuk. Grid ilustrasi (K1, 18 Nov) = arah
   yang benar ("this is how the UI should look"). Label pendek. **8 tile:**
   - Grup 1 (urutan Tony): **Playdate, Book a sitter, Date night, Birthday**.
   - Grup 2 **Register my kids**: **Sports, After school, Camps, Tutoring**.
   - Buang dulu: Reminder, Plan event, This week, Start club.
   - **Sesi berjalan** (mis. Book a sitter menunggu balasan) muncul **di atas 8 tile**, tap = kembali ke chat itu.
8. **Profil sitter** [44:42–48:29]: nama (dan nomor) sudah kita punya dari thread, isi otomatis. Field nomor tidak
   perlu. Yang perlu dikumpulkan: **foto, nama belakang, ZIP code rumah, radius menyetir**, Stripe. "Way to contact me"
   boleh. Pertanyaan terbuka: sitter kembali ke profil bagaimana, tanpa login?
9. **Website** [48:33–49:00]: hero sekarang "feels very AI". Coba banyak arah. Sisanya bagus.
10. **LeagueApps** [49:35–1:04:09] (Mohit): API public = data liga/program (yang tampil di situs SSC). Private key
    membuka semua data member + transaksi, partner tidak akan kasih. Rencana: **public API key dari Mark + agent
    isi form registrasi di browser**. Mohit demo LeagueApps besok 12:30 IST, tanya apakah private key bisa dibatasi.
11. **Pembayaran + password agent** [1:04:09–1:12:00]: Muse menyimpan pembayaran, agent memakai saat user konfirmasi.
    Perlu: Stripe (agent payment), **1Password for agents** (developer, Sprout yang integrasi, user tidak daftar).
    Akun provider butuh password dari user (pertama kali).
12. **Arsitektur agent** [1:12:00–1:18:00]: Sprout agent = orchestrator; LLM bebas (Grok, GPT, Gemini, Claude). Tony
    coba Grokbot. User tidak perlu lihat browser agent; proses di background, notifikasi saat selesai.
13. **Google verification** [1:20:46–1:25:53]: belum. 2 user baru sambung email. **Setelah verified: onboarding mulai
    dari Connect Gmail**, baru nomor HP + kode. Engagement email-connected jauh lebih tinggi; friction di depan oke.
    Mohit tambah analytics push pagi (berapa to-do + event terkirim).

## Task Ahmad

- [x] **L1** Assist home: 8 tile (2 grup), label pendek, sesi berjalan di atas, jadi default `/assist/`
  Grid 2×2 (Playdate, Book a sitter, Date night, Birthday) + 4 kecil Register my kids. "Pick up where you left off" di atas tile; contoh di `/assist-ongoing/`. Playdate pakai ilustrasi treehouse, Birthday balon.
- [x] **L2** Satu link umum untuk Tony (halaman review: tiap flow mulai dari awal) + update laporan
  `/review/`: 9 HP, tiap flow mulai dari awal, satu baris apa yang berubah. Link di samping HP juga diganti, semuanya mulai dari awal. Laporan: kirim `/review/` saja.
- [x] **L3** Book a sitter: langsung kirim setelah pilih; event "Casey's babysitting" di Daily Brief; push hanya ke
  spouse; Live Activity timer selama jam sitter + Text + Pay; rating + catatan + Pay via Sprout malam itu
  Setelah "Ask …" Sprout langsung kirim di tiap thread (tanpa sheet Send). Push booking ke Dana saja (sudah begitu). Live Activity: "should be there in" → "3h left with Alex" + Text → 30 menit terakhir → "Alex is done" + Pay + Text. Bintang + catatan, lalu Approve via Stripe; cash tetap bisa. `/pay-todo/` buka di lock screen itu.
- [x] **L4** Share sitter (sisi Priya): pilih beberapa sitter, tambah catatan, sitter baru tersimpan ke daftarnya
  `/sitter-class-chat/` dan `/sitter-v3-share/`: Taylor + Jamie + Add someone else, catatan per sitter.
- [x] **L5** Playdate: satu anak; opsi jemput/antar; baris parent + "Leo's mom"; tombol buka DM setelah kirim
  Setelah konfirmasi: "Message Priya" buka DM (keyboard langsung aktif). Default waktu Sab 2–4 PM.
- [x] **L6** Birthday: start + end; kelas saat Send invites; 3 kategori tempat; hapus "Where should I look" (default
  dekat rumah + cari area); 9 cover + Generate with AI
  Urutan: anak → From/Until → tempat → cover → undangan → Send invites → kelas / classmates / link. 9 tile = 8 cover + "Make one with AI" (6 cover baru Figma AI, file scratch `H5GZYtSTT9TOR8qc5ieuV7` 6:2–6:7). Restoran Austin = Casa Verde + Rosie's (tempat fiktif dari date night).
- [x] **L7** Date night: jam selesai di konfirmasi + kalender
  Kartu waktu: Table around + Home by (default +3,5 jam). Sitter sampai Home by; kartu "We're covered" tampilkan jam pulang.
- [x] **L8** Profil sitter: nama + nomor terisi dari thread; foto, nama belakang, ZIP, radius, Stripe
  Nomor tampil (Change untuk edit), foto wajib, ZIP 5 digit. Usulan re-entry tanpa login ditulis di halaman done (belum diputuskan).
- [x] **L9** Hero joinsprout.co: 4 arah di halaman review (desktop + HP)
  `01 - Website/sprout-reach-scene-iteration/hero-directions-2026-11-19/index.html`: A Front page, B The people, C Class page (yearbook), D The plate. Catatan: D memakai ilustrasi Assist (belum rilis), A masih header "Sprout AI". Belum di-deploy.
- [x] Publish ke Vercel setelah Ahmad review (Ahmad OK L1–L8, 19 Nov). Live: https://sprout-assist-tasks.vercel.app/review/ (9 HP dicek di produksi, 0 error)
- [x] After school + Tutoring: tile Register my kids sekarang membuka flow sungguhan (`/after-school/`, `/tutoring/`), ditambahkan ke `/review/`. Program dan tutor = contoh fiktif.
- [x] Figma: Assist home baru (8 tile, ilustrasi clay baru) di K4 Exploration Page. A·1 `16333:78925`, varian "Pick up where you left off" D·1 `16333:79421`. Home lama (A·1 `14892:33659`, D·1 `14984:34606`) dipindah utuh ke Archive, section `16333:93878`. 2 link prototype + 1 flow start diarahkan ke frame baru. Tile sudah di-link (on click, Smart Animate 0,3 s): Playdate → F·12, Book a sitter → A8·01, Birthday → F·2, Sports → J·1, After school → K·1, Camps → L·1, Tutoring → M·1. Date night belum punya frame Figma, jadi tile membuka flow HTML (`/plan-a-date-night/`). Saved details · Accounts and cards ditambahkan di A·1 dan D·1 (ilustrasi dompet, CaretRight lokal, buka `/accounts-payments/` karena belum ada frame Figma); area Chat sekarang scroll di prototype. Catatan untuk Syed: frame flow lanjutan di Figma lebih lama dari HTML; flow terbaru ada di `/review/`.
- [x] **Figma 1** Capture 20 langkah yang kurang dan taruh di section masing-masing. DN·07 diperbaiki ke tampilan Dessert dan BS·18 ke sheet dengan tombol Share terlihat. Frame lama ada di Archive dengan ID `16383:59349` dan `16369:59349`. [Exploration](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/Sprout-Design--Prod-?node-id=142-8499)
- [x] **Figma 2** Bandingkan 18 langkah SSC Kids dengan demo HTML dan `/sports/`. D·10 sudah dicapture ulang atas persetujuan Ahmad. Di Figma, tombol I agree muncul di akhir dokumen. Cek ulang dari tile soccer sampai See receipt. Kuitansi demo `/sports/` menampilkan $139.05 dan LS-30418. [SSC Kids](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/Sprout-Design--Prod-?node-id=15866-54549)
- [x] **Figma 3** Rapikan tujuh section Assist dalam satu baris dengan jarak 160 px. Posisi kartu About relatif ke section tetap. [Row ①](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/Sprout-Design--Prod-?node-id=15712-52840)
- [x] **Figma 4** Ikat warna yang cocok ke variabel lokal dan catat nilai tanpa padanan. [Audit style](out/figma-assist-style-audit-2026-11-19.md)
- [x] **Figma 5** Dua Home terhubung ke tujuh awal flow. PD·06 kembali dari DM ke playdate terkonfirmasi. DN·06 kembali ke hasil lewat Close atau ketuk di luar menu, dan Website menampilkan toast demo. BS·11 dan BS·12 maju lewat timer review 8 dan 12 detik. Layar terkunci bisa membuka Daily Brief. BS·16 membuka kuitansi Alex $100 (SP-2300) dan kembali ke chat saat ditutup. BS·19 mengakhiri alur berbagi Priya. Profil sitter punya titik mulai sendiri. Playdate, Date night, dan Book a sitter diverifikasi di Figma dari A·1 dan D·1 pada 393 × 852. [Assist Home](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/Sprout-Design--Prod-?node-id=16340-95285)
- [ ] Kirim link `/review/` ke Tony (Ahmad)
- [ ] L9 website hero: diparkir sampai Ahmad selesai review Assist
- [ ] Update ke Tony ≥15 menit sebelum standup
  `REPORT-2026-11-19.md` = laporan grup final (13 poin: L1–L8, M1–M4, Figma untuk Syed, 5 pertanyaan). Belum dikirim.

## Feedback Tony via chat (19 Nov, setelah meeting)

Pesan Tony 4:26, 10:16, 11:32. Ahmad balas 11:48: "Ok @Tony Martin on it".

| # | Task | Kenapa urutan ini | Selesai kalau |
|---|---|---|---|
| 1 | **M1** Sitter: kabari sitter lain otomatis | Kecil, flow sudah disetujui, Tony jelaskan alasannya | Tidak ada pertanyaan "Want to let Jordan know you're covered?"; setelah booking Sprout langsung bilang sudah mengabari sitter lain |
| 2 | **M2** Rapikan link demo agent: 8 flow | Tony: "today" | `/review/` cuma berisi 8 flow utama, tiap flow mulai dari tile |
| 3 | **M3** Carpool flow | Tony: "Also let's do a carpool flow today" | Konsep disetujui Ahmad, lalu flow jalan di prototype |
| 4 | **M4** Summer camps flow baru | Tony kasih urutan lengkap; camps sebelumnya diparkir | Minggu → anak → camp teman sekolah → daftar → minggu berikutnya, jalan di prototype |

- [x] **M1** Book a sitter: begitu satu sitter dikonfirmasi, Sprout **otomatis** kabari sitter lain bahwa keluarga ini
  sudah dapat sitter. *Why (Tony):* "we don't want to create confusion for the sitter and not tell them they aren't needed."
  Dibangun 19 Nov: pertanyaan + chip "Tell … / Skip" dihapus (`app/sitter-v3.js` `sendAndBook`). Setelah booking:
  status row "Told Sam you found a sitter" + preview pesan ("Hi! We found a sitter for Fri, Jul 31, so we're all set
  this time. Thank you!"), lalu Sprout bilang "I let Sam know you found someone." Yang sudah bilang tidak bisa (Riley)
  tidak dikirimi lagi. Berlaku juga untuk sitter dari date night. Dicek di browser (`/book-a-sitter-saved/`).
  Figma: BS·08 baru `16489:2` (Booked · other sitters told, lanjut otomatis 2,5 s) dan BS·09 baru `16490:2`. Frame lama
  di Archive `16356:59349`, `16357:59349`. Link BS·07, BS·11 dan Unlocked Daily Brief diarahkan ke frame baru. Warna
  terikat ke variabel lokal (426 / 42 tanpa padanan, 0 library). Di-deploy 19 Nov setelah Ahmad lihat preview:
  https://sprout-assist-tasks.vercel.app/review/ (68 file sama dengan build lokal, flow dicek di produksi, 0 error).
- [x] **M2** Rapikan link demo agent (`/review/`, `app/review.html`) jadi **8 flow yang dibahas hari ini**: Playdate,
  Book a sitter, Date night, Birthday, Sports, After school, Camps, Tutoring.
  Dibangun 19 Nov: `/review/` = 8 HP dalam 2 baris, sama dengan grup di Assist home ("Plan something", "Register my
  kids"). Sports (SSC Kids) masuk. Home = link di lede; share sitter (Priya) + profil sitter = satu baris link di bawah.
  "Pick up where you left off" dan "Sitter is done" bukan HP sendiri lagi (route tetap ada). Daftar link di samping HP
  (`app/flows.js` `LINKS`) juga cuma home + 8 flow + halaman review. Camps masih versi lama sampai M4, dan ditulis
  begitu di kartunya. Dicek di browser (800 dan 1440 px, tiap HP buka flow yang benar, 0 error). `REPORT-2026-11-19.md`
  sudah pakai nomor HP baru. Di-deploy 19 Nov (68 file sama dengan build lokal).
  Halaman lama 11 HP **tetap ada untuk Ahmad sendiri**: https://sprout-assist-tasks.vercel.app/review-all/
  (`app/review-all.html`, route di `build.py`, noindex, tidak di-link dari `/review/`). Jangan kirim ke Tony.
- [x] **M3** Carpool flow (baru). Belum ada spec dari Tony selain "carpool flow". Presentasikan 2–3 arah konsep ke
  Ahmad dulu sebelum build. Referensi yang ada: kartu "Carpool Live Activity" (Dev Ready) di Prod, tercatat di
  `app/sprout-map-data.js:1041` (isinya ternyata Live Activity event umum: countdown + Chat + Directions).
  19 Nov v1 (papan mock terpisah) **ditolak Ahmad**: "made up design ... follow the current design that we implement"
  (SSC Kids, Birthday, Book a sitter, Date night) + gaya ikon baru Assist. Papan itu sudah dihapus.
  19 Nov v2: dua arah dibangun sebagai flow sungguhan di engine Assist (`app/sitter-v3.js`), hanya pakai part yang ada:
  A = satu tumpangan (`/carpool-a/`: kartu waktu Playdate + For/Going to/Help with → baris parent → Sprout tanya di DM →
  yes pertama → kartu konfirmasi Book a sitter → kartu ride + Message), B = carpool mingguan (`/carpool-b/`: pilih run
  dari yang sudah didaftarkan → keluarga → rota, tap giliran = bottom sheet ganti sopir → tiap keluarga konfirmasi di
  DM → kartu carpool → malam sebelum giliran: Got it / I can't drive → swap). C dibuang (bentrok keputusan 9 Nov).
  Ilustrasi baru `assets/illus/carpool.webp` (Figma `HlWjGHq9JNgKSHXvI8RFeD` 2:2, gaya sama dengan 11 tile).
  **Ahmad, 19 Nov: dua-duanya dipakai** (satu tumpangan + carpool mingguan), dibawa ke meeting untuk minta pendapat.
  Live: https://sprout-assist-tasks.vercel.app/carpool/ (kedua flow dicek di produksi, 0 error). Juga ada di
  `/review-all/` (privat). `/review/` Tony tetap 8 flow. Untuk meeting: titik masuk (tile ke-9 merusak 2×4; usul satu
  tile Carpool yang tanya "Just this once, or every week?"), keluarga yang belum pakai Sprout, run mingguan apa saja.
- [x] **M4** Summer camps flow (urutan Tony). Dibangun 19 Nov di `/summer-camps/` (tile Camps): minggu dulu (strip
  minggu K10, minggu trip keluarga diblok), lalu anak, lalu camp tempat anak Lincoln ikut (foto, detail, harga, teman
  sekelas), daftarkan satu anak, minggu camp itu (hanya yang masih dibutuhkan), form terisi dari profil + tanya yang baru
  saja, akun dibuat sekali per camp, Approve, kartu email yang Sprout pantau (logo Gmail asli), lalu minggu yang masih
  kosong per anak, tap untuk putaran berikutnya. Semua cabang dicek di browser (4 putaran sampai 8 dari 8 minggu
  tertutup, Decline, We're done for now), 0 error. Hold "Friday 9 AM" dari K10 dihapus.
  Review Ahmad 19 Nov: kartu email terlalu ramai (jadi 2 baris); jangan tanya anak lagi setelah pilih camp, anak yang
  sudah dipilih langsung didaftarkan bersama (toggle For di sheet minggu untuk keluarkan satu anak), satu form per anak,
  satu Approve. Review kedua: semua info yang bisa diedit sekarang bisa diedit (pensil buka editor sungguhan di semua flow,
  `editField()` di engine; ganti minggu ikut mengubah harga), tiap kartu anak menampilkan nilai aslinya (ukuran kaos Jake
  dari soccer kelihatan, bisa diedit), pesan sebelum form menjelaskan kebutuhan tiap anak. Add a note / Add someone
  sekarang sungguhan. Di-deploy 19 Nov (72 file sama dengan build lokal, flow dicek di produksi, 0 error).
  Belum di Figma (Figma masih camps K10 lama); capture berikutnya.
  Urutan asli Tony:
  1. Tampilkan minggu-minggu musim panas, parent pilih minggu yang butuh camp.
  2. Tanya untuk anak yang mana.
  3. Tampilkan camp yang diikuti anak-anak dari sekolahnya: detail, foto, harga.
  4. Opsi daftarkan anak tertentu ke camp itu, lalu tampilkan minggunya.
  5. Form terisi dari data yang sudah kita punya + tanya yang belum. Daftar.
  6. Setelah daftar: jelaskan email apa yang akan kita pantau untuknya.
  7. Tampilkan minggu lain yang masih kosong. Parent klik minggu berikutnya, alur sama seperti di atas.
  Yang ada sekarang: route `/summer-camps/` (`X.start('camps')`, flow lama) dan Figma K10 v3 `15524:43294`.
- [ ] Referensi dari Tony (11:32): https://x.com/johncantrell97/status/2123177204519444838 . Isi belum dicek (X perlu
  login). Ahmad buka dan catat relevansinya.

## Task orang lain

- **Mohit:** demo LeagueApps besok (tanya private key bisa dibatasi?). Prototype agent isi form registrasi di browser.
  Riset Stripe agent payments + 1Password for agents. Analytics push pagi. Follow up verifikasi Google.
- **Tony:** minta public API key ke Mark (SSC Kids). Coba Grokbot untuk registrasi.

## Keputusan

- Assist home = grid ilustrasi, 8 tile dalam 2 grup. Reminder / Plan event / This week / Start club keluar dulu.
- Sitter: bayar + rating malam itu (bukan pagi), lewat Sprout (Stripe). Live Activity = timer jam sitter, tanpa lokasi.
- Birthday: start + end wajib; tempat default dekat rumah; 3 kategori; 9 cover.
- Playdate: satu anak per undangan; parent di baris teman, anak sebagai keterangan.
- LeagueApps: public API key + agent di browser untuk registrasi. Private key tidak diminta kecuali bisa dibatasi.
- Setelah Google verified: Connect Gmail = langkah pertama onboarding.
- Sitter (Tony, chat 10:16): sitter lain dikabari otomatis begitu satu sitter dikonfirmasi. Parent tidak ditanya.
- Camps tidak diparkir lagi (Tony, chat 4:26): urutannya minggu dulu, baru anak, baru camp.

## Pertanyaan terbuka

- Sitter kembali ke profilnya tanpa login: usul = Sprout kirim link baru di thread kalau sitter balas "profile" (tanpa password). (Tony: "we'll have to think about that")
- Birthday: bantu reservasi venue sungguhan (mis. area pesta trampoline park) atau cukup cari tempat? (sekarang: cari saja)
- Potongan Sprout dari pembayaran sitter (dari 18 Nov, masih terbuka).
- Carpool: masuk dari mana? Bukan salah satu dari 8 tile. Tile ke-9, bagian dari Register my kids (setelah Sports /
  After school / Camps), atau dari event di Daily Brief? Catatan: 9 Nov diputuskan **tanpa** tawaran carpool di akhir
  flow Sports; ini flow carpool sendiri, jadi tidak bertentangan, tapi cek ke Tony.
- "8 flows we talked about today" = 8 tile di Assist home? Kalau carpool masuk hari ini, link demo jadi 9 flow?
- M4 camps: "camps kids from their school are going to" butuh data siapa ikut camp apa. Di prototype pakai contoh
  fiktif; untuk Mohit ini sumber datanya dari mana (email yang dipantau, input parent)?
