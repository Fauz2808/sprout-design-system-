# Meeting 2026-10-15: reminder dites lagi, invite mobile, AI baca email, Instagram

Hadir: Tony, Mohit, Syed (Ahmad tidak bicara). Kamis 15 Okt.
Sumber: `~/Downloads/Reminders, Mobile Invites, and AI Plans Transcription.vtt` (00:00–37:31).

Lanjutan dari `MEETING-2026-10-14-tasks.md`.

## Prioritas (Tony)

1. **Satu-satunya prioritas sekarang:** reminder beres, push ke App Store, sign up lewat web mobile jalan dan grupnya
   langsung muncul di app. "That's priority number one, priority number two, priority number three. Like, there is no
   other priority." [28:13–28:44]
2. **App update live sebelum Jumat**, lalu Tony email kelas pertama ke group chat (minggu ini), kelas berikutnya minggu
   depan sesudah lihat berapa yang daftar. [36:10–37:31]
3. **Sesudah itu, dua hal yang membuka konten Instagram:** (a) semua SD masuk app (AI cari sekolah, label, alamat,
   PK–5, lalu di-ingest), (b) AI scraper email mengisi Daily Brief. Dengan dua itu satu parent sendirian di sekolahnya
   pun dapat manfaat (reminder spouse + Daily Brief), lalu mengundang yang lain. [31:56–33:48]

## Yang terjadi

1. **Halaman join chat versi baru (Syed) ada di URL terpisah `chat v2`**, belum live. Tony suka: "the UI for that mobile
   web page is just cleaner." Syed: ada layar yang **terpotong atas dan bawah** di perangkat tertentu, dicek ulang.
   Link lama tidak disentuh. [00:00–00:17, 03:35–04:56]
2. **Bug: Tony daftar grup "September 16 grade" (atau mirip) lewat web, grupnya tidak muncul di app.** Mohit: alur ini
   masih pakai API lama, dicek besok apakah bug implementasi. [00:20–01:12]
3. **Halaman join masih "Request sent"** di HP Tony: cache, di private window sudah yang baru. [02:23–02:38]
4. **Link store:** Google Play sempat ke website, Mohit deploy ulang, sekarang jalan. App Store jalan. **QR iOS tidak bisa
   di-scan** ("cannot connect, the page can't be loaded"), Mohit cek. Tony khawatir logo di tengah QR bikin lambat
   di-scan; Mohit: cuma desain, tetap dipakai karena lebih branded. Tony: "it seems fine." [02:38–18:39]
5. **Reminder dites Tony di TestFlight: "That's working a lot better now."** [08:00–21:15]
   - Loading model saat buka ulang app sudah jauh lebih cepat.
   - Tanggal relatif ("tomorrow", "Sunday") dihitung pakai zona waktu Amerika.
   - Myself / Spouse / Both dipilih otomatis dari kalimat ("remind my wife", "remind both of us", "remind Lydia").
   - Urutan kronologis beres. Notifikasi post dan reminder diubah. Event yang di-share tampil ke dua-duanya.
   - **Teks masih berubah-ubah saat diucapkan** (Whisper offline, tanpa GPU). Mohit ganti ke **ElevenLabs speech to
     text** besok: tampil real time ~130 ms, biaya beda tipis per pemakaian, APK turun 60–70 MB. Build harus di-submit
     ulang besok. Build kemarin masih in review. [09:20–20:26]
6. **To-Do kosong, history hilang.** Tony kemarin bikin dan centang beberapa reminder, sekarang "0 done" dan kosong.
   Mohit: yang tampil cuma yang jatuh tempo hari ini atau nanti. Tony: "the design was always made for history... it had
   multiple days." Alasannya: spouse cari reminder yang hilang, buka history, lihat pasangannya sudah mengerjakan.
   Mohit mengaku terlewat. **Keputusan: history minimal 3 hari, lebih kalau beban server tidak beda jauh, load more saat
   scroll.** Tidak menahan rilis. [13:04–16:28]
7. **Pull to refresh di Daily Brief** sudah ada. Tapi data belum real time: reminder dari istri baru muncul kalau tap
   notifikasi, tarik ke bawah, pindah halaman, atau buka ulang app. **Tony mau real time** (Supabase realtime): "That's
   where I can trust this thing... reminder stuff really unlocks parents and spouses using it multiple times a day."
   [21:21–23:48]
8. **Notifikasi event** jalan ("Gymnastics tonight starts in thirty minutes"). [23:48–24:07]
9. **Label reminder: jam tetap DI DALAM label, asal di sebelahnya.** [24:07–25:35]
   - Tony suka label sekarang di build: "Today, 9:40". "That's the right way to do it."
   - Desain Ahmad di Dev Ready menambah **asal di sebelah label**: "From Lydia" atau "From Miss Taylor's Class". Ini
     yang Tony mau, karena reminder dari room parent (dan nanti dari AI) harus bilang dari mana asalnya.
   - **Feedback ke desain Ahmad:** jamnya dipindah keluar label. "I don't want that. I want today at 9:40 AM in the
     label." Mohit: label di build sudah benar, tidak diubah; yang ditambah cuma asalnya.
