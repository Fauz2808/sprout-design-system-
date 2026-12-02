# Meeting 2026-10-17: app iOS live, Gmail connect jadi inti onboarding, daily digest ala Muse

Hadir: Tony, Mohit, Ahmad. Sesudah call 16 Okt (Mohit: "yesterday"), sebelum akhir pekan.
Tanggal disimpulkan, transkrip tidak menyebutnya; ganti nama file kalau salah.
Sumber: `~/Downloads/Sprout Product, Email Digest, and Content Workflows Transcription.vtt` (00:00–31:42).

Lanjutan dari `MEETING-2026-10-16-tasks.md`.

## Prioritas (Tony)

1. **AI email scraper → daily digest.** Inti seluruh pengalaman karena dia yang mengisi Daily Brief. Target output
   minggu depan (Mohit). [21:58–22:35, 28:11–28:25]
2. **Gmail connect harus jelas "kenapa".** Ahmad desain dua versi: di Daily Brief dan di onboarding. [08:15–11:57]
3. **Spouse yang sudah di Sprout: push notification, bukan SMS.** Build Senin. [11:58–13:16, 30:43–31:03]
4. **Konten: storyboard dulu, baru render.** Supaya tidak buang kredit. [18:18–20:00]

## Yang terjadi

1. **Build terbaru dites Tony:** judul reminder dua baris di Daily Brief "good", avatar spouse sudah benar. [00:00–00:23]
2. **Share link di roomparent.com diganti** dari `app.joinsprout.com/chat/<URL panjang>` ke short link
   `share.joinsprout.co/s/<kode>` yang dipakai di mana-mana, karena hanya short link yang menampilkan preview card.
   Bukan perubahan desain. [00:25–01:05]
3. **Subgroup lewat web: akar bug ketemu.** Join-nya dari kemarin sudah jalan; yang salah, subgroup tidak tampil di
   Chat dan directory karena flag `is_active` tidak terisi default di DB. Mohit sudah fix. Tony lihat "September 16"
   di Chat tapi belum di directory Ridgemont High (hanya Room Parents + testing group). Di layar Mohit tampil dua-duanya;
   Mohit debug pakai ID Tony. Tony tes dengan menambahkan istrinya ke grup. [01:05–03:26, 31:20–31:35]
   (Ini menjawab catatan 16 Okt: bukan soal keanggotaan club induk.)
4. **Prototipe Gmail connect Mohit (eksperimen, desain belum dipakai):** halaman Teacher → connect Gmail → isi email
   guru (bisa beberapa) → analisis inbox → kategori History / Upcoming / Today-Tomorrow, tap untuk lihat email asli dan
   ringkasannya. Dari ~20 email yang Tony forward, belum semua masuk. Belum berupa to-do per poin. [03:34–05:34]
5. **Tony: jangan minta user mengetik email guru.** "We're basically creating work for them." Seperti Muse: user cukup
   connect Google, lalu kita yang mencari semua email sekolah dan olahraga, meringkas, dan membuat reminder, event,
   to-do. [05:35–06:46]
6. **Gmail connect masuk onboarding.** Tony: "almost like the first thing during onboarding", karena dia yang
   menjalankan Daily Brief. Mohit usul tombol di To-Do saat kosong (onboarding terasa langkah ekstra; Daily Brief
   adalah halaman yang selalu dibuka). Tony: dua-duanya, mungkin dipakai bersama. [07:01–08:15, 11:33–11:57]
7. **Gmail mengisi dua tempat: Family To-Do dan Events.** Contoh Tony: guru bilang "tomorrow is picture day" → event
   bertanggal, label "Picture Day", ringkasan dikutip dari email. [08:15–08:56]
8. **Onboarding carousel kemungkinan sudah usang** (masih fitur lama, belum family). Pesan baru: connect Gmail, kami
   sajikan family to-do, events, semuanya di satu tempat. [10:07–11:02]
9. **Spouse yang sudah ada di Sprout:** ketik nomor → Sprout menemukan dia → tampil "already on Sprout". Tony mau
   langsung terhubung tanpa accept. Mohit: approval tetap perlu ("anyone can connect anyone"). **Jalan tengah: tanpa
   SMS download, kirim push notification "Tony requested you to join, please accept".** Tony kirim catatan ke Mohit.
   [11:58–13:16]
10. **Sprout live di App Store**, muncul pertama untuk pencarian "Sprout parent". Mohit harus naikkan versi untuk build
    berikutnya. [13:16–14:29, 22:58–23:31, 28:40–29:10]
11. **Video eksperimen Ahmad (klip Huberman/Brooks, v1→v4):** Tony suka evolusinya, tapi terasa "very business-y",
    kemungkinan karena sumbernya podcast. [14:29–18:18]
