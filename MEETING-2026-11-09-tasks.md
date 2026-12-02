# Meeting 2026-11-09: Sprout Assist (sports + camps), reward history, admin growth

Hadir: Tony, Mohit, Ahmad.
Sumber: `~/Downloads/Sprout Assist, Invites, and Registration Flows Transcription.vtt` (00:00:05–00:38:37) + chat Tony
(link Frida, Sun 10:02 AM / 11:08 PM).
Mohit + Syed libur Senin (Diwali), lanjut Selasa. Ahmad kerja hari ini.

Lanjutan dari `MEETING-2026-11-06-tasks.md` (A6 Sprout Assist: K6–K14 sekarang sudah direview Tony).

## Prioritas hari ini (Ahmad, Senin 9 Nov)

1. **A1 Sports registration (K12) dirombak**: social proof per liga + form pertama kali + "disimpan ke profil Jake".
   Tony: "Maybe try and beef up the form piece for the sports stuff." Kerjaan utama.
2. **A2 Summer camps (K10) ikut logika form yang sama.** Tony: "focus on the sports and the summer camp stuff for now."
3. **A3 Riwayat + status klaim reward** (Mohit, Tony setuju). Mohit butuh ini sebelum submit, tapi dia libur hari ini,
   jadi siap untuk Selasa.
4. **A4 Kartu tempat bergaya Frida (foto)**, kecil, eksplorasi saja. Tony masih "look at it some more".
5. **A5 Update ke Tony ≥15 menit sebelum standup Selasa.**
6. Parkir: ulang tahun (K6/K7) dan no-school (K9). Catatan Tony disimpan di bawah supaya tidak hilang.

## Yang terjadi

1. **Reward claim tanpa status** [00:00:33–00:02:31, 00:26:16–00:27:34]: Mohit: setelah isi alamat dan submit, user
   tidak bisa lihat apakah request masuk, diproses, ditolak, atau terkirim, dan tidak ada riwayat. Usul Mohit: **halaman
   invite terpisah** (dibuka dari atas) yang memuat daftar request, maksimal sekitar 5–10 per user. Daily Brief cuma
   punya tempat untuk dua kartu. Tony: "Yes."
2. **Invite flow selesai** [00:02:40–00:03:38, 00:26:07–00:27:34]: Tony sudah coba link invite, halaman mobile "looks
   really good". Mohit: invite + klaim lengkap (pop-up pertama kali, lalu tombol → halaman alamat → request; alamat bisa
   diubah; reset ke 5 berikutnya). Sudah di TestFlight, belum App Store. Tony tes dulu, lalu kabari Mohit untuk submit.
3. **Admin** [00:27:35–00:36:33]: menu Rewards (incomplete/complete), Referrals, cari user per nomor di User management.
   **Badge di app belum dibuat** (Mohit pakai badge yang sama dengan badge bayar; tampil di profil). Tony minta **grafik
   total user per hari** (garis warna lain di grafik sign-up/active yang sudah ada). Mohit kerjakan.
4. **Sprout Assist, arah disetujui** [00:04:37–00:13:09]: "this direction feels right to me." Tiga inti: **(1) proaktif,
   (2) menyarankan, (3) tap dan agent jalan.** "So much easier than just a blank screen."
5. **Ulang tahun = "a big beast"** [00:05:21–00:12:19, 00:23:34–00:24:41]: terlalu banyak cabang (pergi/di rumah,
   dekorasi, ketersediaan tempat). **Ditunda.** Fokus sports + summer camp: "less moving parts and less variety."