10. **Nanti, saat AI baca email:** reminder dari email guru harus tahu sumbernya (email Miss Taylor, atau minimal
    kelasnya) dan **bisa di-tap untuk detail**: ringkasan konteks, link (mis. SignUpGenius / Google Doc), tombol done.
    Contoh dari app lain: to-do childcare "bring a small pumpkin about a soccer ball size... for Friday activity,
    requested October 21". "We could do this later. This doesn't matter right now." [25:38–28:13]
11. **AI scraper V1 di luar app.** Tony forward 10–15 email guru tahun ini ke `moe@joinsprout.co`. Mohit sambungkan
    email itu dan cek berapa yang bisa diambil. Target: AI mengelompokkan, mengambil reminder, melampirkan link, menulis
    ringkasan konteks, konsisten setiap kali, termasuk buka link Google di newsletter. Output = ringkasan teks saja,
    tidak masuk app. Tony minta cara kerjanya ditanya ke AI (Claude) dulu. [29:21–31:48]
12. **Arah Ahmad: konten Instagram untuk sementara waktu.** "Ahmad's building some really good AI Instagram content...
    that's a really good place for him to live for a while." Begitu scraper, Daily Brief, dan invite jalan, fokus ke
    go-to-market engine. Tony ikut kelas memakai Claude untuk video UGC (klip + caption) supaya produksi konten lebih
    cepat. [31:48–35:29]
13. **Status beta:** Tony masih anggap beta sampai reminder, sekolah, dan konten siap. [35:29–35:47]

---

## A · Ahmad

- [x] **A1 Revisi label reminder di Dev Ready Daily Brief (`13266:240565`).** Jam kembali ke dalam label/chip
  ("Today · 9:40 AM", sama dengan build sekarang), asal di sebelahnya: "From Lydia" untuk reminder dari spouse, "Miss
  Taylor's Class" untuk reminder dari room parent. Reminder buatan sendiri tanpa asal. Ini jawaban Tony untuk A8 file
  14 Okt (3 opsi "dari siapa"). Cek juga baris contoh hasil A3 12 Okt (`"8:00 AM · Miss Taylor's Class"` di Meta): itu
  pola lama (jam di luar chip), ikut diubah supaya Mohit tidak membaca dua pola. Lalu kabari Mohit: label tidak berubah,
  cuma asal yang ditambah.
  - **Dikerjakan 15 Okt (Figma, lewat property instance, komponent `DB / Reminder Row` dan `DB / Due Chip` tidak
    diubah):** 25 baris yang punya jam. "Due today" + "8:00 AM · Miss Taylor's Class" jadi chip "Today · 8:00 AM" +
    "Miss Taylor's Class"; Presley (1B·4, 2B·4) jadi chip "Today · 2:00 PM" tanpa teks di sebelahnya (reminder sendiri,
    node Meta Text disembunyikan). 2C·A tetap "Due tomorrow" + "From Dana". Bonus: di tampilan Family (dua avatar)
    baris permission slip tidak turun 2 baris lagi (masalah terbuka dari 12 Okt).
  - Note diperbarui: 1A·2 (aturan chip + asal), 1B·4 (sebelumnya masih "No date set, so no due chip"), 2B·4, intro 2C,
    dan A ("Picked by Tony, 15 Oct"). Opsi B dan C dibiarkan, Ahmad yang putuskan dihapus atau tidak.
  - Audit 30 node: 0 masalah dari edit ini. 25 temuan semuanya di dalam komponen `Checkbox` (7005:294342), warisan.
  - **Mohit sudah dikabari Ahmad (15 Okt).** **Catatan:** note 2B·4 bilang "with Dana's face" tapi barisnya pakai wajah Tony (sudah
    begitu sebelum hari ini). Kalau yang bicara Dana ("remind my husband"), di Daily Brief Tony baris itu harusnya juga
    "From Dana".
- [x] **A2 Pastikan desain To-Do history siap untuk Mohit.** **Sudah ada (Ahmad, 15 Okt): frame 1A·5 History
  `13266:243677`.** Skip. Tony: desainnya dari awal punya history beberapa hari.
  Cek di Dev Ready ada state history yang jelas: dikelompokkan per hari (min. 3 hari ke belakang), item done dengan
  siapa yang menyelesaikan (supaya spouse bisa lihat "suami sudah mengerjakan"), dan load more saat scroll. Kalau belum
  ada, tambahkan. Mohit mengerjakan besok.
