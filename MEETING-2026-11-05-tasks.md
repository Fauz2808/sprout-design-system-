# Meeting 2026-11-05: read receipt to-do, referral web, push pagi, App Store screenshot

Hadir: Tony, Mohit, Syed, Ahmad.
Sumber: `~/Downloads/Sprout Design, Invitations, and Daily Brief Transcription.vtt` (00:00–01:01:00).
Meeting Rabu 4 Nov (US); Mohit menyebut Google terakhir crawl 3 Nov. Tanggal file = 5 Nov WIB.
Tony menutup dengan: besok lanjut **invitation mobile web pages** + **read check marks + Daily Brief**.

Lanjutan dari `MEETING-2026-10-31-tasks.md` (A7 di sana sekarang diputuskan, lihat A2 di bawah).

## Prioritas hari ini (Ahmad, Kamis 5 Nov)

1. **A1 Referral web v2: 5 perubahan dari Tony + Mohit.** Mohit membangun invite parent flow dan target selesai besok,
   jadi desain ini yang dia tunggu. Ini kerjaan utama.
2. **A2 Read receipt to-do: centang ala WhatsApp di baris meta, jadikan Dev Ready.** Tony sudah memilih.
3. **A3 Copy push pagi + banner Daily Brief.** Kecil, Mohit butuh copy-nya.
4. **A4 State "Skip" di review to-do.** Kecil.
5. **A5 App Store screenshot V.3: cerita onboarding.** Eksplorasi baru, Tony mau lihat.
6. **A7 Update ke Tony ≥15 menit sebelum standup** (A1 + A2 + A3 siap dibahas besok).
7. Sesudah itu: A6 Assist (ikon + mic saat kosong), tunggu feedback Tony.

## Yang terjadi

1. **Admin portal** [00:00:32–00:03:57]: Tony cek, jalan. Pesan per user ada di menu User activity; total pesan chat
   global di dashboard baris kedua (532).
2. **Read receipt to-do (A7 31 Okt)** [00:04:00–00:11:40]:
   - Tony tidak mau tambah baris (8A baris teks ditolak: "I don't like this one because it's another line").
   - Usul Tony: **centang di sebelah waktu due, di baris meta** ("we have space on this line"). Ahmad: bagaimana kalau
     baris jadi panjang (to-do dari email)? Tony: tetap muat di dua baris, judul terpotong bisa di-tap untuk lihat penuh.
   - Arti: **satu centang = belum dilihat, dua centang = sudah dilihat**, ala WhatsApp. Tony: "it gets to say when they
     saw it, which is kinda cool."
   - Aturan Mohit: **"dilihat" = bottom sheet to-do dibuka** (bukan sekadar muncul di layar). Status **per orang** (kamu
     dan pasangan terpisah). Pembuat selalu sudah lihat, jadi **satu centang selalu ada, dua centang kalau keduanya
     sudah lihat**. Mohit usul centang biru/hijau saat keduanya lihat (tidak diputuskan).
   - Kekhawatiran kecil Tony: centang dekat checkbox done bisa terbaca "pasangan sudah mengurusnya". Tetap jalan.
   - Tony coba ikon mata menggantikan centang, lalu: **"Kinda like the check marks better. Let's just do this."**
   - Tony juga bertanya apakah detail sheet perlu menyebut sesuatu (mis. kapan dilihat). Belum diputuskan.
3. **Happening today** [00:11:40–00:12:38]: untuk sekarang tidak menyambung ke to-do, Tony oke. Detail Pajama Day +
   "See original email" bagus. Syed sudah bangun (vision & hearing screening, pajama, picture day) [00:44:41].
