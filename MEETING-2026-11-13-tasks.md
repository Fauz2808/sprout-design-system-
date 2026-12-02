# Meeting 2026-11-13: SSC Kids demo review, invite badge, App Store screenshots, header cuaca range

Hadir: Tony, Mohit, Syed. **Ahmad tidak ikut** (Mohit: sedang di jalan). Tony bilang dia mengirim pesan langsung ke
Ahmad dua kali selama meeting ("I need to have him update some", lalu screenshot invite + "you need to fix this").
**Cek DM Tony dulu**, isinya bisa menambah atau mengubah daftar di bawah.
Sumber: `~/Downloads/Sports Registration and Sprout Updates Transcription.vtt` (00:01:25–00:28:43).

Lanjutan dari `MEETING-2026-11-12-tasks.md` (demo SSC Kids A11–A23, header approved A21, tab bar A29–A31).

## Prioritas hari ini (Ahmad)

Urutan: yang memblok Mohit/Syed dulu, lalu yang Tony minta langsung, lalu yang menunggu Tony.

| # | Task | Kenapa urutan ini | Selesai kalau |
|---|---|---|---|
| 1 | **A1** Baca DM Tony dari meeting | Tony kirim 2 pesan saat Ahmad absen; bisa mengubah A2–A4 | Isi DM dicatat di file ini |
| 2 | **A2** Screenshot App Store yang tidak terpotong ke Mohit | **Memblok Mohit.** Dia sudah menagih kemarin, belum dapat | Set terkirim, Mohit konfirmasi upload |
| 3 | **A3** Cuaca di header = rentang suhu | Syed implement **besok**; harus benar sebelum handoff | `DB / Day Greeting` menampilkan "57–74°", handoff ke Syed terkirim |
| 4 | **A4** Kartu invite: foto profil + badge, bukan badge sendirian | Tony minta langsung, screenshot sudah dikirim | Desain dicek vs build, versi benar dikirim ke Syed/Mohit |
| 5 | **A5** Update ke Tony | ≥15 menit sebelum standup | Draf di bawah terkirim |
| 6 | **A6** Demo SSC Kids disesuaikan dengan form asli LeagueLab | **Menunggu screenshot Tony** | Field demo = field form SSC Kids |
| — | **A7** Tab bar | Keputusan Tony "besok" (= hari ini), tidak dibahas di meeting | Tanya Tony di A5 |

## Yang terjadi

