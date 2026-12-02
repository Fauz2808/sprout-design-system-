# Meeting 2026-10-21: email → to-do v1 dites Tony, detail sheet besok, Invite parents di Settings, urutan carousel

Hadir: Tony, Mohit, Ahmad.
Sumber: `~/Downloads/Email-to-Task Testing and Product Direction Transcription.vtt` (00:00–41:26).

Lanjutan dari `MEETING-2026-10-19-tasks.md`.

## Prioritas (Tony)

1. **Tech-nya jalan dulu, UI belakangan.** "We don't know enough." v1 dipakai internal (Tony + istri), dapat reps,
   baru UI dipoles. Jangan bikin UI besar baru. [12:03–12:44, 24:23–25:35]
2. **Yang dibutuhkan besok: detail.** Tap to-do → deskripsi, link (SignUpGenius, form), See original email, Mark as
   done. "That's the next thing we need to do." [25:19–25:30, 26:50–27:22, 41:12–41:21]
3. **Invite parents** ada di Settings + popup + kartu akhir brief. "We're gonna have to do multiple things." [32:03–32:10]

## Yang terjadi

1. **Email scraper v1 sudah di TestFlight**, Tony tes live pakai inbox-nya: 120 email 3 minggu terakhir → 7 email
   sekolah (Tony: "probably more than that") → ringkasan → "Generate to-do tasks" → daftar tercentang, Tony uncheck
   satu (Pacific Flips), lalu Add. Masuk lewat tombol Sprout Assist (sementara). [13:55–16:53]
2. **Model ganti ke Claude** karena bisa baca isi link eksternal; ChatGPT butuh fungsi rekursif. Teks 3–5 detik,
   lampiran/link tergantung jumlah. Ada progress real time + streaming (task muncul satu-satu). [02:36–04:13]
3. **Hanya hari ini dan ke depan**, yang lewat tidak ditampilkan (33 email → 12 task di tes Mohit). Usul Mohit: sync
   pertama ambil semua, berikutnya hanya sejak sync terakhir (juga mengurangi duplikat). [04:31–05:35]
4. **Kapan sync.** Mohit: tombol sync, atau otomatis di buka-app pertama tiap hari. Tony lebih suka jam tertentu tiap
   hari seperti digest pagi Muse; itu butuh server (token Gmail disimpan terenkripsi di backend). **v1 = sync saat buka
   app.** Idealnya nanti: push pagi "4 new to-dos" + ringkasan. [06:02–08:38]
5. **Halaman review sebelum dibuat (Mohit):** sesudah sync, tampilkan task hasil AI, semua tercentang, uncheck yang
   tidak mau, lalu Add. Tony setuju. Ahmad: "Okay. I will make that." [08:56–09:49]
6. **Ringkasan email tidak punya layar sendiri.** Tony: "the summary should end up in the task", muncul saat task
   di-tap. [09:49–10:17]
7. **Dedup spouse:** badge Gmail di wajah (desain Ahmad 3C) tidak cukup, karena AI hampir pasti beda kata-kata untuk
   email yang sama ("99% chance they don't use the same wording"). Tony: tidak perlu sempurna, belajar dari pakai
   bareng istri. [10:17–12:44, 39:05–41:10]
8. **Bug Mohit:** sesudah Add tidak kembali ke Daily Brief. [16:53–17:02]
9. **Detail page:** Mohit tanya ada desain? Tony: "I think Ahmad just built one." Ahmad tunjukkan (3B·2). Mohit
   implementasi besok. [17:12–17:59]
10. **Jangan lempar ke aplikasi Gmail.** Deep link hanya membuka Gmail, bukan email-nya. Tony: kalau tidak bisa ke
    email spesifik, jangan, "it'll be a bad experience." Ahmad: "We just remove it." [18:06–18:34]
11. **Tapi "See original email" di dalam app boleh** (Mohit: seperti yang sudah ada untuk Calendar). Tony: "I would
    definitely use that." Mohit coba besok. [25:55–26:50]
12. **Link dari email wajib ada di deskripsi** (SignUpGenius, volunteer form). Tap = buka browser. [18:34–18:44,
    24:13–25:55]
13. **Label asal: pakai alamat email pengirim**, bukan nama kelas. AI tidak bisa tahu "Miss Taylor's class" dengan
    pasti. Tony: "We can start with email ID because that's what we have." [18:44–19:22]
14. **Event dari email belum ada**, v1 hanya to-do. Tony mau pajama day jadi event di Happening Today + reminder-nya
    di to-do. Mohit nanti. Tony: "perfect first version." [19:26–23:47]
15. **Gmail connect pindah ke area to-do/reminder**, bukan Sprout Assist (Sprout Assist hanya tempat tes). [14:22–14:48]
16. **Invite loop dilihat bareng: "Pretty sweet."** Sheet day-7 sudah dibangun Mohit (angka masih statis, Rate dan
    Share jalan, Share pakai share sheet native). Untuk tes: muncul sekali, logout-login untuk lihat lagi. Timing:
    Tony tidak yakin (sesudah minggu pertama, atau buka-app ke-3/4), Mohit bisa atur. [00:38–02:27, 27:38–29:21]
17. **Invite parents di Settings.** Selalu bisa share walau popup terlewat. Tombol panjang dominan di **atas Profile**
    di Settings. Label: **"Invite parents"** (bukan "Refer a friend"). Kartu di akhir Daily Brief tetap ada (untuk
    user aktif). [29:21–32:28]
18. **Carousel onboarding:** Tony suka, "this UI looks a lot better". Usul urutan baru, untuk versi berikutnya. Ahmad:
    "I will get this ready for today tomorrow." [32:28–36:53]
19. **Tony kirim email ke kelas pertama hari ini** (link mobile web). Besok tim cek siapa yang daftar. [36:53–37:24]

