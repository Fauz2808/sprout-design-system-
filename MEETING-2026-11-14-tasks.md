# Meeting 2026-11-14 (Jumat 13 Nov US): review demo SSC Kids, non-happy path, header App Store, tab bar diputuskan

Hadir: Tony, Mohit, Ahmad. Syed tidak ikut (sudah pulang).
Sumber: `~/Downloads/Sports Registration, Agent Flows, and Product Design Transcription.vtt` (00:00–01:00:53).
Lanjutan dari `MEETING-2026-11-13-tasks.md` (A3 cuaca masih terbuka di sana, digabung ke A4 di bawah).

Dikerjakan Sabtu 14 Nov supaya Senin lega. **Senin Mohit mulai MVP agent pendaftaran**, Syed implement semua use case.
Jadi yang memblok mereka dikerjakan dulu.

## Prioritas Sabtu (Ahmad)

| # | Task | Kenapa urutan ini | Selesai kalau |
|---|---|---|---|
| 1 | **A1** Non-happy path SSC Kids | **Memblok Mohit Senin.** Tony: "you have to have it built out" | Semua jalur di daftar A1 punya layar, flow Figma tersambung, handoff ke Mohit/Syed |
| 2 | **A2** Referensi Muse untuk investor | Meeting investor **Selasa**; kecil | Gambar stitched mulai dari "can you sign my kid up…", 3 screenshot secure login masuk |
| 3 | **A3** Tab bar docked + logo Ahmad → Syed | Ahmad janji Syed implement untuk Senin | Prototype live pakai logo Ahmad, node docked dikirim ke Syed |
| 4 | **A4** Pil cuaca rendah–tinggi | Syed implement header; masih salah di demo | "78–98°" (rendah dulu) di Figma + demo, Syed dapat node |
| 5 | **A5** Header + search App Store v3: pesan saja | Mohit menunggu untuk upload | Art tanpa screenshot, latar hijau gelap, aman di tombol back/share, dikirim Mohit |
| 6 | **A6** Kartu liga: bukti kelas lebih ringkas | Tony minta, kecil | Foto lebih besar, tanpa nama, "2 from Jake's class" |
| 7 | **A7** Layar Full details | Bagian dari demo Tony ke Mark | Isi = info asli SSC Kids dari screenshot Tony |
| 8 | **A8** Konsep agent sitter / parents' night out | Eksplorasi, tidak memblok siapa pun | 2–3 arah konsep, Ahmad pilih |

## Yang terjadi

1. **Header App Store** [00:00–00:07:00]: Mohit: Apple center-crop art di iPhone, iPad, search, jadi desain harus
   fokus di tengah; latar terang hilang di UI Apple yang abu, usul **hijau gelap**. Tony: setuju latar gelap (suka
   latar lama yang gelap ke terang). Lebih penting: **"I wanna do away with the screenshots altogether. I look at it as
   a branding and messaging opportunity."** Teks jangan kena tombol back dan tombol lain; tampilan product page dan
   search beda, harus pas di dua-duanya. Pilihan: teks kecil di atas, atau **pesan turun ke bawah dan lebih besar**.