4. **Referral web v2 (`15135:38179`)** [00:12:43–00:18:33]: Tony: "That one looks fucking good... I even like this
   better." Perubahan:
   - Lihat **step phone dan step code dengan keyboard terbuka** ("probably won't be centered that way").
   - **"You're already on Sprout"**: Tony melihat di data banyak orang isi nomor + kode tapi tidak download. Mohit:
     pakai view yang sama dengan web chat join, user harus ke app dan isi profil untuk menyelesaikan sign up. Tony:
     "You're already on Sprout, almost there. Download Sprout." Jadi **bukan "Open Sprout"**, tapi pola Registered.
   - Mohit: **country code picker hilang** di input nomor mobile.
   - **Hapus "Parent at Kiker Elementary"** di bawah nama inviter: parent bisa punya anak di beberapa sekolah, dan
     sekolah yang salah bikin bingung ("I don't wanna join Kiker Elementary... I have a kid at CDC"). Ahmad: "we're
     just gonna remove this." Tony: "Let's remove it."
   - Tile personal invite / daily brief / school calendar / class group: bagus. "We need to update this to be the same
     as that" (ikut versi yang sudah diperbarui).
   - State 6 link tidak dikenali ("You can still get Sprout. Ask whoever sent it for a new link"): "That looks better."
   - **Jumlah parent = total user Sprout**, bukan dari satu sekolah. Label "Kiker parents": Tony awalnya bilang jangan,
     lalu melihat sudah ada dan bilang "Great" (lihat Catatan).
5. **App Store screenshot** [00:18:36–00:22:10]: Tony mau screenshot **didesain ulang mengikuti flow onboarding**. Alasan:
   layar app kecil di dalam HP "not as punchy" dan melewatkan banyak hal. Urutan onboarding yang dia baca: Your
   school's parent community (slide pertama bisa video/animasi berputar) → All your class details in one place (chat,
   calendar, updates) → Discover names, faces, stories of all parents → Wake up to your family's daily brief (school
   emails in, your day out, set family reminders) → Chat with parents who get it. Inti yang mau ditonjolkan: **connect
   email → to-do otomatis → reminder antar pasangan**, plus chat + direktori. **Jangan cream**, warna seperti screenshot
   sekarang. "I just wanna see what the screenshots would look like if we just focus on that onboarding piece being the
   main story."
6. **Push pagi to-do baru** [00:22:10–00:33:17]: Mohit sudah bangun banner Daily Brief (buka app tanpa tap push →
   banner → perilaku sama). Tony mau **copy push diganti, lebih punchy**, contoh dari push reminder: "Reminder ✓ Go to
   the park, starts in 30 minutes". Iterasi live:
   - Centang (emoji/ikon) di depan. Satu header saja. Buang "from your school emails", buang "for you", buang "new".
   - Ada event juga, jadi **"updates"**, dipecah to-do + event dengan ikon.
   - Buang "and", pakai koma atau **plus** sebagai pemisah. "Tap to view." di akhir sempat ditambah, lalu Tony ragu
     ("Actually, no. Yeah. That's... that looks cleaner").
   - **Jangan tampilkan daftar isi di push**: "I don't think we need to show a sneak peek of all the chaos."
   - Arah akhir: **"Good morning! You have 4 updates: 2 to-dos + 2 events."** (± "Tap to view.").
7. **Bug review to-do** [00:33:20–00:34:25]: Tony dapat to-do dari spam, tidak bisa uncheck karena "you must do at
   least one to-do". Semua default terpilih, harusnya boleh kosong. Mohit: kasih tombol **Skip**. Tony setuju.
8. **Banner Daily Brief** [00:35:05–00:37:48]: "4 new to-dos from your school emails" → **"4 updates from your
   email(s)"** (ada event juga). Tony belum pasti "emails" atau "email". "Let's just do this for now."
9. **Sprout Assist** [00:37:49–00:41:57]: Tony akan lihat sendiri dan kirim feedback. Catatan:
   - Format gambar cover di Assist **tidak sama dimensinya** dengan undangan event yang ada (Ahmad konfirmasi). Perlu
     diputuskan: Assist ikut undangan, atau undangan ikut Assist.
   - Tile layanan bagus. **Ganti ikon Sports leagues** (harus terkait olahraga) dan **Summer camps** (camp literal,
     tenda). Tutoring + after-school sudah masuk.
   - Voice: Ahmad bilang sudah sepakat dibuang. Tony: kalau field kosong, tombol bisa **voice** → transkripsi, lalu
     diedit. "Let's just see what it would look like." "We'll do this a little bit later. I'll send some feedback."
