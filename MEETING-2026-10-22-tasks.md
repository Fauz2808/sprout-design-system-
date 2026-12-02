# Meeting 2026-10-22: review to-do dari email (pakai konten Mohit), Happening today hero + baris, member belum onboarding, reward invite

Hadir: Tony, Mohit, Ahmad.
Sumber: `~/Downloads/Daily Brief, Directory, and Family Invites Transcription.vtt` (00:00–01:11:18).

Lanjutan dari `MEETING-2026-10-21-tasks.md` (termasuk bagian "Tambahan 22 Okt").

## Prioritas (Tony)

1. **Daily Brief dulu.** "Daily brief is our priority right now." Yang paling besar: ringkasan email lalu cara to-do
   dibuat. "Just use Moet's design for inspiration on what needs to be there... I think you nailed the content."
   [01:10:32, 01:10:47]
2. **To-do dari email harus benar dulu, event dari email belakangan.** "Let's make sure we get the to dos right first,
   and then we can worry about the events." [55:10–55:45]
3. **Kelas berikutnya didorong setelah build perbaikan masuk.** ~80 parent sudah di Sprout; Tony akan pakai angka itu
   untuk mengajak room parent lain. [10:30–11:30, 22:14–23:00]

## Yang terjadi

1. **Notifikasi meniru gaya iOS bawaan.** Tony setuju: banyak user Apple sudah terbiasa. Mohit sudah memperbaiki.
   Ukuran pesan DM dicek Tony, aman. [00:00–02:57]
2. **Directory, tab "All" = semua orang di sekolah itu** (contoh Kiker: 41 orang), bukan hanya grup yang kamu ikuti.
   Grade dan subgroup untuk menyaring lebih spesifik. Mohit tanya, Tony konfirmasi: sudah benar. [03:17–07:00]
3. **Member "undefined" di directory.** Parent yang join lewat link web (nomor + OTP) tapi belum membuka app untuk
   menyelesaikan profil tampil "undefined" dengan avatar huruf "U". Tap salah satunya = app crash (karena data lokasi).
   Sekarang mereka di bawah list. **Tidak disembunyikan** (hitungan member terpisah, dan Tony bilang tidak perlu).
   Tony minta UI yang ramah, bukan teknis ("incoming parent, on the way"), lebih suka stock image daripada huruf.
   Mohit usul blur; Tony condong ke stock image. **Tugas Ahmad.** [07:18–11:30]
4. **Perbaikan Gmail sync (Mohit):** sebelumnya generate task yang sama berulang dan maksimal 10 task. Sekarang email
   baru dapat badge "New", Generate hanya untuk email baru, "Include all" untuk generate ulang semuanya (Mohit belum
   yakin ini perlu; tunggu pemakaian). User lama harus disconnect lalu connect ulang sekali. [11:51–15:55]
5. **Syed sudah mulai desain baru untuk alur ini; Mohit merge besok.** [13:56]
6. **Ringkasan AI menulis "the link page didn't load for the summary"** padahal link-nya ada (group chat kelas,
   SignUpGenius Miss Taylor). Mohit: kalau link eksternal tidak bisa dibaca, jangan ditulis di teks. [16:28–17:46]
7. **Event dari email belum ada.** Contoh Apex Fun Run (08:40–09:30) kandidat Upcoming Events; harus ada di dua tempat
   (event + reminder). Belakangan. [17:46–18:10, 24:51–25:50]
8. **Sekitar separuh user mengundang spouse.** Tony senang, fiturnya dipakai. [19:17–19:29]
9. **Admin panel: lihat reminder/event yang dibuat.** Mohit tambah modul: jumlah dibuat + jumlah user unik, klik untuk
   detail. Tony: "I just wanna see if it's growing." [19:29–20:25]
10. **Tag room parent di app sudah diperbaiki** dan list diurutkan alfabetis. Penyebab: status "partial" (profil belum
    lengkap) tidak dihitung sebagai user di satu tempat; sekarang accepted + partial = user. [20:30–22:10]
11. **Build perbaikan besok dari branch live** (bukan branch Gmail): masalah tanggal/jam, desain chat, empty screen
    untuk user baru. Submit besok supaya kelas berikutnya dapat semua perbaikan. Gmail menyusul di build lain.
    [22:14–23:00]
