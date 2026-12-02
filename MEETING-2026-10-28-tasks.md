# Meeting 2026-10-28: halaman konfirmasi join, sign-up volunteer, ringkasan to-do, subgroup per sekolah, request sekolah

Hadir: Tony, Mohit, Ahmad.
Sumber: `~/Downloads/Sprout Product, Email, and Growth Review Transcription.vtt` (00:00–58:00).

Lanjutan dari `MEETING-2026-10-23-tasks.md`.

## Angka

- **77 user, 48 di Kiker.** +2 dalam ~10 jam terakhir. [00:00]
- **Grup chat room parent kelas 1: 7 dari 10 room parent sudah masuk.** Kelas berikutnya belum di-push Tony. [00:20]

## Prioritas

1. **Ahmad: halaman konfirmasi join web.** Tony lihat langsung bahwa parent berhenti di "You're in" dan tidak
   download app. Ini langsung soal konversi. [01:48–06:30]
2. **Ahmad: alur buat subgroup** (pilih sekolah/club dulu, tanpa preselect, tanpa grade). [35:34–41:30]
3. **Ahmad: onboarding "sekolah saya tidak ada" → request sekolah.** [55:58–57:50]
4. **Mohit: to-do + ringkasan email benar dulu**, baru buka lebih banyak sekolah. Konten video menunggu sekolah dibuka.
   [54:53–55:58]

## Yang terjadi

1. **"You're in" bikin parent merasa sudah selesai.** Alur web join group chat: nomor → kode → "You're in" → kartu
   "Keep chatting on Sprout". Tony: kira-kira separuh parent tidak sadar masih harus download app. Dia follow-up
   manual satu per satu lewat SMS ("I saw you registered. Last thing you need to do is download Sprout"), parent
   balas "Okay, I think I'm in". Tony: "It feels like I'm already in the group chat, but I'm not." Arah: bilang
   **registered**, lalu **langkah berikutnya: download Sprout untuk masuk grup chat**. Berlaku untuk "this page and
   the other pages". "Our biggest step is getting them to download the app." [01:48–06:30]
2. **Link sign-up volunteer di portal rusak: buka `…/event/undefined`.** Tony bikin sign-up "Volunteers needed for
   fall centers" dari kalender (untung belum dikirim). Mohit: halaman publik sign-up belum dia bangun, sekarang
   jatuh ke event detail. **Mohit bangun besok.** [08:50–11:30]
3. **Siapa yang sign-up harus kelihatan dari kalender.** Mohit masuk lewat tombol Edit dan bingung relasi volunteer vs
   parent list. Keputusan Tony: volunteer **bukan** masuk daftar Parents. Di kalender, event menampilkan jumlah
   volunteer, dan bisa di-klik untuk lihat nama + slot/window masing-masing. Jangan lewat halaman Edit. [11:30–16:10]
4. **Form sign-up pakai nomor HP, bukan email.** Mohit: volunteer sekarang cuma nama + email, sedangkan semua di
   Sprout berbasis nomor. Tony: "We should just have this as phone number then", supaya nanti bisa di-link ke akun
   Sprout dan muncul sebagai reminder di app (belum didesain, nanti). Urutan: link sign-up jalan dulu + update ke
   kalender. [16:10–17:50]
5. **Keep me signed in: dicentang = sesi 30 hari, tidak dicentang = 24 jam.** Tony harus login tiap hari di portal.
   Mohit set token 24 jam demi keamanan (web, bukan mobile). Sepakat pola Jira: centang 30 hari. Passkey nanti.
   [18:01–20:50]
6. **Push harian:** isi push sekarang sudah tampil (3–4 judul + "+N"). Tony sempat lihat push yang cuma "Sprout"
   tanpa isi, akan dipantau. **Hari tanpa update tetap kirim push**: misal "Good morning, no new updates" + cuaca.
   Mohit isi placeholder dulu (pakai Claude), copy diganti nanti. [20:54–32:00]
