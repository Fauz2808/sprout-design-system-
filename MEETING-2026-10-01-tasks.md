# Meeting 2026-10-01: Venmo, portal coordinator, CMS, kalender, to-do keluarga

Dua call hari ini:

- **A. Venmo Links and Parent Portal Feedback** (Tony, Ahmad, 6 menit, terpotong di tengah).
  Sumber: `~/Downloads/Venmo Links and Parent Portal Feedback Transcription.vtt`.
- **B. CMS, Calendar, and Family To-Dos** (Tony, Mohit, Ahmad, Syed, 51 menit).
  Sumber: `~/Downloads/CMS, Calendar, and Family To-Dos Transcription.vtt`.

Lanjutan dari `MEETING-2026-09-30-tasks.md`.

## Yang terjadi

1. **Venmo minta 4 digit terakhir nomor HP.** Waktu parent Venmo orang yang belum pernah dia
   bayar, Venmo minta 4 digit terakhir nomor HP penerima. Tony nunjukin dua SMS parent yang
   nanya ke dia di tengah bayar (*"it's asking for the last four digits of your phone number to
   confirm"*). Room parent harus bisa isi handle **dan** 4 digit itu, dan halaman donasi harus
   menampilkan nama (*"It needs to say Anthony Martin"*), Open in Venmo, Copy, plus 4 digitnya.
   [A 00:00–02:24]
2. **Portal coordinator terasa menyalahkan orang.** Blok "Needs your attention: only the room
   parents who haven't sent the Staff Appreciation email" ditolak: *"It's kinda showing the bad
   actors... I just want it to be more neutral."* Yang dia mau: email status dan funds raised
   dalam satu tabel. Dia juga belum tahu dari mana "3 of 6 sent" itu bisa diketahui. [A 03:42–04:27]
3. **Room Parents di coordinator = list seperti tab Parents**, dengan info kontak, bukan kartu.
   Dan bisa kirim email dari situ. [A 04:27–05:06]
4. **Email log: "a decent start"**, tapi Tony mau bisa langsung lihat siapa yang sudah kirim
   email. [A 05:07–05:39]
5. **Previously sent di Compose Email: klik masuk, lihat open rate per parent**, siapa yang buka
   dan siapa yang belum. [A 05:39–06:05]
6. Call A terpotong saat Tony mau buka feedback dia dari Roam. **Sisa feedback coordinator belum
   kita terima.**
7. **Mohit sudah:** Gmail di satu tempat; log donasi tanpa Gmail connect memunculkan popup
   konfirmasi; data dibagi per network (co-room parent Tony sekarang bisa lihat fundraising);
   directory sekolah menampilkan anggota grup + tag; dashboard menampilkan admin per grup; foto
   profil, activities, dan minimal satu anak wajib di sign up. [B 01:11–08:55]
8. **Email donasi: kotak hijau "has raised $506" dibuang seluruhnya.** *"You could just get rid
   of all of that, the whole green thing."* Sisanya Tony suka. [B 03:36–05:30]
9. **App (build baru):** chat list hanya menampilkan event Parent Invitation atau yang dibuat
   dari mobile, No RSVP / Students only tidak (sesuai B2). All day tampil "All day" di semua
   tempat, bukan 9AM. Kalender kelas yang menampilkan event: besok. Master calendar sudah masuk
   Daily Brief, kalender menyusul. No School perlu dibangun. Donation link di app, pakai ikon
   besar buatan Ahmad. [B 08:55–13:29]
10. **Nama ganda di header portal Mohit** ("Tony" muncul dua kali): satu dibuang. [B 14:00–14:25]
11. **Event creation (Sprout Assist): pakai UI rounded seperti event detail**, tanpa fade.
    Field bisa diedit, jadi tidak akan sama persis. Urutan: header satu baris, who's going,
    tanggal + jam, lokasi, deskripsi; yang opsional di bawah. Change cover dan Invite people
    sudah bagus; mungkin change cover dipindah ke atas di foto. *"Let's look at those options."*
    [B 14:27–18:09]
12. **Reminder / to-do keluarga direview layar per layar** untuk Syed, yang mulai bangun besok.
    Detailnya di D3. [B 18:35–41:17]
13. **Spouse yang nomornya sudah di Sprout** tapi belum terhubung: tampilkan orangnya dan
    langsung connect. Bukan untuk besok. [B 41:17–43:04]
14. **Join web di HP masih kaku, dan ini yang paling penting sekarang.** Tony sudah janji ke
    room parent mau kirim undangan class chat, dan belum bisa sampai alur ini lancar. Detail di
    D1. Mohit: kalau sudah login, lewati dan tampilkan "already a member" (besok). [B 43:44–49:41]
15. **Urutan kerja:** Syed bangun plus widget Daily Brief (voice + ketik) dulu, sebelum Sprout
    Assist event creation. Mohit: mobile web join, lalu kalender di app, lalu portal room parent.
    [B 40:40–41:17, 50:24–51:18]

---

## P0 · Portal room parent, Venmo (dikerjakan duluan)

- [x] **C1 Venmo: nama + 4 digit terakhir nomor HP.**
  - Form Donation Links, method Venmo: @handle, **Name on the Venmo account**, **Last 4 digits of
    the phone**. Ketiganya wajib. Field 4 digit hanya terima angka, dan nomor lengkap yang
    di-paste (`(512) 555-7006`) otomatis jadi `7006`. Sengaja tanpa `maxlength=4`: itu memotong
    paste jadi `(512` sebelum angkanya diambil. Yang disimpan cuma 4 digit, bukan nomor lengkap.
  - Kartu method di portal: "Melody Ojeda · @melody-oj", "Phone ends in 7006". Venmo lama tanpa
    4 digit dapat baris amber "Add the phone's last 4 digits", tap = buka edit.
  - `donate.html`: baris Venmo bukan lagi satu link besar. Nama di sebelah handle, kotak *"If
    Venmo asks for the last 4 digits of their phone · 7006"*, tombol **Open in Venmo** + **Copy**
    (copy `@handle`). Venmo lama tanpa 4 digit: kotaknya tidak muncul, tidak ditebak.
  - `spec/22-donation-methods.md`: bagian baru "Venmo: name and the last 4 digits", aturan
    validasi, stored shape (`name`, `last4`), catatan untuk data Venmo yang sudah ada di database.
  - `tools/e2e-donation-methods.html`: 17/17 lulus. Termasuk 4 asersi Zelle yang gagal sejak
    30 Sep (tesnya lebih tua dari nama Zelle yang wajib, sekarang tesnya isi nama).
  - Dicek di browser: form 1440 px, kartu portal, `donate.html` 375 px tanpa horizontal scroll,
    console bersih.
- [x] **C2 Email donasi: buang kotak hijau total kelas** (item 8). Mohit sudah membuangnya di
  build-nya, tapi template kita masih punya, jadi build berikutnya dari spec akan
  memunculkannya lagi. Dibuang dari `emails/donation-confirmation.html`, sample-nya,
  `donationEmailData()` di `index.html`, dan `spec/23` (variabel `classRaised` dihapus, ditulis
  "Removed 1 October"). Preview email di portal dicek: tidak ada "raised", tidak ada `{{` sisa.
- [x] **C3 Rilis C1 + C2 ke Mohit.** _(1 Oct: dirilis **v2026-10-01.1**, item 20–21 di issue #2.)_
  `./tools/release.sh`, lalu komentar di issue #2. Generator cuma akan bilang "spec/22, spec/23
  updated", jadi kirim ringkasan ini:
  > Venmo now has two more required fields: name on the account, and the last 4 digits of its
  > phone (Venmo asks parents for it on a first payment). The donate page shows both, with Open
  > in Venmo + Copy. Existing Venmo rows have no last 4: show "Add the phone's last 4 digits" in
  > the portal, never invent one. Spec: spec/22. Also, the donation email's green "has raised"
  > box is gone from the template and spec/23, matching what you already removed.

## P0 · Mobile web join (Tony: "the most important thing right now")

- [x] **D1 Desain ulang join web di HP** (`chat.html`, lihat `spec/24-web-group-chat.md`).
  - Tombol Send besar diganti **check mark bulat** di atas, supaya tidak loncat-loncat saat
    keyboard buka-tutup dan ada ruang untuk CAPTCHA.
  - CAPTCHA harus kelihatan, tidak ketutup CTA.
  - Kursor + keyboard aktif langsung waktu halaman dibuka, tanpa tap.
  - Kode 6 digit: autofill dari keyboard, **auto submit**, langsung "You're in", download Sprout.
    Tidak ada tombol verify.
  - "Request to join" jadi **"Join"**.
  - Ikon di atas: dibuang kalau tidak muat bersama CAPTCHA (Tony: dua-duanya, atau minimal yang
    atas). Mohit boleh memutuskan dari ukuran nyata.
  - Cek di layar kecil (bukan Pro Max), keyboard sekitar 30% layar.
  - Begitu desain jadi, Mohit langsung implement. Kirim lewat release + issue.
  - **Dirilis v2026-10-01.2**, item 22 di issue #2.
  - **Dikerjakan 1 Oct (`chat.html`):** Phone + Code jadi satu layar ringkas.
    Brand mark, kartu kelas, footer disembunyikan; kelas jadi satu baris di header (back ·
    foto 30 px + nama kelas · check mark 40 px). Check mark mati sampai 10 digit **dan** CAPTCHA
    beres. CAPTCHA (stand-in 304 × 78, ukuran reCAPTCHA v2) langsung di bawah field. Fokus
    sinkron di tap yang sama, jadi keyboard iOS langsung naik (dulu `setTimeout`, iOS menolak).
    Code tanpa tombol: digit ke-6 submit, "Checking", lalu Joined atau "That code didn't work"
    (field dikosongkan + fokus lagi). Joined: kartu kelas tinggal header, tombol App Store /
    Google Play masuk layar pertama iPhone SE.
  - Dicek 375 × 667: header + field + CAPTCHA selesai di ~303 px, muat di ~330 px sisa layar SE
    saat keyboard + autofill bar naik. Desktop oke, console bersih, semua jalur (back, refused,
    tanpa CAPTCHA, member, new, signed in) lulus. Ikon atas tidak perlu dibuang: brand mark
    dan foto besar hilang otomatis di dua langkah ini.
  - spec/24 (bagian "Changed 1 Oct", tabel flow, rule 4: token sekali pakai, Resend butuh token
    baru) + `review/chat-flow.html` (state baru 2a Ready dan 3b Wrong code).
  - Terbuka: warna check mark. Tony menyebut "blue check mark" untuk halaman spouse di app;
    halaman web ini pakai hijau brand. Konfirmasi ke Tony.

## P0 · Reminder / to-do keluarga, dev-ready untuk Syed besok

- [x] **D3 Rapikan reminder dan taruh di bagian dev-ready** (`08 …/Home/daily-brief-family-reminders.html`
  dan teman-temannya). Yang Tony sebut, berurutan:
  - Buang subheader, redundan. [18:38]
  - Belum ada spouse: banner "Your spouse is not connected" jadi hal pertama, **di atas** to-do
    list. Foto di item hanya muncul kalau spouse sudah terhubung. [18:50–19:58]
  - Ukuran avatar diseragamkan (Ahmad: 40 px). [20:28, 32:24]
  - Plus → quick add. Belum ada spouse: contoh copy "Remind me to pick up Presley from school at
    2PM today", bukan "my husband". [20:28–21:02]
  - Type it → sheet dengan keyboard, kursor di field reminder, waktu/tempat opsional, **For
    default Myself**, field lain kosong, Done mati sampai ada teks. Kalau ruang sempit, Done jadi
    check mark di atas. Done → balik ke Daily Brief + konfirmasi. [21:02–24:24, 23:01]
  - Belum ada spouse: pilihan spouse di For dibuat disabled (haze), atau CTA "invite your spouse"
    (ide Ahmad, Tony oke, *"I just don't wanna lose a day on that"*). [24:24–25:38]
  - Halaman invite spouse: buang Skip, Send invite jadi **check mark biru** seukuran tombol back,
    buang "last step", judul "Add your spouse". [26:30–28:27]
  - Due: "Due today" merah, "Due tomorrow" kuning, sisanya **tanggal**: "Due Oct 13th".
    [28:51–30:34]
  - Yang dicentang tetap tampil sampai besok, lalu pindah ke Done. Riwayat Done per hari.
    [33:57–36:11]
  - Semua selesai: tetap header "To-do list" / "Family to-do list" + plus. "You're all caught up"
    dengan ikon check (yang sama dengan "free day"), lalu "See what you've done". Buang "Tap to
    add a reminder?". [36:11–39:15]
  - User baru, kosong: "To-do list · Start adding to-dos here". Tap empty state juga membuka add,
    jadi dua-duanya jalan. [39:33–40:38]
  - Satu nama saja: to-do **atau** reminder. Tony: *"now we're saying reminders. We're saying
    to-dos before."* Usul: "to-do" untuk list, "reminder" hanya untuk aksi bilang ke pasangan.
  - Buang layar yang tidak dipakai lagi. [40:40]
  - Kirim ke Syed (app, bukan portal): link review + daftar ini.

  - **2 Okt, dikerjakan di Figma `13266:240565` (Dev Ready):** section ditata jadi `1 · Individual` dan
    `2 · Family`, tiap layar berkode + catatan. Copy: chip "Due Saturday" → tanggal (9), "Spouse" → "spouse"
    (10), "to-do’s" → "to-dos", "See what have done" → "See what you’ve done" (3), link Done disembunyikan di
    user baru. Satu nama: sheet "Quickly add a to-do." + field "To-do" (6 + 4); "reminder" tinggal di kalimat
    yang diucapkan ("Remind my husband…"). Wajah di baris 28 → 40 px lewat komponen `DB / Avatar`, slot wajah
    64 px di `DB / Reminder Row` supaya judul sejajar; 6 baris yang di-detach diganti instance; foto Tony/Dana
    disamakan. Duplikat 242486 dihapus, 2B·3 default Myself. Blob lama → `DB / Thinking Orb` (file-wide).
    Sisa: kirim ke Syed (teks siap di chat), 14 baris detach + section lama di Exploration Page belum disentuh.
## P1 · Punya kita

- [x] **D2 Event creation UI baru (Sprout Assist)**, 2–3 opsi untuk Tony. Rounded seperti event
  detail, tanpa fade, field bisa diedit. Header satu baris, who's going, tanggal + jam, lokasi,
  deskripsi, opsional di bawah. Opsi yang beda nyata: change cover di bawah field, atau di atas
  di foto (supaya field lega). Untuk Syed, setelah plus widget.
- [x] **C4 Previously sent di Compose Email: buka email, lihat siapa yang buka** (`index.html`,
  kartu Previously Sent). Detail per email: daftar parent, Opened / Not opened, open rate.
  Tanya Mohit dulu apakah Gmail API bisa memberi data open; Gmail tidak punya open tracking
  bawaan, jadi butuh pixel. Kalau tidak bisa, desainnya jangan menjanjikan angka itu.
  - **Dikerjakan 1 Oct (belum dirilis):** baris Previously Sent bisa diklik, "Opened by 3 of 5" + bar.
    Popup **Sent email**: open rate / opened / not opened yet, filter Everyone · Opened · Not opened,
    per parent "Opened Sep 12 at 8:41 AM" / "Not opened yet"; parent tanpa email = "No email on file,
    not sent" dan tidak dihitung. Field baru `to`, `teacher`, `opens`. spec/30 "Decided 1 Oct": Gmail
    tidak punya data open, butuh pixel unik per penerima = satu email per parent, bukan BCC. Kalau
    Mohit tidak bisa, UI ini jangan dibangun.
- [x] **C5 Coordinator: netral, bukan daftar yang belum.** `coordinator.html` Overview: buang
  blok "Needs your attention" dan KPI "Haven't sent yet". Satu tabel semua kelas: room parent,
  email status, funds raised. Pertanyaan untuk Tony: "3 of 6 sent" datang dari mana (template
  coordinator yang di-push lalu dikirim lewat portal?), karena itu yang menentukan tabelnya.
  - **Dikerjakan 1 Oct:** blok "Needs your attention" + KPI nudge dibuang. Satu tabel semua kelas urut
    grade: room parents, "Sent Sep 24 by Lydia" atau "Not sent yet" (abu, bukan amber), raised. KPI:
    raised, "3 of 6 classes sent" (dihitung dari template yang dikirim lewat roomparent.com), "9 of 12
    on roomparent.com". Semua dari satu array data, jadi angka antar halaman tidak bisa beda.
- [x] **C6 Coordinator Room Parents = list seperti tab Parents**, dengan kontak, bukan kartu.
  Pilih room parent → kirim email dari situ.
  - **Dikerjakan 1 Oct:** tabel seperti tab Parents (nama, kelas, telepon, email, status) dengan
    checkbox, "Email N selected" / "Email all room parents" → compose dengan template. Di HP jadi kartu.
- [x] **C7 Coordinator Email log: siapa yang sudah kirim** terlihat langsung, tanpa buka modal.
  - **Dikerjakan 1 Oct:** Email Log jadi tabel dengan kolom pertama **Sent by** (foto, nama, kelas),
    email dari coordinator ikut masuk. Popup per room parent dan per kelas diambil dari data yang sama.
  - **2 Oct: coordinator BUKAN konsep, dibangun.** Label konsep dibuang (halaman, spec, issue: koreksi
    ke Mohit). spec/31-coordinator-portal.md. Ikut dibetulkan: nama ganda di top bar, tab bar di HP
    (sebelumnya tidak ada navigasi sama sekali), Edit template benar-benar edit. Generator handoff
    sekarang melacak coordinator (`coord-*`, `coord.*`). **Dirilis v2026-10-02.2**, item 25.
  - **2 Oct, C7 lanjutan (Ahmad: "kita mau bisa buka email nya"):** baris Email Log bisa dibuka →
    popup Sent email sama seperti Previously Sent di portal + tab Email (isi email). Kolom Opened
    "19 of 24". Ikut dibetulkan: "Preview / Keep editing" nyasar di bawah Compose Email desktop.
    **Dirilis v2026-10-02.3**, item 26–27.
- [x] **C8 Minta sisa feedback coordinator dari Tony** (call terpotong saat dia buka Roam).
  Kerjakan C5–C7 setelah ini, supaya tidak dua kali.
- [x] **D4 Spouse sudah ada di Sprout:** ketik nomor → tampilkan orangnya → connect. Nomor yang
  belum di Sprout tetap dapat SMS seperti sekarang. Tidak untuk besok.

## P2 · Kecil / menunggu

  - **2 Okt:** dibuat di Figma `13266:240565`, baris 1D (kartu orangnya, Request sent, Accept di sisi Dana).
- [x] **C9 Nama ganda di header portal.** Prototipe kita juga punya dua: sidebar bawah "Tony M. ·
  Room Parent" dan pojok kanan atas "TM Tony M.". Tanya Mohit mana yang dia buang, lalu samakan
  di prototipe supaya spec tidak mengembalikannya.
  - **Dikerjakan 2 Oct (belum dirilis):** nama di pojok kanan atas dibuang (tidak bisa diklik, persis
    kata Tony); akun desktop cuma di sidebar bawah. Ketemu sekalian: di HP My Profile dan Sign Out
    tidak bisa dicapai sama sekali. Sekarang ada di bawah drawer More. spec/30.
  - **Dirilis v2026-10-02.2**, item 24 di issue #2.
- [x] **C10 Konflik: activities wajib?** Mohit bilang activities sekarang wajib di sign up. Tony
  30 Sep: *"I guess they don't have to add interest"*, dan spec/18 kita menulis interests
  opsional. Kalau "activities" = interests, salah satunya harus berubah. Tanya Tony.

---

## Punya Mohit (track, bukan kita)

- Mobile web join (D1), first order of business. Sudah login → "already a member" (besok).
- Kalender kelas di app menampilkan event (besok), desain kalender sesuai yang baru.
- Master calendar → kalender (Daily Brief sudah). No School.
- Donation link di app, pakai ikon besar Ahmad.
- Buang nama ganda di header portal.
- Lalu portal room parent: C1 + C2 setelah rilis.

## Syed

- Besok: plus widget Daily Brief (voice + ketik) dari D3, lalu spouse connection.
- Setelah itu: event creation UI baru (D2).

## Tony sendiri

- Kirim fundraising ke co-room parent untuk dicek (setelah fix network).
- GitHub thing, "a real promise", hari ini.
- Tunggu jawaban Ellen.
