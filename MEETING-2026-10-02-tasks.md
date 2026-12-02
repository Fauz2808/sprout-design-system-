# Meeting 2026-10-02: kalender Send to Parents, join web di HP, Venmo, video, notifikasi, growth

Hadir: Tony, Mohit, Syed, Ahmad. Kamis 1 Okt waktu Tony, Jumat 2 Okt pagi WIB.
Sumber: `~/Downloads/Sprout Product QA and Growth Planning Transcription.vtt` (51 menit).
Lanjutan dari `MEETING-2026-10-01-tasks.md`.

Mohit dan Syed libur besok (2 Okt). Mohit: CMS + tweak kecil sampai Senin, reminder Selasa.

## Yang terjadi

1. **Event dari portal tidak muncul di app sampai "Send to Parents" ditekan.** Mohit membangunnya
   sebagai draft/publish: bisa bikin banyak event, baru tampil di app setelah Send to Parents.
   Tony: *"send to parents, I think, was supposed to be... send an email... It's really not
   clear."* Dua jalan yang disebut: ganti copy (Mohit: "Published kind of thing"), atau kalender
   langsung update begitu disimpan. Mohit usul satu tombol yang membuka pilihan **send now atau
   schedule**. Tony ke Ahmad: *"I would try and rethink this."* [02:13–06:46]
2. **Modal Schedule Email salah untuk event non-RSVP.** Yang Tony lihat: tombol "Yes I'm going /
   I can't make it" muncul, dan baris "0 families not yet on the app, everyone sees this as an app
   invite", *"this wouldn't have this because it's not a thing."* "Send now" di dalam
   "Schedule email" terasa seperti tanggal nanti. [04:23–06:09]
3. **Compose Email: link dan default.** [06:46–08:21]
   - Semua link dicentang otomatis **kecuali Parent Consent Form.** Group chat kelas juga harus
     ikut dicentang. *"I would do all of them except for the parent consent form."*
   - Subject default "September updates from Miss Taylor": *"I don't want that."* Pesan juga
     dikosongkan: *"we just need to kinda leave that blank."*
   - Tony juga bilang *"The parent consent form, I don't think we need anymore."* Belum jelas
     apakah maksudnya cuma tidak dicentang, atau consent form tidak dipakai lagi.
4. **Notifikasi chat tidak sampai** (pesan AJ di Roam). Pesan Mohit sampai saat dites. [09:37–11:57]
5. **Notifikasi untuk core actions: Ahmad petakan + copy, first pass.** Setelah update app masuk.
   Contoh: reminder baru, undangan event baru, reminder dengan tanggal dan jam (misalnya jemput
   jam 2) harus bunyi pada waktunya. [11:59–13:05]
6. **Popup donasi berulang-ulang sudah dibetulkan Mohit.** Mohit: log donasi butuh *"typing
   search"*. [13:05–14:18]
7. **Join web di HP (Mohit):** [14:29–20:10]
   - Safari tidak mengizinkan keyboard terbuka otomatis, harus di-tap. Chrome bisa.
   - Join di club (bukan subgroup) hanya menampilkan admin, karena club dan subgroup mengambil
     anggota dengan cara berbeda. Mohit yang betulkan.
   - **Tombol check mark di pojok terpotong** saat isi nomor + CAPTCHA. Tony curiga URL bar
     Safari. *"You're gonna have people that are gonna be like, I put in my number. What do I do
     now?"* Tony: *"just make sure that's lower."*
   - Ahmad: build Mohit beda dari desain. Mohit: *"It's okay on web. It's not on mobile... Content
     is not reduced."* Artinya brand mark / kartu kelas masih tampil di HP, padahal spec/24 sudah
     menyembunyikannya di langkah Phone dan Code.
8. **Syed:** reminder UI Daily Brief sedang jalan, lanjut Senin. Urutan Tony: betulkan check mark
   di mobile web dulu, lalu reminder Daily Brief + wiring. [20:12–21:01]
9. **Video 6 (parent story), feedback Tony.** Ahmad akan buat ulang, ~30 menit. [21:01–24:50]
   - Setelah voice, tampilkan **push notification turun di HP Matt**, baru kemudian masuk Daily
     Brief. *"People are gonna wanna know that they're getting notified, not just that it's in a
     brief that they're not looking at."*
   - Buang carpool (bentrok: jemput Presley, tapi ada carpool pickup Mia hari itu).
   - "Bring towels for water day" diset ke **Friday**.