---

## A · Ahmad (HARI INI)

### Checklist status (dicek ulang 22 Okt)

Semua di Figma Exploration Page, file `EhpRiGZ5eJnBb132X9zewg`. Belum ada yang dicek Tony.

| # | Task | Status | Di mana |
|---|---|---|---|
| T1 | Detail sheet to-do + event, original email di dalam app | ✅ Dibangun | Section 5 `14225:208675` (5·4, 5·5, 5·6) |
| T2 | Label asal = alamat pengirim | ✅ Selesai | Section 3 B·2–B·6 + D·1, section 5, carousel (15 baris), A·2, Connect Gmail onboarding |
| T3 | Review "what Sprout found" + filter tanggal | ✅ Dibangun | Section 3 `13997:20086` baris A–D (gabungan section 3+4) |
| T4 | Invite parents di Settings + rewards plan | ✅ Dibangun (opsi C) + draft reward | Section invite `13644:200138` |
| T5 | Urutan carousel onboarding | ✅ Selesai | `14020:105494`, 6 slide, link prototype berurutan |
| T6 | Update ke Tony ≥15 menit sebelum standup | ⬜ Aksi Ahmad | Isi bisa diambil dari tabel ini |
| – | Kirim link node T1/T3 ke Mohit | ✅ Sudah (Ahmad, 22 Okt) | Section 3 (v1 sekarang) + section 5 (next step) |
| M1 | Alur pagi: push → pilih to-do → Daily Brief (chat Tony 10:15) | ✅ Dibangun | Section 6 `14270:21838` |
| M2 | Happening today redesign (chat Tony 10:17) | 🟡 3 konsep + layar event dipilih, **menunggu pilihan** | Section 7 `14278:22097` (A, B, C, 7·D) |
| N1 | Pilihan Myself / Spouse / Both untuk to-do dari email (sync Mohit) | ✅ **Ahmad pilih A (per to-do, bisa diganti)**, sudah di alur utama | Section 3 baris B: B·3, B·3a, B·4, B·6 |
| N2 | Hari berikutnya sesudah connect: tampil apa? (sync Mohit) | 🟡 Sudah ada section 6, perlu ditunjukkan + 2 pertanyaan Tony | Section 6 `14270:21838` |
| N3 | Detail to-do v1 tanpa baris event (sync Mohit) | ✅ Dibangun | Section 3 baris B: **B·7** `14318:23939` |

**Pertanyaan terbuka untuk Tony**
1. M2: Happening today pakai konsep A, B (rekomendasi), atau C?
2. M1: push "new to-dos" dan push Morning Brief (7 Okt) sama-sama jam 7:00. Gabung, atau hari yang ada to-do baru kirim yang ini saja?
3. T3: ringkasan email tetap jadi layar sendiri (B·2), padahal di call Tony bilang ringkasan masuk ke detail task.
4. D·3: sesudah disconnect Gmail, to-do dari Gmail tetap ada (usul) atau ikut dihapus? (dari 20 Okt)
5. Rewards: budget Sprout hat + T-shirt per 10 parent? Batas per parent per tahun? Budget donasi PTA?
6. (Mohit) To-do dari email: dibuat otomatis, atau tetap diusulkan dulu dan parent yang pilih (sekarang: diusulkan)?
7. ~~(Mohit) Bagi ke Myself / Spouse / Both: per to-do atau sekaligus?~~ Diputuskan Ahmad: per to-do (A). Tunjukkan ke Tony.
8. (Mohit) Edit/hapus to-do: Ahmad setuju, sudah didesain (B·7–B·9). Tunjukkan ke Tony.
9. Jam brief pagi: tetap 7:00, atau parent bisa pilih (6:00 / 6:30 / 7:00)?

**Belum didesain (dicatat, bukan hari ini)**
- Di onboarding, kapan review (B·2–B·3) muncul sesudah Gmail selesai dibaca di belakang.
- Event dari email yang dobel dengan event kelas buatan room parent.
- Ikon clay yang belum ada: pajama/stuffy, crossing guard (untuk M2 B/C).

**Status akhir hari (22 Okt):** semua pekerjaan desain hari ini selesai. Yang tersisa bukan desain:
- Aksi Ahmad: T6 update ke Tony; N2 tunjukkan section 6 ke Mohit/Tony; kirim pertanyaan 1–9 di atas ke Tony.
- Menunggu Tony: M2 (A/B/C), push jam 7 dobel, ringkasan email di B·2, disconnect Gmail, budget reward, otomatis vs diusulkan,
  edit/hapus to-do, jam brief.
- Dicatat untuk nanti: review sesudah onboarding, event dobel dengan event kelas, ikon clay (pajama, crossing guard, merch).

### Detail per task


Urutan = urutan kerja. T1 paling dulu karena Mohit membangun dari desain itu besok.

*Ahmad 21 Okt: dibagi dua. Yang Mohit bangun sekarang = to-do saja dari email (section 4, T3). Event + detail sheet
(T1) = next step, section baru 5 supaya bedanya kelihatan. Keduanya di dalam `Exploration - Daily Brief` `13990:26015`.*