10. **Mohit** [00:41:57–00:44:07]: verifikasi Google in progress (terakhir crawl 3 Nov, dua email justifikasi + URL
    YouTube baru, belum ada balasan). Selesai: banner notifikasi Daily Brief; sign up dengan add school (address
    picker → grade Pre-K–6 → profil, sekolah dibuat unverified + kelas). Besok: admin untuk verifikasi sekolah
    unverified, **invite parent flow**. Tony belum kirim email untuk tes duplikat (hari ini tidak ada duplikat).
11. **Cuaca salah** di HP Tony pagi ini, lalu benar. Mohit cek apakah dari API live atau tersimpan; kemungkinan Tony cek
    sebelum cron, cron akan dimajukan. [00:45:18–00:46:00]
12. **Logo sekolah yang ditambah user**: placeholder hijau dua huruf. Nanti cari logo + generate gambar bulat. Unsplash
    ditolak (semua sekolah dapat gambar sama, tetap butuh logo). **Belum sekarang.** [00:46:00–00:48:13]
13. **Ide Tony: to-do dari email satu parent dibagikan ke subgroup** (room parent connect Gmail, tandai email guru/room
    parent → summary + saran to-do ke ~25–30 parent tanpa Gmail mereka; versi berbayar untuk scrape email pribadi).
    Mohit usul tombol share to-do ke chat dengan tombol "add to-do"; Tony lebih suka masuk **Daily Brief, bukan chat**
    (reminder tenggelam di chat). Biaya hari ini $0.04. **"Good thought exercise, but I don't think we need any action
    on it right now."** [00:49:08–00:59:38]
14. **Video** [00:59:39–01:00:22]: Tony sudah lihat video Senin dari HP, akan kasih feedback. Dia akan rekam video
    baru dengan lebih sedikit membaca. "Keep playing around with that stuff."

---

## A · Ahmad

Urutan: A1 → A2 → A3 → A4 → A7 → A5 → A6.

- [x] **A1 Referral web v2 (`15135:38179`), revisi Tony + Mohit.** Selesai 5 Nov (Ahmad + Claude), audit 0 pelanggaran.
  Urutan mobile sekarang: 1 `15135:38181` · 2 `15136:36928` · **2b `15274:153`** · 3 `15136:36958` · **3b `15274:244`** ·
  4 `15137:36931` · **5 `15274:390`** · 6 `15137:36982`. Desktop: 1 `15138:36934` · 2 `15139:36938` · 3 `15139:36968` ·
  4 `15139:36997` · **5 `15274:415`** · **6 `15274:449`**. Section sekarang 9480 lebar.
  - [x] **Keyboard terbuka**: 2b phone + 3b code, numeric keypad library (sama dengan Verify phone prod), full lebar 393,
    kartu naik ke atas, semua kontrol di atas keyboard.
  - [x] **Country code picker** di mobile 2 + 2b + desktop 2: bendera US + "+1" + CaretDown (pola prod Add your spouse
    `13569:118308`; chevron tabler di sana diganti Phosphor CaretDown).
  - [x] **Hapus "Parent at Kiker Elementary"**: Ahmad hapus di layar 1; sisa di mobile 4, mobile 5, desktop 4 → "Invited
    you to Sprout" (sama dengan baris di step phone/code). Sweep: tidak ada "Kiker/Elementary" lagi di section.
  - [x] **State 5 "Already on Sprout"** dibangun ulang dari Registered (mobile 4): tag "YOU'RE ALREADY ON SPROUT",
    "Almost there." / "Next step: Download Sprout", store buttons di atas fold, catatan "You already have a Sprout
    account. Sign in with the same number, (512) 555-0147." (tanpa "Priya's invite is saved", karena tidak dihitung).
    "Open Sprout" lama (`15137:36956`) dihapus.
  - [x] **Jumlah parent** = total user ("64 parents are on Sprout"), Ahmad.
  - [x] **Desktop**: country picker + baris sekolah dihapus di 2/4; **baru** desktop 5 (already on Sprout, QR) dan
    desktop 6 (link not recognized, QR, tanpa footer inviter karena link tidak dikenali).
  - [ ] Kirim link node ke Tony + Mohit (masuk A7).