10. **Video room parent:** Tony mau transkripnya, kasih feedback, kerja bareng Ahmad besok.
    [25:43–26:05]
11. **Venmo (desain portal):** field 4 digit OK. **Venmo paling atas**, paling menonjol, yang lain
    tetap opsi. 4 digit tidak perlu tombol copy, *"The only thing you need to copy is the at
    handle."* Tony: *"I like the UI."* [26:25–39:09]
12. **Screenshot App Store harus diupdate**, yang terakhir belum sempat dipakai dan sudah usang.
    Kelas pakai nama guru (Miss Taylor, Miss Cruzona) + foto, buang carpool, cek semua komponen
    (masih ada Memories, Events vs Daily Brief di posisi berbeda). Dikerjakan besok. [29:32–37:41]
13. **Ahmad: Daily Brief masih ada sisa.** State undangan spouse terkirim tapi spouse belum
    merespons, dan halaman konfirmasi. [32:24–48:00]
14. **Arah besar (bukan action sekarang):** [48:00–50:11]
    - Tony coba Muse: connect email, AI menarik to-do sekolah (spirit day, cek kutu, sign up
      parent conference + link). Ide: **email user mengisi Daily Brief**, jadi Sprout berguna
      tanpa menunggu room parent. Mohit: izin Gmail read sudah ada di app. Mohit diminta mulai
      melihat ini.
    - Marketing Instagram ke Austin: semua SD di **Austin ISD** masuk onboarding, lengkap dengan
      ikon dan grade.
    - **Invite teman ke Sprout** belum ada (hanya spouse). Ikon invite di grup tidak berfungsi.
      Ahmad diminta memikirkan cara user mengundang orang lain (*"Facebook... if someone ends up
      with eight friends"*).
    - Tony juga bilang *"we have to update this UI... with Ahmad's new design"* sambil menunjuk
      layar. Layar mana tidak jelas dari transkrip.
15. **Bug tanggal (UTC):** Spirit Friday tampil "today" di hari Kamis, ulang tahun Cooper 8 Okt
    tampil 7 Okt. Mohit. [45:06–45:23]
16. **Syed: halaman notifikasi pindah ke Daily Brief** (bell), yang lama dibuang. [46:33]
17. **GitHub:** Ahmad pakai GitHub sendiri, tidak masuk GitHub tim. Mohit oke. [50:11–51:18]

---

## P0 · Portal room parent (aturan 2 Okt: ini dulu)

Urutan: E1 dulu, karena Tony mau kirim link group chat ke kelasnya.

- [x] **E1 Join web: check mark turun dari pojok** (`chat.html`, `spec/24-web-group-chat.md`).
  - Sekarang check mark 40 px ada di **pojok kanan atas header row** (spec/24, tabel "Send code").
    Di HP Tony itu yang terpotong. Pindahkan ke bawah, dekat field: misalnya di kanan field nomor,
    atau satu baris tepat di bawah CAPTCHA. Tetap bukan tombol hijau lebar yang loncat saat
    keyboard naik (alasan D1).
  - Hitung ulang fit check iPhone SE di spec/24 (sekarang ~303 px dari ~330 px).
  - Tulis ke Mohit dua hal yang bukan desain baru, karena build-nya yang meleset:
    - **Konten di HP belum dikurangi.** Brand mark, kartu kelas, footer harus hilang di langkah
      Phone dan Code (spec/24 baris "Room Parent mark, class card, footer").
    - **Pakai `100dvh` / `env(safe-area-inset-*)`, bukan tinggi tetap dari atas.** Mohit sendiri:
      *"we give them a height from the top."*
  - **Keyboard di Safari.** spec/24 menulis "already open" dengan syarat focus dipanggil di tap
    yang sama. Mohit bilang Safari tetap menolak. Kemungkinan halaman Phone dibuka lewat
    navigasi route, jadi `focus()` jatuh setelah render dan bukan lagi bagian dari tap. Usulan
    untuk Mohit (belum dites di HP nyata): di handler tap Join, langsung `focus()` input
    tersembunyi, lalu pindahkan fokus ke field nomor setelah render. Keyboard tetap naik. Kalau
    tetap tidak bisa: spec/24 diubah jadi "field sudah aktif dan menonjol, keyboard naik di tap
    pertama", dan kita terima itu batasan Safari.
  - **2 Okt, v2026-10-02.8 (item 38–39 di issue #2):** check mark 52 px di ujung field nomor, satu baris; header
    tinggal back · kelas. CAPTCHA berakhir ~305 px di iPhone SE (muat). spec/24 "Changed 2 Oct" + 3 catatan build
    untuk Mohit (konten HP, tanpa tinggi tetap, fokus di dalam tap untuk Safari). Dites: alur penuh, refused, desktop.
- [x] **E2 "Send to Parents" di kalender: pisahkan muncul di Sprout dan kirim email**
  (`index.html:4360`, `:1581`, modal `inviteModalOverlay` `:2587`).
  - Sekarang tiap baris punya dua tombol: **Send to Parents** + **Schedule Email**. Ganti jadi
    **satu tombol "Send email"** yang membuka modal yang sudah ada (Send now / Schedule for a
    date). Ini usul Mohit, Tony setuju arah *"send email or schedule."*
  - Tulis ke spec/30: event masuk kalender kelas di Sprout **begitu disimpan**. Email = langkah
    terpisah. Baris kalender menulis statusnya: "On the Sprout calendar · Email not sent".
  - Copy subjudul `index.html:1581` ("nothing goes out until you hit Send to Parents") ikut
    berubah.
  - **Pertanyaan untuk Tony, jangan ditebak:** event Parent Invitation, undangan in-app + post di
    chat ikut keluar saat disimpan, atau saat email dikirim? Kalau saat disimpan, room parent yang
    memasukkan event setahun penuh akan membanjiri chat sekaligus. Usul: kalender = saat
    disimpan, undangan + chat = saat Send email. Jadi alasan "load up the whole year" tetap jalan.
  - **Dikerjakan 2 Okt, v2026-10-02.4 (item 28–29 di issue #2):** satu tombol Send Invitation / Send
    Email per baris, chip "Invitation not sent" / "Email sends Oct 5", subjudul + baris where + toast bilang
    sudah di kalender Sprout begitu disimpan. spec/30 "Decided 2 Oct". Pertanyaan undangan saat Save vs Send
    dibangun "saat Send" dan masuk Open questions spec/30. Masih perlu ditanya ke Tony.
- [x] **E3 Modal email event: copy salah untuk No RSVP dan 0 families** (`index.html:2591`,
  `openInviteEmailModal` `:4491`).
  - Baris To statis: "not yet on the app, everyone else sees this as an **in-app invite**". Untuk
    No RSVP salah, event itu hanya kalender (B2). Tulis per mode: Parent Invitation = "in-app
    invite", No RSVP = "on the class calendar in Sprout".
  - 0 families: jangan "To: 0 families". Tulis "Every family is on Sprout, so no email goes out"
    dan tombol kirimnya mati atau hilang.
  - Tombol RSVP: prototipe sudah menyembunyikannya untuk No RSVP (`:4553`) dan Students only
    tidak bisa kirim sama sekali (`:4351`). Yang Tony lihat = build Mohit. Tulis di ringkasan rilis.
  - Judul modal tidak boleh "Schedule" kalau pilihannya Send now. Sudah benar di prototipe
    ("Invitation Email" / "Announcement Email"), tetap cek setelah E2.
  - **Dikerjakan 2 Okt, v2026-10-02.4 (item 30):** baris To per jenis + kasus semua keluarga di Sprout.
    No RSVP tanpa penerima email: subject, schedule, Send hilang, tombol jadi Close. Dites di browser.
- [x] **E4 Compose Email: default kosong, link tercentang kecuali consent form**
  (`index.html:2006`, `:2011`, `:4877`).
  - Subject `value="September updates from Mrs. Taylor's Class"` → kosong + placeholder.
  - Message "Hi everyone! A few things coming up this month →" → kosong + placeholder. Template
    (consent, group chat, dll.) tetap mengisi seperti sekarang.
  - `builtinLinkState = { consent:true, groupchat:true }` → `consent:false`. Komentar `:4863`
    ("Consent form is checked by default, per Tony") diganti dengan keputusan 2 Okt.
  - Link lain: `Shared Photo Album checked:false` (`:4826`) → true. Link baru default true.
    Sign-up sudah default true.
  - Template consent form (`:5641`) tetap mencentang consent, karena memang itu isinya.
  - **Tanya Tony:** "I don't think we need [the consent form] anymore" = cuma tidak dicentang,
    atau consent form mau dipensiunkan? Jangan buang apa pun sebelum jawabannya ada.
  - **Dikerjakan 2 Okt, v2026-10-02.4 (item 31):** subject + pesan kosong dengan placeholder, Send mati
    tanpa subject ("Add a subject line before sending."), consent tidak dicentang, link lain + group chat
    dicentang. Template consent tetap mencentang consent. Pertanyaan "don't need anymore" di Open questions spec/30.
- [x] **E5 Venmo paling atas** (`index.html:1818`, `:5277`, `donate.html:143`).
  - Form Donation Links: Venmo jadi opsi pertama dan default (sekarang Zelle, `:5277`).
  - Copy "Zelle, Venmo, Apple Pay" (`:1746`, `:1812`) → "Venmo, Zelle, Apple Pay".
  - `donate.html`: urutkan Venmo dulu apa pun urutan input room parent. Lebih menonjol dari yang
    lain (sudah punya dua tombol + kotak 4 digit, cek apakah perlu lebih).
  - Daftar method di portal (`:5082`) ikut urutan yang sama.
  - 4 digit tanpa copy: **sudah benar**, `donate.html:153` hanya teks, Copy cuma menyalin @handle.
  - spec/22: aturan urutan.
  - **Dikerjakan 2 Okt, v2026-10-02.4 (item 32):** urutan tetap Venmo, Zelle, Apple Pay di form, kartu portal,
    logo quadrant, `donate.html` (Copy tetap menyalin baris yang benar setelah diurutkan). Baris Venmo dapat
    border hijau. spec/22 "Venmo first". e2e donasi 17/17.
- [x] **E6 Log Donation: cari parent dengan mengetik** (`renderDonParentMenu`, `index.html:7259`).
  Picker sekarang daftar foto + nama tanpa search. Tanya Mohit dulu: dia bilang "we need to add",
  mungkin dia kerjakan sendiri. Kalau dia mau dari kita: field search di atas menu, cocokkan nama
  parent dan nama anak.
  - **Dikerjakan 2 Okt, v2026-10-02.4 (item 33):** search di picker, cocok nama parent atau anak, panah +
    Enter + Escape. Mohit diberi tahu: kalau dia sudah bikin sendiri, pakai punyanya, asal cocok ke nama anak.
- [x] **E7 Rilis E1–E6 sekaligus.** `./tools/release.sh`, komentar di issue #2. Generator buta
  terhadap perubahan copy, jadi kirim ringkasan tertulis (termasuk dua catatan build Mohit di E1
  dan E3).
  - **Dirilis v2026-10-02.4**, komentar item 28–33 di issue #2. e2e sign-up 8/8 (di server statis :4311;
    `npx serve` membuang `?s=` jadi tesnya gagal palsu di :4310).
- [x] **E8 Follow-up Ahmad (2 Okt): modal tanpa radio, search di tabel Donations.** Footer modal =
  Schedule for later + Send Email Now; jadwal = tanggal Send On + Back / Schedule Email. Search di
  atas tabel Donations (parent, anak, source, reason, note, nominal). **Dirilis v2026-10-02.5**,
  item 34–35 di issue #2.
- [x] **E9 Sent email: reminder untuk yang belum buka (Ahmad, 2 Okt).** Bar "Send a reminder" + tombol
  Remind per baris → composer di popup yang sama (siapa, subject "Reminder: …", catatan netral).
  Parent di Sprout juga dapat push. **Dirilis v2026-10-02.6**, item 36 di issue #2. Coordinator
  menyusul di **v2026-10-02.7** (item 37): selalu dari Gmail coordinator, footer tetap terlihat.
- [x] **C8 (terbawa) Sisa feedback coordinator dari Tony.** Hari ini Tony sempat menyebut
  "the coordinators?" lalu langsung ke Venmo. Coordinator belum direview.

## P1 · App dan marketing (menunggu portal selesai, kecuali Ahmad memutuskan lain)

Konflik jadwal: Tony mau kerja bareng **besok** untuk video dan screenshot, dan aturan 2 Okt bilang
tidak ada kerja lain sebelum portal selesai. E1–E5 kecil. Usul: selesaikan pagi, lalu sesi Tony.

- [x] **F1 Video 6 rev 2** (`SPROUT VIDEO/Video 6 - Parent Story/`).
  - Setelah "Remind my husband...": push notification turun di HP Matt, lalu masuk Daily Brief.
  - Buang carpool Mia dari brief.
  - "Bring towels for water day" → Friday.
- [x] **F2 Kirim transkrip video room parent ke Tony** (Launch 05, VO script). Tony kasih
  feedback, kerja bareng besok.
  - **2 Okt:** `ROOM PARENT VIDEO/Launch 05 - Introduction/TRANSCRIPT-for-Tony.md` (VO + per baris dengan
    timestamp dari `out/markers.json` + apa yang di layar). Tinggal Ahmad kirim ke Tony.
- [x] **F3 Screenshot App Store** (`03 - App Marketplace Screenshots/`).
  - Kelas = nama guru (Miss Taylor, Miss Cruzona) + foto guru (cast, bukan foto guru asli).
  - Buang carpool.
  - Nav dan komponen sesuai app sekarang: Daily Brief default, tanpa Memories, Events di tempat
    yang benar. Cek tiap layar ke Figma prod.
  - **2 Okt, Figma `13397:15851` (App Screenshot, "After V.1"), 8 screenshot × 3 ukuran:** tab bar diganti
    komponen baru `Navigation Bar (Current)` 13401:102226 (Daily Brief · Events · Sprout Assist · Chat · Clubs);
    screenshot 4 pakai Daily Brief baru (Family To-Do, tanpa Carpool, bell); kelas pakai nama + foto guru
    (Chat, Send Invites, to-do); "Patrick Collison" → Priya Shah; eyebrow salah dibetulkan (SPROUT ASSIST,
    DAILY BRIEF, CHAT, INVITES); em dash + carpool dibuang dari subtitle; Kikker → Kiker, San Antonio → Austin;
    orb lama → Thinking Orb.
- [x] **F4 Peta notifikasi + copy, first pass, untuk Mohit.** Satu tabel: pemicu, penerima, judul,
  isi, tap membuka apa. Minimal: reminder baru dari pasangan, reminder pada jam yang di-set,
  undangan event baru dari room parent, pesan chat, spouse menerima undangan. Ini sekaligus jadi
  push notification di F1.
- [x] **F5 Daily Brief sisa:** state undangan spouse terkirim tapi belum direspons, dan halaman
  konfirmasi. Masuk ke set D3 untuk Syed.
  - **2 Okt, Figma `13266:240565` (Dev Ready), 12 layar baru di bawah layar Ahmad:** Row A tambah to-do
    tanpa spouse (voice "Remind me…", Type it kosong/terisi dengan Spouse/Both pudar + Invite your spouse,
    balik ke Daily Brief + toast). Row B setelah invite (Invite sent, sheet Waiting: Resend / Change number /
    Cancel, 3 hari belum join, Sent again, layar "You and Dana are connected"). Row C nomor sudah di Sprout
    (kartu orangnya di Add your spouse, Request sent, kartu Accept di Daily Brief Dana). Komponen DB/* yang
    yatim dipulihkan ke page Components (`13357:192615`) + baru `DB / Spouse Banner`, `DB / Toast`.
    Audit: 0 pelanggaran di node baru. Pertanyaan terbuka: kalau Dana sudah punya setup sendiri, setup siapa yang dipakai.
- [x] **F6 Pikirkan, belum desain:** invite teman ke Sprout (growth loop, ikon invite grup yang
  mati), sekolah baru di onboarding (Austin ISD + ikon + grade), Daily Brief dari email. Bawa
  1–2 halaman ide ke Tony, bukan layar jadi.
- [x] **F7 Tanya Tony:** "update this UI with Ahmad's new design" [49:06] itu layar apa.

---

## Punya Mohit (track, bukan kita)

- Event tampil di app tanpa harus Send to Parents (setelah E2 masuk spec).
- Join web: check mark terpotong, konten HP belum dikurangi, keyboard Safari (E1).
- Club join hanya menampilkan admin (club vs subgroup beda cara ambil anggota).
- Join berulang ("request sent" terus): debug dengan ID Tony.
- Notifikasi chat AJ tidak sampai.
- Bug UTC: Spirit Friday, ulang tahun Cooper 8 → 7 Okt.
- Spasi di format event ("All Centers Party").
- CMS + tweak kecil sampai Senin. Reminder sections mulai Selasa.
- Mulai lihat email parsing ala Muse (izin Gmail read sudah ada).

## Syed

- Reminder UI Daily Brief, lanjut Senin, lalu wiring.
- Halaman notifikasi pindah ke bell di Daily Brief, yang lama dibuang.

## Tony sendiri

- Kirim link group chat ke kelasnya, setelah join web di HP beres.
- Review video room parent, kasih feedback.
- Cek semua untuk tweak kecil, tag Mohit di grup.
- Sementara: ingat tekan Send to Parents supaya event muncul di app.