- [x] **T1 (NEXT STEP, section 5 `14225:208675`, langsung di bawah section 3) Detail sheet to-do + event dari email.** **Dibangun (Claude, 21 Okt);
  belum dicek Ahmad/Tony.** Alur sama dengan section 4 (pola B, chip All/Today/Yesterday/7 days/30 days) + event:
  - 5·1 Email recap `14251:22324`: panel hijau "1 event · 1 to-do found" (ikon kalender / centang). 5 email = 4 event + 6 to-do.
  - 5·2 Review "Add to Sprout" `14251:22604`: baris event (tag Event + tanggal) dan to-do (due chip) di dalam kartu email.
    "Watch the Apex Fun Run" sekarang event, bukan to-do. CTA "Add 4 events and 5 to-dos".
  - 5·3 Back in the brief `14248:22244`: toast "4 events and 5 to-dos added", Pajama and stuffy day di Happening today
    (spouse sudah connect + tanpa undangan pending supaya kelihatan).
  - 5·4 To-do detail `14252:22456`: wajah + badge Gmail, due chip, alamat pengirim, ringkasan berisi detail praktis,
    link SignUpGenius (buka browser), event dari email yang sama, See original email, Mark as done.
  - 5·5 Event detail `14252:22828`: kapan + di mana, ringkasan, to-do dari email yang sama, link, See original email, Got it.
  - 5·6 Original email `14253:22638`: dibuka di dalam Sprout (bukan app Gmail), link + lampiran PDF bisa di-tap, read only.
  - Aturan untuk Mohit di note bawah section 5. Belum: event dari email yang dobel dengan event kelas buatan room parent.
  - Audit 378 node yang dibangun: 0 masalah.
  Catatan awal:
  3B·2 `14001:20388` (sheet `14009:20658`) dan 3B·3 `14001:20744` (sheet `14009:20690`), section `13997:20086`.
  Yang sudah ada di 3B·2: logo Gmail, judul, chip Due Fri, ringkasan, "From Miss Taylor's email, Oct 16", Mark as done.
  Yang harus ditambah/diubah:
  - **Link dari email** sebagai baris/tombol yang bisa di-tap (contoh "High Five Friday · SignUpGenius"), buka browser.
    Bisa lebih dari satu link. [24:13–25:55]
  - **"See original email"** = buka email di DALAM app (pola Calendar yang sudah ada di app). Bukan ke aplikasi Gmail.
    [18:06–18:34, 25:55–26:50]
  - **Asal = alamat email pengirim**, bukan "Miss Taylor's Class" (contoh `ktaylor@school.org`). [18:44–19:22]
  - **Ringkasan harus memuat detail praktis**: di mana, berapa, link. Contoh Tony: "Pick up Dads on Duty shirt and pay
    $15" tidak bilang di mana ambilnya. [37:24–38:41]
  - Mark as done tetap.
  - Event (3B·3) dapat isi yang sama: deskripsi, link, See original email, pengirim.
  - Kemungkinan perlu layar baru: **tampilan original email di dalam app** (dari, tanggal, isi). Cek dulu pola email
    Calendar di prod.
  - Kirim link node ke Mohit sebelum dia mulai besok.
- [x] **T2 Label asal di baris to-do = alamat pengirim.** **Selesai (Claude, 21–22 Okt).** B·2–B·6, D·1, section 5,
  15 baris di strip carousel, contoh A·2 dan Connect Gmail onboarding. 3A·4/3B·1/3B·2 sudah tidak ada (lihat catatan Replaced).
  Awal: "From Miss Taylor's email" di 3A·4, 3B·1, 3B·2, 3C·1 dan
  carousel slide emails. Tony setuju mulai dari email ID. Wajah + badge Gmail (3C) tetap. [18:44–19:22]