- [x] **A2 Read receipt to-do: 8C `15067:37369` disetujui apa adanya (Ahmad, 5 Nov).** Centang + jam di ujung kanan
  baris (bukan di baris meta; bacaan Claude soal "pindah ke baris meta" salah, 8C yang ditunjukkan di meeting). Dicek
  Claude 5 Nov: 4 baris receipt (Dana seen 8:12, Dana belum 9:40, Dana email 7:58, Both 7:58), to-do Tony sendiri tanpa
  centang, audit 0 pelanggaran (Paragraph/3, warna terikat variabel). Catatan sisa ada di bawah.
  - [ ] Baris "Pick up Jake" sudah dicentang selesai tapi masih ada centang seen, dan "Done (0)". Aturan: done > seen.
  - [ ] Jam di samping centang: dua centang = jam dilihat, satu centang = jam dibuat? Tulis aturannya untuk Mohit.
  - [ ] Baris receipt masih frame lepas (bukan instance); untuk Dev Ready jadikan properti di `DB / Reminder Row`.
  Rencana awal (tidak dipakai lagi): basis 8C, pindah ke baris meta di sebelah waktu due. 8A/8B tidak dipakai.
  - Satu centang = pasangan belum lihat. Dua centang = pasangan sudah lihat. Satu centang selalu ada (pembuat).
  - "Dilihat" = pasangan membuka bottom sheet to-do (aturan Mohit), status per orang.
  - Cek baris meta terpanjang (to-do dari email dengan origin) tetap muat; judul tetap max 2 baris.
  - Warna dua centang: abu vs brand green? (Mohit usul biru/hijau). Pilih satu, sebut di handoff.
  - Opsional untuk Tony: detail sheet menyebut "Dana saw it · 8:12 AM".
  - Jadikan properti di `DB / Reminder Row` (13149:19270), lalu taruh di Dev Ready.
- [x] **A3 Copy push pagi + banner. Selesai 5 Nov.** Ahmad sudah ubah saat meeting; Claude rapikan: push `14270:21863`
  title "Good morning! You have 4 updates" ("new" dibuang, kata Tony), body "✅ 2 to-dos + 📅 2 events. Tap to view."
  ("to-do's" → "to-dos"). Banner 6.4 "4 updates from your email" (pilihan Ahmad, singular). Note 6.1 + 6.4 diperbarui,
  aturan copy untuk Mohit = poin 6 di "How it works" (bagian yang 0 dihilangkan, singular untuk 1). Varian tanpa "Tap to
  view" tidak dibuat: versi dengan "Tap to view" yang Tony bilang "cleaner". Push lama tersembunyi `15268:246078` dibiarkan.
  Catatan data: push bilang 2 to-dos + 2 events, tapi 6.2a/6.2 menampilkan 4 to-do baru.
  Rencana awal (section 6 `14270:21838`, komponen `Push Notification` 13562:200846):
  - Push: ✓ di depan, satu header. Draf: **"Good morning! You have 4 updates: 2 to-dos + 2 events."** Bikin dua
    varian, dengan dan tanpa "Tap to view.", karena Tony ragu. Tanpa daftar item.
  - Kasus hanya to-do ("You have 2 updates: 2 to-dos") atau hanya event: tentukan apakah bagian yang nol dihilangkan.
  - Banner Daily Brief: "4 new to-dos from your school emails" → **"4 updates from your emails"**.
  - Kirim copy final ke Mohit (dia yang ganti di app, sama seperti copy push reminder dari Tony).