7. **Ringkasan to-do terlalu pendek dan mencampur dua topik.** Contoh: "Tell Miss Taylor about planned absences
   before winter break... Tell the aftercare director too": "aftercare director" itu dari paragraf lain (program
   after school) di email yang sama. Mohit: prompt harus jelas, **satu email boleh jadi beberapa to-do**, satu topik
   per to-do. Tony: **sampai ringkas sudah tajam, buat lebih panjang dan lebih berkonteks.** [22:36–32:30]
8. **Detail to-do: hapus to-do "saudara" dari email yang sama.** Mohit menaruh to-do lain dari email yang sama di
   halaman detail (tap = pindah). Tony bingung ("is that an email too?"). Jadi: **deskripsi panjang → original
   email**, tidak ada daftar to-do lain. [32:30–34:20]
9. **Tony forward email "fall centers"** (newsletter) ke Mohit sebagai contoh event yang harus tertangkap. [28:30–30:30]
10. **CTA subgroup sudah tidak ketutup keyboard** (Syed), masuk build baru. Mohit tertahan di modul event. [34:28]
11. **Subgroup tidak boleh terikat grade.** Sekarang buat subgroup harus pilih "First grade / Three year olds".
    Tony mau: buat subgroup di **Kiker**, lalu lihat semua parent Kiker untuk ditambahkan. Grup utama = **sekolah atau
    club** (Kiker, CDC, Soccer Creator Camp, Circle C Dads), bukan grade. **Club ≠ subgroup**: club berdiri sendiri
    (tidak terikat sekolah, misal liga sepak bola rekreasi); subgroup selalu di bawah satu sekolah atau satu club.
    Mohit: backend sudah parent-child, cukup rename + sambung ke desain, tidak perlu ubah struktur. [35:34–39:40]
12. **UI "Add subgroup" membingungkan.** Sekarang grup pertama langsung ter-preselect, chip grade di atas tidak jelas
    gunanya, dan user langsung tekan "Add subgroup" tanpa sadar sedang di grup mana. Tony: **satu langkah sebelum**:
    "Which group do you want to create a subgroup for?" tanpa preselect, tanpa info lain, tanpa tombol New subgroup.
    Sesudah dipilih: subgroup yang diikuti / yang tersedia + "New subgroup". [39:40–41:30]
13. **Model scraper: Haiku untuk semua.** Sebelumnya Haiku (to-do) + Sonnet (ringkasan). Mohit: Haiku saja ≈95%
    kualitas Sonnet, biaya ~1/10 ($0.15 → $0.015). Tony: pakai Haiku beberapa hari, pantau ringkasan. Hitungan kasar
    Tony: ~15¢/bulan/user → $1.80/tahun per user gratis. [43:21–48:30]
14. **Ide skala (belum dikerjakan):** cukup satu parent per kelas connect email; email guru + room parent diproses
    sekali lalu to-do dibagikan ke semua di subgroup itu. Keunggulan vs Muse (digest unik per user). Tetap pakai cara
    sekarang. [45:34–48:30]
15. **Konten video Ahmad:** Tony suka storyboard + karakter AI (Google Flow, OmniHuman 1.1; Seedance lebih bagus tapi
    tidak ada di Google), tapi "you can definitely tell it's AI". Favorit Tony: video Ahmad sendiri (footage asli +
    animasi). Arah: storyboard AI → brief ke parent asli (talking points) → raw footage → edit AI → posting ~10
    versi, lihat mana yang jalan ("content farm"). Tapi **buka sekolah dulu sebelum konten**. Ahmad tetap latihan.
    [49:12–55:30]
16. **Onboarding: request sekolah kalau tidak ada.** Mohit: jangan biarkan user bikin sekolah sendiri, pakai
    **form request**, tim yang menambahkan. Isi: nama sekolah (wajib), alamat kalau ada, sebaiknya **autocomplete**
    (ketik "Kiker Elementary" → pilih salah satu alamat, karena sekolah bisa punya beberapa cabang). Grade diisi tim
    dari Google. [55:58–57:50]