6. **Sports (K12) direview** [00:13:15–00:23:31]:
   - "6 kids from Jake's class signed up" kurang: **tunjukkan siapa dan di liga mana**, per kartu liga, karena parent
     membandingkan beberapa liga. Tampilkan **parent** (mereka yang punya profil). "That's probably gonna be a big thing
     on what I choose." Data datang dari parent lain yang daftar lewat Sprout Assist, atau dari email (teknisnya nanti).
   - Detail lain yang penting: tanggal, lokasi (Brentwood Park), jarak. Latihan mungkin.
   - **Register → form dulu, bukan langsung bayar.** Anggap parent baru pertama kali pakai agent: **yang kita tahu cuma
     nama + umur anak.** Field yang kurang ditanya dengan UI tap (contoh Tony: shirt size S/M/L/XL). Emergency contact
     mungkin.
   - Setelah diisi: **konfirmasi "saved to Jake's form"** supaya lain kali lebih cepat ("updating Jake's form with these
     details"). Lalu **approve and pay**.
   - **Akun penyedia**: kemungkinan perlu email + login. Kalau parent sudah punya akun, **jangan minta password di chat**
     (Ahmad: "kinda dangerous"). Tony: pakai sesuatu seperti **1Password untuk agent**: parent isi di sana, kita tidak
     pernah lihat password.
   - **Akhir flow: buang tawaran carpool.** Ganti: "You're signed up. I'll watch your email and create to-dos for you."
     Belum tahu tim/jadwal latihan setelah daftar.
   - **Permintaan tim**: form liga kadang tanya mau satu tim dengan siapa. Karena kita tahu parent sekelas yang daftar di
     liga itu, tampilkan profil mereka untuk dipilih.
7. **Data form nyata** [00:24:39–00:25:53]: Ahmad minta Tony riset form camp + sports. Tony: liga anak punya temannya
   **Marty** (soccer, baseball, dll) jadi yang pertama; Tony ambil form-nya. Itu yang disarankan dulu sampai ada liga
   lain. Jangka panjang: AI membaca form penyedia dan menarik field yang dibutuhkan.
8. **Rilis** [00:30:16–00:32:56]: Google minta video lagi + kredensial untuk tes; branding/URL/privacy sudah lolos.
   Tony kemungkinan kirim email ke kelas hari ini (meeting investor), sebut referral "going live next week".
   User live build belum bisa bikin sekolah sendiri (fitur edit school baru di TestFlight).
9. **Video** [00:37:36–00:38:06]: Tony nonton video yang Ahmad kirim; scene terakhir (CTA) tidak jalan di player Tony,
   Ahmad jelaskan isinya. Tidak ada revisi baru.
10. **Frida (chat Tony)**: agent iOS (monycompany), App Store US+CA, rilis 6 Nov. Ahmad: "might look a bit complicated
    for moms and dads." **Tony: "good for showing locations with photos."**

## Bedah Frida (dari listing App Store, 9 Nov)

Sumber: iTunes lookup `id6808538428` + 5 screenshot. Video tweet belum ditonton (perlu diunduh, belum dilakukan).

| Pola Frida | Dipakai untuk Sprout? |
|---|---|
| Jawaban tempat = **mosaik foto** (1 besar + 4 kecil, nama di atas foto) langsung di chat | **Ya**, untuk liga/camp/venue: foto lapangan, bukan ikon |
| Detail tempat: rating, jarak, harga, cuplikan review dalam kartu geser | Sebagian: ganti review dengan **parent sekelas yang daftar** (social proof kita lebih kuat dari review publik) |
| Checkout dalam sheet: total, kartu, tombol Face ID | Ya, sudah sejalan dengan Approval Card (Link) |
| Chip saran di atas composer ("plan a trip", "find dinner") | Sudah ada di Assist |
| Satu permintaan → satu jawaban kaya | **Tidak**. Sprout proaktif: kita yang mulai, parent cuma tap |

**Dari video (40 dtk, ditonton 9 Nov, frame tiap 0,5 dtk).** Enam permintaan, masing-masing diketik user:
1. 0–4 dtk "plan our whole saturday in tokyo" → satu kalimat + **strip timeline hari** (8 AM–9 PM) + kartu per jam
   (8:00 Tsukiji, 10:00 Meiji Jingu, ...) + mosaik foto.
2. 5–9 dtk tap foto → **peta dengan pin berupa foto kecil**, kartu tempat di bawah (foto, nama, rating, Directions),
   geser kartu = pin berganti.
3. 10–12 dtk masuk kalender: tampilan bulan + baris acara biru.
4. 12–19 dtk "what should I pack" → kartu produk berfoto → keranjang dengan stepper, alamat, Visa 4242, Place order →
   struk dengan nomor konfirmasi.
5. 20–26 dtk "book dinner for four" → 2 restoran berfoto + peta → sheet detail: foto besar, sumber "OpenTable",
   "Sat Nov 7 · around 7:30 · 4 people", **chip jam tersedia** (7:00, 7:15, 7:45, 8:00) → kartu "Table booked"
   (tanggal, jam, tamu, konfirmasi, telepon) + "Pinned in your library".
6. 27–33 dtk "email everyone the saturday plan" → 3 draf email di dalam chat → Send → **"Sending... Undo"** → Sent.
7. 34–37 dtk "somewhere dreamy for sunday" → foto hero (blur jadi tajam) + **daftar 3 tempat berfoto kecil**.

Yang relevan untuk Sprout:
- **Chip jam tersedia = jawaban untuk ulang tahun versi Tony** (agent cek ketersediaan + harga, parent tap jam). Simpan
  untuk saat K7 dibuka lagi.
- **Hero + daftar (adegan 7) = gabungan opsi B dan C di A4.** Kandidat opsi D.
- **"Sending... Undo"** cocok dengan aturan "nothing sends until you press send": tambah jendela undo beberapa detik
  setelah kirim undangan/email, bukan konfirmasi tambahan.
- Kartu struk dengan nomor konfirmasi = sudah sama dengan Approval Card kita.
- Peta pin berfoto: bagus untuk venue, berlebihan untuk liga/camp (jarak cukup).
- **Bedanya dengan kita:** tiap adegan Frida mulai dari layar kosong dan user mengetik. Itu persis masalah "blank screen"
  yang Tony sebut. Sprout yang memulai (push), parent cuma tap.
- Kepadatan: teks 11–13 px di atas kartu foto, 4–6 objek per layar. Kekhawatiran Ahmad terbukti; jangan ditiru 1:1.

Risiko yang Ahmad sebut benar: kartu Frida padat (banyak teks kecil di atas foto). Untuk parent: satu foto besar per
pilihan, maksimal 3 pilihan, info inti di bawah foto, bukan di atasnya.

## A · Ahmad

Urutan: A1 → A2 → A3 → A4 → A5.

- [x] **A1 Sports registration v2** (Claude, 9 Nov). Exploration Page, section `15492:51581`
  "K12 v2 · Sports registration · form first (Tony 9 Nov)", right of K12 (K12 not edited). Flow prototype
  "Proactive Assist · Sports v2 (form first, 9 Nov)" from P·0. Audit 0 violations (inherited Daily Brief backdrop excluded,
  same as K12).
  - [x] New component **`SA / League Card · Class`** `15490:1607` (Components page, beside SA / League Card): field photo
    on top + "Class parents" row (faces + text property). Little Shots = Dana, Aisha + 2 more; Northside = Marcus (Eli's
    dad). Leagues sit in a horizontal carousel (second card peeks). Photos generated, local copies in
    `08 …/AI Assist/assets/sports-v2/`.
  - [x] P·0 push `15492:51582`: "4 parents from Jake's class signed up." / "Dana and Aisha picked Little Shots. 4 spots
    left for his age." (parents, not kids).
  - [x] P·1 leagues `15492:51620` → P·2 form, shirt size `15494:51142` (only "Jake Martin, age 6" known, From Sprout;
    "Still to go" line) → P·3 emergency contact `15495:50855` → P·4 **saved to Jake's profile** (4 fields, "Saved
    today") + **team request** with class parents' faces `15495:51297` → P·5 provider account `15495:51815` → P·6
    approve $95 `15495:52294` → P·7 signed up, "I'll watch your email and add them to your to-dos", **no carpool**
    `15495:52769`.
  - [x] Branches: R·1 already has an account → **password manager sheet** `15495:53746` ("never sees the password",
    saved login row, Continue with saved login → P·6); Q·1 Not this season `15495:53232`.
  - [ ] Fields are a guess until Marty's form arrives (shirt, birthday, emergency contact, medical notes, waiver). Swap
    them in when Tony sends it.
  - Resolved 10 Nov: Tony's comment "We should already have his birthday". Birthday step dropped, row shows "From
    Sprout".
- [x] **A2 Summer camps v2** (Claude, 9 Nov). Exploration Page, section `15501:54118` "K10 v2 · Summer camps · form
  first, second kid faster (Tony 9 Nov)", right of K10 (K10 not edited). Flow prototype "Proactive Assist · Summer camps
  v2 (form first, second kid faster, 9 Nov)". Audit 0 violations.
  - [x] New component **`SA / Camp Card · Class`** `15501:1733` (beside SA / Camp Card): class parents row + "Show class
    parents" toggle. Pinecrest = Priya, Aisha + 2 more; Lakeside = Elena; Creekside = nobody (row hidden).
  - [x] Maya, first time: P·0 push "4 parents from Maya's class picked Pinecrest" `15501:54119` → P·1 camps `15501:54156`
    → P·2 shirt size `15502:52745` (emergency contact already "From Jake's form") → P·3 pickup people `15502:53200` →
    P·4 saved to Maya's profile (pickup saved for the whole family) + account question `15502:53652` → P·5 sign-up-day
    push `15502:54233` → P·6 approve $420 `15502:54242` → P·7 registered + "Sign Jake up too?" `15502:54653`.
  - [x] **Second kid is shorter**: P·8 Jake's form already filled from his soccer profile, pickup from Maya's form,
    waiver + account same as Maya, ONE new question (swim level) `15502:55067` → P·9 both in, "I'll watch for packing
    lists and add them to your to-dos" `15502:55520`. No carpool.
  - [x] Q·1 Not now `15501:54718` on the new cards.
  - Not built for camps: the "I already have one" password-manager sheet (same as sports R·1, not wired here).
- [x] **Fix in A1 (9 Nov):** "Dana" was used as another class parent, but Dana is Jake's mom in every mock. Now Priya
  (Leo's mom, initials PK), Aisha (Ava), Elena (Noah). Push: "Aisha and Priya picked Little Shots".
- [x] **A3 Reward request: riwayat + status** (Claude, 9 Nov). Desain prod yang sekarang (Tony: "pakai yang sekarang";
  Mohit: konsepnya), BUKAN v2 Assist. Baris baru y=3100 di section `13644:200138` (frame lama tidak diubah), catatan untuk
  Mohit di bawah tiap frame. Flow prototype "Invite reward · request sent + Your rewards (9 Nov)". Audit 0 pelanggaran.
  - [x] A3·1 Settings `15505:54143`: kartu reward dapat baris **"Your rewards · Hat and tote · requested Nov 9"** → A3·3.
  - [x] A3·2 **Request sent** `15505:54265` (pengganti langsung balik ke Brief setelah "Send my hat and tote"): status
    Requested ✓ / Shipped / Delivered, ringkasan alamat ("bisa diubah sampai dikirim"), tombol See my rewards.
  - [x] A3·3 **halaman Invite parents** `15506:54265` (usul Mohit): progres ke set berikutnya + Invite di atas, lalu
    "Your rewards" (chip status Requested/Delivered, terbaru di atas, maks 5–10 tanpa paging).
  - [x] A3·4 detail set **Shipped** `15507:54351`: tracking USPS, "Expected by Nov 15", alamat terkunci setelah dikirim.
  - [x] A3·5 dua set `15506:54397` (Set 2 Requested, Set 1 Delivered).
  - [ ] Cek dengan Mohit: nama status di admin baru incomplete/complete. Desain butuh 3: Requested, Shipped (+ carrier
    dan nomor tracking di admin), Delivered. Plus push di tiap perubahan.
  - Belum: tombol "Send my hat and tote" di `14305:23418` masih tersambung ke Daily Brief (frame lama tidak diubah);
    Mohit ikut catatan: arahkan ke A3·2. Pintu dari kartu Daily Brief ditulis di catatan, belum digambar.
  - [x] **A3 v2 (9 Nov, permintaan Ahmad): flow penuh dari tombol klaim sampai lacak paket.** Baris y=3100 disusun
    ulang jadi 8 layar, header "A3 · Claim → address → shipped → track → delivered (9 Nov)". Flow prototype
    "Invite reward · claim → address → ship → track (9 Nov)" (mulai A3·1) dan "Invite reward · shipped push → track →
    delivered (9 Nov)" (mulai A3·5). Flow lama "request sent + Your rewards" dihapus. Audit 0 pelanggaran.
    - A3·1 Settings · Claim Reward `15538:10` → A3·2 typing `15538:92` (AutoFill alamat iOS di atas keyboard, gratis
      lewat textContentType, tanpa API alamat) → A3·3 terisi `15538:122` → A3·4 Request sent `15505:54265` →
      A3·5 push "Your hat and tote shipped" `15538:230` → A3·6 detail Shipped `15507:54351` → **A3·7 Track package**
      `15538:152` (hari tiba, bar 4 langkah, nomor tracking + Copy, scan USPS terbaru di atas, Open on USPS.com) →
      A3·8 Delivered `15538:191` (Invite 5 more parents).
    - Baris y=4400 "Find it again later": A3·9 Settings `15505:54143`. Daftar request sekarang di kartu reward Settings
      itu sendiri (Set 2 Requested → A3·4, Set 1 Delivered → A3·8); halaman Invite parents A3·10/A3·11 sudah dihapus.
      Tombol A3·4 diganti jadi **"Track my reward"** → A3·5 push shipped → A3·7 (Ahmad: layar ini cuma untuk lacak).
      A3·4b `15546:2` (Settings, 9 Nov, cuma 1 request: Set 1 · Requested → A3·4). A3·9
      tetap state "nanti, dua set".
    - [ ] Tanya Mohit: scan tracking dari API (EasyPost/Shippo/AfterShip pakai nomor dari admin) atau cukup buka
      USPS.com di in-app browser dulu. A3·7 dirancang untuk versi API; fallback ditulis di catatan.
- [x] **A4 Kartu tempat foto-dulu (Frida)** (Claude, 9 Nov). Board untuk Tony: section `15510:55674` "A4 · Places with
  photos (Frida idea) · 3 layouts", kanan K10 v2. Layar camps yang sama dalam 3 tata letak, judul + konteks di atas tiap
  panel: **A** carousel (yang dipakai A1/A2) `15510:55678`, **B** mosaik ala Frida (top pick besar + 2 tile foto)
  `15510:56059`, **C** daftar foto (3 baris, foto 76 px) `15510:56476`. Komponen baru di Components page:
  `SA / Place Mosaic` `15509:1624`, `SA / Place List` `15510:1627` (text property semua). SA / Camp Card lama tidak
  diubah. Audit 0 pelanggaran.
  - Rekomendasi Claude: B untuk camp/venue (tempatnya yang dijual), C untuk liga (jadwal + siapa yang ikut lebih penting).
    A tetap kalau Tony mau detail penuh per tempat. Keputusan di Tony.
  - Kekurangan B: tile kecil belum menampilkan parent sekelas (cuma top pick yang punya).
  - [x] **D + E ditambah (Claude, 9 Nov, dari video Frida, mengikuti kata Tony "showing locations with photos").**
    Board sekarang 5 layout, kutipan Tony di atasnya. **D** foto besar + daftar foto (adegan terakhir Frida)
    `15519:42916`, komponen `SA / Place Hero List` `15516:1632`. **E** peta dengan pin foto + rumah (adegan 2 Frida)
    `15519:43344`, komponen `SA / Place Map` `15517:1635`, peta generated (`08 …/AI Assist/assets/sports-v2/neighborhood-map.png`).
    Audit 0 pelanggaran (backdrop Daily Brief bawaan dikecualikan).
- [x] **A6 Summer camps v3 · peta + foto, pola agent proaktif (Claude, 9 Nov; Ahmad pilih opsi E + "build it like a
  Pro Active Agent").** Section `15524:43294` di bawah board A4. Flow prototype "Proactive Assist · Summer camps v3 · map +
  photo pins (option E, 9 Nov)" dari P·0. Semua di dalam chat Assist: tanpa search bar, tanpa filter. Audit 0 pelanggaran.
  - P·0 push `15529:43475` "I mapped 6 camps near home for Maya. Pinecrest is where her class is going."
  - P·1 `15525:43672`: satu usulan, Pinecrest sudah dipilih di peta (opsi E). Chip Yes, Pinecrest / Show me others / Not now.
  - P·2 `15529:43512`: semua 6 di peta, pilihan Sprout tetap ditandai "my pick", kartu geser, chip "Only where her class
    goes" / "Closer to home" / "Back to Pinecrest".
  - P·3 `15529:44014`: Sprout mempersempit jadi 2 (yang ada keluarga sekelas). Chip Yes, Pinecrest / Yes, Barton Swim.
  - Q·1 `15529:44467`: parent mengetik "anything with swimming that week?" → Sprout jawab dengan peta (Barton Swim).
    Composer = search.
  - P·4 `15530:44048`: sheet detail, minggu sudah dipilihkan Sprout ("My pick: June 7–11, the week her class goes") →
    "Yes, June 7–11" → P·5 di section ini sendiri (sebelumnya loncat ke K10 v2).
  - [x] **Sampai selesai daftar (9 Nov, permintaan Ahmad):** langkah sign-up v2 disalin ke v3 dan disambung ulang,
    section melebar ke 6869. P·5 form Maya `15550:347` (lanjut dari "Yes, June 7–11") → P·6 pickup `15550:608` →
    P·7 tersimpan + akun Pinecrest `15550:865` → P·8 push hari buka, spot ditahan `15550:1122` → P·9 Approve $420
    `15550:1131` → P·10 terdaftar, Jake juga? `15550:1377` → P·11 form Jake terisi `15550:1624` → P·12 dua anak masuk
    `15550:1879`. Flow diganti nama "… map + photo pins → sign-up done (9 Nov)". Audit 0 pelanggaran.
  - [x] **Semua 7 field form punya langkahnya sendiri (9 Nov, Ahmad).** Form Maya sekarang P·5 baju → **P·6 ulang tahun**
    `15552:507` (Sprout usul Mar 3, 2019 dari daftar ulang tahun kelas; "Different date" buka date wheel) → P·7 pickup
    → **P·8 alergi** `15552:931` (Nothing to add / Add a note) → **P·9 waiver** `15552:1355` (ringkasan 3 baris, link
    waiver lengkap, tanda tangan atas nama Tony + salinan bertanggal) → P·10 tersimpan. Langkah setelahnya geser jadi
    P·10–P·15, section 8288 lebar. Camper + emergency contact sudah terisi, jadi 5 pertanyaan.
    - [x] Tanya Tony: ulang tahun anak memang sudah tersimpan? Ya (komentar Tony 10 Nov). P·6 ulang tahun dihapus.
  - Versi pertama (layar peta penuh dengan search bar + filter, gaya Frida) dipindah ke Archive: section `15528:156739`.
  - Komponen baru: `SA / Map Place Card` `15522:1638`. Camp baru: Barton Swim, Builders STEM, Muddy Hands Clay.
- [ ] **A5 Update ke Tony** sebelum standup Selasa: link section A1/A2/A3, plus tanya form Marty.

## Parkir: ulang tahun (catatan Tony, jangan hilang)

- Ketersediaan tempat tidak kita ketahui. Alur ideal: parent pilih tempat → agent cek jadwal (web atau **telepon ke
  tempat**) untuk jumlah tamu → kembali dengan jam tersedia + **total harga** → parent "book it" → otorisasi kartu →
  agent telepon lagi untuk booking.
- Opsi tempat lebih banyak (bukan cuma Hopscotch) + "other options".
- Cabang **di rumah**: kapan keputusan pergi/di rumah ditanya, ide pesta di rumah, saran dekorasi.
- Event: undang kelas di app, plus **link untuk tamu di luar Sprout** (kakek-nenek, om-tante) via share sheet iOS.
- Tunjukkan bagaimana gambar cover jadi **halaman undangan** dan muncul di **Daily Brief**.
- Langkah **deskripsi event**: "Want to add anything to the description?" dengan pilihan lewati.
- No-school day (K9): Tony "I don't love no school yet". Jangan dikerjakan.

## 10 Nov · Putaran komentar Tony (17 komentar, semua dijawab di Figma)

Ahmad yang membalas Tony sendiri. Tidak ada balasan di komentar Figma.

- [x] **K12 v2 Sports** `15492:51581`: baris ulang tahun "From Sprout" (P·2/P·3), team request pakai foto + bisa pilih
  banyak ("Request Leo and Ava", P·4 `15495:51297`), link basi F·9 dibetulkan. Avatar foto Priya/Marcus/Elena ditambah
  ke `DB / Avatar`, inisial PK/MR/EL diganti foto di semua kartu.
- [x] **K10 v3 Camps** `15524:43294` dibangun ulang:
  - D·1 short sheet detail `15594:65` (foto, 3 fakta, orang tua sekelas, $420/minggu, Choose weeks).
  - P·4 pilih minggu `15530:44048` (multi-minggu, Full = Waitlist), total $840 · 2 minggu.
  - Langkah ulang tahun dihapus, frame digeser.
  - P·15 "2 of 10 weeks covered" `15597:2` dan P·16 Fill July `15599:226` (hot keys minggu berikutnya).
- [x] **Papan aturan chip** `15603:107`: 11 aturan, plus catatan "tombol ke mana" di bawah setiap frame
  (K10 v3, K12 v2, A4·E). Ganti desain satu layar per cabang.
- [x] **Status reward tanpa push** (section `13644:200138`): A3·12 Daily Brief, titik di foto profil `15601:126`
  → A3·13 Settings "Shipped · arrives Nov 15" `15601:378` → A3·6 lacak.
- [x] K10 v2 `15501:54118` dipindah ke halaman Archive (10 Nov). Sebelumnya: Q·1 "Not now" dipindah ke v3 sebagai
  Q·2 (tidak ada padanannya di v3), dan 8 link "Yes, Pinecrest/Choose" dari A4 + v3 diarahkan ke v3 P·4.
- [x] **A4 "Other options" dibangun** (section `15510:55674`, baris kedua): 5 layar A–E `15652:2`, `15652:704`,
  `15653:326`, `15653:909`, `15653:1491`. Sebelumnya tombol ini nyasar ke F·9 Birthday. Next 3 = Barton Swim ($310,
  Eli sekelas), Muddy Hands Clay ($260), Builders STEM ($330, data karangan). Chip: Yes, Barton → v3 P·4 · Back to
  Pinecrest → layar awal · Not now → v3 Q·2.
- [x] **A4 "Not now" dibangun** (baris ketiga, layout peta E): N·1 tawarkan satu pengingat `15658:221` → N·2 Yes,
  remind me + kartu to-do "Thu 8 PM" `15658:1020` → N·3 push Kamis 8 PM `15658:1584` (tap → v3 P·4) · N·4 No thanks,
  Sprout diam `15658:617`. Chip Q·2 di K10 v3 yang tadinya nyasar ke F·9 sekarang ke N·2 / N·4.
- [x] **K10 v3 komentar Tony "What does add a note do?" + "What does this do?" (P·9)**: baris 2 section `15524:43294`.
  M·1 ketik catatan + keyboard `15664:1394` → M·2 catatan tersimpan lalu waiver `15664:1921`. A·1 akun dibuat
  `15665:11`, A·2 password manager `15665:892` → A·3 masuk `15665:459`. Ukuran baju lain, "Just me" ikut dilink.
- [x] Tombol yang masih belum ada layarnya (~16), DIBANGUN 10 Nov (K10 v3 baris 3 X·1–X·10; K12 baris 3 Q·2, Q·3, S·1, S·2, R·2, P·8 Thanks, P·9 profil Jake dari prod 17.4). Juga D·1 "Choose weeks" yang ternyata belum terlink → P·4. Sisa: Decline (approve), View receipt, kartu carousel A4 ke-2/3 (Details/Choose): v3 Closer to home, Add someone, Read it first, P·12 Not now, P·15
  tiga hot keys, P·16 Show other camps / Just Maya, Use a different login; K12 Someone else, P·7 Thanks / Open
  Jake's profile, Q·1 Yes in January / No thanks, R·1 Use a different login.
- Asumsi harga: $420/minggu, tanpa biaya registrasi terpisah. Ganti kalau Tony punya angka asli.

## S · Punya Tony / Mohit / Syed (track)

- [ ] **Tony** · Ambil form pendaftaran liga Marty (field yang dibutuhkan) untuk A1. (11 Nov: namanya Mark, liga SSC Kids di LeagueLab; dilanjut di MEETING-2026-11-11)
- [ ] **Tony** · Tes invite ke nomor yang dia hapus dari admin, lalu kabari Mohit untuk submit review.
- [ ] **Tony** · Email ke kelas (sebelum meeting investor).
- [ ] **Mohit** · Halaman riwayat/status reward (tunggu desain A3).
- [ ] **Mohit** · Badge reward di profil app.
- [x] **Mohit** · Grafik total user per hari di admin. (11 Nov: dibuat per minggu, lihat MEETING-2026-11-11)
- [ ] **Mohit** · Google verification: video + kredensial tes.
- [x] **Mohit** · Submit App Store setelah Tony konfirmasi. (11 Nov: sudah submit, live kemungkinan 12 Nov)
- [ ] **Mohit** · Screenshot dari Tony (masih dikerjakan).

## Catatan

- "Spotlicks" di transkrip = kemungkinan "sports leagues". "Ale 10 ji" = sapaan, abaikan.
- Data "siapa sekelas yang daftar" hanya ada dari pendaftaran lewat Assist atau email. Di desain tampilkan saja; jangan
  janjikan angka di copy push sampai Mohit tahu sumbernya.