- [x] **T3 Halaman review "what Sprout found".** **Dibangun (Claude, 21 Okt); belum dicek Ahmad/Tony.** Section
  **4 · School emails to To-dos (v1, building now)** `14225:208674`. Alur Mohit (recap email → to-do tercentang → Add)
  + ide Ahmad: **filter tanggal seperti Gmail (Today, Yesterday, 7 days, 30 days) di kedua langkah**, supaya to-do dari
  email lama yang ikut terbaca karena Gmail baru di-connect gampang dipisahkan. Pola diambil dari Notifications prod
  (`18.14` `9659:167569`): header back + chip XSmall Primary/Secondary dengan angka + baris list.
  - 4·1 Reading your school emails `14231:21615`: langkah live (120 email, 7 email sekolah, baca link 3 of 5, bikin to-do).
  - 4·2 Email recap · 7 days `14227:21464`: dikelompokkan per hari, pengirim + subjek + ringkasan + "2 to-dos" + alamat.
  - 4·3 To-dos to add · 7 days `14228:21508`: semua tercentang, 6 of 7, Select all, chip due + alamat, "Add 6 to-dos".
  - 4·4 To-dos to add · 30 days `14229:21566`: grup "2 to 4 weeks ago · Read when you connected Gmail", "Add 7 to-dos".
  - 4·5 Nothing from today `14231:21765`: Today · 0, tombol "Show last 7 days", CTA mati.
  - 4·6 Back in the brief `14231:209131`: clone 3B·1, toast "6 to-dos added from your school emails", alamat pengirim.
  - Aturan filter untuk Mohit ada di note bawah section: range = tanggal email masuk (bukan due date); **filter
    menentukan yang ditambah** (di luar range tidak masuk); default sync pertama 7 days, sync berikutnya Today; to-do
    yang sudah lewat tidak tampil.
  - Audit 547 node: sisa temuan = Checkbox `Active=False` di library (fill/stroke raw di komponen aslinya, tidak
    diubah) + bawaan base Daily Brief di 4·6 (sama dengan 3B·1).
  - **Diputuskan (Ahmad, 21 Okt): filter menentukan yang ditambah.** To-do di luar range yang dipilih tidak masuk,
    walau tercentang. Tombol Add hanya menghitung yang tercentang di dalam range.
  - **Tanya Tony:** ringkasan email tetap jadi layar sendiri (4·2), padahal di call dia bilang ringkasan masuk ke detail task.
  - Belum: banner masuk ke review untuk sync harian berikutnya ("3 new to-dos from school emails").
  - *Revisi 21 Okt (Ahmad: masukkan proses connect Gmail; list email + to-do kurang kelihatan, sizing):* 3 layar connect
    di depan, nomor lama 4·1–4·6 jadi 4·4–4·9. 4·1 Connect slot (clone 3A·1, copy "To-dos from your school emails"),
    4·2 Why connect (clone 3A·2, contoh jadi to-do + ikon clay checkbox), 4·3 Google sign-in (layar Google, hanya
    supaya alur lengkap; read-only).
  - **Konsep redesign list, menunggu pilihan Ahmad** (baris bawah section 4, sizing sama untuk ketiganya: 4 chip muat
    lebar, angka pindah ke satu baris di bawahnya, judul 16 px, isi 14 px):
    A · Kartu putih seperti Daily Brief (`14240:21924`, `14240:22109`);
    B · To-do di dalam kartu email asalnya (`14241:22021`, `14241:22192`), rekomendasi;
    C · Tanpa kartu, baris lebih besar (`14241:22377`, `14241:22537`).
    Setelah dipilih, diterapkan ke 4·5–4·8. Audit 743 node konsep + layar baru: 0 masalah.
    *(Frame konsep ini sudah tidak ada di file sejak 22 Okt, lihat catatan di bawah.)*
  - **Ahmad pilih B (21 Okt), sudah diterapkan ke 4·5–4·8** (frame ID tetap). 4·5 kartu email + panel hijau "N to-dos
    found"; 4·6/4·7 to-do dicentang di dalam kartu email asalnya; 4·8 empty state tetap.
  - **Chip "All" ditambah (Ahmad):** All, Today, Yesterday, 7 days, 30 days. Lima chip Small hug + gap 6 = 359 px, muat
    tanpa geser. All = semua email sekolah yang dibaca di sync ini; **di sync pertama All sama dengan 30 days** (Sprout
    baca 30 hari), beda baru muncul di sync berikutnya. **Diputuskan (Ahmad, 21 Okt): dua-duanya tetap.** Default sync
    pertama tetap 7 days. Aturan 1 di note sudah diubah.
    Audit 795 node: 0 masalah.
  - **Digabung (Ahmad, 21 Okt): section 3 + 4 sekarang SATU alur** di section `13997:20086` "3 · School emails to To-dos
    (Gmail)"; section 4 dihapus. Baris: **A Connect** (A·1 slot, A·2 why connect, A·3 Google, A·4 Not now),
    **B Read and review** (B·1 reading, B·2 recap, B·3 7 days, B·4 30 days, B·5 nothing today, B·6 back in brief) +
    filter rules, **C Other states** (C·1 nothing found, C·2 stopped syncing), **D Manage Gmail** (D·1–D·4). Frame ID tetap,
    jadi ID di atas masih berlaku; nomor 4·x lama = B·x (4·3 = A·3). Duplikat 4·1/4·2 dihapus (pakai 3A·1/3A·2 asli,
    copy diubah ke to-do saja + contoh to-do + ikon clay checkbox). 3A·3, 3A·4, 3B·1, 3B·2, 3B·3 dipindah ke baris
    **"Replaced on 21 Oct (do not build)"** (tidak dihapus), konsep A/B/C di bawahnya. D·3 copy "to-dos and events" →
    "to-dos"; D·1 baris pakai alamat pengirim. Note onboarding (`14029:25640`, `14029:25725`) ikut diperbarui.
  - **Belum didesain:** di onboarding, sync jalan di belakang saat isi profil; kapan review (B·2–B·3) muncul setelah
    onboarding belum ada.
  Catatan awal (sebelum dibangun) [08:56–09:49]:
  - Isi: daftar task hasil scan, semua tercentang, uncheck yang tidak mau, tombol "Add N to-dos". Ringkasan tidak
    ditampilkan terpisah (masuk ke detail task). [09:49–10:17]
  - Per baris: judul + tanggal + alamat pengirim / subjek email (usul Mohit, supaya spouse tahu task ini dari email
    mana). [40:07–40:47]
  - Sesudah Add → kembali ke Daily Brief (Mohit menemukan bug ini). [16:53–17:02]
  - **Bentrok dengan desain sekarang:** 3A·3 → 3A·4 → 3B·1 membuat item langsung masuk brief (skeleton, toast "Found 6
    things"). Review page menyisip di antara 3A·4 dan 3B·1. Copy toast dan note 3A·4 perlu diubah.
  - Juga di onboarding? Sync berjalan di belakang saat isi profil (`14029:25641`). Kapan review muncul di sana?
  - Ideasi: sync harian v1 = buka app pertama tiap hari. Review page muncul tiap hari atau hanya kalau ada yang baru?
- [x] **T4 Invite parents di Settings.** **Dibangun (Claude, 22 Okt), opsi C; belum dicek Ahmad/Tony.** Di section
  "Invite Parents · End of the Daily Brief" `13644:200138`, di kanan 3 frame lama (tidak diubah). Dasar: Settings terbaru
  (prod + baris Gmail, D·2), tidak ada halaman baru.
  - `14287:22708` Settings · Invite parents: Button Primary Large full width "Invite parents" + ikon UserPlus, di antara
    nama dan kartu Profile; di bawahnya "Send your link to parents at your kids' schools."
  - `14287:22800` Tap → share sheet yang sama dengan kartu akhir brief / popup day-7 ("You're Invited to Sprout").
  - `14287:22950` Sesudah 1 parent join: baris jadi "1 parent joined from your link" (tanpa janji reward Assist, belum
    disetujui Tony). Opsi A = sama tanpa baris di bawah tombol.
  - *22 Okt (Ahmad: kasih contoh reward kalau invite):* **Rewards plan (draft for Tony)** di section yang sama, di kanan
    (`14292:23028` note + 4 layar). Inti: **1 Class goal** (bersama: ±2/3 parent kelas, 8 dari 12 → seluruh kelas dapat
    sesuatu yang baru, ide pertama album foto kelas), **2 badge "Class connector" / "Founding parent"** (pribadi, gratis),
    **3 donasi $1 ke PTA per join, maks $100/sekolah/tahun** (tes, butuh budget Tony). Diparkir: Assist early access, undian
    bulanan, merch. Join = parent baru dari link + gabung kelas + nomor terverifikasi; spouse tidak dihitung.
    - `14292:23031` Settings dengan class goal (4 of 8, 4 to go) + badge di bawah nama.
    - `14292:23145` Popup day-7 dengan progress class goal.
    - `14292:23466` Class goal reached (sekali, untuk semua parent di kelas): "Miss Taylor's class did it", See the album.
    - `14292:23795` Varian donasi PTA (label "Test idea · needs Tony").
    - **Tanya Tony:** budget hat + T-shirt? Batas per parent per tahun? Budget donasi PTA ya/tidak?
    - *22 Okt (Ahmad: contoh album) → dibatalkan:* album foto kelas dihapus. Alasan: Memories sudah dihapus, jadi tidak
      ada sumber foto. Frame album + foto dihapus.
    - **Reward diganti (Ahmad, 22 Okt): Sprout hat + T-shirt gratis untuk setiap 10 parent yang join dari link.**
      `14292:23031` Settings: kartu "Your invite reward", 1 of 10, 9 to go, "Every 10 parents gets you another set".
      `14292:23145` popup day-7: "Invite 10 parents … free Sprout hat and T-shirt" + progress 1 of 10.
      `14292:23466` "Your Sprout gear is on us" → Choose size and address. `14305:23418` **Claim**: hat (one size),
      T-shirt XS–XXL, alamat kirim AS, "Free shipping". Ikon topi/kaos = placeholder sampai ada mockup merch asli.
      Badge Class connector dan tes donasi PTA tetap. Plan note diperbarui (butuh vendor merch, biaya per set, batas per
      parent per tahun, AS dulu).
  Rencana awal: Clone Settings prod (`17 - Profile` `1:15766`) + SATU tombol panjang dominan
  di atas kartu Profile, label "Invite parents" → share sheet yang sama dengan invite loop (`13639:200105`). Tidak
  ada halaman baru. Kartu akhir brief (`13644:200138`) dan popup day-7 (`14104:207697`) tetap. [30:31–32:28]
  Bisa ditaruh di section invite loop atau di sebelah 3C·2 (Settings + Gmail row) supaya Settings tidak punya dua versi.
- [x] **T5 Urutan carousel onboarding (untuk versi berikutnya).** **Urutan dipindah Ahmad; dirapikan Claude 22 Okt.**
  Sekarang 6 slide: 1 Your school's parent community (judul baru, sub "Join your kids' schools and meet the parents in
  them.") → 2 Class details → 3 Parents → 4 Daily Brief → 5 School emails → 6 Remind each other (Get Started).
  Yang diperbaiki: dot 7 → 6 dan dot aktif sesuai posisi; Get Started pindah dari class details ke slide 6 (class
  details dapat panah); link prototype berurutan 1→2→…→6→Verify phone (dulu slide 1 tanpa link, Get Started tanpa
  link); nama frame "2 - Onboarding 1 · School community" … "6 · Remind each other"; label "22 Oct · 6 slides".
  *22 Okt (Ahmad: samakan dengan A·2):* slide 5 dan Connect Gmail onboarding (`14029:25483`) sekarang to-do saja ("You pick
  which ones to add"), contoh jadi "Send the picture day order form · Due Fri" + ikon clay checkbox. Baris to-do di semua
  strip carousel pakai alamat pengirim (1 baris, terpotong kalau panjang). Ikon clay di A·2 ternyata tersembunyi, sudah diperbaiki. Section `14020:105494`. [32:28–36:15]
  *(Catatan urutan sebelum dirapikan dihapus; urutan final ada di atas.)*
- [x] **T6 Update ke Tony ≥15 menit sebelum standup besok** **Lewat; diganti A8 di MEETING-2026-10-22.**: isi T1–T5 + link node. Aksi Ahmad; isi bisa dari tabel checklist.

## S · Punya Tony / Mohit (track)

**Mohit (besok)**
1. Detail bottom sheet untuk to-do dan event: deskripsi, alamat pengirim, link eksternal buka browser, Mark as done.
2. See original email di dalam app (seperti Calendar).
3. Fix: sesudah Add task kembali ke Daily Brief.
4. Sync: first sync semua, berikutnya sejak sync terakhir; v1 sync di buka-app pertama tiap hari.
5. Day-7 sheet: angka dinamis, atur timing tampil.
6. Entry Invite parents di Settings (setelah desain T4).

**Tony**
- Pakai build email → to-do dengan inbox asli; istri connect Gmail-nya sendiri untuk tes duplikat.
- Kirim email ke kelas pertama hari ini (link mobile web); besok cek siapa yang daftar bareng tim.

## Nanti (BUKAN hari ini)

- Push pagi "4 new to-dos" + ringkasan; sync di server (token Gmail terenkripsi). [07:57–08:38]
- Dedup spouse: tanda "sudah ada di to-do kamu" di halaman review. Tony: "we could worry about that later." [40:47–41:10]
- Event dari email (pajama day → Happening Today + reminder). [19:26–23:47]
- Sprout Assist dirombak: create events, share ke kelas belum ada. [36:19–36:40]
- Gmail connect dipindah dari Sprout Assist ke area to-do (desain 3A sudah begitu; ini pekerjaan Mohit).

## Catatan

- Transkrip menulis "Moe", "Moit", "Maheer", "Ahmed", "Pazan", "cloud", "spot assistant", "Roam": maksudnya Mohit,
  Ahmad, Fauzan, Claude, Sprout Assist, from.
- Invite loop (T1 meeting 19 Okt): Tony sudah lihat di call ini ("Pretty sweet"). Pertanyaan popup vs sheet day-7
  masih terbuka; Tony bilang keduanya: popup dinamis (rate atau share) + Settings + kartu akhir brief.
- "Miss Carzano" (kelas anak Tony) ejaan dari transkrip; 19 Okt tertulis "Miss Cruzona". Belum dicek.

---

## Tambahan 22 Okt · chat Tony (10:15 AM)

Tony: morning push "berapa to-do baru" → tap → suggested tasks untuk dipilih → langsung ke Daily Brief. Ahmad: usul ke
Mohit pakai automasi (n8n) supaya Gmail dibaca tiap pagi; akan dibahas dengan Mohit hari ini.

- [x] **M1 Explorasi UI alur pagi.** **Dibangun (Claude, 22 Okt); belum dicek Ahmad/Tony.** Section baru
  **6 · Morning: new to-dos from email (Tony 22 Oct)** `14270:21838`, di kanan "Exploration - Daily Brief" (tidak ada
  desain lama yang diubah).
  - 6·1 Lock screen 7:00 AM `14270:21839`: komponen Push Notification yang sama dengan Morning Brief; "4 new to-dos for
    you · From your school emails · Picture day order form, Apex race-day sign-up and 2 more."
  - 6·2 New to-dos `14270:21880`: pola B section 3, email terbaru dulu, semua tercentang, tanpa chip tanggal (hanya yang
    baru sejak kemarin). To-do yang sudah ditambah Dana dari inbox-nya tampil tidak tercentang + wajah Dana ("Dana already
    added this"), jawaban gap "already in my to-dos" dari Tony 21 Okt. Add 3 to-dos / Not now.
  - *22 Okt (Ahmad):* 6·2 juga dapat chip "Me" per to-do (pola N1/A, sama dengan B·3), chip membuka picker B·3a. To-do yang sudah ditambah Dana tidak dapat chip.
  - 6·3 Daily Brief `14272:21913`: baris baru pakai State=New, toast "3 to-dos added".
  - 6·4 Buka app tanpa tap push / Not now `14272:22265`: slot atas "4 new to-dos from school emails" + logo Gmail → 6·2.
  - Note "How it works (for Mohit)": push butuh Gmail dibaca di server sebelum app dibuka (sekarang hanya saat app
    dibuka) → job pagi (n8n, ide Ahmad); hitungan = to-do baru minus yang sudah ada di list keluarga; satu push/hari,
    hanya kalau ada.
  - **Tanya Tony:** push Morning Brief (7 Okt) juga jam 7:00. Dua push sekaligus terlalu banyak: gabung, atau hari yang
    ada to-do baru kirim yang ini saja?
- **Catatan:** baris "Replaced on 21 Oct" dan konsep A/B/C di section 3 sudah tidak ada di file (dihapus di luar sesi
  ini; section 3 sekarang 5602 px). Kalau perlu, bisa dipulihkan dari version history Figma.

- [x] **M2 Explorasi Happening today (Tony 10:17 AM: "this one is weak").** **3 konsep dibangun (Claude, 22 Okt); menunggu
  pilihan Ahmad/Tony.** Section **7 · Happening today, redesign concepts** `14278:22097`, di bawah section 6.
  Masalah sekarang: hanya judul + "All day", tanpa anak/kelas, tempat, yang perlu dibawa, link ke to-do; event satu minggu
  muncul berulang tiap hari di Upcoming. Semua konsep: untuk siapa + yang dibawa + "Day 2 of 5" (Upcoming tampil sekali).
  - A · Agenda card (`14278:22098`, `14278:22216`): satu kartu, waktu di kiri, Next di event berikutnya. Paling dekat ke sekarang.
  - B · Up next hero (`14278:22367`, `14278:22478`): yang paling butuh aksi jadi kartu besar + to-do terkait bisa dicentang
    di situ; sisanya "Also today". Rekomendasi.
  - C · By kid (`14278:22605`, `14278:22718`): strip "Whole school" + kartu per anak. Bagus untuk 2+ anak; butuh data kelas
    per event.
  - Ikon clay yang belum ada: pajama/stuffy, crossing guard (dipakai kalender centang + school bus sementara).
  - *22 Okt (Ahmad: tampilkan full Daily Brief):* keenam frame sekarang full Daily Brief, clone prod 2A·2 Family to-do list
    (`13266:241030`, Dev Ready), tinggi penuh. Yang diganti hanya Happening today + Upcoming events; To-do, Invitations,
    Lunch, Birthdays, Messages tetap prod. To-do pertama = to-do yang di-link event (pajamas / order form). Judul section
    pakai pola label prod (emoji + Subhead/2; prod aslinya Inter Bold 14 raw, satu tingkat lebih tebal). ID frame baru:
    A `14282:22327`/`14282:22626`, B `14282:22925`/`14282:23224`, C `14282:23523`/`14282:23822`.
  - *22 Okt (Ahmad: semua opsi tetap, tambah satu layar event dipilih):* **7·D Event selected** `14284:22615` di kanan
    konsep C. Tap event di A/B/C membuka sheet yang sama: Pajama and Stuffy Day, untuk siapa, kapan + di mana, ringkasan,
    "Before school" dengan to-do terkait (centang di sini = centang di To-Do List), See original email, Got it. Pola sama
    dengan 5·5.

---

## Tambahan 22 Okt · call Ahmad + Mohit (flow School Email + Daily Brief)

Sumber: `~/Downloads/School Email and Daily Brief Flow Transcription.vtt` (00:00–08:47). Ahmad walk-through section 3
(connect → reading → recap → review → to-do list) ke Mohit. Mohit: "Just put on the Tony's point."

### Yang terjadi

1. **Layar placeholder "scroll emails / send the picture" statis**, cuma contoh. Mohit tidak perlu bikin apa-apa. [00:21–00:41]
2. **Review to-do belum punya opsi share.** Di build Mohit, to-do bisa di-share ke Myself / Spouse / Both. Belum jelas
   batch (semua to-do sekaligus) atau satu per satu. Ahmad: "I will create an option and also alternative." [01:58–03:53]
3. **Daily Brief tidak punya edit / delete.** Mohit: di sana hanya bisa mark done. [03:00–03:18]
4. **Disconnect Gmail di profile**: dikonfirmasi (sudah dibangun, D·1–D·4 / Settings `1:15766`). [03:55–04:05]
5. **"Hari berikutnya bagaimana?"** Mohit tanya tampilan sesudah sync pertama. Ahmad: Tony minta flow brief harian
   dari email + push, usul automasi (n8n), jam tetap (6:00 / 6:30 / 7:00) atau user pilih sendiri. Mohit: bisa, sudah
   dibahas kemarin. [04:05–06:33]
6. **Mohit: AI mengusulkan dulu, user yang membuat.** Takut AI bikin banyak to-do tidak berguna. Ahmad condong ke
   otomatis ("hit big point for us"). Keputusan dibawa ke Tony. [04:50–06:03]
7. **Mohit minta halaman sesudah tap** ikut di flow ("if I click it here, then how it shows"). [06:44–06:50]
8. **Satu email = to-do + event** (Apex Fun Run) membingungkan Mohit. Ahmad: event dari email = next step, belum
   dikerjakan sekarang. [07:04–08:15]
9. **"See original email" dihapus untuk v1.** Ahmad: "For now, we can just remove this link." [08:20–08:30]

### A · Ahmad

- [x] **K1 Tap ke detail tersambung di flow** **Selesai lewat N3 (22 Okt): B·6 → B·7 tersambung.** (permintaan Mohit). Detail sheet sudah ada di section 5 (5·4 `14252:22456`);
  pastikan Mohit bisa lihat jalur baris to-do di B·6 / Daily Brief → detail. [06:44–06:50]
- [x] **K2 v1 tanpa "See original email".** **Selesai (Ahmad, 22 Okt).** Anotasi di 5·4 dan 5·5: "v1: hidden, later: in-app original". Jangan hapus
  5·6 `14253:22638`; Tony (21 Okt, hal. 11) masih mau versi di dalam app. [08:20–08:30]
- [x] **K3 Share per to-do: opsi + alternatif.** **Selesai: Ahmad pilih per to-do (N1), sekarang dropdown di B2·2 (Tony 22 Okt).** A = picker kecil Myself / Spouse / Both di tiap baris review.
  B = satu pilihan share untuk semua yang dicentang. Pola: picker Reminder + face slot `DB / Avatar · From Gmail`
  `14157:21880`. Cek dulu: tiap akun connect Gmail sendiri (19 Okt), jadi "Both" bisa bentrok dengan dedup
  "satu to-do, dua wajah". [01:58–03:53]
- [x] **K4 Edit / delete to-do dari Daily Brief.** **Selesai lewat N3: B·7 edit/delete, B·8, B·9.** Tambah ke detail sheet (5·4): Edit, Delete, ganti share. Sheet
  dari 16 Okt dulu "later", sekarang diminta Mohit. [03:00–03:18]
- [x] **K5 Anotasi "satu email = to-do + event"** **Selesai (Ahmad, 22 Okt).** di section 5, supaya Mohit tidak bingung lagi; tandai event = next step. [07:04–08:15]
- [x] **K6 Tunjukkan section 6 `14270:21838` ke Mohit** **Selesai (Ahmad, 22 Okt).** sebagai jawaban "hari berikutnya": push pagi → pilih to-do baru
  → Daily Brief, banner kalau push dilewat. Sudah ikut pola usulan Mohit (review sebelum masuk). [04:05–05:36]

Urutan: K1 + K2 dulu (kecil, membuka blokir Mohit), lalu K3, K4, K5. K6 tinggal kirim link.

**Tanya Tony** (masuk update sebelum standup, T6)
1. Share to-do: batch atau per to-do? (bawa opsi K3)
2. To-do dari email: tetap review dulu (desain sekarang, usul Mohit) atau langsung masuk otomatis (usul Ahmad)?
3. Jam brief: tetap satu jam untuk semua, atau user bisa pilih sendiri? Sekalian tutup pertanyaan terbuka no. 2 di
   atas (push new to-dos vs Morning Brief, sama-sama 7:00).

**Mohit**
- Tidak membangun event dari email dan "See original email" untuk v1.
- Sync server-side pagi (n8n) menunggu jawaban Tony soal jam + otomatis vs review.

---

## Sync Ahmad × Mohit · 22 Okt

Sumber: `~/Downloads/School Email and Daily Brief Flow Transcription.vtt` (00:00–08:47). Ahmad menunjukkan alur section 3
(connect → reading → recap → to-do dengan filter → Daily Brief). Mohit: "Just put on Tony's point."

1. **Contoh di sheet "Why connect" hanya placeholder**, tidak dinamis. Mohit tidak perlu membangunnya. [00:21–00:41]
2. **Filter tanggal dijelaskan** (Today … 30 days) supaya to-do lama tidak ikut masuk. Mohit tidak keberatan. [01:14–01:44]
3. **Tidak ada pilihan bagi ke spouse.** Build Mohit memberi tiap to-do pilihan Myself / Spouse / Both. Daily Brief tidak
   punya tombol edit atau hapus, jadi pilihan ini harus diberikan saat to-do dibuat. Ahmad: "I will create an option and
   also alternative." Mohit belum tahu per to-do atau sekaligus; tanya Tony. [01:58–03:53]
4. **Disconnect Gmail di profil**, sudah ada (D·2–D·4). [03:55–04:05]
5. **Hari berikutnya sesudah connect tampil apa?** Ahmad: Tony minta alur brief pagi + push (section 6), dan usul
   automasi (n8n, jam 6:00 / 6:30 / 7:00 atau parent pilih jamnya). Mohit: bisa dilakukan, tapi to-do sebaiknya diusulkan
   dulu dan parent yang membuat, karena AI bisa menghasilkan banyak to-do yang tidak perlu. Ahmad ingin otomatis. Keputusan:
   buat alurnya, tunjukkan ke Tony. [04:05–06:33]
6. **Halaman detail:** Mohit tanya baris "Same email · Apex Fun Run" di detail to-do. Ahmad: itu event, langkah berikutnya
   (section 5). **Untuk sekarang hapus baris itu**, sisakan detail to-do + See original email. [06:44–08:30]

### A · Ahmad (dari sync ini)
- [x] **N1 Pilihan Myself / Spouse / Both di review to-do** **Dibangun (Claude, 22 Okt); belum dicek Ahmad/Tony.** Baris baru
  **N1** di section 3 tepat di bawah baris B (baris C/D digeser turun 1320 px). Pakai picker prod "Who is this for?" (2B·2).
  - `14313:23626` A1 per to-do: chip wajah + "Me"/"Both" + panah di tiap baris, default Me (pemilik inbox).
  - `14313:23832` A2 picker terbuka: sheet dengan judul to-do + Myself / Spouse / Both + Done.
  - `14313:23995` B1 satu pilihan untuk semua: picker "Add these for" di atas tombol, "Add 6 to-dos for Dana".
  - Jalan tengah (di note): picker B sebagai default + chip A untuk ubah satu to-do. Disembunyikan untuk solo parent.
  - **Diputuskan (Ahmad, 22 Okt): opsi A, per to-do dan bisa diganti.** Sudah dipasang di alur utama baris B:
    B·3 `14228:21508` dan B·4 `14229:21566` dapat chip "Me"/"Both" di tiap to-do (default Me); picker masuk sebagai
    **B·3a** `14314:23899` (B·4–B·6 digeser satu slot ke kanan); B·6 to-do labu = Both (dua wajah), banner spouse
    disembunyikan karena spouse sudah connect. Link prototype: chip race-day di B·3 → B·3a → Done → B·3. Baris N1 tetap
    sebagai referensi dengan label "A picked".
  Rencana awal: (B·3 / B·4 section 3). Opsi utama + alternatif: (a) pilihan
  per to-do di tiap baris, (b) satu pilihan untuk semua yang ditambah di footer. Pakai kontrol Myself / Spouse / Both yang
  sudah ada di Sprout Assist (voice), jangan bikin baru. Kasus: solo parent (pilihan disembunyikan), spouse belum connect
  (Spouse = undang), to-do yang sudah ditambah spouse.
- [x] **N3 Detail to-do v1** **Dibangun (Claude, 22 Okt).** **B·7 To-do detail (v1)** `14318:23939`, kanan B·6: latar brief v1
  (B·6), sheet dari 5·4 tanpa baris event, tambah baris "Who is this for?" (chip Me, bisa diganti → B·3a). Link: to-do
  race-day di B·6 → B·7, Mark as done → B·6.
  - *22 Okt (Ahmad setuju rencana edit):* **to-do bisa diedit dan dihapus.** B·7 dapat tombol pensil (Edit) di header
    dan "Delete to-do" di bawah Mark as done. **B·8 Edit to-do** `14322:24055`: sheet quick-add prod (2B·2) terisi
    (judul, Thu Sep 10, jam, Myself / Spouse / Both), simpan dengan tombol centang di atas seperti prod; ringkasan email dan
    See original email tidak bisa diedit. **B·9 To-do deleted** `14322:24408`: to-do hilang dari list kedua parent + toast
    "To-do deleted. Undo". Aturan: edit parent menang (sync email berikutnya tidak menimpa), hapus ≠ selesai. Link:
    pensil → B·8 → centang → B·7; Delete → B·9. Warna raw bawaan sheet prod (tombol centang biru, centang, elips) diikat
    ke token terdekat; shadow tombol centang masih raw (tidak ada effect style yang cocok).
  Rencana awal: di section 3 baris B: dari 5·4, tanpa baris event "Same email", sisakan ringkasan, link,
  See original email, Mark as done. Link baris di B·6 ke detail ini.
- [x] **N2 Tunjukkan section 6 (alur pagi) ke Mohit/Tony** **Selesai (Ahmad, 22 Okt).** + tanya: otomatis vs diusulkan, jam brief tetap vs dipilih.
- [x] Kirim pertanyaan 6–9 di atas ke Tony. **Selesai (Ahmad, 22 Okt).**

### S · Mohit
- Tunggu jawaban Tony soal otomatis vs diusulkan dan cara bagi ke spouse.
- Placeholder di "Why connect" tidak dibangun dinamis.


- [x] **A·2 Why connect Gmail diperbarui (feedback 22 Okt).** `13998:20139`: modal mengambang → **bottom sheet** lebar penuh
  (radius hanya di atas, ruang home indicator). Tombol "Continue with Google" sekarang pakai logo G asli di lingkaran putih:
  komponen baru `Logo / Google · On dark` `14335:1507` (G di atas tombol hijau kalau tanpa lingkaran kontrasnya kurang).
  Belum: tombol yang sama di Connect Gmail onboarding `14029:25483`.