2. **Cuaca** [00:07:02–00:08:49]: demo masih "98 sunny". Tony mau **rentang, rendah dulu lalu tinggi** ("I'm looking at
   it in the morning… it starts low and ends warmer").
3. **Kartu liga** [00:08:52–00:10:41]: "This is fucking awesome." Logo, gambar sempit: bagus. Terlalu banyak teks:
   **tanpa nama**, cukup foto + "2 from Jake's class" atau "x from Kiker". **Foto sedikit lebih besar.** Full details:
   **isi dengan semua info dari screenshot Tony untuk liga itu.**
4. **Kenapa kita menang vs Muse** [00:10:42–00:15:19]: Muse butuh 40 menit (jelajah, balik tanya, jelajah lagi, Tony
   ketik "1. … 2. …"). Kita tahu field form dari database sebelum mulai, jadi ambil semua jawaban dulu (~40 detik,
   tap tap tap), baru agent isi form.
5. **Walkthrough demo** [00:15:31–00:23:01]: review 7 dari 13 field siap; "individual / small group" pertanyaan aneh,
   Tony akan tanya ke liga; shirt, practice night, co-ed, ASL, waiver bisa dibaca; daftar teman sekelas yang daftar
   lewat Sprout untuk team request. Perlu diubah:
   - **Akun: di flow asli wajib minta password ke parent.** Saran email di file boleh, tapi password dari parent, bukan
     dibuatkan agent ("not a good practice"). Tony sudah kirim screenshot cara Muse.
   - **Status kerja agent setelah "Create one for me"**: "Creating your account… this will take x minutes", "I'll be
     back to get your approval on the payment". Harga pasti baru diketahui di checkout. Sesi checkout cuma ~5 menit
     lagi. Bahasa harus spesifik: sedang apa, berikutnya apa, berapa lama.
   - **Pesan akhir**: buang "They will email him about team and practice details in early September". Simpan "I'll
     watch for it and add it to your to-dos".
6. **Flow asli vs demo** [00:23:01–00:26:52]: demo = happy path dan sudah ada kartu bayar. Flow asli:
   - Tahu: nama parent, HP, nama + tanggal lahir pemain, sekolah. Emergency contact boleh dipilihkan.
   - Tidak tahu: **alamat** (tanya), tanggal lahir parent (tidak perlu).
   - Ditanya: **volunteer**, **coach**, lalu sisanya.
   - Password ditanya saat buat akun.
   - **Belum ada kartu: kirim link untuk setup payment.** Tony kirim screenshot Muse ("link isn't connected yet… pay
     the invoice") di development-only.
7. **Teknis** [00:26:52–00:31:03]: dua jalur. (a) API private key → kirim data langsung, terbaik. (b) Ambil data dulu,
   agent isi form di browser. Skala (summer camp) kemungkinan (b). Tony kabari soal API key minggu depan, jangan
   menunggu. Mohit: isi form 2–3 menit. Sports dulu, summer camp nanti.
8. **Demo ke Mark** [00:31:06–00:32:07]: Tony rekam video di laptop dengan voice over hari ini; ketemu Mark Rabu
   (pickleball). Demo sudah pas di HP.
9. **Investor Selasa** [00:32:07–00:38:13]: Tony pakai screenshot Muse yang disambung jadi satu percakapan. **Harus
   mulai dari Tony bilang "can you sign my kid up…"**; satu screenshot awal dikirim ulang ke DM Ahmad. Catatan dari
   Muse: field wajib "How did you hear about us?" → **kita selalu isi "Sprout"** ("that's how we're gonna get paid"),
   tidak usah ditanya. "Important context to have in Figma."
10. **Tab bar** [00:38:19–00:43:00]: logo yang tampil **masih logo lama**, Tony mau logo Ahmad. **Diputuskan: docked,
    tidak floating**, duduk lebih rendah: tidak ada noise di belakang ("Happening today" terlihat di belakang yang
    floating) dan hemat ~10 px. Notifikasi/bubble harus **seragam dengan notifikasi lain** supaya mata terlatih.
    Mohit: animasi yang membuatnya masuk akal. Tony: "I love how that little message shows up, but then it goes away."
    Ahmad: "I'll make sure Syed implements all of this for Monday."
11. **Build Mohit** [00:43:07–00:50:21]: header dengan cuaca sudah, belum bisa upload (permission). Spouse invite: setelah
    "invite your spouse" → halaman invite sent → **share sheet native muncul otomatis** (WhatsApp/iMessage dari nomor
    sendiri) → web OTP → download → spouse connected + dihitung referral. Data: 24% invite spouse, 7 dari 21 join;
    Tony tebak bisa jadi ~2×. Daily Brief: jam dibaca spouse tampil di to-do (single tick = tanpa jam). Jam pengiriman
    Daily Brief diubah. App Store belum diupload, menunggu A5.
12. **Minggu depan** [00:50:21–00:56:38]: Mohit mulai MVP agent Senin. Riset: model mana (Claude? Grok cepat tapi lemah
    di reasoning, "tomorrow" saja salah di event creation), **Puppeteer** untuk isi form di browser, penyimpanan
    password yang tidak bisa dilihat agent (Tony kirim link 1Password), **Stripe Link** untuk bayar.
13. **Ide baru: agent sitter** [00:57:33–01:00:48]: "I need a sitter for Saturday at six" → simpan roster sitter
    (nama + HP) → kirim pesan ke semua sekaligus → "two sitters available, which one?". Kalau tidak punya: cari lewat
    layanan, atau sitter yang dipakai parent lain di sekolah. Tony: "let's just come up with an idea for how that
    interaction would go."

## A · Ahmad

- [x] **A1 dibangun (Claude, 14 Nov): 22 layar "REAL flow" di section demo `15866:54549`, 3 baris di bawah demo.**
  Demo D·01–D·18 + link Vercel tidak disentuh. Semua dari part yang sudah ada (SA / Message, Quick Reply, Profile
  Field, Activity Row, Browser Card, Approval Card, Push Notification), tiap layar diberi judul + catatan di atasnya.
  - Baris A (y 5170): R-03 review `16130:66604` · R-03b change something `16130:67061` · R-03c emergency contact
    `16130:67481` · R-03d someone else `16130:67920` · R-04 alamat `16131:67477` · R-05 volunteer `16131:67931` ·
    R-06 coach `16131:68420` · R-07 = langkah demo D·04–D·13 `16131:68869`.
  - Baris B (y 6370): R-08 akun `16132:68380` · R-08a set password `16132:68819` · R-08b akun lama `16132:69304` ·
    R-08c login gagal `16132:69784` · R-09 agent mengisi form `16133:69318` · R-09b push lock screen `16134:70100` ·
    R-12 pertanyaan baru dari SSC `16133:69811`.
  - Baris C (y 7570): R-10 approve, hold 5 menit `16135:69955` · R-10b belum ada kartu `16135:70610` · R-10b1 Link
    `16135:71253` · R-10b2 bayar sendiri `16135:71721` · R-10c waktu habis `16136:71397` · R-10d ditolak
    `16136:72061` · R-11 terdaftar `16136:72720`.
  - Prototype: 34 link + 2 auto-advance (R-09 → R-12 setelah 4 dtk, R-10 → R-10c setelah 10 dtk). Flow start baru:
    "SSC Kids REAL flow (Mohit + Syed, 14 Nov)" (R-03) dan "SSC Kids real flow: no card on file" (R-10b).
  - Masih terbuka untuk Tony: volunteer No = buyout $25? Coach = jadi volunteer coach? (asumsi di layar: ya).
- [ ] **A1 Non-happy path SSC Kids (PRIORITAS).** Basis: demo section `15866:54549` (D·01–D·18) + HTML
  `08 …/AI Assist/ssc-kids-signup-demo/index.html`. Pikirkan kasusnya dulu sebelum UI ([[feedback-ux-before-ui]]),
  pakai part Figma yang sudah ada ([[feedback-reuse-figma-parts-first]]), tiap tombol punya layar
  ([[feedback-every-button-needs-a-screen]]). Jalur yang harus ada:
  1. **Review "real flow"**: baris dari Sprout = parent, HP, pemain + tanggal lahir, sekolah, emergency contact
     (dipilihkan, bisa diubah). **Alamat jadi pertanyaan** (bukan prefill). Tanggal lahir parent dihapus.
  2. **Volunteer + coach jadi pertanyaan** (hot keys), bukan "No" otomatis.
  3. **"How did you hear about us?" = "Sprout" selalu**, tidak ditanya. Tampil di review sebagai baris kecil atau
     tidak tampil sama sekali (putuskan, catat alasannya).
  4. **Change something**: layar edit dari review (sekarang belum ada tujuannya?) cek di HTML.
  5. **Akun baru**: saran email di file → **parent buat password** (field aman, agent tidak melihat isinya) → simpan
     untuk dipakai lagi. Referensi: screenshot secure credentials Muse (A2).
  6. **"I already have an account"**: login lewat penyimpanan aman yang sama.
  7. **Agent bekerja**: "Creating your account and filling SSC Kids' form. About 2–3 minutes." (Mohit: 2–3 menit) →
     "I'll be back to get your OK on the payment." Push/notifikasi saat siap bayar. Parent boleh tutup app.
  8. **Checkout siap**: harga final dari checkout + **"This checkout holds for 5 minutes."** Habis waktunya → "I can
     start it again" (jalur timeout).
  9. **Belum ada metode bayar**: link setup payment (Stripe Link), referensi screenshot Muse "link isn't connected
     yet / pay the invoice" dari Tony di development-only. Dua opsi: hubungkan kartu, atau bayar invoice sendiri.
  10. **Tidak ada teman sekelas yang daftar lewat Sprout**: lewati langkah team request.
  11. **Pesan akhir** tanpa kalimat "early September". "I'll watch for SSC Kids' team email and add it to your to-dos."
  12. **Individual vs small group** tetap pertanyaan; tunggu jawaban Tony dari liga soal artinya.
  - Bisa jadi gagal di luar daftar ini (form berubah, liga penuh, field baru tidak dikenal): **tulis sebagai daftar
    kasus terbuka di handoff, jangan dirancang semuanya hari ini.** Tony: sports dulu, yang lain nanti.
  - Output: baris baru di Exploration Page row ② (flow non-happy, tiap jalur berlabel), HTML ikut kalau murah, lalu
    handoff ke Mohit (data map: field mana dari Sprout / ditanya / selalu diisi) + Syed (layar).
- **A1 case map (draf 14 Nov, menunggu OK Ahmad).** Basis = D·01–D·18. R = real flow (baris baru di section demo).
  | # | Layar | Isi | Dari |
  |---|---|---|---|
  | R3 | Review | Parent (nama, HP), Player (nama, tgl lahir), School, Emergency contact (dipilihkan Dana, bisa diganti). **Tanpa** alamat, tgl lahir parent, baris volunteer/optional. "How did you hear" = Sprout, tidak tampil | D·03 |
  | R3b | Change something | Tap pensil → sheet edit baris itu (contoh: emergency contact: Dana / orang lain → nama, hubungan, HP) | baru |
  | R4 | Alamat | "SSC Kids needs your home address." Input + saran alamat (autocomplete), "Saved to your profile" | baru |
  | R5 | Volunteer | Hot keys Yes / No. **Tanya Tony:** No = $25 buyout? (Muse: buyout $25) | baru |
  | R6 | Coach | Hot keys "I'd coach" / "Not this season". **Tanya Tony:** maksudnya jadi volunteer coach? | baru |
  | — | Type, shirt, practice, team type, ASL, waiver, team request | Tetap. Tanpa teman sekelas di Sprout → langkah team request dilewati | D·04–D·13 |
  | R8 | Akun | "Use tony@martinfam.com" / "Different email" / "I already have one" | D·14 |
  | R8a | Password baru | Sheet aman: parent ketik password (aturan SSC), Face ID simpan. "Sprout can use it, never sees or shows it." | baru |
  | R8b | Sudah punya akun | Sheet login (email + password) → gagal: "That login didn't work" → Try again / Reset on SSC Kids | baru ×2 |
  | R9 | Agent bekerja | Kartu progres: account ✓ → 13 answers … → team request → checkout. "About 2–3 minutes. You can leave, I'll ping you to approve." + push saat siap | baru ×2 |
  | R10 | Bayar, ada kartu | Harga dari checkout + "Checkout holds for 4:59" countdown | D·15 |
  | R10b | Bayar, belum ada kartu | "Add a card with Link" (sheet Link) atau "Pay it myself" (link checkout SSC) | baru ×3 |
  | R10c | Waktu habis | "Checkout expired. Your answers are saved." → Start checkout again (~1 min) | baru |
  | R10d | Decline | "Not registered. I kept your answers for 7 days." | baru |
  | R11 | Selesai | Pesan tanpa "early September"; "I'll watch for SSC Kids' team email and add it to your to-dos." | D·16 |
  | R12 | Pertanyaan baru di tengah form | "SSC Kids asked something new: …" + pilihan dari form mereka → lanjut | baru |
  - Kasus terbuka (tidak didesain, ditulis di handoff): liga penuh / waitlist, form SSC berubah total, harga beda dari kartu, dua anak sekaligus.

- [x] **A2 (14 Nov): gambar stitched mulai dari pesan pertama Tony** (Ahmad menambah screenshot `image 405` di Part 1,
  sambungan dicek bersih). Frame/label diganti namanya; catatan "Muse vs Sprout (for Tuesday)" `16143:72456` di kanan
  gambar. Layout: section demo SSC + REFERENCE sempat tumpang tindih dan keluar dari baris ②; REFERENCE digeser ke kanan
  demo, baris ② diperbesar (34881 x 10988), baris ③–⑦ turun 3841. 3 screenshot sheet secure login masih belum ada.
- [ ] **A2 Referensi Muse untuk investor Selasa.** Section REFERENCE `16099:59979`, file
  `08 …/References/muse-ssc-signup-2026-11-13/` + `stitch.py`.
  - Ambil screenshot awal dari DM Tony (pesan "can you sign my kid up…"), simpan sebagai file, stitch ulang supaya
    gambar **mulai dari pesan itu**. Cek sambungan (selisih piksel seperti sebelumnya).
  - 3 screenshot secure login (Secure Store card → sheet → terisi) masuk di kanan gambar (ruang sudah ada).
  - Tambah anotasi kecil "Muse vs Sprout": 40 menit vs ~40 detik + 2–3 menit, ketik vs tap, "How did you hear" →
    Sprout. Itu yang Tony ceritakan ke investor.
- [x] **A3a Figma: komponen + diterapkan ke semua desain (Claude, 14 Nov).** Approved Tony = `15962:1280`; clover hero
  diganti ke rajutan Ahmad (hash adeaa48, sama dengan app icon `15862:54550`). Komponen baru **`Navigation Bar
  (Docked)`** `16121:176380` (Components page, section `13357:192615`): Active = Daily Brief / Events / Sprout Assist /
  Chat / Clubs (aktif = ikon Fill + color/text/brand/bold; Assist aktif = ring border/brand/default 3px), props Peek
  bubble (off), Assist badge, Chat badge, Chat count, Assist count, Peek title/subtitle. **603 instance**: Prod 51,
  Dev Ready 41, Exploration 271 (termasuk frame approved, peek on), App Screenshot 228 (ikut skala slide), Motion 8,
  Landing 4. Pil lama dihapus, 0 tersisa di luar Archive. Konsep A/B/C/A+/A++/T·1/T·2 + set lama `Navigation Bar
  (Current)` dan `Navigation Bar` (Type) → Archive section `16125:142711`.
  - Catatan: tidak perlu varian iPad (Sprout tidak ada di iPad, Ahmad 14 Nov). Label tab 11 px tanpa text style (tidak ada style 11 px); efek bayangan masih raw (sama dengan desain
    approved). Interaksi prototype di pil lama ikut hilang. Export App Store (PNG) belum diperbarui.
- [x] **A3b Prototype motion pakai clover Ahmad (Claude, 14 Nov).** `docked-vs-split.html` + `index.html` sekarang
  `assist-clover-ahmad-700.png` (pivot daun 50% 46% = sendi 350,322); backup `*-before-ahmad-clover-14nov.html`.
  Redeploy https://sprout-assist-tab.vercel.app, dicek live: kedua halaman memuat clover Ahmad, noindex aktif.
- [x] **A3c (14 Nov, Ahmad: "update the new navbar everywhere including here"): demo HTML SSC Kids pakai bar docked.**
  Bar full-width + notch (geometri sama dengan prototype motion), tombol clover rajutan 64 pt di notch dengan badge 1,
  tap = buka Assist; ikon tab Phosphor regular (thin/light tidak dimuat di demo). Backup `index-v14-before-docked-nav.html`,
  aset `assets/assist-clover-knit.png`. Dua link Vercel live dan dicek (17 aset 200, Assist terbuka di desktop + mobile).
  Lanjutan (Ahmad: "Yes, update them"): `Home/invite-friends-concepts.html` (4 bar), `Home/share-sprout-concepts.html` (2),
  `AI Assist/family-agent-r2-sprout.html` (2) sekarang docked lewat `08 …/tools/apply-docked-nav.py` + `tools/docked-nav-shim.html`
  (bisa dijalankan ulang; tab aktif tiap layar dipertahankan, ukuran ikut lebar ponsel). Backup `*-before-docked-nav.html`.
  Live dan dicek: sprout-invite-concepts.vercel.app, sprout-share-concepts.vercel.app (semua aset 200).
- [ ] **A3 Tab bar: docked, logo Ahmad, handoff Syed.**
  - **Penyebab logo lama (dicek):** `08 …/Home/assist-tab-motion/docked-vs-split.html` dan `index.html` sekarang
    memakai `assets/clover-textured-700.png` (logo AI lama). Logo Ahmad (`assist-clover-ahmad-1024/700.png`) cuma ada
    di `docked-vs-split-ahmad-clover-backup.html` dan `index-v2/v3`. Kembalikan logo Ahmad, redeploy
    https://sprout-assist-tab.vercel.app, cek di HP. Logo yang dimaksud: rajutan clover `12798:18370`.
  - Cek juga Figma T·1 `15860:54395` / T·1b `15928:57503` pakai logo yang sama.
  - Pilihan Tony: **docked** (T·1). Split dan floating dibiarkan, beri label "not chosen 14 Nov".
  - Bubble pesan: samakan bentuknya dengan notifikasi lain di app (komponen `Push Notification` / bubble yang sudah
    ada), muncul lalu hilang. Peek + Glow tetap dikurangi (keputusan 12 Nov).
  - Handoff Syed: node T·1b + spec animasi (pop-up buka/tutup, bubble muncul ±N detik lalu hilang, maksimal 3 per
    sesi) + link prototype.
- [x] **A4 (14 Nov): pil cuaca "78–98° · Sunny".** Komponen `DB / Day Greeting` `15897:56985` (8 instance ikut, tidak
  ada override; uji "78–102°" masih satu baris). Demo HTML w1–w4 + aria-label (backup `index-v12-before-weather-range.html`),
  prototype di-build ulang. Live dan dicek (16 aset 200): https://sprout-ssc-kids-demo.vercel.app,
  https://sprout-ssc-kids-prototype.vercel.app. `build_prototype.py` sekarang menyimpan `.vercel/` (sebelumnya terhapus
  dan bikin project Vercel baru "prototype", bisa dihapus). Belum: kirim node ke Syed.
- [ ] **A4 Pil cuaca: rendah lalu tinggi.** (Gabung A3 13 Nov.) Komponen `DB / Day Greeting` `15897:56985`: "98° Sunny"
  → **"78–98° · Sunny"**. Demo HTML `index.html:813–818` (varian w1–w4, yang dipakai w3) ikut, redeploy dua link
  Vercel SSC Kids. Cek muat satu baris di 375 dengan angka 3 digit ("78–102°"). Cek build Mohit setelah diupload:
  urutan rendah–tinggi juga. Kirim node ke Syed.
- [x] **A5 dibangun (14 Nov): 3 varian V.12, pesan saja, hijau gelap, tanpa screenshot.** Source
  `08 …/App Store/store-header-message-v12.html` (simulasi iPhone header + search di atas tiap varian), export
  `node "08 - Generated Screens/App Store/tools/export-message-v12.mjs" [--v=a|b|c]` → `exports/v12/store-header-message-{a,b,c}/`
  (header, search, universal, Play + zip) dan `exports/v12/review-message-v12.png`. Icon = app icon rajutan 12 Nov.
  A lockup, semua di dalam safe area · B pesan besar di bawah tombol back/share, clover samar · C pesan + 3 chip.
  Figma section `13604:9782` (App Screenshot page) mulai y 41000: A `16145:26816…19`, B `16145:26822…25`, C `16145:26828…31`.
  Menunggu pilihan Ahmad, lalu zip ke Mohit.
- [x] **A5 ronde 2 (14 Nov, Ahmad: "more branded, more variants"): V.13, 6 varian.** Source
  `08 …/App Store/store-header-branded-v13.html` (`?safe` = semua di dalam safe area Apple), export
  `node "08 - Generated Screens/App Store/tools/export-branded-v13.mjs" [--v=1,…] [--safe]` → `exports/v13/store-header-branded-{1..6}/`
  + `review-branded-v13.png`. 1 Orbit · 2 Clover di disc tab bar + tagline · 3 Cream lockup · 4 Pola clover · 5 Wajah
  parent + "+ your class" · 6 Lucky (brand idea). Figma section `13604:9782` mulai y 61800 (`16146:26817…26850`).
  Catatan: universal varian 4 = 12.2 MB PNG (Figma pakai salinan JPEG).
- [x] **A5 ronde 3 (14 Nov): Ahmad hapus 1, 2, 4, 5; simpan 3 (Cream lockup) + 6 (Lucky); varian baru 7–10 dari keduanya.**
  7 cream lockup + lucky line · 8 sage lockup · 9 lucky + chips · 10 cream, clover di samping slogan. Export
  `exports/v13/store-header-branded-{3,6,7,8,9,10}/` (folder 1, 2, 4, 5 dipindah ke Trash), review `review-branded-v13.png`.
  Figma: 1/2/4/5 dihapus, 3 + 6 naik ke y 62200, 7–10 di bawahnya (`16148:26816…26837`).
- [ ] **A5 parkir (Ahmad 14 Nov: "just save it"):** semua tersimpan (V.12 A–C, V.13 3/6/7–10), pilihan + kirim ke Mohit nanti. Usul Claude: 10. Basis: `08 …/App Store/store-header-*-v11.html` +
  `tools/export-green-fan-v11.mjs`.
  - **Tanpa screenshot.** Latar hijau gelap (brand green ke lebih terang, seperti latar lama yang Tony suka), satu
    pesan besar di tengah ("Your school’s parent community." atau alternatif), logo.
  - Fokus tengah, karena Apple center-crop di iPhone / iPad / search. Tetap di dalam safe area resmi (Header 1646x661
    @(1097,493), Search 2168x1030 @(836,765), Universal 1402x962 @(1921,660)). Simulasikan tombol back + share di
    product page dan tampilan search, cek teks tidak tertabrak.
  - 2 varian ukuran pesan (kecil di atas vs besar di bawah), Ahmad pilih, export, kirim Mohit (tab Header dan Search
    Results terpisah, "use header asset in search results" tidak dicentang).
- [x] **A6 (14 Nov): wajah 32 px + "4 from Jake's class", tanpa nama.** Figma: komponen `SA / League Card · Class`
  `15490:1607` (15 instance; 6 override nama di-reset, 9 override "Marcus (Eli's dad)…" → "1 from Jake's class"), kartu
  demo D·02 `15866:60355` + 4 salinan detached di K12/Replaced, baris banner K12 → "4 from Jake's class signed up". Demo HTML
  (backup `index-v13-before-faces.html`) + prototype, dua link Vercel live dan dicek (16 aset 200).
- [ ] **A6 Kartu liga: bukti kelas.** `index.html:551` "Priya, Aisha + 2 from Jake's class" → foto lebih besar (± 28→34
  pt), teks **"4 from Jake's class"** (tanpa nama). Figma: P·1b `15854:53563` dan kartu di D·02. Banner Daily Brief
  ("4 classmates going") sudah tanpa nama, biarkan.
- [x] **A7 (14 Nov): layar Full details, info asli SSC Kids.** Sumber: halaman publik LeagueLab Lakeline (league 86685,
  Fall 2025, dicek ulang 14 Nov), tanggal digeser ke Fall 2026 seperti kartu, dengan catatan di layar. Isi: divisi (lahir
  2020–2021, 4–6 th, co-ed, rec), game Sabtu 10 AM Sep 12–Oct 31 + make-up Nov 7/14/21, latihan 1x/minggu 4:30/5:00/5:30,
  Lakeline Park, $135 + 3% fee (fee dari layar checkout Tony), termasuk shirt/teammate request/party, tutup Min Aug 16,
  kontak publik SSC. Tidak ada di situs, jadi tidak dikarang: refund, perlengkapan, pelatih.
  Figma **D·02b** `16150:72455` (clone viewer waiver D·10, gaya teks lokal), link: Full details D·02 → D·02b, X → D·02,
  Register Jake → D·03. HTML: viewer `#details` (tipe Inter seperti Figma), Register Jake menjalankan chip Register;
  diuji headless (buka, scroll, register lanjut ke review). Backup `index-v15-before-full-details.html`. Dua link live.
- [ ] **A7 Layar Full details.** Sekarang `notInDemo`. Isi dari screenshot SSC Kids Tony (13 Nov): divisi, jadwal,
  lokasi, tanggal penting, harga + fee, kaos, rain dates, kebijakan. Hanya info asli, tidak dikarang. Sambungkan di
  HTML + Figma (D·02 → layar baru → kembali).
- [x] **A8 built for review (Codex, 14 Nov).** Ahmad chose A: ask saved sitters separately, all at once; B, class-family introductions, as fallback.
  Figma section `16151:356321`, start `16151:356322`. 64 screens, 450 navigation links. Local SA components reused; local styles checked; every A8 button wired. Includes own-sitter and fallback booking, push, failure, no reply, stop, calendar and cancellation.
  Review: https://www.figma.com/proto/EhpRiGZ5eJnBb132X9zewg?node-id=16151-356322&starting-point-node-id=16151%3A356322
  Evidence: `08 - Generated Screens/AI Assist/sitter-agent/verification.json`. Visual approval pending Ahmad. Scripted example inputs/replies; sender identity still open for Tony.
- [ ] **A9 Update ke Tony** ≥15 menit sebelum standup Senin (draf di bawah).

### A9 · Draf update ke Tony (Senin)

**16 Nov: versi final dengan hyperlink = `REPORT-2026-11-16.md` (draf di bawah sudah usang: App Store belum dikirim, secure login di-skip).**

> Updates:
> 1. SSC Kids non-happy path: address asked, volunteer + coach asked, password from the parent, "I'm filling the form,
>    about 2–3 min", payment approval with the 5-minute checkout, no card on file → payment link, timeout. [link]
> 2. Muse reference now starts with your first message, secure login screens added. Ready for Tuesday. [link]
> 3. Tab bar: docked, with my clover (the prototype had slipped back to the old one, fixed). Sent to Syed. [link]
> 4. Weather reads low to high: "78–98° · Sunny". Sent to Syed.
> 5. App Store header + search: no screenshots, one message on dark green, clear of the back/share buttons. Sent to Mohit.
> 6. League card: bigger faces, "4 from Jake's class". Full details now shows SSC Kids' real info.

## Handoff

| # | Ke | Apa | Setelah |
|---|---|---|---|
| H1 | Mohit | Data map pendaftaran: field dari Sprout / ditanya / selalu diisi ("Sprout") + jalur non-happy | A1 |
| H2 | Syed | Layar non-happy path | A1 |
| H3 | Syed | Tab bar docked + logo Ahmad + spec animasi | A3 |
| H4 | Syed | Pil cuaca rendah–tinggi | A4 |
| H5 | Mohit | Header + search App Store v3 | A5 |

**16 Nov: versi final kedua pesan (Syed: tab bar, cuaca, kartu liga, Full details, layar real flow, orb opsional; Mohit: data map + teknis + tahan App Store) ada di `HANDOFF-2026-11-16-syed-mohit.md`. Belum dikirim; Ahmad kirim sendiri.**

**Ke Mohit (H1), data map pendaftaran SSC Kids (draf 14 Nov):**

> Mohit, the real SSC Kids registration flow for the agent MVP (not the demo):
> https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=16130-66604
> (prototype start: "SSC Kids REAL flow (Mohit + Syed, 14 Nov)")
>
> Where each SSC Kids field comes from:
> - From Sprout, shown for review: parent name + phone, player name + birthday, school, emergency contact (we pick
>   the spouse, parent can change it).
> - Always filled by us, not shown: "How did you hear about us?" = Sprout.
> - Asked in chat: home address (saved to profile), volunteer, coach, registration type, shirt size, practice night,
>   team type, ASL interpreter, waiver (parent reads + agrees, we never agree for them), team request (only if
>   classmates registered through Sprout).
> - Skipped: optional fields, parent birthday.
> - Account: suggest the email we have; the PARENT sets the password (or signs in to their existing account) on a
>   secure card. We store it so the agent can use it, but it is never shown back.
> - Unknown field mid-form: pause, ask the parent with SSC Kids' own options, save the answer, continue.
> - Payment: price comes from SSC Kids' checkout. Checkout holds ~5 min. No card on file: add one with Link, or the
>   parent pays on SSC Kids' checkout themselves. Timeout and decline keep the answers (7 days).
> Open with Tony: does "No" to volunteering add a $25 buyout, and is "coach" volunteer coach?

**Ke Syed (H3), draf 14 Nov:**

> Syed, the new tab bar Tony approved. Please build it for Monday.
>
> Figma component (use this, all 5 states are there):
> https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=16121-176380
> On a real screen: https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15962-1280
> Motion, live: https://sprout-assist-tab.vercel.app/docked-vs-split.html (left phone, Docked)
>
> Layout
> - Full-width bar docked to the bottom, 86 pt including the home indicator, 1 pt top border, cream background.
> - The top edge has a notch for the Sprout Assist button: radius 38 (button 32 + 6 gap), 10 pt fillets, button center
>   sits on the bar line.
> - Assist button: 64 pt circle, #e2e9e3 with a 4 pt #eae6db ring, the knitted clover (same image as the new app icon,
>   Figma 12798:18370). No "Sprout Assist" text label under it.
> - Tabs: Daily Brief, Events, (Assist), Chat, Clubs. Active tab = filled icon + dark green label (color/text/brand/bold).
>   Inactive = outline icon + color/text/subtle. When Assist is open, the button gets a 3 pt green ring and no tab is active.
> - Badges: chat count on Chat; a "1" on the Assist button when Assist has an unseen suggestion. Opening Assist clears it.
>
> Motion (timings are in the prototype, under each phone)
> - Idle: the clover waves every 2 s.
> - Suggestion bubble: on the first wave, then every 10 s, a one-line bubble pops up above the button (scale 0.6 to 1,
>   up 8 pt, spring), stays 4 s, then goes away. Text = the suggestion's one-line title, or "Need a hand today?" when
>   nothing is waiting. Tapping it opens Assist. Max 3 per session.
> - Press: button to 0.9 and the leaves fold in (120 ms). Release: spring back through 1.1, clover turns 90 degrees in
>   600 ms, light haptic, then Assist opens.
> - While Assist is loading, the clover in the sheet header turns once every 2.4 s and stops on the next quarter turn
>   when the answer lands.
> - Reduce Motion on: no wave, bloom or spin. Badge and bubble fade in only. Press keeps the 0.9 squish.
>
> Accessibility label: "Sprout Assist", plus "1 new suggestion" when the badge is on (there's no visible label now).
> The clover is 4 leaves split at the joint (350, 322 of the 700 px image). Notes on how to do it in RN are in the
> prototype. Questions here or in the handoff thread.

**Warna bubble DIPUTUSKAN (Ahmad, 14 Nov): cream** (#fbfaf7, border color/border/subtlest #e6e7ea, shadow lembut) dengan
bentuk HTML (padding 10/14, radius 16, panah ke clover). Prototype diubah dari hijau ke cream + redeploy; Figma sudah sama.
Link dikirim Ahmad sendiri ke Syed.

## S · Punya Tony / Mohit / Syed (track)

- [ ] **Mohit** · Upload build (header cuaca + share sheet spouse) setelah permission diterima. Tony tes.
- [ ] **Mohit** · Senin: MVP agent pendaftaran. Riset model (Claude vs Grok), Puppeteer, simpan password (link
  1Password dari Tony), Stripe Link.
- [ ] **Mohit** · Upload art App Store setelah H5.
- [ ] **Tony** · Video demo ke Mark (laptop + voice over) hari ini; ketemu Rabu. Kabari soal API private key minggu depan.
- [ ] **Tony** · Tanya SSC Kids arti "individual / small group".
- [ ] **Tony** · Meeting investor Selasa (pakai A2).
- [ ] **Syed** · Implement tab bar + header untuk Senin (Tony sempat mau bilang ke Syed sebelum dia pulang).

## Catatan

- Selesai menurut Mohit: share sheet spouse otomatis + referral; jam dibaca spouse di to-do Daily Brief; jam Daily
  Brief diubah.
- Ekspektasi Tony: spouse join naik dari 7/21 ke ~14/21 karena pesan datang dari nomor pasangan sendiri.
- Strategi: tetap sempit di core action parent. "Generic agents, although they can do anything, they don't do anything
  really well." Satu app parent tutup karena mencoba jadi agent umum.
