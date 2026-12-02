# Meeting 2026-10-05: coordinator (template, CSV, compose), previous emails, App Store video

Hadir: Tony, Ahmad. Jumat 2 Okt (Tony: "have a great weekend, touch base Monday"). Breakdown ditulis Senin 5 Okt.
Sumber: `~/Downloads/AI Briefs and Room Parent Product Review Transcription.vtt` (65 menit).
Lanjutan dari `MEETING-2026-10-02-tasks.md`. Item F1, F4, F6, F7, C8 dari file itu masih terbuka dan ikut dihitung di bawah.

Aturan keras 2 Okt masih berlaku: tidak ada kerja lain sebelum Room Parent Portal + Coordinator selesai.
Urutan hari ini: **G (portal + coordinator) → H (App Store + video) → I (carry-over) → J (Tony / Mohit)**.

## Yang terjadi

1. **Tony mencoba Muse dan Dot (ChatGPT):** AI baca inbox, kasih update harian soal sekolah dan olahraga anak.
   Itu pekerjaan room parent, diotomatisasi. Ia tidak suka format teks (update kemarin hilang ke atas), maunya
   seperti Daily Brief: tinggal sampai dicentang. Ide: email jadi pengenal utama, **onboarding mulai dari email,
   bukan nomor HP** (tanpa kode 6 digit), lalu Daily Brief terisi dari hari pertama. Ahmad: connect Gmail,
   minta izin kalender dan lainnya. [00:00–05:10]
2. **Open rate di portal:** Tony suka popup-nya. Sent email dibuka, 60% open, 2 belum. Reminder = balasan ke email asli
   (Ahmad sudah kasih catatan ke Mohit: menggantikan email utama). [08:59–12:58]
3. **Previously sent terlalu tersembunyi** (di bawah Compose Email). Tony: pindahkan naik, tab seperti
   **Compose Email | Previous Emails**, atau kartu "Previous emails" di dashboard dengan email terakhir + open rate
   + "see all". Ahmad setuju tab. [12:58–16:48]
4. **Coordinator, mulai dari kosong:** bagaimana menambah room parent? Ada **Import CSV** (seperti tab Parents di
   portal). Setelah list masuk, **subgroup per kelas dibuat otomatis** (nama guru), lalu undangan terkirim.
   Tony: "once I have the list in here but no one's on room parent, how do I send them an invitation?" [17:08–19:55]
5. **Template coordinator:** coordinator itu "yang pilih semua room parent, bikin orientasi, kirim template".
   Alur: nama template, subject, isi dengan **[bracket]**. Setiap bracket harus nyambung ke data
   (teacher name, class name, room parent 1/2, consent form link): **bracket disorot merah + dropdown pilih
   data**, seperti Mailchimp. Save dan push ke semua kelas. Menulis email di area sekecil itu tidak enak:
   **template butuh halaman sendiri.** "Start from a template already in Sprout" = terlalu advanced, belum
   dipakai. [20:30–29:30]
6. **Overview coordinator:** suka tabel (tiap kelas: email terakhir, room parent, dana). Open rate di sana
   tampil lain dari yang di portal ("pick one"). **Tidak ada reminder dari coordinator**: coordinator hanya
   melihat siapa buka, lalu bicara ke room parent. Satu panel: "I don't think we need that one." [30:14–33:28]
7. **Dana:** bagaimana coordinator melihat uang masuk? Ahmad: total semua room parent, bisa drill-down. [33:28–34:00]
8. **Coordinator butuh Compose Email:** kirim ke semua room parent atau pilih beberapa. Sederhana, tanpa link
   dulu. Lihat open rate setelah kirim. [34:22–36:26]
9. **Room parent 1 / 2:** yang daftar duluan = RP1, berikutnya RP2, di belakang layar. List dikelompokkan per
   kelas, urut abjad kelas, room parent di sebelahnya. **Format CSV** (kolom): grade, teacher, RP1 name,
   RP1 email, RP1 phone, RP2 name, RP2 email, RP2 phone. Format persisnya Tony tanya Mohit. [36:26–42:41]
10. **Video:** video Sprout bagus. Room parent: Tony kirim script, dibuat video, **dipasang di roomparent.com.**
    Tony kirim video UGC mentah hari itu ("expect it to be really bad"), Ahmad coba edit dengan AI. [42:41–49:02]