12. **Riset konten parent (`content-field-scan`) dipuji.** "I got a lot of inspiration from that." Konten trending
    yang bisa diolah ulang untuk Sprout, dan kemungkinan belum dilihat parent di pasar kecil kita. Lanjutkan. [20:00–21:30]
13. **Konten nyata menunggu email scraper + sekolah.** Sampai itu, masa belajar: ikuti training kreator. Tony mau
    jadwal video; sebagian dia sendiri (contoh: mental load, dads bagus untuk ini), sebagian istrinya (kerja full time,
    perlu dijadwal). [21:30–22:35, 29:34–30:42]
14. **Daily digest:** Tony kirim screenshot ringkasan harian Muse ke Mohit. Mohit buat format yang sama, backdate dari
    email pertama (satu digest per hari selama sebulan terakhir). Sesudah itu baru dipikirkan parsing ke Daily Brief.
    [22:35–25:18]
15. **Benchmark LLM.** Mohit sekarang pakai ChatGPT. Tony: Muse Spark (LLM-nya Muse) memuaskan dan sekitar 40% lebih
    murah dari Claude Sonnet. Uji semua model dengan format digest yang sama; bandingkan kualitas, waktu, biaya. Biaya
    belum penting, tapi kalau lebih bagus dan lebih murah, pakai itu. [25:18–28:25]

---

## A · Ahmad

Status 19 Okt: desain T1–T3 selesai di Figma. Sisa: T5 kirim ke Mohit, T6 review Tony, T4 konten. Detail per baris diambil dari
transkrip (timestamp di kurung siku).

- [x] **T1 Spouse sudah di Sprout (paling mendesak, Mohit kerjakan Senin).** **Desain selesai (Ahmad, 19 Okt).** [11:58–13:16, 30:43–31:03]
  - Mulai dari Daily Brief: kartu "Add your spouse" → ketik nomor → Sprout mengenali → kartu "already on Sprout" →
    Connect → request terkirim, **tanpa SMS download**.
  - Di HP spouse: push "Tony wants to connect as your spouse" + layar Accept. Komponen Push Notification
    `13556:117832`.
  - Cek dulu catatan Tony ke Mohit supaya tidak bertabrakan.
  - *Progres 19 Okt (Figma `13990:26015`, baris 1D):* push di lock screen Dana ditambah sebagai 1D·3, request lama
    jadi 1D·4, catatan 1D diperbarui (tidak lagi "not for the first build"), nama "Lidya" di 1D·1 jadi Dana. Push copy: kolom 7 di section Notification
    (`14017:20715`, A/B ke Dana, C ke Tony). Belum: Tony pilih A/B, kirim ke Mohit.