1. **Tony demo SSC Kids flow ke Mohit** [00:05:27–00:11:42]: Daily Brief banner (classmates, tanggal tutup, CTA) → Sprout
   Assist → kartu liga → hot keys shirt size, emergency contact (Dana), medical notes, waiver ("It's your call, so I
   won't accept it for you"), team request, akun (pakai email di file / "I already have an account"), approve harga →
   registered. Mohit: "removed the manual doing… just selecting the options… more user friendly." Tony: beda dengan Muse
   yang menanyakan semuanya; di sini liga terdekat, umur anak, teman sekelas sudah diketahui.
   - **Pembayaran:** Stripe punya fitur payments untuk agent. Kartu tersimpan → langsung; belum ada → user
     menghubungkan agent dulu.
   - **Pendaftaran kedua:** semua data tersimpan di database kita. Daftar lagi = "ini datanya, ada yang berubah?" → akun
     sudah ada → bayar. "Three clicks after the first time." (Layar ini belum ada di demo. Tidak diminta hari ini.)
   - Sports dipilih duluan karena paling lurus kalau API dapat. **Summer camp dan birthday = yang sulit**, nanti.
2. **Form SSC Kids asli (LeagueLab)** [00:11:42–00:15:00]: Tony buka form pendaftarannya. Langkah: **parent profile →
   child profile → details → agreements → payment → confirmation**. Yang belum kita punya: **tanggal lahir parent**,
   **alamat**. Gender kemungkinan sudah tahu. Ada opt-in "email me about upcoming activities and promotions". Tony akan
   jalani sampai habis, **screenshot/rekam semuanya**, lalu (mungkin) menyesuaikan demo untuk Mark sebelum dikirim.
3. **Mohit update** [00:15:00–00:16:04]: to-do otomatis read saat app dibuka = **selesai** (Tony cek di build baru).
   Reward history module = **100% selesai** (side menu → riwayat → status, semua dinamis).
4. **Push pagi tidak masuk lagi** [00:16:04–00:16:36]: Mohit debug di server, "by tomorrow". Tony di akhir: **"big
   thing is let's make sure that notification for the morning is working."**
5. **Kartu invite / badge** [00:16:39–00:18:03]: Tony tidak suka "You have the Sprout badge. Every five parents gets you
   another…". Badge sendirian tidak bermakna. **Harus foto profil orangnya dengan badge di posisinya.** Tony juga ragu
   badge ini sama dengan desain awal ("hard to see what that thing actually is… I don't know why it looks
   different"). Dia cari desain lama. Mohit: Ahmad sudah kirim logo baru hari ini.
6. **App Store screenshot terpotong** [00:18:03–00:20:04]: Tony: "We need to get the photos for the App Store that
   aren't cut off." Mohit: sudah minta Ahmad, Ahmad bilang akan kirim setelah kerjaan lain, **belum diterima**. Mohit
   upload begitu dapat. Tony lalu mengingatkan Ahmad lewat DM.
7. **Generator logo sekolah** [00:20:04–00:21:06]: satu prompt tidak cukup. Mohit ubah jadi 2 langkah: (1) baca/temukan
   logo, (2) prompt kedua memakai logo itu. Demo besok.
8. **Mark (SSC Kids)** [00:21:21–00:22:55]: Tony ketemu di pickleball, dialog sudah jalan. Dia janji kirim demo
   "imagine" registrasi, mungkin hari ini, atau setelah lihat flow mereka supaya lebih spesifik. LeagueLab punya **API
   private key**; itu satu-satunya yang dibutuhkan untuk mulai membangun sungguhan.
9. **Email undangan Sprout** [00:22:55]: Tony kirim email ke semua orang hari ini untuk join Sprout.
10. **Verifikasi Google (Gmail)** [00:22:55–00:25:10]: masih menunggu. Langkah berikut = sertifikasi pihak ketiga
    (CASA). Pilihan: test lab Google ~$100–150 masuk billing kita, atau vendor pihak ketiga $250–3.000. Lalu Google
    review. Total **1–1,5 bulan**.
11. **Summer camp di build** [00:25:32–00:26:58]: desain summer camp Syed sudah di app lewat hamburger menu Daily Brief,
    tapi build Tony belum punya menunya. Mohit kirim build besok. Setelah itu Mohit mulai bagian agent summer camp.
12. **Header Daily Brief baru** [00:26:58–00:28:07]: Tony ke Syed: Ahmad buat desain baru, "would be nice to implement
    that tomorrow". "Morning, Tony" + cuaca, satu baris. **Satu yang salah: cuaca harus rentang suhu.** "This says 98.
    It should say something like 57 to 74, like we already have."

## A · Ahmad

- [ ] **A1 Baca DM Tony** dari jam meeting. Catat di sini apa pun yang belum ada di A2–A4.
- [x] **A2 Header + search art App Store dibangun ulang (Claude, 13 Nov).** Yang Tony maksud = **art header/search**
  (bukan screenshot): kartu search "parent in your class, in on" + headline di bawah tombol back/share. Penyebab: yang live
  = **A / Universal 16:9** lama (`13606:11108`, layar Sep), dipakai di dua slot dan dipotong Apple. Crop terukur dari
  screenshot Tony (5244×2950): header iPhone = x 1030–4210, y 0–1876; kartu search = x 1500–3750, y 390–1890.
  - Baru: **Green fan V.11**, layar V.11 (Class, Daily Brief, Discover) + headline slide 1 "Your school’s parent
    community." Header tanpa kata; search membawa headline di 3:2 sendiri; universal: semua kata di dalam dua crop.
  - Figma: di bawah section `13604:9782`: Header `16053:23621`, Search `16053:23622`, Universal `16053:23623` (+ guide
    crop kuning/biru), Play feature graphic `16053:23624`. Versi lama tidak diubah.
  - Source `08 …/App Store/store-header-green-fan-v11.html` (bagian atas = simulasi di iPhone Tony), export
    `node "08 - Generated Screens/App Store/tools/export-green-fan-v11.mjs"` → `exports/v11/store-header-green-fan/`
    + `Sprout Store Header Green Fan V.11.zip` (header, search, universal).
  - Ke Mohit: upload Header dan Search **terpisah**, jangan centang "use header asset in search results".
  - **Ronde 2 (Ahmad, 13 Nov sore): B Cream, semua di dalam safe area Apple.** Upload search 3840x2560 ditolak karena
    dimasukkan ke tab Header (Header cuma terima 3840x1646 atau 5244x2950; search punya tab Search Results sendiri).
    Safe area resmi (Apple Creative assets specifications): Header 1646x661 @(1097,493), Search 2168x1030 @(836,765),
    Universal 1402x962 @(1921,660). Kipas + headline sekarang muat di dalam kotak itu (dicek skrip). Latar = cream
    V.11 slide 1 (6 pilihan latar: `?all`). Figma (editable, capture HTML) di bawah section `13604:9782`: Header
    `16062:23623`, Search `16062:23645`, Universal `16062:23680`, Play `16062:23715`, guide pink terkunci. Green v1
    `16053:*` tetap, diberi label superseded. Export: `exports/v11/store-header-cream/` + `Sprout Store Header cream V.11.zip`.
- [x] **A2 (lama) App Store screenshot tidak terpotong → Mohit.** Diganti A2 di atas: header + search cream terkirim, Mohit sedang menyesuaikan upload (13 Nov).
  - Cek dulu pesan Mohit kemarin: set mana (iPhone/iPad/Google Play) dan apa yang terpotong (ponsel, teks, header).
    File ini dan catatan 10–12 Nov tidak mencatat detailnya.
  - Sumber: set V.11 (`export-store-assets.mjs`, 10 Nov). Export ulang dari sana, jangan crop manual. Cek di ukuran
    asli tiap store (iPhone 6.9", iPad 13", Play) bahwa tidak ada yang keluar frame.
  - Kirim zip + daftar file per store. Kalau app icon clover 12 Nov sudah final, pastikan screenshot tidak memakai icon
    lama (lihat catatan A4 12 Nov).
- [ ] **A3 Header: cuaca = rentang suhu.**
  - Komponen `DB / Day Greeting (approved 12 Nov)` `15897:56985` (sekarang di Components page, section
    `15904:175436`): pil "98° Sunny" → **"57–74° · Sunny"** (rendah–tinggi, seperti Daily Brief prod). Cek pil masih
    muat satu baris di 375 dengan "Morning, Tony" untuk angka 3 digit ("78–102°").
  - Ikut berubah otomatis di MT·1, D·01, D·14 (instance). HTML demo (`ssc-kids-signup-demo/index.html`) +
    `build_prototype.py` → redeploy `sprout-ssc-kids-prototype` supaya link yang Tony pegang sama.
  - Status pill di Exploration Page: header = **Tony-approved, siap dev** setelah perbaikan ini.
  - Handoff ke Syed (draf di bawah). Hanya header. Banner SSC Kids **bukan** handoff (butuh API).
- [ ] **A4 Kartu invite: foto + badge.**
  - Bandingkan screenshot Tony (build) dengan desain kita: invite loop section `13644:200138`, unlocked dialog "face +
    badge pop" (22 Oct), inviter reward v2 `15148:36942`, badge clover dari directory `14403:199290`.
  - Kalau desain kita sudah foto + badge dan build menyimpang: kirim node yang benar ke Syed, bukan desain baru.
  - Kalau desain kita yang menampilkan badge sendirian: ganti dengan avatar user + badge clover di pojok avatar (posisi
    yang sama dengan directory), baris "Every 5 parents gets you another…" tetap sebagai teks pendukung. Tambah saja,
    jangan rombak kartunya ([[feedback-scope-add-not-revamp]]).
  - Jawab keraguan Tony: badge di build = file yang sama dengan desain awal atau tidak. Taruh dua-duanya berdampingan.
- [ ] **A5 Update ke Tony ≥15 menit sebelum standup** (draf di bawah).
- [ ] **A6 (menunggu Tony) Demo SSC Kids = form asli.** Begitu screenshot LeagueLab datang:
  - Petakan tiap field form (parent profile, child profile, details, agreements, payment) ke yang sudah Sprout tahu vs
    yang harus ditanya. Yang sudah jelas belum kita punya: tanggal lahir parent, alamat.
  - Tambah hot key hanya untuk field yang memang ditanya SSC Kids. Opt-in promosi: default mati, jangan diisi agent.
  - Update Figma demo (section `15866:54549`) + HTML, rantai klik dicek ulang.
- [ ] **A7 Tab bar**: tanyakan keputusan docked vs split ke Tony di A5 (tertunda sejak 12 Nov). Ahmad: dipastikan di meeting hari ini.

### A5 · Draf update ke Tony

> Updates:
> 1. App Store screenshots, uncut, sent to Mohit today.
> 2. Daily Brief header now shows the range ("57–74° · Sunny") instead of one number. Sent to Syed to build:
>    https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15897-56985
> 3. Invite card: profile photo with the badge on it. [link after A4] Old badge design next to the one in the build, so
>    you can see if it changed.
> 4. When you have the SSC Kids form screenshots, send them over. I'll match the demo to their exact fields (parent
>    birth date and address are the two we don't have yet).
> 5. Tab bar: docked or split? https://sprout-assist-tab.vercel.app/docked-vs-split.html

## Handoff hari ini

| # | Ke | Apa | Figma | Catatan |
|---|---|---|---|---|
| H1 | Mohit | App Store screenshot tidak terpotong | zip baru dari A2 | Memblok upload |
| H2 | Syed | Header "Morning, Tony" + pil cuaca rentang | `15897:56985` | Tony minta dibangun besok. Hanya header |
| H3 | Syed | Kartu invite foto + badge | dari A4 | Kirim setelah A4 |

**Ke Mohit (H1):**

> Mohit, new App Store header + search art (cream, current screens): Sprout Store Header cream V.11.zip.
> Header tab: header-21x9-3840x1646.png. Search Results tab: search-3x2-3840x2560.png (that's the tab it goes in;
> the Header tab rejects 3840x2560). Please leave "Use header asset in search results" unticked. Everything sits inside
> Apple's safe area, so nothing gets cut on any device. Figma:
> https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=16062-23645

**Ke Syed (H2):**

> Syed, the new Daily Brief header Tony wants built tomorrow:
> https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15897-56985
> "Morning, {first name}" on the left, weather pill on the right: today's low–high and the condition ("57–74° · Sunny"),
> same numbers the current weather card uses. One line, it replaces the old greeting and weather card. The SSC Kids
> banner below it is not part of this.

## S · Punya Tony / Mohit / Syed (track)

- [ ] **Mohit** · Push pagi tidak masuk untuk Tony: debug server, besok. Tony: prioritas utama.
- [ ] **Mohit** · Generator logo 2 langkah (temukan logo → generate pakai logo), demo besok.
- [ ] **Mohit** · Build baru dengan menu summer camp (hamburger Daily Brief), besok. Lalu agent summer camp.
- [ ] **Mohit** · Upload App Store screenshot setelah H1.
- [ ] **Mohit** · Verifikasi Google: tunggu jawaban soal test lab Google vs vendor CASA ($100–150 vs $250–3.000).
- [ ] **Syed** · Implement header baru (H2) besok.
- [ ] **Tony** · Jalani form SSC Kids, screenshot/rekam, kirim ke Ahmad (→ A6).
- [ ] **Tony** · Kirim demo/Loom ke Mark, minta API private key LeagueLab.
- [ ] **Tony** · Email ke semua orang untuk join Sprout (hari ini).
- [ ] **Tony** · Cek read-on-open di build baru.
- [ ] **Tony** · Cari desain badge lama.

## Catatan

- Selesai menurut Mohit: to-do otomatis read saat app dibuka; reward history 100%.
- Ide yang muncul tapi **bukan task hari ini**: pendaftaran kedua "3 klik" (data tersimpan, konfirmasi perubahan),
  koneksi Stripe agent payments kalau belum ada kartu. Simpan untuk flow sports v3 setelah API.
- Summer camp + birthday agent = paling sulit menurut Tony; sports dulu.

## Tony via Ahmad (13 Nov sore): "SK" → logo asli SSC Kids

- [x] **A8 Logo SSC Kids asli di semua tempat "SK" (Claude, 13 Nov).** Logo = badge bulat "Austin SSC Kids Youth Sports
  Leagues" (yang sama dengan `club-ssc.webp` di website, 234 px; LeagueLab cuma punya versi wordmark memanjang).
  - **HTML:** banner Daily Brief (18 pt) + kartu liga di Assist (40 pt), `assets/ssc-logo.webp`. Backup
    `index-v9-before-ssc-logo.html`. Live dan dicek: https://sprout-ssc-kids-prototype.vercel.app dan
    https://sprout-ssc-kids-demo.vercel.app (0 "SK" tersisa).
  - **Figma:** komponen baru **`League logo / SSC Kids`** `16068:174998` (Components page, section `15904:175436`).
    20 avatar "SK" (instance `DB / Initials Avatar`) di-swap: master banner `15897:56979`/`56983` (semua banner ikut),
    kartu K12 v2, P·1b, M·1, demo D·02/D·14. Override fill putih lama di 8 instance banner dibersihkan supaya logo
    kelihatan. Re-scan: 0 teks "SK" di semua halaman (Archive dikecualikan).

## Tony via Ahmad (13 Nov malam): form SSC Kids asli → isi otomatis, waiver bisa dibaca

Tony kirim screenshot form LeagueLab (Parent Profile → Child Profile → pilih Individual/Small Group → Details →
Agreements → Payment → Confirmation). Arahan: yang Sprout sudah tahu **diisi otomatis, parent cuma review**
(alamat, nama, tanggal lahir, email, nama + tanggal lahir anak, HP parent, volunteer = No, sekolah, emergency contact
nama/hubungan/HP, "main soccer tahun ini" = No kalau belum pernah daftar liga lewat Sprout). **Pertanyaan opsional
tidak usah diisi.** Waiver harus bisa dibaca (link atau PDF di dalam chat, scroll, lalu setuju).

- [x] **A9 Alur pendaftaran baru (Claude, 13 Nov), HTML + Figma.**
  - Review: kartu "Jake's registration · 7 of 12 ready" dengan baris dari profil Sprout (Parent, Home address, Player,
    School, Emergency contact, Volunteer coach No, Played soccer this year No) → "Looks right" / "Change something".
  - Lalu hanya field WAJIB yang Sprout tidak tahu: shirt size, practice night (pilihan 1, yang lain otomatis jadi
    pilihan 2), team type (co-ed / boys-only), ASL interpreter. Medical notes dibuang (tidak ada di form SSC).
  - Waiver: kartu PDF "SSC Kids waiver · 2 pages" di dalam chat → layar PDF penuh, scroll, "I agree". "I agree"
    langsung juga boleh. Isi waiver = **teks contoh, berlabel "Demo copy"** (waiver asli ada di balik login, langkah
    Agreements; minta Tony screenshot langkah 4 untuk teks aslinya).
  - Data dummy, bukan data asli Tony (alamat di screenshot Tony tidak dipakai): 4418 Elm Ridge Dr, (512) 555-0142,
    Lincoln Elementary, Dana (512) 555-0187.
  - **HTML** live (dicek jalan sampai "Anytime"): https://sprout-ssc-kids-prototype.vercel.app dan
    https://sprout-ssc-kids-demo.vercel.app. Backup `index-v10-before-prefill.html`.
  - **Figma** demo section `15866:54549`: flow sekarang D·01–D·17. Baru: D·03 review `16076:2`, D·04 shirt
    `16075:58772`, D·05 practice `16075:59233`, D·06 team type `16075:59655`, D·07 ASL `16075:60077`, D·08 waiver
    `16075:60499` (+ baris PDF), D·09 waiver terbuka `16076:867` (halaman bisa di-scroll di prototype). D·10–D·12
    (team request) chat history diperbarui. D·03–D·06 lama dipindah ke baris "Replaced 13 Nov" di bawah, tidak
    di-link. Rantai klik D·01→D·17 dicek. Link player sama:
    https://www.figma.com/proto/EhpRiGZ5eJnBb132X9zewg/Sprout-Design--Prod-?node-id=15866-59799&starting-point-node-id=15866%3A59799&scaling=scale-down&content-scaling=fixed&hide-ui=1
  - Keputusan terbuka untuk Tony: (1) team request itu opsional di form SSC; tetap dipertahankan karena Tony
    menyorotnya di call 13 Nov. (2) Individual vs Small Group Member: demo pakai Individual tanpa bertanya.
- [x] **A10 Ronde 2 (Ahmad, 13 Nov malam), HTML + Figma.**
  - Pertanyaan opsional diisi otomatis bila perlu: tanggal lahir parent (Sep 18, 1986), "Optional: no coach request,
    no discount code, SSC Kids promo emails off". Team request tetap (gampang dihapus). Waiver tetap "Demo copy".
  - **Registration type** jadi pertanyaan (Individual / Small group member, harga sama), setelah "Looks right".
  - **Alamat asli Tony** dari screenshot (Ahmad minta): 10212 Banks Court, Austin, TX 78739. HP + email tetap dummy.
  - Total 13 field: 7 dari profil + registration type, shirt, practice night, team type, ASL, waiver.
  - Figma: flow D·01–D·18. Baru D·04 Registration type `16081:935`; D·03 review 6 baris (volunteer · played ·
    optional digabung supaya kartu muat satu layar). D·16/D·17 pesan akhir disamakan dengan HTML. Kedua link
    Vercel dideploy ulang dan dicek berisi konten baru.
- [x] **A11 Placeholder "S" di kartu bayar → foto Jake (Ahmad, 13 Nov).** "S" = `DB / Initials Avatar` bernama
  "Child" di dalam komponen kartu bayar, sisa nama anak lama. Sekarang foto Jake (crop kepala anak dari banner soccer,
  `assets/jake.webp`). Figma: komponen baru **`Kid avatar / Jake`** `16087:1718` (Components page, sebelah logo SSC),
  di-swap di D·15/D·16/D·17. HTML: kartu Approve payment. Kedua link Vercel dideploy ulang dan dicek.

## Tony via Ahmad (13 Nov): referensi pendaftaran asli lewat Muse

- [x] **A12 8 screenshot Muse di-stitch jadi satu scroll, masuk Figma (Claude, 13 Nov).** Tony daftarkan Cooper ke
  SSC Kids Southwest Spring 2027 lewat Muse: Muse minta field satu per satu dalam daftar, Tony jawab sekaligus; secure
  credentials card untuk akun LeagueApps; $25 volunteer buyout tidak masuk keranjang ($149.65), fee 3% salah hitung.
  Figma: section **REFERENCE** `16099:59979` tepat di kanan section demo SSC (row ② dilebarkan ke 30903, tinggi 7147),
  gambar `16099:59983` (393 lebar), dipecah 3 bagian `16101:2/3/4` karena Figma membatasi gambar 4096 px (versi satu gambar 10566 px tampil kosong di app Ahmad). File: `08 - Generated Screens/References/muse-ssc-signup-2026-11-13/`
  (stitched PNG + 8 asli + `stitch.py`, sambungan dicek: selisih piksel < 3.1 di 7 sambungan).
- [ ] **3 screenshot secure login** (Secure Store card → sheet "Secure credentials store" → terisi) belum masuk:
  datang sebagai gambar inline, bukan file. Ruang sudah disiapkan di kanan gambar stitched.
