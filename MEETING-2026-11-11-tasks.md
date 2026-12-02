# Meeting 2026-11-11: reward history, sports agent (SSC Kids), Assist tab, onboarding invites

Hadir: Tony, Mohit, Ahmad. (Tony telat, anaknya sakit.)
Sumber: `~/Downloads/Product Updates and Registration Agent Planning Transcription.vtt` (00:00:03–00:51:15).
Bagian 00:00–02:28 = Ahmad + Mohit berdua sebelum Tony masuk.

Lanjutan dari `MEETING-2026-11-09-tasks.md` (A1 sports v2, K10 v3 camps, A3 reward status).

## Prioritas hari ini (Ahmad)

1. **A1 Reward history keluar dari Settings + status jelas view-only.** Mohit kerjakan BESOK, jadi ini yang pertama
   dikirim. Mohit: "You can make this and just send it to me. Tomorrow, I will just complete that."
2. **A2 Sports flow (K12 v2) pakai data asli SSC Kids.** Tony: "tool the design to kind of display that information."
   Ini jalur agent pertama yang nyata.
3. **A3 Sprout Assist lebih menonjol di tab bar** (inspirasi Orbits). Butuh screenshot Tony dulu. 2–3 konsep.
4. **A4 Onboarding: "berapa invite yang kamu mau?"** Eksplorasi saja.
5. **A5 Update ke Tony ≥15 menit sebelum standup.**

## Yang terjadi

1. **Reward status, review Mohit** [00:00:03–00:02:28]:
   - Lingkaran status (Requested / Shipped / Delivered) **kelihatan bisa di-tap**. Mohit: "It looks confusing. It looks
     like I need to click it to change." Status cuma diubah dari admin. Ahmad: akan dibuat jelas bahwa ini cuma tampilan.
   - **Daftar request di Settings makan tempat.** Di HP besar Settings cuma muat ~3 menu, di HP kecil 1–2, karena kartu
     reward sudah besar. Kalau request lebih dari dua, menu lain hilang. Usul Mohit: **satu tombol "history"/"previous"
     yang membuka halaman baru.**
   - Catatan: ini membalik A3 v2 (9 Nov), yang memindahkan daftar request ke kartu Settings dan menghapus halaman
     Invite parents A3·10/A3·11.
2. **Rilis + admin (Mohit)** [00:03:11–00:09:03, 00:45:08–00:45:58]:
   - Bug to-do dobel **sudah diperbaiki** (summary lama ikut terbaca waktu generate to-do).
   - Admin: section total user per minggu, tap untuk detail sign-up. Tony sudah lihat referral jalan ("one completed",
     tap untuk detail).
   - **Build baru sudah submit ke App Store**: invite + sign-up dengan request school + screenshot App Store baru.
     Kemungkinan live besok.
   - Google verification: Mohit kirim video + penjelasan besok.
3. **Logo sekolah generate di admin (Mohit)** [00:09:03–00:16:35]: tombol Generate di sekolah yang baru/di-request.
   Cari logo publik dulu → badge bulat dengan nama sekolah melingkar, warna sama. Kalau tidak ada logo → ikon bulat dari
   teks. Pakai / buang / generate ulang. Lalu gambar kelas juga (regenerate atau browse). **Mohit kirim prompt-nya ke
   Tony; Tony cari prompt lama (OpenAI image, riwayat cuma 30 hari) dan menyetel ulang.**
4. **Summer camp: dari mana datanya?** [00:16:51–00:30:43]:
   - Mohit: data hasil scrape kadang "tidak realistis"; takut mengirim info salah ke parent. Butuh data camp (umur) di
     admin supaya push bisa ditarget per umur anak.
   - **Tony: coba dua jalur** (1) camp disimpan di database + divalidasi di admin, (2) agent cari di web seperti Muse.
     "We won't really know the right path until we try them both."
   - Usul Mohit: **daftar topik proaktif di admin dengan toggle on/off** (summer camp nyala Jan–Feb, lalu dimatikan).
   - Tony: push **musiman** (satu tanggal saat pendaftaran buka; sekali atau berulang sampai parent bilang tidak).
     **Plus ada tempat di Daily Brief** ("register for summer camps / soccer") supaya tidak cuma bergantung ke push.
   - Mohit besok: gambar sekolah/kelas, lalu riset cara agent lain (Muse) **streaming jawaban** (sekarang jawaban
     muncul 2–3 detik setelah selesai).
5. **Sports league = jalur agent pertama** [00:25:14–00:39:04]:
   - Lebih mudah dari camp: satu liga, tidak cari di internet. Butuh **akses API** untuk daftar, bayar, isi form, buat
     akun, dan lihat siapa lagi yang daftar.
   - Dua jalur: **ada API** → kirim langsung; **tidak ada** → simpan data yang dibutuhkan, agent buka situsnya dan daftar
     manual.
   - Liga: **SSC Kids Austin** (Tony share link di channel development-only). Yang punya: **Mark** (bukan Marty seperti
     catatan 9 Nov). Tony minta **Jake** mengenalkan, targetnya ketemu Mark minggu ini, minta private API key.
   - Tony: "this won't make much money, but it's a good use case for the agent." Kalau berhasil, jadi bukti untuk
     pendekatan ke summer camp.
   - Tony: desain Ahmad "a good first start". Suka hot keys (yes / continue / no): "we're building it with the right
     actions. Now it's just a matter of connecting it to reality."