- [x] **A4 Selesai 5 Nov: 6.2c `15280:51`** (klon 6.2, di antara 6.2b dan 6.3; 6.3/6.4 digeser +493). Semua checkbox
  kosong, hitungan "0 selected", tombol Button Secondary "Skip", hint "Nothing selected. Skip adds nothing, and these
  stay under Earlier." Note `15280:252`. Audit: 0 baru (fill checkbox = bawaan komponen).
  Rencana awal: **A4 Review to-do boleh kosong.** State semua di-uncheck: tombol berubah jadi **Skip** (usul Mohit, Tony oke),
  tidak ada error "at least one to-do". Satu frame di section 6.
- [x] **A5 Dibangun 5 Nov, tunggu review Ahmad/Tony: section `15285:21112` "After V.3 (onboarding story, Tony 5 Nov)"**
  di page App Screenshot, di bawah V.2 (V.2 tidak disentuh). 6 slide × 4 baris: 6.9 (`15287:2` …), 6.5, 6.3, iPad 13.
  Urutan = onboarding 1–6: School community (hijau) · Class details (gelap) · Parent directory (cream) · Daily Brief
  (hijau) · School emails (gelap) · Family reminders (hijau). Headline + subline = copy onboarding (em dash diganti titik),
  ilustrasi = panel onboarding yang terlihat (Slide adalah carousel 7 panel), diperbesar 3.4–5.9×; phone crop bleed ke
  bawah. Baris iPad hanya satu (tanpa mockup device, ilustrasinya bukan layar penuh). Teks pakai ukuran raw seperti V.2.
  Rencana awal: **A5 App Store screenshot V.3: cerita onboarding.**
  - **Feedback Ahmad 5 Nov: V.3 kurang bagus; harus seperti onboarding (ilustrasi di atas, penjelasan di bawah).** V.3
    tidak disentuh. Dibangun dua opsi, baris 6.9 saja dulu (pilih satu, baru dibuat untuk 6.5 / 6.3 / iPad):
    **V.4 `15296:20056`** layout onboarding persis: ilustrasi besar di atas (area 400–2010, phone crop dipotong rata
    seperti onboarding), headline + subline rata kiri di bawah, tanpa eyebrow, warna V.2.
    **V.5 `15297:20500`** opsi: ilustrasi di atas kartu cream onboarding (radius 88, `color/background/default`, putih
    `elevation/surface/raised` di slide cream, Shadow L), teks di bawah rata tengah + eyebrow. Phone crop berhenti di
    tepi kartu, jadi tidak ada potongan yang mengambang di atas warna.
  - **Ahmad 5 Nov: V.4 dan V.5 juga "lame".** Pindah ke prototype HTML untuk feedback cepat:
    `08 - Generated Screens/App Store/screenshots-v6-concepts.html` (aset: panel onboarding di-export dari Figma,
    `assets/1-community.png` … `6-reminders.png`). Tiga arah: **A Poster** (type raksasa, ilustrasi miring keluar
    frame), **B Panorama** (satu kanvas panjang, tanah cream bergelombang menyambung antar slide), **C Stage** (stage
    cream onboarding di atas dengan tepi melengkung, pernyataan besar di blok hijau bawah). Plus mock hasil pencarian
    App Store untuk membandingkan 3 slide pertama. Headline dipendekkan untuk store. Tunggu pilihan Ahmad.
  - **Ahmad 5 Nov: V.6 A/B/C juga ditolak; minta riset dulu, satu ide terbaik.** Riset (vendor ASO 2026): 3 slide
    pertama yang tampil di search, urutan hook → proof → differentiator, UI asli, satu fokus per slide, caption terbaca
    di thumbnail. **V.7 "A day with Sprout"**: `08 - Generated Screens/App Store/screenshots-v7-a-day-with-sprout.html`.
    Tiap slide = satu momen dengan jam (7:00 push → 7:05 Daily Brief → 8:12 Dana saw it → 12:30 chat → 3:15 direktori →
    join), UI Sprout di-code (tajam, bukan export), tanpa frame HP, satu callout per slide. Tunggu feedback Ahmad.
  - **Ahmad: "Yes, refine it" (5 Nov).** Pass rapi: kartu slide 1 tidak dimiringkan lagi (judul terpotong), Daily Brief
    tidak wrap 3 baris, slide 3 cuma seen vs belum + push di HP Dana, slide 5 kartu profil + 3 tile parent, slide 6
    diturunkan. **Export PNG ukuran App Store** lewat `08 …/App Store/tools/export.mjs` (puppeteer-core + Chrome,
    RGB tanpa alpha): `exports/v7/6.9|6.5|6.3/01–06.png` (1290×2796, 1284×2778, 1206×2622), 18 file. iPad belum: rasio
    0.75 butuh layout sendiri.
  - **Ahmad 5 Nov: V.7 salah; komunitas sekolah harus di depan dan bergerak (orbit seperti onboarding).** V.7 tidak
    diubah. Riset ulang dari listing App Store asli (iTunes lookup API): Tolan, Orbits (kompetitor), Ohai, Finch, Opal,
    Structured, Bevel, Retro, Locket, grug, Moonlitt, Gentler Streak (`08 …/App Store/research/trending-1..4.jpg`).
    **V.8 "Living onboarding"**: `08 …/App Store/screenshots-v8-living-onboarding.html`. Slide 1 = maskot Sprout live
    (SproutMotion: kedip, daun, lompat) di tengah orbit parent + ikon sekolah/tenda/kue/bola yang berputar (potongan
    asli dari onboarding, `assets/orbit/`). Slide 2–6 urutan + headline onboarding, HP asli dengan layar di-code, maskot
    nongol di tepi HP, satu-dua elemen UI keluar dari HP; latar hangat terang beda tiap slide. Belum di-export.
  - **Ahmad: suka V.8 → V.9 dengan desain & copy Figma asli, V.8 tidak dihapus.**
    `08 …/App Store/screenshots-v9-real-figma.html`. Semua layar + kartu = export Figma (clone sementara di-rescale lalu
    dihapus): Class Tabs `14126:20591`, Profile Card `14026:26392`, Daily Brief 7·2 `14282:23224`, push di lock screen
    6.1 `14270:21839`, baris Gmail/email/To-Do `14054:24435`, 2B.1 Voice `14036:28333` + Reminder card + mic. Headline +
    subline persis dari frame onboarding (termasuk em dash). Logo Sprout onboarding menggantikan eyebrow. Aset di
    `assets/figma/`. Belum di-export ke PNG.
  - **V.10 DISETUJUI Ahmad (5 Nov): "I love the app screenshot."** `08 …/App Store/screenshots-v10-ten-slides.html`:
    10 slide (1–6 onboarding + copy onboarding, 7–10 Assist/Discover/Events/Invites + copy V.2), HP bersih (frame terang,
    stroke abu tipis), tanpa pop-up keluar HP (chat zoom, push, reminder card + mic dibuang atas permintaan Ahmad), dua
    palet: A tint campur, B cream + hijau muda selang-seling. Sisa: pilih palet, export PNG (export.mjs perlu COUNT=10 +
    pal), versi iPad, App Preview video untuk slide 1.
    **Di Figma untuk edit manual (5 Nov):** page App Screenshot, section `15339:20944` "After V.10 (approved 5 Nov)",
    capture dari HTML (`?figma` / capture mode di file V.10): baris Palette A `15340:20950` + Palette B `15340:21262`,
    20 frame 1290×2796 bernama "N - 6.9 · A/B" (slide 1 A = `15340:20952`). Teks bisa diedit (66 layer), layar = image.
    Gaya teks raw (bukan text style lokal), sama seperti V.2.
    **Maskot diganti logo Sprout (5 Nov, Ahmad: maskot belum diputuskan):** di HTML + Figma, semua 20 slide. Logo = app
    icon (kotak cream rounded + clover tekstur dari `09 - Logo` / `Logo Motion/assets`), posisi sama dengan maskot lama.
    Revisi Ahmad: logo **hanya di slide 1** (24cqw, tengah orbit + halo), slide 2–10 tanpa logo dan konten dinaikkan
    (jarak subline → HP/kartu = 12cqw di semua slide). Figma ikut: frame "Sprout logo" + "Clover" hanya di slide 1 A/B.
    Video sekarang hanya slide 1 (2–10 statis). Zip upload per palet di `exports/v10/`, GIF slide 1 di ~/Downloads.
    **Export animasi:** `node "08 - Generated Screens/App Store/tools/export-v10.mjs"` → `exports/v10/`:
    `screenshots/<A|B>/NN.png` (1290×2796 RGB, untuk slot screenshot, wajib statis), `video-master/<A|B>/NN.mp4`
    (1290×2796, 15 dtk, 30 fps), `app-preview/<A|B>/NN.mp4` (886×1920, H.264 High 4.0, audio AAC senyap = spec App
    Preview). App Store hanya terima maks 3 App Preview per ukuran; slot screenshot tidak bisa animasi. Clone section terbaru ("After V.2" `15194:15366`) jadi
  "After V.3", jangan edit V.2. Ambil layar onboarding dari prod (area 1+3) sebagai cerita: parent community → class
  details (chat, calendar, updates) → direktori parent → Daily Brief (email in, to-do otomatis, family reminders) →
  chat. Crop lebih dekat supaya punchy, warna latar ala screenshot sekarang (bukan cream). Slide 1 bisa jadi
  kandidat App Preview video. Ini untuk dilihat Tony, bukan pengganti final.