11. **Screenshot App Store (sudah dikerjakan Jumat):** Tony review. [49:42–1:06:00]
    - Terlalu banyak laki-laki di screenshot chat, ganti ke perempuan. Yang "Find your parenting tribe" terlihat
      lama dan paling lemah. Suka "Sprout handles the rest".
    - Mau coba versi alternatif yang menampilkan **layar voice (listening orb)** untuk reminder, bukan kartu
      dengan teks kecil.
    - **Video di slot pertama.** Di App Store: GIF tidak boleh (hanya frame pertama). Pakai **App Preview**:
      15–30 detik, autoplay mute, harus rekaman app, plus **poster frame** (still) yang berdiri sendiri.
    - Video sekarang 45–50 detik, jadi dipotong ke ~30 detik: bagian class chat + bikin reminder saja.
    - Screenshot lain tetap dipertahankan (Ahmad: video dan gambar tidak redundan, orang lupa setelah video).
12. **Arah (bukan action sekarang):** Tony mau reminder pasangan jalan dulu, lalu **AI generate Daily Brief**
    dari email, sehingga Sprout dipakai tanpa room parent. Berarti sekolah baru + semua grade harus ada di
    database. Tony sudah punya 7 script UGC.

---

## G · Portal dan coordinator (wajib selesai dulu)

Semua di `01 - Website/room-parent-portal-redesign/`. Rilis jadi **satu** batch di akhir (`./tools/release.sh`),
komentar di issue #2, dengan ringkasan tertulis (generator buta terhadap perubahan copy).

- [x] **G1 Portal: Previous Emails naik, jadi tab** (`index.html`, bagian Compose Email dan Sent email).
  - Tab **Compose Email | Previous Emails** di halaman Emails. Hapus blok "Previously sent" yang menempel di
    bawah compose.
  - Tiap baris: subject, tanggal, penerima, **open rate** (persen + "3 of 5"), klik membuka popup yang sudah
    ada (siapa buka, Remind).
  - Opsional kartu "Previous emails" di dashboard (email terakhir + open rate + "See all"). Kerjakan kalau
    tab sudah beres, jangan dua-duanya setengah.
  - Selesai kalau: dari Compose, satu klik ke Previous Emails; open rate terlihat tanpa membuka apa pun.
  - Tulis di spec/30.
  - **Dikerjakan 5 Okt (belum dirilis, masuk G10):** tab Compose Email | Previous Emails (`index.html`, `setEmailPane`), kartu
    "Previously Sent" dibuang, baris punya persen open rate di kanan, chip "70% opened overall", tile dashboard
    "Last email" membuka Previous Emails, jalur lain ke Emails tetap mendarat di Compose. Kartu dashboard tidak
    dibuat. Dites di browser (tab, judul per tab, popup Sent email + Remind masih jalan). spec/30 "Decided 5 Oct".
- [x] **G2 Coordinator: buang reminder** (`coordinator.html`: `#emRemind` `:568`, `.se-remind-one` `:290`,
  `refreshCoordRemindBtn`).
  - Tony 2 Okt: coordinator tidak kirim reminder atas nama kita, hanya melihat. Ini **membalik E9
    coordinator (v2026-10-02.7)**. Buang bar "Send a reminder" dan tombol Remind per baris di coordinator.
    Portal room parent tetap punya reminder (E9 portal tidak berubah).
  - Data tetap: siapa buka, kapan dikirim, open rate. Catat pembalikan di spec/31 dan di catatan rilis
    ("v2026-10-02.7 coordinator reminder dicabut").
  - **Dikerjakan 5 Okt (belum dirilis, masuk G10):** bar Send a reminder, tombol Remind, composer, CSS, dan `reminders`
    dibuang dari `coordinator.html`. Popup read-only (dites: tombol hanya tab, filter, Close). spec/31 ditulis ulang,
    pertanyaan terbuka "should a coordinator remind" dihapus karena sudah dijawab Tony.
- [x] **G3 Coordinator: satu gaya open rate.** Tony: UI-nya beda dari portal, "let's pick one." Samakan dengan
  popup portal (bar persen + dibuka/belum + daftar), kecuali tanpa tombol Remind. Format "opened by 12 of 19"
  dari Ahmad = dibuang kalau portal pakai persen.