6. **Tony: email scraper + to-do "nailed it"** [00:43:21–00:44:46]: dia dan istrinya pakai tiap hari, tidak baca email
   lagi kecuali buka aslinya dari to-do. "A really good control center for everything school." Verifikasi Google
   targetnya dalam sebulan.
7. **Assist lebih menonjol di tab bar** [00:41:07–00:43:21]: Tony kirim gambar Orbits di development-only. Aksi utama
   agent lebih menonjol, "rounded and kinda up higher". Bukan hal utama app, tapi "one of the most powerful things",
   apalagi nanti ada notifikasi dari Sprout Assist.
8. **Onboarding invite (ide dari Whoop)** [00:46:00–00:49:55]: Whoop menawarkan "gift up to three friends" di
   onboarding. Tony: tanya parent **"how many invites do you want?"**, parent memilih angkanya sendiri = komitmen.
   Invite terasa seperti hak istimewa, bukan didorong. Praktisnya tetap tidak dibatasi ("they can just share the code").
   Sekalian jadi data seberapa semangat mereka mengundang. "As an exploration exercise."
   - Catatan: ini membalik aturan 9 Oct "never in onboarding". Tony yang minta, sebagai eksplorasi.
9. **Email ke kelas berikutnya**: Tony tunggu update app live (invite ada di dalamnya), baru kirim.

## Riset SSC Kids (Claude, 11 Nov, dari web)

Platform = **LeagueLab** (`austinssckids.leaguelab.com`, `ssckids.leaguelab.com`), BUKAN LeagueApps. Di meeting Tony
membaca dokumen API **LeagueApps**. Perlu dicek sebelum Tony bicara ke Mark soal API key: API yang dibutuhkan adalah
milik LeagueLab. (Iframe dobel yang Mohit lihat kemungkinan halaman LeagueLab di dalam situs SSC Kids.)

Data asli dari halaman liga (Fall 2024 Northwest Austin + daftar Spring 2026):

| Hal | Isi asli | Dampak ke K12 v2 |
|---|---|---|
| Program | Lil Tots (2–3 th, clinic), **Lil Shots (3–4 th)**, Recreational per tahun lahir | Mock kita sudah pakai "Little Shots". Ganti ke **Lil Shots** |
| Divisi | U5/U6, U7/U8 $135 · U9/U10, U11/U12 $155, per **tahun lahir** | Kartu liga pilih divisi dari tanggal lahir anak (sudah kita tahu) |
| Jadwal | Game **Sabtu** (9 AM–5:30 PM), latihan 1x/minggu 5:30 PM (Sen/Rab atau Sel/Kam), diumumkan belakangan | Sesuai "I'll watch your email" di P·7 |
| Lokasi | Lakeline Park, BuildSoccer, Northeast Metro Park (+ San Antonio) | Ganti lokasi karangan |
| Musim | Fall: 14 Sep–2 Nov, 8 game, makeup 9/16 Nov. Spring: 28 Feb–16 Mei | Tanggal push musiman |
| Harga | Early bird / regular / late + **3% processing fee** (dari layar Tony) | Approval card: tier + fee sebagai baris sendiri |
| Termasuk | **Team shirt, request teammates**, free picture day, pesta akhir musim | Langkah team request K12 v2 = fitur asli |
| Daftar | "Individual", akun dibuat saat daftar pertama (atau Facebook) | Cocok dengan P·5 akun penyedia |
| Lain | Soccer camp 1 hari (5–11 th) | Jembatan ke summer camp |

Belum terlihat (perlu form asli dari Mark): field form (ukuran baju? waiver? medis?), tanggal tier harga. Halaman yang
Tony tunjukkan di meeting (Sabtu 9 AM–1 PM, umur 2–3 dan 3–4) kemungkinan musim berjalan yang belum terindeks.

## A · Ahmad