12. **Reminder dari portal tampil di app, hapus = hilang di dua sisi, push masuk.** Tapi di app hanya "Testing, due
    today", **tanpa "from Miss Cruzona's class"**. Mohit: kemungkinan hilang waktu menambah from/to. [23:06–24:50]
13. **"Your invitations" di Daily Brief belum dihapus**, Mohit hapus besok + rapatkan spacing. Invite tidak relevan
    sejak Sprout Assist berubah. [25:45–26:30]
14. **Tombol Connect Gmail di Daily Brief:** muncul lagi di bawah kalau user tekan Not now. Mohit ke Ahmad: **pakai
    ikon (logo) saja di tombol Connect Gmail**, karena pernah ditolak dengan ikon lain. Layar login Google cuma
    placeholder, tidak perlu didesain. [26:37–28:15]
15. **Daily Brief / ringkasan email (inti meeting):** [28:25–46:50]
    - Filter Today / Yesterday / 7 days / 30 days: Tony tanya kenapa perlu. Mohit: tiap filter = generate ulang dari
      email periode itu = token tambahan, karena task bukan 1 email = 1 task tapi ringkasan dari semua email.
    - Tony bingung kenapa layar ringkasan Ahmad perlu ada; sebaliknya **suka layar ringkasan teks Mohit**: "I just
      wanna see it do its homework." Ditemukan 7 email, ringkasan per email dalam bahasa manusia, lalu Generate to-dos.
    - **Struktur review to-do yang benar** (dari screenshot Mohit): to-do yang jelas, checkbox jadi elemen utama,
      sumber email, deskripsi, link (dengan nama), tanggal/jam kalau ada, "Already added" untuk yang sudah ditambah.
      "I want it to be more about the tasks that it generated versus saying where it came from first."
    - **Pilih untuk siapa per to-do pakai dropdown sungguhan di baris itu**, bukan popup sheet. Satu kali pilih untuk
      semua tidak cukup.
    - Edit hanya judul, tanggal, jam (usul Ahmad + Mohit, AI paling sering salah di situ). Deskripsi tidak bisa
      diedit. Delete to-do juga ada. Tony oke.
    - Sesudah Add to-dos: ke home dengan to-do terisi. Tap to-do = detail.
    - **Spouse:** to-do dari dua Gmail digabung jadi satu daftar review; siapa pun yang buka duluan memilih dan
      menambah, keduanya dapat. Parent satunya, kalau buka push sesudahnya, lihat "Lydia added the to-dos for today".
      Alasan: parent yang proaktif tidak boleh bergantung pada parent yang emailnya menerima info olahraga. Mohit
      perlu tes dulu apakah bisa. [43:25–46:20]
16. **Events UI (Happening today), konsep v1/v2/v3 Ahmad:** [46:55–54:50]
    - Kartu besar = prioritas hari ini, yaitu event yang punya to-do (contoh Picture day). Dipakai untuk all-day.
    - Event lain di bawahnya pakai gaya baris dengan label asal yang jelas, judul, catatan (siapa yang datang ke
      Parent-teacher night, soccer: cleats and water, class shirt order form due Friday). Tampilkan jam atau "All day".
    - **Hapus judul "Also today" dan pemisahnya**, gabung jadi satu blok supaya tidak terbaca sebagai section lain.
    - **Hapus "Up next"**, cukup jam (Happening today, 8:30).
    - **Label "Before school" harus dinamis** (sekolah, olahraga, ulang tahun). Kalau statis, ganti jadi sesuatu seperti
      "Reminder" atau "To-do".