- [~] **A6 Sprout Assist: DIPARKIR (Ahmad 5 Nov).** Tony sedang kasih feedback Assist sendiri; jangan dikerjakan sampai feedback itu masuk.
  Rencana awal (setelah feedback Tony):
  - Ikon clay baru: **Sports leagues** (bola/olahraga) dan **Summer camps** (tenda camp). Generate di Codex.
  - Coba composer: field kosong = tombol **mic** (transkripsi ke field), mengetik = **send**. Ini membalik keputusan
    text-only 2 Nov, atas permintaan Tony; bikin sebagai varian, jangan timpa.
  - Catat ke Tony: dimensi cover Assist beda dengan undangan event. Pertanyaan: mana yang ikut mana.
- [ ] **A7 Update ke Tony ≥15 menit sebelum standup**: link A1 (mobile + desktop), A2 (frame Dev Ready), A3 (copy).

## S · Punya Tony / Mohit / Syed (track)

**Mohit**
1. Invite parent flow (target besok), pakai desain A1.
2. Admin: tampilkan sekolah unverified + verifikasi / lengkapi profil sekolah.
3. Verifikasi Google: tunggu crawl berikutnya.
4. Read receipt per orang (bottom sheet dibuka = dilihat) sesudah A2.
5. Ganti copy push reminder (Tony kirim langsung) + push pagi + banner (dari A3).
6. Tombol Skip di review to-do.
7. Cuaca: cek API live vs tersimpan, majukan cron.
8. Tes duplikat to-do sesudah Tony kirim email.