- [x] **A1 Reward history: halaman sendiri + status view-only** (Claude, 11 Nov). Baris baru y=7000 di section
  `13644:200138` (header "Row · A1 (11 Nov)"), frame lama A3·4/A3·6/A3·9 tidak diubah. Flow prototype "Invite reward ·
  Settings → Reward history → status (11 Nov, Mohit)". Catatan untuk Mohit di bawah tiap frame. Audit: 0 pelanggaran baru
  (fill lepas cuma di status bar, sama dengan sumbernya).
  - A1·1 Settings `15688:51871`: kartu reward ukurannya tetap; daftar request diganti satu baris **"Reward history ·
    2 sets · Set 2 requested Dec 2"** → A1·2. Kartu 438 → 363 px, menu Profile naik.
  - A1·2 **Reward history** `15688:51969`: "Your sets · newest first", Set 2 Requested → A1·3, Set 1 Delivered → A3·8,
    penjelasan "Every 5 parents…" di bawah.
  - A1·3 Request sent `15688:52067` dan A1·4 Shipped `15688:52105`: lingkaran kosong diganti **progress bar 3 langkah**
    (pola Track package): "Requested Nov 9" (1/3) dan "Arrives by Nov 15" (2/3). A1·4 Track package → A3·7.
  - Belum: kirim node link ke Mohit (`?node-id=15688-51871`, flow di atas). Badge line "You have the Sprout badge" masih di
    kartu; buang kalau Mohit masih butuh ruang.
  - **Approved Ahmad 11 Nov.** Versi lama dipindah ke 🗑️ Archive, section `15697:167657` (x 111911, y 26252): A3·9
    Settings list `15505:54143`, A3·4b `15546:2`, A3·13 `15601:378`, A3·4 circles `15505:54265`, A3·6 circles
    `15507:54351` + catatannya. Link dari frame yang tetap diarahkan ulang: A3·3 claim → A1·3, push shipped A3·5 → A1·4,
    titik profil A3·12 + 3 konsep tab bar A3 → A1·1. 0 link menggantung.
  - Disusun ulang (11 Nov, Ahmad): baris y=3100 = A3·1 → A3·2 → A3·3 → **A1·3** → A3·5 → **A1·4** → A3·7 → A3·8 tanpa
    celah; baris y=4400 "Find it later" = A3·12 → A1·1 → A1·2. Baris A1 y=7000 sudah kosong, section dipendekkan.
  - (Rencana awal di bawah, untuk referensi.)
  - Settings `15505:54143` / `15546:2` / `15601:378`: daftar request diganti **satu baris** ("Your rewards" / "Reward
    history" + jumlah + status terbaru), tap → halaman baru. Kartu reward + menu lain tetap terlihat di HP kecil
    (cek di 375×667).
  - Halaman Reward history: daftar set (terbaru di atas), tiap baris → A3·4 / A3·6 / A3·8. Bisa ambil dari A3·10/A3·11
    yang dihapus 9 Nov, tapi bangun ulang dari Settings prod.
  - Status Requested / Shipped / Delivered di A3·4 `15505:54265` dan A3·6 `15507:54351`: **jangan pakai lingkaran
    seperti radio/checkbox**. Pakai timeline teks (ikon kecil terisi + tanggal, tanpa border lingkaran kosong) atau satu
    chip status. Tidak ada affordance tap.
  - Kirim node link ke Mohit, bukan "ada di Figma".
- [x] **A2 K12 v2 sports pakai data SSC Kids** (Claude, 11 Nov, section `15492:51581` diedit di tempat, 88 teks + kartu).
  - "Little Shots" diganti **SSC Kids** di semua layar, chip, catatan, dan push. Alasannya: Lil Shots asli = umur 3–4,
    sedangkan Jake 6 tahun (lahir Des 2020) → divisi **U7/U8** (divisi per tahun lahir, Fall 2026 = 2019–2020).
  - Kartu liga: "Fall rec · U7/U8 coed", "Sep 12 – Nov 7 · 8 Saturday games", "Practice 1 weeknight · 5:30 PM"
    (hari latihan ditentukan SSC belakangan), Lakeline Park, $135, "Early bird · team shirt included", monogram SK.
  - Approval: Early bird · Fall $135.00 + **Processing fee (3%) $4.05 = $139.05**. Pesan sebelumnya menyebut team
    shirt, picture day, end-of-season party.
  - P·7: "They email his team and his weekday practice night in early September." Login: ssckids.leaguelab.com.
  - Northside tetap liga karangan (U8, $140).
  - Karangan, ganti saat form/harga asli datang: tanggal early bird "Aug 1", jarak 1.8 mi, "4 spots left", field form.
  - [x] **D·1 League details sheet (Claude, 11 Nov, permintaan Ahmad "do A2")** `15699:52380` di K12 v2 baris 2 (x 1126,
    y 1152). Pola sheet pendek camps D·1 `15594:65`, latar P·1. Isi: foto lapangan, "Fall rec · U7/U8 coed · Jake's
    division (born 2020)", 8 game Sabtu Sep 12–Nov 7 + rain dates, latihan 1 weeknight 5:30 (coach pilih), team shirt /
    picture day / party, Lakeline Park, Priya + Aisha + 2 dari kelas Jake, **3 tier harga** (Early bird $135 · now /
    Regular $150 / Late $165), link ssckids.leaguelab.com, "$135 + 3% fee" + Register Jake.
    Link: kartu SSC Kids di P·1 → D·1 → Register Jake → P·2; tap luar → P·1. Catatan di bawah frame.
    Karangan: harga Regular/Late dan tanggal tier.
- **A2 status (11 Nov, Ahmad): PARKIR.** Desain selesai; tinggal angka asli dari Mark (harga Regular/Late, tanggal tier,
  field form). Diisi saat Tony dapat datanya, bukan kerja desain.
- [x] (rencana awal A2, referensi)
  - Nama liga, lokasi, divisi per tahun lahir, Sabtu + latihan weekday, tier harga + 3% fee di approval card,
    "team shirt + picture day + end-of-season party" sebagai isi kartu.
  - Tony: "see what they have here and what information they're displaying because we'll wanna display that in some
    way."
  - Field form tetap tebakan sampai form asli datang.
  - Jangan ubah frame lama tanpa cek: K12 v2 sudah direview Tony 10 Nov. Revisi di tempat (bukan v3) kecuali Ahmad mau.
- [x] **A3 Assist menonjol di tab bar**. Basis: `Navigation Bar (Current)` `13401:102226` (Daily Brief / Events /
  Sprout Assist / Chat / Clubs).
  - [x] **3 konsep dibangun (Claude, 11 Nov)**: section `15691:52058` "A3 · Sprout Assist in the tab bar · 3 concepts",
    di bawah Chip rules (x 65073, y 122400). Daily Brief prod (clone A3·12, titik reward dibuang), cuma tab bar yang
    berubah, judul + konteks di atas tiap panel. Referensi = screenshot App Store Orbits sendiri (iTunes lookup), karena
    gambar Tony belum ada.
    - **A** raised center button `15691:52063`: lingkaran hijau 58 px naik di atas bar, clover Phosphor putih, badge "1",
      label "Sprout Assist" tetap. Paling dekat dengan kata Tony "rounded and kinda up higher". **Rekomendasi Claude.**
    - **B** floating Assist `15691:52300`: 4 tab, tombol bulat melayang kanan bawah + bubble usulan satu baris ("Soccer
      sign-ups are open for Jake"). Paling proaktif, tapi menutupi konten dan satu tab hilang.
    - **C** center pill `15691:52537`: kapsul hijau "Assist" di dalam bar. Paling tenang.
  - [ ] Cocokkan dengan gambar Orbits yang Tony kirim (development-only) begitu didapat.
  - [x] **A+ Clover hero (Claude, 11 Nov, Ahmad: "pakai clover, nanti ada motion")** `15701:52942`, kolom ke-4 section
    A3: tab bar menggembung (cradle 88 pt di belakang bar, fill/border/shadow sama), tombol 64 pt hijau muda
    `#e2e9e3` + ring `#eae6db`, clover bertekstur prod, tanpa label, badge "1". Tap → K12 P·1.
  - [x] **Motion prototype**: `08 - Generated Screens/Home/assist-tab-motion/index.html` (serve `sprout-screens`,
    localhost:4200/Home/assist-tab-motion/). Daily Brief asli dari Figma (2x) + tab bar dikoding. 4 state: idle
    (napas 3,2 dtk), proposal (daun atas mekar + daun bawah goyang 4°, ripple, badge), press (squish 0,9 lalu putar
    90°), working (putar 2,4 dtk di header Assist). Tap clover → sheet Assist → "Checking leagues" → usulan SSC Kids +
    chip. Reduced motion dimatikan loop-nya. Catatan untuk Mohit (RN, aksesibilitas) di halaman.
    Batas: clover dipotong 4 daun dengan mask lurus; tangkai ikut daun kanan bawah supaya tidak putus.
  - [x] **Versi docked + idle yang mengajak tap (Claude, 11 Nov, Ahmad).**
    - Figma **A++** `15704:52703` (kolom ke-5 section A3): tab bar penuh menempel di bawah (86 pt, garis atas + shadow
      ke atas), clover di tonjolan setengah lingkaran 80 pt, **peek bubble** "Soccer sign-ups are open for Jake / Tap
      to see where his class is going" di atas clover (tap → Assist).
    - Prototype: kontrol **Tab bar: Floating / Docked** + **Idle: Wave / Peek / Glow**. Wave = lompat 7 px + daun
      melambai bergiliran tiap 6,5 dtk. Peek = wave + bubble 1 baris (isi usulan Assist, atau "Need a hand today?"),
      4 dtk, maks 3x per sesi, tap bubble = buka Assist. Glow = halo hijau tiap 2,4 dtk + kilau menyapu tiap 6 dtk.
      Diverifikasi di browser: 3 gaya jalan, bubble membuka Assist, 0 error.
    - Rekomendasi Claude: **Docked + Peek** (paling jelas alasan untuk tap: kalimatnya bilang apa yang menunggu).
  - [x] **Dua versi berdampingan (Claude, 11 Nov, Ahmad: "do both option")**: prototype sekarang 2 ponsel hidup
    sejajar (A+ Floating | A++ Docked), gaya idle yang sama jalan bersamaan, masing-masing bisa di-tap sendiri, plus
    tabel perbandingan (kecocokan dengan app sekarang, seberapa menonjol clover, konten, peek bubble, jangkauan jempol)
    dan 4 kartu state di bawahnya. Diverifikasi: tiap ponsel buka/tutup Assist sendiri, ganti gaya idle + reduced
    motion tanpa error. Menunggu pilihan Ahmad.
  - [x] **Idle tiap 2 detik (Claude, 11 Nov, Ahmad)**: wave / glow / kilau sekarang berulang tiap 2 dtk, mulai 1 dtk
    setelah layar tampil. Peek: clover melambai tiap 2 dtk, bubble tetap jarang (gelombang pertama lalu tiap 10 dtk,
    maks 3) supaya tidak menutupi layar terus. Diukur di browser: jarak gelombang 2,000 dtk, kilau 2,000 dtk, 0 error.
  - [x] **A++ jadi bar bertakik (Claude, 11 Nov, Ahmad: clover terlalu tinggi, di Orbits bar tidak menempel ke
    lingkaran).** Kubah 80 pt dibuang. Tepi atas bar sekarang **menukik di bawah clover** dengan celah 6 pt (radius
    38 = tombol 32 + 6, fillet 10), seperti "notched bottom app bar" Material / Orbits. Pusat clover tepat di garis
    bar (tombol y 734, bar 766): setengah di atas, tidak menyentuh apa pun. Figma `15704:52703`: shape baru
    "Tab bar · notched shape" `15705:52780` (fill + garis tepi terikat variabel, shadow ke atas), cradle dihapus,
    peek bubble ikut turun. Prototype: SVG bar dengan rumus yang sama.
  - **A3 APPROVED oleh Ahmad (11 Nov)**: A+ floating, A++ docked bertakik, motion clover (idle tiap 2 dtk: Wave /
    Peek / Glow, proposal bloom, press + putar 90°, working). Belum: pilihan final floating vs docked + gaya idle
    (dibawa ke Tony), finalisasi di Figma, handoff ke Mohit.
  - [x] **Riset tryorbits.com (Claude, 11 Nov, link dari Ahmad)**: `08 - Generated Screens/References/orbits-2026-11-11/`
    (NOTES.md + 7 kartu carousel + hero + 6 screenshot App Store + SVG Bit). Website tidak punya screenshot app asli;
    tab bar cuma ada di set App Store. Temuan utama: **agent = satu wajah di mana-mana** (avatar chat, tombol tab,
    tombol melayang, push). Untuk A: tombol naik sebaiknya pakai **orb Assist** (stipple), bukan clover, supaya sama
    dengan avatar di chat Assist.
  - [x] 2–3 konsep dulu (mis. tombol tengah bulat naik, orb Assist dengan badge notifikasi, pill di atas tab bar),
    tampilkan di Daily Brief prod. Pilih bersama Ahmad/Tony sebelum dibangun.
- [x] **A4 dibangun (Claude, 11 Nov)**: section `15694:52292` (x 67012, y 122400, kanan A3), flow prototype
  "Onboarding · how many invites (Tony 11 Nov, exploration)". Gaya layar onboarding "Connect Gmail" (`14029:25483`).
  - I·1 `15694:52294` "How many invites *do you want?*": foto hat + tote, pilihan **1 / 3 / 5** (a close friend / a few
    parents / hat and tote), tidak ada yang preselect (3 = contoh state terpilih), "Not a limit", tombol "Get my 3
    invites" / "Not now".
  - I·2 `15694:52715` "Your 3 invites *are ready.*": 3 baris Invite 1–3 "Ready to send" + Send (share sheet iOS
    `13639:200105`, beda page jadi tidak bisa dilink), link pribadi joinsprout.co/i/james.
  - I·3 `15694:52828` Settings (A1·1): "2 of your 3 invites left. Need more? Just keep sharing your link."
  - Terbuka untuk Tony: posisi persis di onboarding (setelah profil?), dan apakah angka itu dipakai setelah onboarding.
  - [x] **Halaman review (Claude, 11 Nov, Ahmad: "build this so I can see it")**:
    `08 - Generated Screens/Onboarding/invite-count/index.html` (localhost:4200/Onboarding/invite-count/). Tiga layar
    Figma HD (2x) berjajar dengan judul + konteks per panel, plus ponsel hidup: pilih 1/3/5 → tombol "Get my N
    invites" → daftar N undangan → Send menandai "Sent · today" (toast "Shared. N left" / "All sent"). 5 undangan
    otomatis memadat supaya tidak menabrak tombol. Pertanyaan untuk Tony di samping ponsel. Diverifikasi, 0 error.
  - [x] **Putaran 2 (Claude, 11 Nov, Ahmad: back button + gambar header terlalu kecil dan terpotong)**: halaman sama,
    sekarang 3 ponsel hidup berjajar dengan 3 arah header, back button 44 pt di semua. **A Gift card**: hat + tote utuh
    besar di kartu hijau lembut + tag "Every 5 parents who join = 1 set". **B Big badge**: lingkaran 156 dengan foto
    utuh di piringan putih (tidak terpotong). **C Class faces**: wajah orang tua sekelas yang sudah di Sprout + slot
    kosong sebanyak angka yang dipilih (muncul saat memilih), hadiah sebagai chip kecil; tidak pernah menampilkan
    siapa yang belum. v1 Figma tetap di bawah sebagai pembanding. Dicek: 9 kombinasi (3 header × 1/3/5) tidak
    menabrak tombol (jarak min 23 pt), 0 error.
    - Batas: foto hat + tote cuma 256 px (asli Tony, di Figma juga); untuk A perlu foto ukuran penuh dari Tony.
  - [x] **v2 di Figma dari bagian yang sudah ada (Claude, 11 Nov, Ahmad: "focus to get what our current design has in
    Figma, instead of a whole new design")**: baris kedua section `15694:52292` (y 1400). **I·1b** `15708:52781`:
    lingkaran 110 diganti panel "Cover · hat and tote" dari Invite parents A·2 `15151:37114` (lebar penuh, foto utuh,
    kartu putih + border sama seperti A·2). **I·2b** `15708:52851`: panel yang sama 120 pt + baris link A·2
    (joinsprout.co/i/james · Copy) menggantikan teks link. Back button = back onboarding prod. Flow prototype
    "Onboarding · how many invites v2". Tiga arah header HTML di atas tetap sebagai eksplorasi, bukan yang dipakai.
- [x] **A4 Onboarding "How many invites do you want?"** Eksplorasi.
  - Satu layar di onboarding: pilih 1 / 3 / 5 (atau stepper), parent memilih sendiri. Lalu konfirmasi "Your 3 invites
    are ready" + tempat menemukannya lagi (kartu reward / halaman invite).
  - Hubungkan ke reward hat + tote (5 join) tanpa membatasi: link tetap tidak terbatas.
  - Pertanyaan untuk Tony: di langkah onboarding mana (setelah kelas dipilih?), dan apakah angka itu muncul lagi
    ("2 of 3 invites used").
- [x] **A5 Draft update untuk Tony (Claude, 11 Nov)**, Ahmad kirim ≥15 menit sebelum standup:

  > Updates from today's call and your DMs (v2, end of day 11 Nov). Start here in Figma, it links to everything:
  > https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15725-52802
  > 1. Exploration page is reorganized: 7 rows by feature, a card on every section (what / status / open), and
  >    colors: blue = new for you to decide, rose = revised, amber = waiting, green = ready for dev.
  > 2. Sprout Assist in the tab bar (your Orbits idea): two versions side by side, floating and docked with a notch,
  >    plus clover motion that invites a tap. Which bar, and which idle style (Wave / Peek / Glow)?
  >    https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15691-52058
  > 3. Onboarding "How many invites do you want?" (1 / 3 / 5), built from our Invite parents reward card:
  >    https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15708-52781
  >    Where should it sit in onboarding? On 9 Oct you said not in onboarding yet.
  > 4. Add gymnastics to the calendar by voice, 2 directions (I lean A). Google Calendar needs a new Google
  >    permission, checking with Mohit. https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15694-141532
  > 5. Sports flow uses SSC Kids' real setup now (U7/U8, Saturday games, $135 + 3% fee, details sheet).
  >    Heads up: SSC Kids runs on LeagueLab, not LeagueApps, so Mark's API key is a LeagueLab one. Parked until his
  >    prices and form come in. https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15492-51581
  > 6. Reward history for Mohit is done (Settings stays short, history page, read-only status bar).
  > 7. Read ticks: sent the approved 5 Nov design to Mohit and Syed.
  > 8. App Store search card: the live one is an old upload; our V.11 art fits as is, Mohit just swaps it in.
- [ ] **A5 Update ke Tony ≥15 menit sebelum standup**: link A1 (sudah dikirim ke Mohit), A2, konsep A3, A4. Sebut
  LeagueLab vs LeagueApps.
- [x] **K15 · Kartu Daily Brief "Sign-ups open" (Claude, 11 Nov, Ahmad: next task)**: section `15736:60474` di baris ②
  (kanan A4 places), status NEW. Dibangun dari kartu prod "Your Invitations" (Dev Ready 2A·2 `13266:241030`, dikloning,
  asli tidak disentuh), diletakkan tepat di bawah To-Do List.
  - SU·1 `15736:60475` Agustus: foto lapangan, "Fall soccer for Jake", "SSC Kids · early bird until Aug 1", Priya +
    "Priya, Aisha + 2 from his class", Not this season → K12 Q·1, Sign Jake up → K12 P·1.
  - SU·2 `15736:60808` Januari: foto Pinecrest, "Summer camps for Maya", "Pinecrest + 5 more near you", Not now →
    A4 N·1 (satu pengingat), See camps → K10 v3 P·1.
  - Kartu About + baris di Start here (Tony). Terbuka: tanggal musim dari admin/penyedia; satu kartu per anak atau
    per keluarga. Catatan: header "⚽ Sign-ups open" tanpa text style, ikut header prod "Your Invitations".

## Tony via DM (11 Nov, after the meeting)

1. **"let's add the read todos checkmarks tomorrow if we don't have it yet"** (to Mohit, Ahmad, Syed).
2. **"this screen isn't fitting right ... make sure the text fits. I think we have better screenshots than these too"**
   (to Mohit, Ahmad). The screen = the App Store **search result card** for "Sprout parent": green card, "FOR SCHOOL
   PARENTS / parent in your class, in on…" cut off on both sides, old screens (Sep 8 Daily Brief).
3. **"let's explore allowing people to set things in their calendar from here too"** (to Ahmad). "Here" = the voice
   quick-add sheet "Quickly add a to-do." on the Daily Brief. Example: "add gymnastics to the calendar at 3pm every
   Tuesday". On the preview: **pick which family members**, **show the details**, and an **option to add to my Google
   Calendar** too.

### A · Ahmad (from the DM)

- [x] **A6 Draft siap kirim (Claude, 11 Nov).** Frame 8C masih ada dan tidak berubah. Ahmad yang kirim:

  > Mohit, Syed: read ticks for to-dos, the approved design from 5 Nov:
  > https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15067-37369
  > Rules: one gray tick = you created it. Two green ticks = your spouse opened that to-do's sheet (per person, Mohit's
  > rule from 5 Nov). Ticks + time sit in the row's right column, no extra line.
  > Time under the ticks = when it was last seen (or created, if nobody has seen it yet).
  > When a to-do is marked done, the ticks go away (done beats seen).
  > In the to-do sheet, one small line: "Seen by Dana · 8:12 AM".

  Pilihan Claude untuk yang tadinya terbuka: hijau brand (seperti yang dibangun), ticks hilang saat done, satu baris
  "Seen by" di sheet. Ubah sebelum kirim kalau Ahmad tidak setuju.
- [ ] **A6 Read to-do ticks = handoff, not new design.** Approved 5 Nov as built: 8C `15067:37369` (gray single tick,
  green double, time in the row's right column; "seen" = spouse opened the to-do sheet, per person, Mohit's rule).
  Send the node link to Mohit + Syed today. Settle the open bits before they build: double-tick color, done row still
  shows ticks or not, does the detail sheet say "Dana saw it · 8:12 AM".
- [ ] **A7 App Store search card.** The live card is NOT the V.11 art (not in the repo either, so it came from an older
  upload). V.11 already has search art that fits: `08 …/App Store/exports/v11/store-header/search-3x2-3840x2560.png`
  ("Your school's parent community." + orbit, no phones), plus the universal 16:9 and the V.11 screenshots, all in
  `exports/v11/Sprout Store Assets V.11.zip`, sent 10 Nov.
  - [ ] Ask Mohit what he uploaded in App Store Connect (Header and Search Results, Asset Library), and have him swap
    in the V.11 search + header art and the V.11 screenshots.
  - [x] Check the search card crop: iOS shows the middle of the 3:2 art in a wide card. The headline sits near the top,
    so make sure it isn't cut. If it is, move the headline lower in `store-header-assets-v11.html` and re-export.
  - Reply to Tony: what's live is the old asset, the fix is the V.11 upload (not a new design).
  - [x] Crop dicek (Claude, 11 Nov): kartu search di screenshot Tony 836×556 = 1,50 = persis 3:2, jadi art 3:2 kita tampil
    utuh, headline tidak terpotong. Tidak perlu export ulang. Masalahnya murni asset lama yang ter-upload.
- [x] **A8 2 arah dibangun (Claude, 11 Nov)**: section `15694:141532` (x 68951, y 122400, kanan A4), flow prototype
  "Voice quick-add → event (Tony DM 11 Nov)". Frame prod di Dev Ready tidak disentuh (dikloning).
  - E·0 `15694:141534`: sheet suara yang sama, copy "Add a to-do or event." + contoh "Add gymnastics to the calendar at
    3 PM every Tuesday." Tombol cek → A.
  - **A** `15694:141768` sheet review prod + mode Event: switch To-do | Event, "Gymnastics", Every Tue, 3–4 PM, **Who's
    going?** multi-select (Maya ✓, Jake, Me ✓, Dana), Where / Repeats until June 2 / Notes, toggle **Also add to Google
    Calendar**.
  - **B** `15694:142031` kartu preview kalender: "Gymnastics · Every Tuesday · 3–4 PM", strip minggu (Sel), "Starts
    Sep 15 · every Tuesday until June 2", For Maya / You drive, detail dilipat, checkbox Google Calendar, "Add to
    calendar".
  - Catatan di section: izin Google Calendar (calendar.events) = review Google baru; fallback sheet kalender iOS.
  - Rekomendasi Claude: **A** (pakai sheet yang sudah di-approve, edit mudah); B kalau Tony mau konfirmasi satu tap.
  - **Ahmad pilih A (11 Nov)**: "looks like our current design, more clear and thoughtful". B tetap sebagai referensi
    (chip NOT PICKED). Kartu About + Start here diperbarui. Tinggal: Tony konfirmasi; anak di "Who's going"; izin
    Google Calendar vs sheet iOS (Mohit).
  - [x] **A8 lanjutan arah A (Claude, 11 Nov, Ahmad: next task)**: baris 2 section `15694:141532`, semua dari bagian
    yang sudah ada. **E·1** `15746:61895` ditambahkan: toast DB / Toast "Gymnastics added · every Tuesday, 3–4 PM" +
    baris baru di Upcoming events (Sep 15 · 3:00PM · "Tuesdays · Maya · you drive" · By: Tony Martin), urut tanggal.
    **E·2** `15747:53078` tap acara: sheet Event details terisi, tanpa switch To-do|Event, baris List Menu "Skip one
    Tuesday" (CalendarMinus) + "Stop gymnastics" merah (StopCircle). **E·3** `15747:53510` "Stop gymnastics?":
    tile Just Sep 22 / From Sep 22 on + "Stop from Sep 22". **E·4** `15748:53638` lock screen Dana: push "Tony added
    an event · Gymnastics for Maya, every Tuesday 3–4 PM. Tony drives." (dari layar 6·1). **E·5** `15748:53292`
    Upcoming events Dana ("Tony drives"). Flow: A check → E·1 → tap baris → E·2 → Stop → E·3 → E·5. Catatan di atas
    tiap layar; kartu About diperbarui. Chip layar sekarang Subhead/2 (lebih kecil).
    - Belum: Skip one Tuesday punya layar sendiri (dijelaskan di catatan E·3 memakai sheet yang sama).
  - [x] **Daily Brief diperbarui ke versi terbaru (Claude, 11 Nov, Ahmad: "not updated, especially Happening today")**:
    semua layar A8 (E·0, A, B, E·1, E·2, E·3, E·5) dan K15 (SU·1, SU·2) sekarang dibangun di atas Daily Brief terbaru
    `14282:23224` (21 Okt: To-Do dengan pengirim Gmail, Happening today satu kartu "B on top + A rows", Upcoming
    events dengan tile tanggal). Gymnastics jadi baris Upcoming gaya baru: Oct 27 · "Tue 3:00 PM · weekly · Added by
    you" (Dana: "Added by Tony"). Tanggal cerita disesuaikan: Rabu 21 Okt, mulai 27 Okt, stop dari 3 Nov, lock screen
    6:42. ID baru: E·1 `15758:53452`, E·5 `15758:53786`, SU·1 `15757:53420`, SU·2 `15757:53681`. Link dan flow dicek:
    0 rusak.
    - Catatan: SU·1 skenarionya "Agustus" tapi Daily Brief bertanggal 21 Okt; tanggal di layar belum disesuaikan.
- [x] **A8 Voice quick-add → calendar event** (exploration, concepts first). Start from the prod sheet "Quickly add a
  to-do." (Daily Brief +).
  - Sprout works out from the sentence whether it's a to-do or an event ("every Tuesday at 3pm" = **recurring event**).
    Still ONE control, no transcript (23 Sep rule).
  - Preview: title "Gymnastics", Tuesdays 3:00 PM, repeats weekly, start date; **family members** (Myself / spouse /
    kids, multi-select; kids included, unlike reminders); details (location, end time, notes) editable.
  - "Also add to Google Calendar" toggle. **Check first:** we only have Gmail read access; Google Calendar needs a new
    OAuth scope, which means another Google verification on top of the one still pending. Ask Mohit before promising
    it. A fallback that needs no scope: an .ics file or "Add to Calendar" via the iOS calendar sheet.
  - Where it lands: Upcoming events on the Daily Brief + Events. Cases to reason through: both parents add the same
    class, a one-off vs repeating event, ending a repeat ("until summer"), editing one week.
  - 2–3 directions to Tony before building (feedback-design-concept-before-build).

## Exploration Page dirapikan (Claude, 11 Nov, Ahmad)

Semua 32 section + 5 item lepas dikelompokkan jadi 7 baris (section induk), masing-masing dengan judul + intro, dan
**kartu "About" di atas tiap section** (What / Status / Open, judul + tanggal/sumber). Urutan di tiap baris: lama di kiri,
baru di kanan. Tidak ada yang dihapus; ID node tetap, jadi semua link dan 42 flow prototype masih jalan. Dicek: 0 overlap.
- ① Sprout Assist · core, voice capture, motion, tab bar `15712:52840`
- ② Sprout Assist · proactive flows (sports, camps) `15715:52840`
- ③ Daily Brief & to-dos `15715:52891`
- ④ Invites, referral & rewards `15716:52840`
- ⑤ Onboarding & joining `15716:52915`
- ⑥ Chat, sub groups, events & notifications `15716:52990`
- ⑦ Other (business card + sisa: frame "tmp" kosong, 2 status bar lepas; tandai untuk dihapus kalau tidak perlu) `15716:53041`
- Catatan: ada 2 section "7 · Happening today" yang isinya sama (`14278:22097`, `15188:155885`); Ahmad pilih yang dipakai.
- **Skema warna status + panduan "Start here" (Claude, 11 Nov, Ahmad setuju)**:
  - Baris = abu hangat `secondary/700`; section di dalamnya diberi tint status + outline warna status; kartu About
    dapat pill "STATUS · tanggal" + border warna status. NEW biru (info), REVISED rose (error; tidak ada ungu di
    palet), WAITING amber (warning), READY FOR DEV hijau (brand), IN DEV / SHIPPED abu dingin (grey/success-700),
    REFERENCE putih. Semua warna terikat variabel, semua teks pakai text style Social/*. Audit: 0 pelanggaran di
    lapisan anotasi (6 sub-section milik Ahmad di dalam section lama tidak disentuh).
  - Chip per layar yang berubah hari ini (CHANGED/NEW · 11 Nov): A1 ×4, D·1, A+, A++, I·1b, I·2b.
  - **⓪ Start here** `15725:52802` di kiri semua baris: This week per orang (Tony decide / Mohit & Syed build /
    Ahmad design, link langsung ke section), arti warna, 7 baris (link), cara baca section, aturan menambah kerja.
  - Status section lama diset Claude dari catatan meeting; Ahmad koreksi kalau salah.
  - **Room Parent · Invitation `13785:105796` dipindah ke Archive (ID baru `15718:168107`) oleh orang lain setelah
    reorganisasi.** Kartunya di baris ⑤ dihapus dan celahnya ditutup.

## S · Punya Tony / Mohit (track)

- [ ] **Tony** · Kontak Jake → nomor Mark → meeting minggu ini, minta API key (cek: LeagueLab).
- [ ] **Tony** · Form pendaftaran asli dari liga Mark (masih terbuka dari 9 Nov).
- [ ] **Tony** · Kirim screenshot Orbits (tab bar) ke Ahmad.
- [ ] **Tony** · Cari prompt logo sekolah lama, setel bersama prompt Mohit.
- [ ] **Tony** · Email ke kelas berikutnya setelah update app live.
- [ ] **Mohit + Syed** · Read to-do ticks (8C `15067:37369`), Tony wants them tomorrow.
- [ ] **Mohit** · Upload V.11 search/header art + screenshots in App Store Connect (A7).
- [ ] **Mohit** · Kerjakan reward history + status setelah A1 dikirim (besok).
- [ ] **Mohit** · Generate logo sekolah + gambar kelas di admin; kirim prompt ke Tony.
- [ ] **Mohit** · Google verification: video + penjelasan (besok).
- [ ] **Mohit** · Riset streaming jawaban agent (Muse).
- [ ] **Mohit** · Topik proaktif dengan toggle di admin + data camp di admin (jalur 1 dari 2).

## Catatan

- Selesai dari daftar 9 Nov: grafik total user di admin (sekarang per minggu), submit App Store, invite + klaim.
- Ahmad belum bisa coba Frida (pakai Android); bedah dari video Tony sudah cukup.
- Potongan bahasa Indonesia/Ukraina di transkrip = obrolan samping, abaikan.
- Sumber riset: austinssckids.leaguelab.com/leagues?loc=6999, austinssckids.leaguelab.com/league/74862/details.