---

## A · Ahmad

Urutan: A1 → A2 → A3 → A4 (kecil, portal) → A5 update Tony → A6 video (sisa waktu).

- [ ] **A1 Halaman "You're in" → "registered + download Sprout".** Tony: "let's work on that design."
  - **3 opsi dibangun di Figma (Claude, 28 Okt), menunggu pilihan Ahmad:** section baru
    [`14686:24947`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14686-24947), kanan section Join Chat
    (`13785:105796`, frame aslinya tidak diubah). Mobile saja; desktop + HTML menyusul sesudah dipilih.
    - [A `14686:24951`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14686-24951) Download jadi
      kartu utama: status satu baris "You're registered, Tony.", kartu Sprout ber-stroke hijau, pill "NEXT STEP",
      judul "Download Sprout to join the chat".
    - [B `14686:25000`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14686-25000) Checklist:
      "Almost there, Tony." + Phone number ✓, Code ✓, Download Sprout (TO DO); kartu "Step 3: download Sprout".
    - [C `14686:25049`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14686-25049) Satu kartu: tag
      "YOU'RE REGISTERED", judul "One last step: get Sprout", tidak ada kartu sukses terpisah.
    - Audit: semua fill/stroke/teks baru terikat variable + text style lokal. Sisa 1 pelanggaran **warisan frame
      asli**: paragraf "Sign in to Sprout with the same number" (12px, font campuran, tanpa text style).
  - **Ahmad pilih C (28 Okt), dengan perubahan:** tag "YOU'RE REGISTERED" pindah ke kartu Mrs. Taylor (status milik
    kelas itu), jadi kartu Sprout di bawah terbaca murni sebagai "One last step: get Sprout". Sudah dibangun:
    mobile [`14686:25049`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14686-25049), desktop
    [`14691:24949`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14691-24949) (kartu sukses dibuang,
    kartu kelas jadi satu kolom penuh, QR tetap). Belum: `chat.html` + `event-preview.html` + spec/24 + referral
    landing `14486:24265` + release ke Mohit. **Ditahan: tunggu konfirmasi Tony di meeting berikutnya** (Ahmad, 28 Okt).
  - Halaman yang kena (semua menulis "You're in"):
    - `01 - Website/room-parent-portal-redesign/chat.html:604` (`okTitle`, set di baris 754/756) + kartu
      `appCard` "Keep chatting on Sprout" (baris 612). Spec: `spec/24-web-group-chat.md:159` (state Joined) + :16/:19.
    - `01 - Website/room-parent-portal-redesign/event-preview.html:108,183` ("You're in!").
    - Figma Join Chat `13785:105796` + landing referral A3 23 Okt
      [`14486:24265`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14486-24265) (langkah 4 "You're in").
    - Website joinsprout request-to-join (alur yang sama), cek di `sprout-reach-scene-iteration/home-v2.html`.
  - Arah Tony: status = **registered**, bukan "in". Download Sprout = langkah utama berikutnya, bukan kartu sampingan.
    "Keep chatting on Sprout" salah karena mereka belum chat sama sekali.
  - **Konsep dulu (2–3 arah), baru kode** (aturan CLAUDE.md). Contoh arah: (a) hierarki dibalik: centang kecil
    "You're registered" + kartu download besar "Next: download Sprout to join the chat"; (b) stepper 1 Number ✓
    2 Code ✓ 3 Download Sprout (aktif), jelas belum selesai; (c) satu kartu: judul = aksi ("One last step: get
    Sprout"), status registered jadi subjudul.
  - Sesudah dipilih: ubah HTML + spec/24 + Figma, rilis lewat `./tools/release.sh`, kirim link release ke Mohit.
    Ingat `handoff.mjs` buta perubahan copy halaman publik, jadi tulis ringkasannya manual.
- [ ] **A2 Alur buat subgroup: pilih grup dulu.** **Dibangun (Claude, 28 Okt), menunggu review Ahmad + Tony:**
  [`14.2 - New Sub Group · Pick a group` `14695:26886`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14695-26886)
  di section "New Chat UI" `14694:189897`, persis di antara 14.1 Chat (+) dan 15.1 Clubs (Manage Sub Groups).
  15.1 dan 3 frame di kanannya digeser 493px, isinya tidak diubah. Isi: header "New Sub Group" (back), "Which group is
  it for?" + "Pick a school or club. Parents in it can find and join your sub group.", 4 baris tanpa preselect
  (Kiker · School, CDC · School, SSC Soccer · League, Creator Camp · Camp) + CaretRight. Tap baris → 15.1 dengan grup
  itu terpilih. Cincin hijau "terpilih" di logo Kiker sengaja dibuang. Audit: 0 pelanggaran di node baru. Basis: `08 - Generated Screens/Chat/manage-subgroups.html` +
  `manage-subgroups-concepts.html`; cari frame Manage Subgroups live di Figma (by nodeId) sebelum mulai.
  - Langkah baru sebelum halaman sekarang: "Which group is this subgroup for?" Daftar = sekolah dan club yang user
    ikuti (Kiker, CDC, Soccer Creator Camp, Circle C Dads). **Tidak ada preselect**, tidak ada info lain, belum ada
    tombol New subgroup.
  - Sesudah pilih: subgroup yang diikuti + yang bisa diikuti di grup itu + "New subgroup". Undangan = semua parent
    sekolah itu (bukan per grade).
  - **Buang chip grade** (First grade, Three year olds) dari alur ini.
  - Ini membalik sebagian keputusan 4 Sep (section per "Kiker First Grade"): grup utama sekarang sekolah/club, bukan
    grade. Update memory `sprout-messaging-subgroups-redesign-2026-09` sesudah Tony setuju.
  - Konsep dulu, lalu kirim node link ke Mohit (backend tinggal rename + sambung).
- [ ] **A3 Onboarding: "Can't find your school?" → request.** **Dibangun (Claude, 28 Okt), menunggu review Ahmad +
  Tony:** baris kedua di section "Ai Onboarding Flow" `14694:191295`, tepat di bawah 4.16–4.18 (frame asli tidak
  diubah, semua clone dari 4.16):
  [4.16a Request link `14697:31089`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14697-31089)
  ("Can't find your school? Request it" di bawah search, selalu terlihat) →
  [4.16b No match `14697:31161`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14697-31161)
  (search "Maple Creek", empty state + kartu "Request "Maple Creek"") →
  [4.16c Request a School `14697:31233`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14697-31233)
  (School name terisi, Address (optional) dengan autocomplete 2 kampus bernama sama, CTA "Send request") →
  [4.16d Sent `14697:31305`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14697-31305)
  ("We're adding your school", SMS saat siap, kartu sekolah "Requested", CTA "Keep setting up").
  Sekolah "Maple Creek Elementary" + alamat = fiktif. Audit: 0 pelanggaran baru (sisa Mic/Progress Line warisan 4.16).
  **Asumsi yang harus dicek ke Tony:** user lanjut onboarding tanpa sekolah (4.16d), bukan berhenti menunggu. Basis: `08 - Generated Screens/Onboarding/onboarding-flow.html`
  + langkah pilih sekolah di Figma (area onboarding 1+3, by nodeId).
  - Link di bawah hasil pencarian sekolah (juga di state "no results") → form: **nama sekolah** (wajib), **alamat**
    dengan autocomplete (pilih dari beberapa cabang), opsional. Tidak minta grade.
  - Sesudah kirim: apa yang dilihat user sambil menunggu? Usul: lanjut onboarding tanpa sekolah, banner "We're adding
    {school}. We'll text you when it's ready." **Tanya Tony** apakah user bisa lanjut atau berhenti di situ.
  - Cek juga pencarian sekolah di hero joinsprout.co v2 (8 Okt) supaya polanya sama.
- [x] **A4 Portal: sign-up volunteer pakai nomor HP + daftar volunteer dari kalender.** **Dirilis 28 Okt:
  [`v2026-10-28.1`](https://github.com/Fauz2808/roomparent-portal/releases/tag/v2026-10-28.1)** (live di
  room-parent-portal.vercel.app, dicek: `signup.html` live sudah "Phone number"). Pesan ke Mohit **belum dikirim**,
  draft di bagian bawah file ini (release notes otomatis tidak menyebut perubahan `signup.html` dan `chat.html`).
  - `signup.html`: field jadi "Phone number" (`type="tel"`, mask `(512) 555-0147` sama dengan `chat.html`), wajib 10
    digit, disimpan terformat di `contact` (nama key tidak berubah, portal tidak perlu diubah). Teks privasi + error ikut.
  - `index.html`: seed volunteer yang tadinya email → nomor HP (pakai nomor roster untuk Lydia/Sarah). **Chip kalender
    ternyata sudah ada** (`index.html:4544`, "4/9 volunteers" → detail sign-up dengan nama + nomor per window), tapi
    tidak ada seed event yang ter-link jadi tidak pernah kelihatan. Ditambah event "Field Trip: Sweet Berry Farm"
    (14 Okt, id 10) yang ter-link ke "Fall Field Trip Volunteers".
  - `spec/21`: keputusan phone-only + "volunteer bukan parent, dilihat dari Calendar, bukan lewat Edit".
  - `tools/e2e-signup-links.html`: test baru (nomor 4 digit ditolak, nomor disimpan `(512) 555-0199`). **8/8 PASS.**
    Dicek di browser: form di 375px, chip di Calendar, detail menampilkan 4 nama + nomor. 0 error console.
  - Ikut di rilis yang sama (pekerjaan lama yang belum pernah dikirim, commit terpisah): `chat.html` muat di HP kecil
    saat keyboard naik (laporan Syed 15 Okt, spec/24), dan coordinator Compose Email jadi halaman sendiri (6 Okt,
    spec/31).
  - `01 - Website/room-parent-portal-redesign/signup.html:270-272`: field "Phone or email" → **Phone** (`type="tel"`),
    pesan error ikut diganti. Spec `spec/21-sign-up-kinds.md:106` (`contact`) + :145.
  - Prototype sudah punya halaman detail sign-up dengan nama per slot (`index.html:2600` "Time Windows &
    Volunteers", `sec-signups`). Yang belum: dari **event di kalender**, angka volunteer yang bisa di-klik ke daftar
    itu. Tambah, lalu rilis bersama A1. Catat di release notes: halaman publik = `signup.html` (spec/15), detail
    volunteer bukan lewat Edit, volunteer tidak masuk Parents.
- [ ] **A5 Update ke Tony ≥15 menit sebelum standup besok:** konsep A1 + A2, pertanyaan A3 (user lanjut atau
  menunggu?), A4 release link.
- [ ] **A6 Video (sisa waktu, bukan prioritas).** Lanjut latihan karakter konsisten + storyboard. Siapkan format
  "brief untuk parent" (talking points + contoh video) supaya nanti bisa minta footage asli ke ~10 parent. Konten
  baru jalan sesudah sekolah dibuka.

- [ ] **A7 Member tag di subgroup (komentar Tony di Figma, sesudah meeting).** Referensi: grup WhatsApp
  "Cedar '26-'27 Parents", baris "You · Add member tag", anggota lain bertag "Josie's Mom", "Colette's dad".
  Tony: "we should think about doing this or something like it for our sub groups." Screenshot berisi nama + nomor
  parent asli: **jangan dipakai di prototype**.
  **Ahmad pilih C, dibangun (Claude, 28 Okt), menunggu review Ahmad + Tony:** baris kedua section "New Chat UI"
  `14694:189897`, sesudah 14.2 → 15.1:
  [15.2 Members · Member tags `14726:112174`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14726-112174)
  (tag otomatis "Dad of Max" dari keluarga; dua anak "Dad of Ethan & Ava"; suami-istri "Dad of Noah" / "Mom of Noah";
  tag sendiri "Coach · U8 Comets"; tanpa data anak = tanpa tag; peran Admin / Room parent = chip terpisah; baris "You"
  + tombol "Edit tag") →
  [15.3 Edit your tag `14726:112323`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14726-112323)
  (sheet: Dad of Max "From your family on Sprout" / Write your own + field / No tag, "Save tag"; tag berlaku per
  subgroup). Pola "Dad of X" mengikuti prod 18.9 `1:14606` (tidak diubah). Nama + foto contoh dari 18.9, fiktif.
  Audit: 0 pelanggaran di node baru.

## S · Punya Tony / Mohit (track)

**Mohit**
1. Halaman publik sign-up volunteer (besok). Fix link `event/undefined`. Referensi: `signup.html`, spec/15 + spec/21.
2. Volunteer tampil di kalender (jumlah → klik → nama + window). Bukan lewat Edit, bukan ke Parents.
3. Kontak sign-up = nomor HP (A4).
4. **Keep me signed in = 30 hari kalau dicentang, 24 jam kalau tidak.** Sudah ada di spec sejak 5 Okt
   (`index.html:450` + spec/30, "long-lived session (30 days"), tinggal dibangun. Prototype default-nya **checked**;
   Mohit mungkin mau default unchecked demi keamanan, putuskan bareng Tony.
5. Push harian: pastikan isi selalu tampil (bukan cuma "Sprout"); push hari tanpa update (placeholder dulu).
6. Prompt ringkasan: lebih panjang, satu topik per to-do, satu email boleh jadi banyak to-do. Tes dengan email fall
   centers dari Tony.
7. Detail to-do: buang to-do lain dari email yang sama; deskripsi → original email.
8. Haiku untuk semua langkah scraper, pantau beberapa hari.
9. Subgroup di bawah sekolah/club (rename + sambung ke desain A2).
10. Backend request sekolah (A3). Sesudah to-do stabil: buka lebih banyak sekolah + grade.

**Tony**
- Push kelas berikutnya ke Sprout.
- Terus follow-up manual parent yang registered tapi belum download, sampai A1 live.
- Cek push harian tiap pagi (isi tampil atau tidak).

## Catatan

- Transkrip menulis "Ahmed", "Moe/Moet", "Roam" (= "from"/"room"), "HELCO/HighQ" = Haiku, "Sonet/sooner" = Sonnet,
  "Psy" = Syed, "Keiko/Kyker/Keikor" = Kiker, "Jetty Beauty" (tool gambar Ahmad, belum dicek), "OmniFres" = OmniHuman,
  "c dense" = Seedance, "QuickGuard/cloud" = Claude.
- Biaya: Mohit sebut $0.15 vs $0.015 tanpa satuan jelas (per hari? per user?). Belum ada laporan per request dari
  tugas 23 Okt (S3).
- Kontradiksi kecil: 23 Okt Mohit bilang Haiku = ringkasan, Sonnet = to-do; hari ini kebalik (Sonnet = ringkasan).
  Tidak penting lagi karena semua pindah ke Haiku.

## Draft pesan ke Mohit (A4, belum dikirim)

Dua rilis hari ini (`v2026-10-28.1` + `.2`), kirim yang terakhir saja.

```
Hi Mohit, new portal release:
https://github.com/Fauz2808/roomparent-portal/releases/tag/v2026-10-28.2
Repo: https://github.com/Fauz2808/roomparent-portal

1. Sign-up page (signup.html, fixes event/undefined): phone number only, saved in the same `contact` field. spec/21
2. Volunteers: Links > Sign-Up Links > "Details" (was "Edit") shows every name + phone per time window.
   Calendar events with a sign-up show "4/9 volunteers", tap it for the same view. Example: Field Trip, Oct 14
3. Keep me signed in: checked = 30 days (spec/30), unchecked = 24 hours

Also included: join page fix for small phones (spec/24), coordinator Compose page (spec/31).
```