- [x] **A3 Cek layar terpotong di halaman join chat v2.** **Skip (Ahmad, 15 Okt): Syed handle sendiri.** Fix lokal
  di `chat.html` + spec 24 tidak di-release, masih uncommitted. Syed melaporkan atas/bawah terpotong di perangkat tertentu.
  Dugaan: revisi 14 Okt menaruh Phone/Code di tengah layar (center vertikal); di layar pendek (mis. 320×568, atau saat
  keyboard terbuka) konten bisa terpotong kalau tingginya dikunci `100vh`. Tes `chat.html` di 375×667 dan 320×568,
  kalau benar perbaiki di sumber dan rilis, supaya Syed punya acuan.
  - **Halaman yang dimaksud Syed (Ahmad, 15 Okt):** https://room-parent-portal.vercel.app/chat.html (prototype kita).
    Versi build Syed ada di `app.joinsprout.co/chatv2/{classId}` (ditemukan di bundle; link lama `/chat/{classId}`).
  - **Penyebab (diukur):** (1) Phone/Code di HP: field langsung fokus, keyboard langsung naik, tapi lockup 70 px +
    center mendorong CAPTCHA ke 387 px (iPhone SE dengan keyboard ~330 px), iOS scroll ke field, atas terpotong.
    Trade-off ini sudah dicatat di spec 24 tanggal 14 Okt. (2) Joined di HP pendek: tombol store berakhir di 637 px,
    Safari SE cuma ~553 px terlihat, bawah terpotong.
  - **Diperbaiki 15 Okt (lokal, belum commit/release):** `chat.html`. Phone/Code di HP: tanpa lockup, kartu di atas
    (`body.joining.kb`, di-set di `go()` bersama step, bukan saat fokus/blur, jadi tidak ada yang bergeser saat
    keyboard tutup). CAPTCHA berakhir di 329 px. Joined di HP pendek (≤700 px tinggi): foto 48, centang 32, ikon 48,
    padding 16; tombol store berakhir di 524 px. HP tinggi (375×812) dan desktop tidak berubah (dicek). Tanpa error
    console. Spec 24 diperbarui. Belum dites di iPhone asli (simulator yang ada cuma 17 Pro, tidak di-boot).
- [x] **A4 (nanti) Detail reminder dari email.** **Sudah dibuat Ahmad (15 Okt).** Tap reminder → sheet detail: sumber (email Miss Taylor / kelas),
  ringkasan konteks, link, Mark done. Tony bilang belum perlu sekarang; masuk antrean begitu scraper V1 terbukti.
- [x] **A5 Konten Instagram = fokus utama Ahmad ke depan.** **Sudah dibuat (Ahmad, 15 Okt). Tony tidak minta piece baru; ini arah, bukan tugas spesifik.** Lanjutan A4 (carousel tren, 7 format belum dipilih) dan
  A5 (link School Mom Collab ke Tony) dari file 14 Okt. Carousel (A4 14 Okt) sudah ditunjukkan ke Tony. Konten baru bisa didorong penuh setelah sekolah Austin ISD masuk
  app dan scraper jalan.

## S · Punya Tony / Mohit / Syed (track)

**Mohit (4 hal untuk besok, kata Mohit sendiri)**
1. To-Do history: min. 3 hari, load more saat scroll.
2. Reminder real time (Supabase realtime): reminder dari spouse muncul tanpa refresh.
3. Whisper → ElevenLabs speech to text (real time, ~130 ms, APK −60–70 MB), lalu submit build baru.
4. QR iOS yang tidak bisa di-scan.
- Plus: cek kenapa grup yang didaftar Tony lewat web tidak muncul di app (API lama).
- Sesudah itu: AI scraper V1 dari email Tony di `moe@joinsprout.co`, ringkasan teks saja.
- Dataset SD Austin ISD (dari 14 Okt) tetap jalan, setara prioritasnya dengan scraper.

**Syed**
- Layar terpotong di halaman join chat v2 (lihat A3). Tony: bagus, tapi tidak menahan undangan chat.

**Tony**
- Tes TestFlight bareng istri (reminder spouse, push, refresh).
- Forward 10–15 email guru ke `moe@joinsprout.co`.
- Begitu app live: email kelas pertama ke group chat minggu ini, kelas berikutnya minggu depan.
- Ikut kelas Claude untuk video UGC.

## Catatan

- "Push it to the App Store, delete the other one" [28:13]: "the other one" tidak jelas dari transkrip (kemungkinan
  build lama yang masih in review, atau link join lama). Tanya kalau berdampak ke Ahmad.
- Aturan label reminder sekarang (gabungan 10, 14, 15 Okt): jam di dalam label; asal di sebelahnya hanya kalau bukan
  dari diri sendiri ("From Lydia" / "Miss Taylor's Class"); reminder buatan sendiri tanpa label kelas.