- [x] **T2 Flow minta Gmail (onboarding + Daily Brief).** **Desain selesai (Ahmad, 19 Okt).** Satu flow horizontal. Board arah sudah ada:
  `08 …/Onboarding/gmail-connect-directions.html`; Tony pilih A/B/C dulu, baru full build.
  - Carousel: ganti slide 4 jadi janji Gmail ("School emails in. Your day out."). Cek versi live dulu. [10:07–11:02]
  - Onboarding: halaman Connect Gmail sesudah kode OTP. Hanya connect Google, **tanpa input email guru**. Ada Skip.
    [05:35–07:22, 11:02–11:33]
  - Merchandising "kenapa": contoh nyata email → to-do + event, plus trust line. [08:56–10:07]
  - Daily Brief: satu slot "connect" untuk Gmail + spouse + yang lain nanti ("multiple things we'll ask them to
    connect here"). [09:30–10:07]
  - Empty state To-Do dengan tombol Gmail, sebagai fallback yang skip (usul Mohit). [07:38–07:59, 11:33–11:57]
  - *Progres 19 Okt:* bagian Daily Brief jadi di Figma, section `3 · School emails (Gmail)` baris 3A (3A·1–3A·4).
    Belum: carousel dan halaman onboarding.
  - *Progres 19 Okt (sore):* carousel + onboarding jadi di Figma section `14020:105494` (baris "Splash Screen · Updated",
    7 slide; baris "Onboarding · Connect Gmail": verify → Connect Gmail → profil sambil sync). Belum dicek Tony.

- [x] **T3 Isi Daily Brief sesudah Gmail tersambung.** **Desain selesai (Ahmad, 19 Okt).**
  - To-do dari email: tag sumber, tap → **ringkasan isinya, bukan email-nya** ("I just wanna see the content").
    [24:09–24:26]
  - Event dari email: tanggal + label (mis. "Picture Day") + ringkasan yang dikutip, masuk Happening Today /
    Upcoming. [08:15–08:56]
  - State: sedang membaca, 0 ditemukan, Gmail terputus/error (tidak disebut di call, tapi perlu).
  - *Progres 19 Okt:* jadi di Figma, baris 3B (3B·1–3B·5) + state membaca di 3A·3. Sync jadi 2 langkah (3A·3 Syncing, 3A·4 Almost synced; Not now = 3A·5). Sheet direstyle pakai ikon clay. Banner connect (Gmail + spouse, juga komponen DB / Spouse Banner) padding 12, tombol 40px.

- [ ] **T4 Konten.** [14:29–22:01, 29:34–30:42]
  - [ ] Tunjukkan ke Tony planning page `sprout-talking-head` sebagai langkah storyboard sebelum render.
    *Progres 19 Okt:* storyboard sekarang juga di Figma, halaman Video Story Board (`14064:28167`), contoh Video 10
    (`14068:2`), sync balik ke plan.json; panduan `SPROUT VIDEO/_Kit/sprout-talking-head/docs/storyboard-figma.md`.
  - [ ] Tambah riset konten parent (`05 …/GTM Research 2026-10/content-field-scan.html`): yang paling di-save/share +
    cara mengolahnya untuk Sprout.
  - [ ] Draf jadwal konten: video apa, siapa di kamera (Tony: mental load dsb; istri Tony perlu dijadwal), mana yang
    menunggu email scraper + sekolah.

- [x] **T5 Kirim T1 ke Mohit (hari ini, dia build Senin).** **Sudah dikerjakan (Ahmad, 19 Okt).** Frame 1D·1–1D·4 (`13990:26015`) + push kolom 7
  (`14017:20715`, rekomendasi A). Catatan: tanpa SMS kalau nomor sudah di Sprout, push lalu Accept, Not now tanpa push ke Tony.

- [x] **T6 Review Tony (malam ini, 19 Okt).** **Sudah dikirim ke Tony (Ahmad, 19 Okt); menunggu approval.**
  - [ ] Section `3 · School emails (Gmail)` (`13997:20086`). Dibangun pakai arah A tanpa menunggu Tony memilih A/B/C.
  - [ ] Carousel 7 slide + step Connect Gmail (`14020:105494`). Urutan carousel awalnya disusun Tony.
  - [ ] Push kolom 7: pilih A (person first) atau B (ask first).
  - Sesudah oke: catatan handoff untuk Mohit (spinner berputar, item muncul live, origin "From … email").

- [ ] **Opsional (belum dikerjakan)**
  - [ ] Prototype Smart Animate sync: 3A·3 → 3A·4 → 3B·1.
  - [ ] Dua ikon clay baru (connected, warning) untuk 3B·4 / 3B·5; generate di Codex.
  - [ ] Samakan foto Dana (`DB / Avatar` rambut merah vs frame 1D·1 pirang) dan foto Tony di push 1D·3. *(20 Okt: `Person=Tony` sudah = foto header Daily Brief; cek ulang push 1D·3.)*

**Menunggu (bukan task hari ini)**
- Ikuti training kreator begitu materinya rilis.
- Digest harian ala Muse → Daily Brief: tunggu format dari Mohit. Pertanyaan terbuka: kabar sekolah yang bukan
  to-do/event masuk ke section mana? [24:26–25:53]
- Sudah beres: judul reminder dua baris live (Tony: "good"). [00:07–00:23]

## S · Punya Tony / Mohit (track)

**Mohit**
1. Email scraper: tanpa input email guru, otomatis deteksi email sekolah + olahraga dari Gmail yang di-connect.
2. Daily digest format Muse, backdate per hari dari email pertama. Target minggu depan.
3. Benchmark LLM (ChatGPT, Claude, Muse Spark, dll.) dengan format sama: kualitas, waktu, biaya.
4. Spouse sudah di Sprout: tanpa SMS, push notification + accept. Build Senin.
5. Debug subgroup "September 16" yang belum tampil di directory Tony.
6. Naikkan versi untuk build berikutnya (versi sekarang sudah live).
- Status: subgroup `is_active` fix, short share link di roomparent.com, iOS live.

**Tony**
- Tambahkan istrinya ke grup, cek alurnya.
- Kirim catatan ke Mohit soal spouse yang sudah di Sprout.
- Sudah kirim screenshot daily digest Muse ke Mohit.
- Ikuti training kreator; libatkan istrinya untuk konten.

## Catatan

- Transkrip menulis "joinuspro"; maksudnya joinsprout.
- Belum diputuskan: posisi Gmail connect final (onboarding, Daily Brief, atau keduanya). Tony condong keduanya.
- Belum diputuskan: LLM yang dipakai. Tunggu benchmark Mohit.