17. **Event dari email: ditunda.** Ahmad sync dengan Mohit nanti soal kelayakan. [55:10–55:45]
18. **Carousel onboarding:** Tony suka alurnya. "Remind each other in seconds" → **"Set family reminders"** (berarti
    untuk diri sendiri atau spouse). "Wake up to your family's brief" dan teks Connect Gmail ("turns teacher and coach
    emails into to-dos. You pick which ones to add") oke. [55:49–57:50]
19. **Invite + reward merch:** [57:55–01:10:30]
    - Undang 10 parent = Sprout hat + **tote bag** (bukan t-shirt), tiap 10 parent dapat satu set lagi. Barangnya
      sudah ada di Tony; dipakai = promosi gratis.
    - **Tampilkan foto asli barangnya.** Tony sudah kirim foto hat + tote (latar meja berantakan, rapikan dengan AI).
    - Tony tidak suka tombol "Invite parents" sekarang; pakai gaya kartu "ad" yang Ahmad tunjukkan + tracker hadiah.
    - Teks pesan iMessage: versi Tony ("I started using Sprout for all my kids' stuff... the group is free and a lot of
      parents are starting to join"), bukan "I set up our family on Sprout".
    - **Badge class connector = badge Sprout (logo) yang dulu untuk donasi**, bukan bintang. Donasi tidak dibangun
      ("We'll make money in different ways"). Badge tampil di sebelah nama di directory, pemegang badge di atas list.
    - **Reward unlocked:** wajah user + badge muncul dengan animasi, lalu foto hat + tote, lalu "Add your address".
      Tidak ada pilihan ukuran.
    - Popup invite "One week on Sprout" membingungkan Tony; maksudnya satu minggu sesudah share link (progress +
      peluang merch). Teks diganti.
    - Sheet "Your first week with Sprout" (rate + share) prioritas lebih rendah, tetap dipakai.

---

## A · Ahmad

Urutan: A1 (prioritas Tony) → A2 → A3 → A4. A5 dan A6 kecil, sisipkan.

- [x] **A1 Redesign ringkasan email + review to-do (PALING PENTING).** **Approved Ahmad (22 Okt).**
  *Sesudah approve:* yang lama dihapus (B·2, B·3, B·3a, B·4, B·5, catatan Filter rules, baris N1, 19 node). B2·1–B2·4
  sekarang di baris B: B·1 → B2·1 → B2·2 → B2·3 → B2·4 → B·6 → B·7 → B·8 → B·9. Celah ditutup (baris C, D, section 5,
  Exploration Onboarding naik 2640 px). Link B·1 → B2·1 ditambah. Chip "Me" di B·7 (`14318:24322`) dan 6·2 (3 chip)
  dulu membuka B·3a; link-nya dilepas, lalu **keempat chip diganti jadi dropdown yang sama dengan B2·2** (putih, garis
  border/default, radius/md, avatar 20, Subhead/3, caret 14). Teks 6·2 "tap a face to change" → "3 of 4 selected". Salinan B·3 di luar section (`14357:195619`, x52707) tidak
  disentuh, kemungkinan kerjaan Ahmad.
  Baris baru **B2** di section 3 `13997:20086`, tepat di bawah baris B (N1, C, D, section 5 dan Exploration Onboarding
  digeser turun 1300 px). Konten dari screenshot Mohit, nama orang fiktif (Miss Taylor, Lincoln PTA, Ellen Price).
  - **B2·1** `14369:25491` School updates: "Read 120 emails · 7 from school", satu kartu per update (judul, chip
    tanggal, ringkasan bahasa manusia, From pengirim · subjek), Generate to-dos. Tanpa filter.
  - **B2·2** `14370:24265` Pick your to-dos: kartu per to-do, checkbox utama, judul Heading/4, chip tanggal,
    deskripsi, pil link bernama, lalu logo Gmail + sumber dan **dropdown "Me / Both"** (bordered select, bukan chip).
    Tidak dicentang = dropdown redup; sudah ada = tag hijau "Already in your to-dos". Add 6 to-dos → B·6.
  - **B2·3** `14370:214600` dropdown terbuka tepat di bawah tombolnya: Myself / Dana / Both, pilihan aktif dicentang.
  - **B2·4** `14370:214933` parent kedua: "Dana added today's to-dos", daftar yang sudah ditambah + untuk siapa, lalu
    hanya email yang masuk sesudahnya. Add 1 to-do → B·6.
  - Prototype: Generate → B2·2 → dropdown race-day → B2·3 → opsi → B2·2. Catatan baris B: B·2/B·3/B·3a diganti B2.
  - Audit 351 node: 0 fill/stroke/teks/shadow lepas dari library lokal.
  - *22 Okt (Ahmad: banner "Dana added" B2·4 terlalu simpel):* 3 opsi di kanan B·9, kolom `14380:23881`, menunggu
    pilihan Ahmad, B2·4 belum diubah. A `14380:23884` hijau solid + badge centang di wajah Dana + stat "4 added / 1 new
    for you". B `14380:23903` kartu putih + rincian untuk siapa (1 for you / 1 for Dana / 2 for both). C `14380:23934`
    satu baris status hijau muda yang bisa di-tap. Audit: 0 masalah.
    Perbandingan HTML: `08 - Generated Screens/Home/b24-dana-added-banner-options.html`.
    **Dipilih Ahmad: B.** Banner B (`14380:23903`) sekarang di B2·4 menggantikan banner lama; kolom opsi A/C dihapus.
    Audit B2·4: 0 masalah. Catatan: banner lebih tinggi, jadi kartu "New since Dana's review" sekarang di bawah lipatan
    (perlu scroll).
  - Belum: Mohit harus tes gabung dua Gmail (B2·4 bergantung ke situ); "Include all" Mohit tidak dimasukkan.
  Rencana awal: Inspirasi = layar Mohit (screenshot dari Mohit
  di call; Tony juga sudah screenshot). Section 3 `13997:20086`, alur B (B·3 `14228:21508` … B·9).
  - Layar 1 ringkasan teks: "Found 7 school emails", ringkasan per email dalam bahasa manusia, sumber, tombol
    Generate to-dos. Tidak ada aksi lain.
  - Layar 2 review: to-do jelas dulu, checkbox utama, lalu sumber email, deskripsi, link bernama, tanggal/jam,
    state "Already added".
  - Untuk siapa = **dropdown inline per to-do** (Myself / Spouse / Both). Chip "Me" + sheet B·3a sekarang = popup,
    Tony tidak mau popup. Ganti jadi dropdown di baris.
  - Edit judul/tanggal/jam + delete (B·7–B·9 sudah ada, cek tetap cocok). Deskripsi read-only.
  - Add to-dos → Daily Brief terisi → tap = detail.
  - Filter Today / Yesterday / 7 / 30 days: buang dari review (Tony mempertanyakan, Mohit: tiap filter = generate
    ulang = token). Konfirmasi ke Tony di update kalau ragu.
  - State spouse: satu daftar dari dua inbox; parent kedua yang buka push melihat "Dana added the to-dos for today"
    + daftar yang sudah ditambah. Section 6 `14270:21838` sudah punya "Dana already added this" per to-do; tambah
    state seluruh batch.
- [x] **A2 Happening today: hero + baris, digabung.** **Dibangun (Claude, 22 Okt); belum dicek Ahmad/Tony.**
  Arahan Ahmad: kartu prioritas B di atas, baris agenda A di bawah, satu kartu. Section 7 `14278:22097` (diganti nama
  "7 · Happening today (B on top + A rows, one card)"):
  - **7·1** `14282:22925` hari tenang: hero Pajama and Stuffy Day ("All day"), garis, lalu baris A Crossing Guard
    (Whole school · Day 2 of 5 · thank-you cards).
  - **7·2** `14282:23224` hari sibuk: hero Picture day ("8:30 AM", to-do order form), garis, lalu baris A Crossing
    Guard (All day), Soccer 3:15 PM, Parent-teacher night 6:30 PM (Dana is going).
  - "Up next ·", "Today ·", label "Also today", kartu terpisah, dan pil "Next" dihapus. Tinggi frame 7·2 disesuaikan
    supaya nav tidak menutupi isi.
  - Dihapus: konsep A (7A·1, 7A·2) dan C (7C·1, 7C·2) beserta catatannya. 7·D Event selected tetap, digeser ke kiri,
    catatannya tidak lagi menyebut A/B/C.
  - Audit dua kartu gabungan: 0 masalah.
  - *22 Okt (Ahmad: Happening today sudah bagus, To-Do belum ikut desain baru):* blok To-Do di 7·1 dan 7·2 diganti
    salinan blok dari B·6 section 3 (header "To-Do List", wajah pemilik inbox + badge Gmail, "From alamat pengirim",
    Done (0)). 7·1 to-do pertama = pajamas (sama dengan hero); 7·2 to-do pertama = "Send the picture day order form ·
    Due Fri" (sama dengan hero). Tinggi frame disesuaikan lagi. Hanya To-Do yang diubah.
  - *22 Okt (Ahmad: Happening today di section 3 belum ikut):* 10 frame Daily Brief di section 3 (A·1, A·2, A·4,
    C·1, C·2, D·1, B·6, B·7, B·8, B·9) sekarang pakai kartu gabungan 7·1 (hero Pajama and Stuffy Day + baris Crossing
    Guard) menggantikan timeline lama "Today · No School". Tinggi frame tetap 852 (isi terpotong, sengaja). Di 6 frame
    yang To-Do-nya tidak punya to-do pajamas (A·1, A·2, A·4, C·1, C·2, D·1) baris checkbox di kartu disembunyikan,
    tinggal baris bawa apa, supaya tidak ada to-do yang muncul di kartu tapi tidak ada di list. Audit: 0 masalah.
  - Label "Before school" di sheet 7·D (dua frame, sheet + latar) diganti **"To-do"**, sesuai Tony: label harus
    cocok untuk sekolah, olahraga, ulang tahun, dan email jarang punya jam. Catatan 7·D ditambah alasannya.
  Rencana awal: Section 7 `14278:22097`.
  - Kartu besar = event prioritas (punya to-do / all-day), dari konsep B.
  - Event lain = gaya baris dengan label asal + judul + catatan (yang ada Parent-teacher night / cleats and water /
    class shirt order form), jam atau "All day".
  - Hapus "Also today", hapus "Up next", satu blok.
  - "Before school" → label dinamis atau "Reminder" / "To-do".
  - Prioritas otomatis = event yang punya to-do.
- [x] **A3 UI member yang belum selesai onboarding (directory + list member).** **Dibangun (Claude, 22 Okt); belum dicek Ahmad/Tony.**
  Section "Undifined user" `14403:199032`, di kanan dua screen Ahmad (tidak diubah):
  - **A3·1** `14405:23815` directory tab All, discroll ke bawah: baris biasa terakhir (Sarah Becker), label "Still joining · 3",
    lalu 3 kartu "Incoming parent" dengan ikon clay orang+plus di lingkaran krem (stock image, arah Tony), sub = kelas yang
    dia join (Mrs. Taylor's / Mrs. Kruszone's / Kindergarten), chip "On the way", garis putus-putus, tanpa "0 meets".
    Tetap di bawah list dan tetap dihitung di "8 out of 16".
  - **A3·2** `14405:214872` tap kartu → sheet (bukan crash): ikon clay, "An incoming parent", "They joined Mrs. Taylor's class
    from the link and are still setting up Sprout. Their name and photo show up here once they finish.", chip kelas + tanggal
    join, Got it. Prototype: kartu pertama → sheet → Got it → A3·1.
  - Opsi blur (Mohit) tidak dibuat: butuh layer blur mentah, tidak ada effect style lokal untuk itu, dan Tony condong ke stock image.
  - Audit node baru: 0 masalah. Teks bawaan screen prod (nama, chip, header) masih tanpa text style, seperti di salinan Ahmad.
  Rencana awal: (directory + list member). Ganti "undefined" + avatar "U".
  Teks ramah non-teknis (arah Tony: "incoming parent, on the way"), stock image / avatar ilustrasi, tetap di bawah
  list, tetap dihitung. Tentukan juga apa yang terjadi kalau di-tap (sekarang crash; Mohit perbaiki crash-nya).
  Opsi Mohit: blur. Bawa 2 opsi kalau perlu, rekomendasi stock image.
- [x] **A4 Invite reward.** **Dibangun (Claude, 22 Okt); belum dicek Ahmad/Tony.** Section `13644:200138`, frame "Rewards ·":
  - **Settings** `14292:23031` (1 of 5) dan `14310:113686` (5 of 5): tombol hijau besar dihapus; satu kartu gaya "ad" dengan
    foto hat + tote Tony, "Invite 5 parents, get a free Sprout hat and tote", progress 1 of 5 / 4 to go, tombol Invite parents
    (ikon UserPlus) di dalam kartu, baris badge "Every 5 parents gets you another set, plus the Sprout badge". Versi 5 of 5:
    "Your free Sprout hat and tote are ready" + Claim Reward (ikon Gift). Pil "Class connector" di bawah nama pakai badge
    clover Sprout (gambar clover yang sama dengan badge di directory), bukan bintang.
  - **Popup** `14292:23145`: wajah diganti foto hat + tote, eyebrow "Your invite reward" (bukan "One week on Sprout"),
    5 parent, tote.
  - **Reward unlocked** `14292:23466`: wajah user + badge clover (catatan animasi pop 0 → 1.15 → 1, 400 ms), "You earned the
    Sprout badge", foto hat + tote, Add your address / Invite more parents.
  - **Klaim** `14305:23418` (ganti nama "Claim your Sprout hat and tote"): foto produk satu kartu, tanpa ukuran, "Send my hat and tote".
  - iMessage `13641:17038` sudah pakai teks Tony, tidak diubah. Catatan baru untuk Mohit: badge di directory + pemegang badge di atas list.
  - Foto diunggah ke Figma (`Asset · Hat + tote photo`, hash 9cb46d4c…); resolusinya 256 px.
  - *22 Okt (Ahmad: tambahkan reward ke kartu akhir brief):* komponen `DB / Invite Card` (`13644:1771`, 1 instance di
    "Brief end · Invite card") dua varian dapat foto hat + tote 64 px, eyebrow "Your invite reward", teks 5 parent + tote,
    dan progress: Empty "0 of 5 joined · 5 to go", Joined "2 of 5 · 3 to go" ("Invite 3 more parents..."). Tinggi frame
    brief-end disesuaikan. Audit komponen: 0 masalah.
  - Belum: frame Settings lama tanpa reward
    (`14287:22708` / `22950`) masih punya tombol hijau besar. Audit frame yang diubah: 0 masalah.
  Rencana awal: Figma: invite card `13644:200138`, day-7 sheet `13634:213791`, popup `14104:207697`.
  - Tombol "Invite parents" → kartu gaya "ad" + tracker hadiah.
  - Foto asli hat + tote dari Tony, rapikan latar dengan AI, satu gambar berdua. T-shirt diganti tote.
  - Badge class connector = badge logo Sprout (yang dulu untuk donasi), bukan bintang. Tampil di directory di
    sebelah nama; pemegang badge di atas list.
  - Layar reward unlocked baru: wajah user + badge pop (animasi), foto hat + tote, CTA "Add your address". Tanpa
    pilihan ukuran.
  - Pesan iMessage = teks Tony ("I started using Sprout for all my kids' stuff...").
  - Popup "One week on Sprout" → teks yang jelas: ini progress undangan seminggu sesudah share.
  - "Your first week with Sprout" (rate + share) tetap, prioritas rendah.
  - **Update Tony (22 Okt sore, chat):** "Let's also make it so they only need to invite 5 people to get the merch."
    Jadi **5 parent = hat + tote** (bukan 10). Foto produk dari Tony: tote "SPROUT Family First PARENT" + topi krem/hijau,
    sudah di latar putih bersih (tidak perlu dirapikan AI). Disimpan di
    `08 - Generated Screens/Home/assets/invite-reward/sprout-parent-tote-cap.png`. Resolusinya kecil (~270 px), minta versi
    asli ke Tony kalau dipakai besar.
  - Frame yang disentuh A4: section `13644:200138` (kartu akhir brief, Settings `14287:22708` / `22800` / `22950`, popup
    `14104:207697`, claim `14305:23418` masih "hat and T-shirt" + ukuran), section day-7 `13634:213791`.
- [x] **A5 Carousel: "Remind each other in seconds" → "Set family reminders".** **Selesai (Claude, 22 Okt):** judul slide `14023:23226` (sebelumnya "Set family reminders in seconds.") sekarang "Set family reminders.", sesuai kalimat terakhir Tony ("I would just say set family reminders"). Frame diganti nama. Section `14020:105494`, slide quick
  add. Kecil.
- [x] **A6 Tombol Connect Gmail = logo saja** **Selesai (Claude, 22 Okt):** tombol "Connect Gmail" di A·4 (`13999:20739`, muncul sesudah Not now) sekarang pakai logo Gmail asli (`Logo / Gmail`) lewat slot Icon Left. Continue with Google di A·2 dan onboarding `14029:25483` sudah pakai logo G asli dari sebelumnya. di semua tempat (Daily Brief, onboarding `14029:25483`, banner 3A).
  Cek dengan aturan branding Google; A·2 sudah pakai `Logo / Google · On dark` `14335:1507`.
- [x] **A7 Event dari email** **Diperbarui (Claude, 22 Okt, atas permintaan Ahmad); belum dicek Ahmad/Tony.** Section 5
  `14225:208675` sekarang ikut layar B2 yang sudah approved:
  - **5·1** `14421:23979`: ringkasan B2·1 + panel hijau "found" per update (event = ikon kalender + tanggal/jam, to-do = ikon
    centang). 7 email → 2 event, 5 to-do. Tombol "Review 2 events and 5 to-dos".
  - **5·2** `14421:24105`: pick screen B2·2, grup "Events · 2" dulu (chip "Event · Fri Oct 23, 8:40 AM", dropdown default Both)
    lalu "To-dos · 5"; donasi + lomba puisi tidak dicentang. "Add 2 events and 3 to-dos". Tanpa filter tanggal.
  - **5·3** `14421:215106`: Daily Brief baru (To-Do baru + kartu Happening today gabungan), 852 px, toast "2 events and 3 to-dos
    added"; Invitations disembunyikan di frame ini supaya Happening today kelihatan.
  - **5·4 / 5·5**: dropdown "Who is this for?" (to-do) dan "Who's going?" (event, default Both). Tanggal Apex Fun Run di 5·4–5·6
    disamakan jadi Fri Oct 23, 8:40–9:30 AM.
  - Catatan dan aturan untuk Mohit diperbarui (aturan 3: tanpa filter tanggal). Audit node baru: 0 masalah.
  - Masih "next step": Mohit belum membangun event dari email; Tony bilang to-do benar dulu.
  Rencana awal: sync Mohit soal kelayakan, sesudah to-do benar. sync Mohit soal kelayakan, sesudah to-do benar. Jangan dikerjakan sekarang.
- [ ] **A8 Update ke Tony ≥15 menit sebelum standup besok** (A1 + A2 + link node).

### Sisa per 22 Okt sore (task hari ini saja)

Selesai: A1 (approved), A2 (belum dicek Tony), banner B2·4 opsi B, A5, A6, A3, A4, A7 desain (belum dicek).

Belum:
1. **A8 Update ke Tony** ≥15 menit sebelum standup besok: A1, A2, banner B2·4 + link node.

## Tambahan 22 Okt sore · review desain Ahmad + Mohit (email summary + to-do)

Sumber: `~/Downloads/Email Summary and To-Do Design Review Transcription.vtt` (00:00–10:53).

Yang terjadi:
1. **Ringkasan harus seperti Muse.** Tony minta tampilannya sama dengan Muse: satu kartu "School updates", kalimat biasa per
   poin, tidak dikelompokkan per email. Kartu per update di B2·1 harus diganti. Tombol Generate di bawah sudah oke. [00:51–03:05]
2. **Kartu to-do terlalu longgar.** Di HP Mohit hanya muat ~2,5 to-do. Kurangi spasi, kecilkan teks kecil, baris pengirim
   (email, nama, Fwd subjek) jadi dua baris karena datanya panjang. [03:05–05:37]
3. **Label "New": tunda.** Sync pertama tidak perlu; sync berikutnya hanya menghasilkan dari email baru. Lihat nanti kalau
   memang perlu. [05:37–09:06]
4. **B2·4 (spouse sudah menambahkan): tahan**, tandai kuning, tunggu konfirmasi Tony sebelum dibangun. Mohit tanya apakah
   perlu, atau langsung ke Daily Brief. [09:43–10:27]
5. **Disconnect Gmail** dari Settings, sudah ada. Ahmad tanya: apakah to-do tetap ada sesudah disconnect? Belum dijawab. [10:37–10:53]

- [x] **R1 B2·1 jadi gaya Muse.** **Selesai (Claude, 22 Okt):** `14369:25491` judul "School emails", baris sync, SATU kartu
  "School updates" berisi 5 poin dengan awalan tebal (apa + kapan) lalu kalimat biasa; kartu per update, chip, dan baris
  "From" dihapus. Teks tebal = Subhead/1, sisanya Paragraph/1.
- [x] **R2 Kartu to-do lebih rapat + pengirim 2 baris.** **Selesai:** B2·2, B2·3, kartu di B2·4, dan 5·2: padding 12/14, jarak
  10, deskripsi Paragraph/3, pengirim Caption/3 dua baris ("pta@lincolnelem.org (Lincoln PTA)" / "Fwd: subjek"). Sekarang
  ~2,5 to-do muat di layar. Menu dropdown B2·3 digeser ulang.
- [x] **R1b Dua opsi tambahan ringkasan (Ahmad, 22 Okt).** Baris baru "B2·1 options" di section 3 (y3000, baris C/D,
  section 5, Exploration Onboarding dan "Undifined user" digeser turun 1300 px): **opsi A** `14431:23963` satu kartu per update
  (judul, chip tanggal, ringkasan, pengirim); **opsi B** `14431:24054` blok yang sama digabung dalam satu kartu "School
  updates" dengan garis pemisah. Audit: 0 masalah. **Diputuskan Ahmad: alur utama tetap gaya Muse (bullet); opsi A dan B hanya referensi, tidak dibangun.** Catatan baris di Figma sudah ditandai "reference only".
- [x] **R3 B2·4 ditahan.** Catatan B2·4 kuning, judul "ON HOLD", "Do not build yet: waiting for Tony to confirm".
- [x] **R5 Label New vs lama di fetch hari berikutnya + section 6 ikut desain baru (Ahmad, 22 Okt).** Section 6
  `14270:21838` (lebar 3058, tidak menabrak section lain):
  - **6·2a** `14436:24104` ringkasan pagi gaya Muse: satu kartu "School updates" + chip "3 new emails", hanya email sejak
    kemarin; di bawahnya kartu redup "Earlier this week · Already summarized".
  - **6·2** `14438:24067` pick screen B2·2: grup "New since yesterday · 4" (tag hijau New, tercentang) dan "Earlier · not added
    yet · 2" (tag abu "From Tue", tidak dicentang, dropdown redup). Pumpkin yang sudah ditambah Dana = tidak dicentang + wajah Dana.
  - **6·2b** `14438:215025` keadaan di-scroll supaya grup Earlier kelihatan.
  - 6·3 / 6·4: Happening today diganti kartu gabungan (6·3 baris checkbox disembunyikan karena list-nya tidak punya to-do pajamas).
  - Prototype: push 6·1 → 6·2a → 6·2 → Add → 6·3; slot di 6·4 → 6·2a. Catatan diperbarui. Audit: 0 masalah.
  - Ini label New untuk sync hari berikutnya (beda dengan label "New" Mohit yang ditunda untuk sync pertama).
- [ ] **R4 Tanya Tony:** sesudah disconnect Gmail, to-do dari email tetap ada atau ikut hilang? (pertanyaan sama dengan 3C/D).

## S · Punya Tony / Mohit (track)

**Mohit**
1. Build perbaikan dari branch live, submit besok: tanggal/jam, desain chat, empty screen user baru.
2. Fix crash tap member "undefined" (data lokasi).
3. Hapus "Your invitations" dari Daily Brief + rapatkan spacing (besok).
4. Ringkasan AI: jangan tulis "link didn't load" kalau link eksternal tidak terbaca.
5. Merge desain baru Syed untuk alur Gmail (besok).
6. Admin panel: modul reminder/event (jumlah + user unik + detail).
7. Reminder dari portal: kembalikan label "from Miss Cruzona's class" di app.
8. Tes gabung to-do dari dua Gmail spouse jadi satu daftar review.
9. Cek berapa parent yang bisa diundang (untuk tracker invite).

**Tony**
- Foto hat + tote sudah dikirim ke Ahmad.
- Siapkan kelas berikutnya; kirim ke room parent lain (angka ~80 parent, teaser video, website).
- Lihat build hari ini; putuskan kapan kelas berikutnya didorong.

## Catatan

- Transkrip menulis "Ahmed", "Moe", "Moet", "Moist", "Sayuri", "Roam", "Kyrie/Keiko/Geiger/Kaiger", "Cruzona/Carzona/
  Cardona", "Lydia": maksudnya Ahmad, Mohit, Mohit, Mohit, Syed, from, Kiker, kelas Miss Cruzona (ejaan belum dicek),
  istri Tony (nama dari transkrip).
- Ada suara berita berbahasa Indonesia yang bocor ke rekaman di 04:30–05:15 (mic Ahmad tidak di-mute); abaikan.
- Belum diputuskan: apakah "Include all" tetap ada (Mohit menunggu pemakaian); bentuk pasti state member belum
  onboarding (stock image vs blur).
- Pertanyaan terbuka dari 21–22 Okt yang tidak dibahas di call ini: push new to-dos vs Morning Brief (sama-sama
  7:00), otomatis vs review, jam brief tetap vs dipilih. Spouse sudah terjawab sebagian (satu daftar gabungan,
  siapa cepat dia yang pilih).