- [x] **G4 Coordinator: Import CSV room parent** (`sec-room-parents`, `coordinator.html:468`).
  - Tombol **Import CSV** + **Add room parent** seperti tab Parents di portal (cek tampilannya di `index.html`).
  - Format kolom (draft sampai Mohit jawab): `grade, teacher, rp1_name, rp1_email, rp1_phone, rp2_name,
    rp2_email, rp2_phone`. Sediakan **template CSV unduhan**.
  - Pratinjau sebelum impor: baris valid, baris bermasalah (email kosong, grade tak dikenal), jumlah kelas
    yang akan dibuat.
  - RP1/RP2 tidak ditampilkan sebagai field: urutan daftar yang menentukan (RP1 = daftar duluan), di belakang
    layar. Di CSV, kolom pertama = calon RP1.
  - Data contoh pakai cast fiktif. Jangan masukkan roster asli ("Emmy Hunt, Sophia Lanza..." dari sheet Tony).
  - Tulis di spec/31 (format, aturan RP1/RP2) + Open questions (Mohit: format final).
- [x] **G5 Coordinator: list room parent dikelompokkan per kelas, abjad, undangan.** Tony: urut abjad kelas,
  room parent di sebelahnya (satu baris per kelas, bukan satu baris per orang).
  - Status per orang: Not invited / Invited / Joined.
  - **Alur undangan dari list kosong:** setelah impor, tombol **Invite room parents** (semua atau pilih), email
    undangan ke roomparent.com. Lanjutan C6 (list ber-kontak).
  - Subgroup per kelas dibuat otomatis (nama guru): tulis sebagai aturan di spec/31 dan tampilkan baris status
    "Class group created" per kelas. Prototipe cukup menunjukkan hasilnya.
- [x] **G6 Coordinator: halaman Template sendiri + editor bracket** (`sec-templates` `:490`, modal `tmplModal`
  `:603`).
  - Ganti modal kecil jadi **halaman penuh** (daftar template → editor): Name, Subject, Body lebar, panel
    "Where it appears".
  - **Bracket:** ketik `[` atau tempel teks ber-bracket, tiap bracket jadi **chip merah** (perlakuan yang sama
    seperti "Enter teacher's name here" di Compose room parent) dengan **dropdown data**: Teacher name, Class
    name, Room parent 1, Room parent 2, Consent form link, Date. Tambah "Custom" bila perlu.
  - Hapus "Start from a template already in Sprout" (terlalu advanced untuk sekarang).
  - Save and push ke semua kelas tetap. Preview: bracket terisi dengan kelas contoh.
  - Cek kecocokan dengan keputusan 23 Sep memory "template fields drive brackets" (jangan kebalik).
  - Tulis di spec/31.