**Syed**
1. Happening today sudah jadi dan disetujui.

**Tony**
- Kirim email ke Mohit untuk tes duplikat.
- Review Assist dan kirim feedback (format, voice).
- Feedback video Senin; rekam video baru.
- Bayar Ashraf.

**Tidak ada aksi sekarang:** logo otomatis untuk sekolah baru, to-do email dibagikan ke subgroup.

## Catatan

- Transkrip menulis "Moe/Moet/Honey" = Mohit, "Sai/Said" = Syed, "Keikor/Kaikou" = Kiker, "Prius" = Priya (inviter
  di referral), "c thing" = seen, "red receipts" = read receipts, "on splash/unisplaced" = Unsplash, "Sonet" = Sonnet,
  "Okay, Danny" / "です" / "Я, я" = salah dengar.
- Label "Kiker parents" di referral [00:17:52–00:18:23] tidak jelas: Tony bilang "I wouldn't put Kiker parents because
  ... I don't think we put that on the other one", lalu "Oh, you put Kiker parents. Great." Karena aturan count = total
  user Sprout dan baris "Parent at Kiker" dihapus, label netral ("parents on Sprout") lebih aman. Konfirmasi ke Tony.
- Read receipt membalik bagian memo 2 Nov: "dilihat" sekarang = sheet dibuka, bukan baris muncul di layar.