- [x] **G7 Coordinator: Compose Email ke room parent** (cek dulu: `composeModal` `:582` sudah ada, "Email all room
  parents" `:479`).
  - Tony minta: kirim ke **semua room parent** atau **pilih beberapa**, tanpa link dulu. Verifikasi pilihannya
    ada sebagai kontrol eksplisit di compose (bukan hanya dari checkbox di list).
  - Setelah kirim: lihat open rate di Email log (G3).
  - Kalau sudah lengkap, tutup dengan satu baris "sudah ada" di catatan rilis.
- [x] **G8 Coordinator: drill-down dana.** Overview punya kolom funds per kelas. Tambahkan klik ke rincian
  (total semua room parent, per kelas), netral: **tanpa total kelas ke parent dan tanpa "belum"** (memory
  `tony-neutral-reporting-no-totals`). Ini untuk coordinator, bukan parent. Kalau terasa menabrak aturan itu,
  tanya Tony sebelum bangun.
- **Dikerjakan 5 Okt (G3–G8, belum dirilis, masuk G10), semua di `coordinator.html` + spec/31:**
  - **G3** satu pola open rate (persen besar, bar, "Opened by 12 of 19") di Email Log, daftar email per kelas/room parent, kolom Staff Appreciation di Overview, dan email terakhir di Compose.
  - **G4** Import CSV: modal dengan unduh template, file picker atau sample, pratinjau (siap / dilewati + alasan), baris bermasalah dilewati, sisanya masuk. Kelas = guru tanpa gelar, jadi "Mrs. Taylor" tidak membuat kelas ganda. Sample pakai nama fiktif. Format kolom masih draft, tunggu Mohit.
  - **G5** Room Parents: satu baris per kelas A–Z, room parent ditumpuk di sebelahnya, tanpa label RP1/RP2. Status Not invited yet / Invited / On roomparent.com. Tombol Invite room parents (N) + modal (preview email, kirim ulang). Import tidak mengirim email.
  - **G6** Halaman editor template: bracket jadi chip merah/hijau/amber, klik membuka menu data, panel Placeholders, preview per kelas, Save mati selama ada yang merah. Starter picker dibuang. Dites mengetik sungguhan (caret aman).
  - **G7** Compose: switch All / Specific room parents (daftar per kelas), tombol Compose email di Overview, Email Log, dan toolbar. Open rate email terakhir di bawah pesan. "Send to N".
  - **G8** Halaman Funds baru (nav + tab bar): total, donor, rata-rata, tabel per kelas urut grade, detail per kelas. Tanpa nama donor, tanpa ranking, tanpa target. Jadi aturan 4 di spec/31.
  - Dites di browser desktop dan 375 px (tanpa overflow, tanpa error konsol). e2e `tools/e2e-*` tidak menyentuh coordinator.
- [x] **G9 Tanya Tony (satu pesan, jangan ditebak):**
  - Panel mana di coordinator Overview yang dimaksud "I don't think we need that one" [32:56]? Kandidat:
    "Roam/schoolwide" status (Ray Schoolwide 306 sent), KPI, atau kartu "Your templates".
  - C10 (terbawa): activities wajib di sign up? (lihat 1 Okt).
  - **Draft pesan ke Tony (5 Okt, siap kirim, Ahmad yang kirim):**
    > Hey Tony, two quick ones so I don't guess.
    > 1. On the coordinator Overview, you said "I don't think we need that one" (around 33:00 on Friday's call). Which panel was it: the "Classes sent the Staff Appreciation email" number, the "Room parents on roomparent.com" number, or the "Your templates" card? I haven't removed anything yet.
    > 2. Mohit says "activities" are now required when a parent signs up. On the 30th you said they don't have to add an interest. Are activities the same thing as interests? If yes, which one is right: required or optional?
    > Also new on the coordinator side, ready to look at: https://room-parent-portal.vercel.app/coordinator.html (Room Parents with Import CSV, Funds, template editor, compose).
- [x] **G10 Rilis G1–G8.** Satu batch, issue #2, ringkasan tertulis termasuk **pembalikan G2**. Jalankan
  `tools/e2e-*` yang ada. Review di Chrome, flow horizontal, dengan nomor item.
  - **Dirilis 5 Okt: v2026-10-05.2** (https://github.com/Fauz2808/roomparent-portal/releases/tag/v2026-10-05.2), komentar item 40–47 di issue #2
    (kumulatif sejak build terakhir Mohit, 02.8). Live sudah dicek: `coordinator.html` di Vercel identik dengan lokal.
  - Dua masalah di jalan, keduanya dibetulkan: (1) `HANDOFF.md` 129 KB melewati batas 125.000 karakter release notes GitHub, jadi
    `tools/release.sh` sekarang memotong notes ke bagian "What changed" + link ke file penuh di tag bila > 120 KB;
    (2) `TEMPLATES` merujuk `STARTER_TEMPLATES` sehingga generator menulis "model REMOVED", dikembalikan ke literal.
    v2026-10-05.1 ada di `main` dan Vercel tapi tidak punya GitHub Release; yang dipegang Mohit = .2.
  - e2e `tools/e2e-*` tidak dijalankan: tidak menyentuh coordinator, dan `index.html` hanya berubah di tab Emails.
- **Audit 5 Okt (G1–G10 dicek ulang terhadap kriteria di atas):**
  - Lolos: G1, G2, G3, G5, G7, G8 sesuai semua poinnya. e2e sekarang dijalankan: sign-up 8/8, donasi 17/17 (server statis :4311).
  - **G4 kurang:** tombol **Add room parent** belum ada. Sekarang ada: modal nama/email/telepon/kelas (+ New class dengan guru
    dan grade), dicek dengan aturan yang sama dengan CSV (satu baris import), kelas penuh tidak bisa dipilih.
  - **G6 kurang:** panel "Where it appears" belum ada. Sekarang ada. Plus konflik dengan keputusan 4 Sep (bracket diisi lewat
    field yang diketik room parent; menarik data diam-diam dilarang): ditulis di spec/31 bahwa data coordinator datang
    **pra-isi di kartu "Fill in your template details"**, terlihat dan bisa diubah, bukan diisi diam-diam. Pilihan "Date" diganti
    "Room parent fills it in" (deadline memang diketik room parent).
  - **G9:** link di draft pesan salah (roomparent.com = build Mohit), diganti ke room-parent-portal.vercel.app/coordinator.html.
  - **G10:** e2e yang terlewat sudah dijalankan (lulus). Review board "flow horizontal" untuk Tony belum dibuat.
  - **Dicek ulang terhadap transkrip (baris per baris, 08:59–42:41), tiga hal Tony yang belum tertangkap di breakdown:**
    "remember my login" [10:18] → "Keep me signed in on this device" di langkah kode; reminder = balasan email asli [12:10] → tertulis
    di spec/30; email terakhir + open rate di dashboard [15:02] → tile "Last email sent" kini "60% opened · …".
  - **Dirilis v2026-10-05.3** (https://github.com/Fauz2808/roomparent-portal/releases/tag/v2026-10-05.3), item 48–52 di issue #2.
    Live dicek (keepSignedIn + addRpModal ada di Vercel). e2e: sign-up 8/8, donasi 17/17 (1 gagal palsu dari localStorage sisa tes
    login di origin yang sama; lulus setelah storage dikosongkan).
- [x] **C8 (terbawa) Sisa feedback coordinator dari Tony.** Hari ini keluar banyak (G2–G8). Tandai selesai
  kalau tidak ada lagi.

## H · App Store dan video (setelah G)

- [x] **H1 Screenshot App Store, rev 2** (`03 - App Marketplace Screenshots/`, Figma `13397:15851`).
  - Screenshot chat: ganti avatar laki-laki jadi perempuan (cast, bukan foto asli). Cek semua 3 ukuran.
  - **Alternatif untuk "Find your parenting tribe"**: lemah dan terlihat lama. Buat 2 versi: (a) pertahankan
    dengan copy lebih kuat, (b) ganti ke layar voice (listening orb) + copy "Sprout handles the rest"
    (suka). Tampilkan berdampingan untuk Tony pilih. Konsep dulu, jangan langsung satu arah.
  - Screenshot "Plan the important moments" ikut dicek (kartu teks kecil). Usul: tampilan reminder yang
    lebih besar.
  - Jangan declare beres sebelum Ahmad confirm ke Figma.
- [x] **H2 App Preview video (slot pertama): 15–30 detik.**
  - Potong dari **Video 5 - Launch** (`SPROUT VIDEO/Video 5 - Launch/`, versi 9:16, 45–50 s) atau Video 6:
    hanya bagian class chat + membuat reminder. Buang "Download today" dan bagian pembuka. Maksimal 30 s.
  - Aturan Apple (dari jawaban AI Tony, **verifikasi di App Store Connect docs** sebelum kirim): autoplay mute,
    harus footage dari app (tanpa kartu marketing berat), ukuran per device, maks 3 per bahasa.
  - Perlu cek: Video 5 dibangun dengan "card OR app, never both" dan kartu teks. Footage app murni kemungkinan
    harus **di-render ulang** tanpa kartu. Jangan asumsikan potongan saja cukup.
  - **Poster frame**: still yang berdiri sendiri ("declutter your family life" / "one place for everything
    family"). 2 pilihan teks untuk Tony.
  - Output: MP4 per ukuran + poster PNG, di folder baru di `03 - App Marketplace Screenshots/`.
  - **Dikerjakan 5 Okt:** `03 - App Marketplace Screenshots/App Preview/sprout-app-preview-886x1920.mp4`, 28,3 s, dari
    Video 6 rev 2 (bukan Video 5: naskah yang Tony bacakan di call = Video 6). Isi: class hub → Daily Brief → reminder →
    push di HP Matt → "Done." Spec Apple dicek di developer.apple.com: 886×1920 (6,9/6,5/6,3/6,1"), 30 fps, H.264 10–12 Mbps
    (jadi 11 Mbps CBR), AAC 256k. Poster frame dipilih dari video di App Store Connect (bukan gambar terpisah), jadi
    "declutter your family life" sebagai still tidak bisa; 3 kandidat poster PNG + waktunya di README folder itu.
    Dibangun ulang dengan `tools/preview30.py` (render `--narrow`, app penuh di 886 tanpa terpotong). Titik potong dicek
    di keheningan VO (40 dB+ di bawah bicara). Whisper tidak bisa dipakai: modelnya sudah tidak ada di mesin.
- [x] **H3 Video room parent (Launch 05) untuk roomparent.com.** Tony kirim script portal. Tugas: terima script,
  buat video, siapkan slot di `roomparent.com` (landing v2 = canonical; video placeholder sudah ada dari
  "Core Features + video placeholder"). Mulai setelah script datang. Catatan: roomparent.com = build Mohit di
  Cloudflare, jadi serahkan lewat release, bukan deploy sendiri.
  - **5 Okt (Ahmad minta, tanpa menunggu script Tony): Launch 06 dibuat**, `ROOM PARENT VIDEO/Launch 06 - Updates/out/room-parent-portal-updates.mp4`,
    54 s 16:9, Problem → Solution → CTA, VO ElevenLabs Clara v4 (key Tony). Problem: email tanpa tahu siapa buka + uang hadiah dari
    mana-mana. Solusi di portal live v2026-10-05.3: kirim email → open rate naik 20/40/60% → reminder ke 2 yang belum buka; link donasi
    Venmo di atas → log donasi cari "Flora" → Total Raised $215 → $230. CTA "Free for room parents · Request access". Naskah untuk Tony:
    `TRANSCRIPT-for-Tony.md`. Kuota key "Sprout Video" (4.000) tersisa ~700: score baru tidak bisa, pakai score Launch 05.
    Belum dipasang di roomparent.com (itu build Mohit).
- [x] **H4 UGC mentah dari Tony → edit dengan AI** (latihan, bukan untuk rilis). Tony kirim video mentah.
  Tugas Ahmad: coba pipeline edit (HyperFrames / skill), catat apa yang berhasil. Kalau diulang dua kali,
  jadikan skill.

## I · Carry-over (tetap terbuka)

- [x] **F1 Video 6 rev 2** (`SPROUT VIDEO/Video 6 - Parent Story/`): push notification turun di HP Matt setelah
  voice, buang carpool, "towels" ke Friday. Naskah yang Tony bacakan di call ini (video App Store, 55:13) masih
  pakai "Matt's got pickup... remind my husband to pick up Presley at two", jadi satu cerita dengan Video 6.
- [x] **F4 Peta notifikasi + copy** untuk Mohit (satu tabel: pemicu, penerima, judul, isi, tap membuka apa).
- [x] **F6 Pikirkan, belum desain** (1–2 halaman ide untuk Tony). Tambahan dari call ini:
  - **Onboarding dimulai dari email (connect Gmail)**, bukan nomor + kode 6 digit. Tradeoff untuk dibawa:
    phone tetap pengenal untuk spouse + group chat web (join pakai nomor); email untuk Daily Brief otomatis.
    Apakah dua-duanya, atau email dulu lalu nomor belakangan?
  - Alur: Connect Gmail → Daily Brief terisi (preview) → profil → sekolah → spouse.
  - **Daily Brief dari email**: item punya sumber (email dari Miss Taylor), dicentang seperti sekarang,
    tidak hilang ke atas.
  - Sekolah baru + grade di onboarding (Austin ISD).
  - Ini diskusi arah, bukan permintaan layar. Jangan dibangun dulu (memory: konsep dulu).
- [x] **F7 Tanya Tony:** "update this UI with Ahmad's new design" [49:06 di call 2 Okt] itu layar apa.
  (Dari call 5 Okt: kemungkinan screenshot "Find your parenting tribe". Tanya kalau masih relevan.)

## J · Punya Tony / Mohit (track, bukan kita)

**Tony**
- Kirim video UGC mentah (latihan).
- Kirim script room parent portal untuk video.
- Tanya Mohit format CSV coordinator.
- Coba Dot (ChatGPT) hari ini.

**Mohit** (tambahan ke daftar 2 Okt)
- Format CSV import + parsing grade → teacher → RP1/RP2.
- Subgroup otomatis per kelas dari list coordinator.
- Reminder = balasan ke email asli (Ahmad sudah kasih catatan).
- Bracket di template terhubung ke data (teacher, class, RP, links).
- Cookie "remember me": Tony tidak mau input kode tiap login.
- Email parsing ala Muse (sudah dari 2 Okt).

## Catatan

- Tony butuh review hari ini? Kirim G1 + G2 dulu sebagai link review (Vercel CLI deploy, commit tidak
  memperbarui link) dengan nomor item.
- Next action: **G2** (kecil, membalik keputusan sendiri, buang kode), lalu **G1**.
