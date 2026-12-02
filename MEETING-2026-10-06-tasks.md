# Meeting 2026-10-06: kalender master, reminder portal, spouse pending, Sprout Assist versi agent

Hadir: Tony, Mohit, Syed, Ahmad. Selasa 6 Okt.
Sumber: `~/Downloads/Daily Brief, Reminders, and Sprout Assist Transcription.vtt` (33 menit).
Lanjutan dari `MEETING-2026-10-05-tasks.md`. Item yang masih terbuka di sana ikut di bagian P.

## Prioritas minggu ini (Tony, 27:11–31:06)

1. **Mobile web: join group chat / register subgroup jalan mulus.** ~65 orang mau join group chat, harus keluar minggu ini.
2. **App:** Daily Brief baru + reminder lewat suara dari tombol plus + spouse connect. Push ke iOS minggu ini.
   Tony dan istrinya tes lewat TestFlight. Mohit kirim build tiap hari.
3. **Portal room parent: tweak kecil pindah ke minggu depan.** "I'm not worried about that being done this week."
   Mohit kumpulkan daftar perubahan CMS, kerjakan Senin, app + CMS deploy Senin.

**Konflik dengan aturan keras 2 Okt** (tidak ada kerja lain sebelum portal + coordinator selesai): Tony sendiri
memindahkan portal ke minggu depan dan minta K1 (spouse pending) untuk Syed **besok**. Usul: K1 dan K2 dulu, L1 sebelum
itu karena 5 menit dan Mohit mulai attachments besok. **Ahmad yang putuskan**; kalau aturan 2 Okt dicabut, update memory
`feedback-finish-portal-before-anything-else`.

Urutan usulan: **L1 → K1 → K2 → L2 → L3 → M**.

## Yang terjadi

1. **No School di kalender.** Mohit mau toggle No School / Event di kalender kelas. Tony: No School **hanya di master
   calendar** (sekolah), bukan kelas, bukan subgroup. "There's already a master calendar out... we're just gonna need to
   upload it into here." [00:04–03:33]
2. **Tipe catatan kalender di app disederhanakan.** App punya To-Do dan Special yang tidak ada di CMS; data CMS dan app
   tidak sinkron (to-do di web tidak muncul di app, reminder/link di app tidak muncul di web). Tony: buang To-Do dan
   Special, **app hanya punya Event, No School, Reminder**, dan sinkronkan dengan CMS. [03:40–05:54]
3. **Reminder di CMS butuh link opsional.** "There's gonna be times where they'll need to add a link." Mohit merangkum:
   description, deadline, link, semua opsional; Tony "Right." [06:05–06:32]
4. **Reminder room parent tidak pakai pilihan penerima.** Pilihan Everyone / Specific / Just me tidak perlu untuk room
   parent: selalu ke semua. Reminder membuat **link** yang bisa dipakai di email, dan **masuk ke Daily Brief** semua
   parent di kelas. Di app, "Just me" juga akan hilang karena parent sekarang set reminder sendiri di Daily Brief;
   assign-to di app boleh dibuang "if you really wanted to". [06:38–08:15]
5. **To-Do room parent yang di-assign masuk Daily Brief: ditunda, roadmap.** "Let's hold off on that right now." [08:19–09:32]
6. **CMS yang Mohit selesaikan hari ini:** directory dengan role, user section dibuang, Previous Emails di compose,
   Venmo dengan last 4 + preview + copy + buka Venmo, semua member tampil, tombol join jalan. [09:51–12:32]
7. **Compose: bold, underline, attachment.** Tony kirim email dan tidak bisa bold/underline dan tidak bisa lampirkan file.
   Mohit: "Attachment design, I haven't seen" dan akan tambah besok. [10:13–10:57]
   Faktanya: rich text sudah ada di portal, attachments ada di **v2026-10-05.4** (dirilis 5 Okt 12:54 UTC,
   `spec/32-email-attachments.md`), tapi **tidak pernah diumumkan di issue #2**. Komentar terakhir di sana = v2026-10-05.3.
8. **Venmo harus paling atas di daftar donasi.** [11:35–12:04] Portal sudah begitu sejak 2 Okt
   (`donationMethodsInOrder`, `index.html:5406`); build Mohit belum.
9. **TestFlight hari ini** hanya fix timezone (event Jumat salah hari di Daily Brief). Syed masih kerjakan Daily Brief
   baru; Mohit besok bikin API Daily Brief supaya dinamis, lalu reminder suara (ElevenLabs diganti agent lain). [12:37–13:52]
10. **Spouse pending di Daily Brief.** State "Your spouse is invited, waiting for your spouse to join" + popup (resend text,
    change number, cancel invitation), dan setelah 3 hari tap langsung resend. Mohit dan Tony: **tidak kelihatan bisa
    di-tap, "this looks like a page."** Tony: ide benar, UI belum jelas; mungkin CTA di samping. Ahmad perbaiki, Syed
    implement **besok**. [14:24–16:46]
11. **Sprout Assist untuk sekarang: halaman "coming soon".** Ahmad belum bikin. Kalau orang tap Sprout Assist, tampil
    halaman sementara + daftar hal yang nanti dibantu, supaya orang tidak main dengan interaksi suara ElevenLabs lama.
    [16:48–18:38, 28:04–28:17]
12. **Sprout Assist versi baru: agent chat seperti Muse.** [18:38–27:23]
    - Chat teks ala LLM yang mengerjakan sesuatu untuk keluarga (Muse, Instinct). Tony: "steal all their UI."
    - Use case: kelola kalender, beli barang, daftar summer camp, bayar atas nama keluarga (Stripe agent payments, Link).
    - UI yang harus ada: **menghubungkan pembayaran di dalam chat**, dan **browser yang terlihat** saat agent buka situs,
      kumpulkan info, isi form.
    - **Satu agent per keluarga.** Kedua pasangan ada di chat yang sama dan melihat apa yang agent lakukan. Chat harus
      jelas menunjukkan ada beberapa orang.
    - Cara kerja: screenshot Muse → Claude desain dulu **tanpa** gaya Sprout, lihat hasilnya → baru diberi gaya Sprout.
      Ahmad tunjukkan metode "recreate" (Linear) dari design library-nya; Tony setuju.
    - Tony mau riff dengan Mohit di Claude soal teknis dan fase. Prioritas tetap: Daily Brief, reminder, spouse dulu.

---

## K · App, untuk Syed (minggu ini)

- [x] **K1 Spouse pending: kartu yang jelas bisa di-tap.** Deadline: Syed implement **Rabu 7 Okt**.
  - Masalah: kartu "Your spouse is invited, waiting..." terlihat seperti konten, bukan kontrol.
  - Isi tetap: popup Resend text / Change number / Cancel invitation; setelah 3+ hari, satu tap = resend langsung.
  - Ubah: **CTA eksplisit di kartu** (misalnya tombol "Resend" di kanan, atau "Manage" yang membuka popup). Saat
    < 3 hari, tombol membuka popup; saat 3+ hari, tombol berlabel "Resend invite" dan langsung kirim (+ toast).
  - Buat 2 varian berdampingan (CTA kanan vs baris aksi di bawah kartu), satu layar per state: baru diundang,
    3+ hari, popup terbuka, sesudah resend. Tony pilih, lalu satu yang jadi.
  - Taruh di Figma Daily Brief Dev Ready (`13266:240565`), ikuti aturan Figma (local styles saja, jangan sentuh layar
    buatan Ahmad tanpa izin). Handoff ke Syed 1:1 dengan nodeId.
  - Selesai kalau: orang yang belum pernah lihat tahu tanpa dijelaskan bahwa kartu itu bisa di-resend.
- [x] **K2 Sprout Assist "coming soon".** Ganti layar Sprout Assist di app dengan halaman sementara.
  - Isi: judul (contoh "Sprout Assist is coming soon"), 1 kalimat apa itu (asisten untuk satu keluarga, bekerja untuk
    kalian berdua), daftar 4–6 hal yang akan dibantu (kalender, reminder, daftar summer camp, beli keperluan sekolah,
    isi form), tanpa input suara, tanpa tombol yang tidak jalan.
  - Opsional: "Notify me" kalau Mohit bisa simpan flag-nya; kalau tidak, jangan pasang tombol palsu.
  - Copy English. Konfirmasi ke Mohit/Syed siapa yang implement (Mohit sempat bilang Syed "will design that page").
  - Selesai kalau: tap Sprout Assist tidak membuka satu pun interaksi ElevenLabs lama.
  - **Draft 6 Okt di Figma:** section `13496:20641` "K2 · Sprout Assist coming soon" di Exploration Page, di bawah
    "New Sprout Assist (Revise)". A `13496:20642` daftar 5 kemampuan (layout sama dengan entry 135), A2 `13496:28327`
    + Notify me, A3 `13496:28398` sesudah Notify me, B `13498:20842` preview family chat + chip. A2/A3 hanya kalau
    Mohit bisa simpan flag-nya. Audit: 0 fill/stroke tanpa variable, 0 teks tanpa style, 0 variable remote.
    Menunggu: Ahmad review, lalu Tony pilih A atau B.

## L · Portal room parent (kecil; Tony bilang minggu depan boleh)

Semua di `01 - Website/room-parent-portal-redesign/`. Rilis lewat `./tools/release.sh`, komentar di issue #2.

- [x] **L1 Umumkan v2026-10-05.4 ke Mohit, hari ini.** Komentar di issue #2: attachments (spec/32, item bernomor
  lanjutan dari 48–52), plus satu baris bahwa bold/underline sudah ada di Compose dan Venmo-first sudah ada sejak 2 Okt
  (`donationMethodsInOrder`). Alasan sekarang: Mohit mulai attachments **besok** dan bilang belum pernah lihat desainnya.
  - **Dikerjakan 6 Okt.** Ternyata editor rich text (spec/33, permintaan Tony 6 Okt, portal + coordinator) sudah dibangun
    pagi ini tapi belum di-commit, jadi dirilis dulu: **v2026-10-06.1**. Satu perbaikan sebelum rilis: di editor selebar
    ~294 px tombol Clear formatting tersembunyi di toolbar yang scroll ke samping; toolbar sekarang wrap
    (`assets/rich-editor.css:6`). e2e sign-up 8/8, donasi 17/17 (server statis :4311). Live dicek.
  - Komentar item 53–55 (attachments, formatting, Venmo first):
    https://github.com/Fauz2808/roomparent-portal/issues/2#issuecomment-6007369631
- [x] **L2 Reminder: field Link (opsional).** Form sekarang (`index.html:1952`, `#reminderFormPage`) hanya Reminder,
  Date, Time.
  - Tambah **Link (optional)** dengan label link; Description opsional hanya kalau sama dengan field reminder di app
    (cek ke Mohit, jangan tambah field yang app tidak punya).
  - **Tanpa** pilihan penerima: selalu seluruh kelas. Tulis eksplisit di spec.
  - Tiap reminder punya **copy link** (sama seperti event/donasi) untuk ditempel di email, dan baris "Shows in every
    parent's Daily Brief" sebagai penjelasan ke room parent.
  - Selesai kalau: reminder dengan link tersimpan, tampil di list, link bisa disalin.
  - **Dirilis 6 Okt: v2026-10-06.2**, komentar item 56–57: https://github.com/Fauz2808/roomparent-portal/issues/2#issuecomment-6011476069. Field Link (opsional, satu URL, `school.org/x` jadi `https://`, selain itu
    error), baris "Goes to every parent in … and shows in their Daily Brief on Sprout" (tanpa pilihan penerima),
    Copy link di tiap baris, email Send to parents bawa link reminder + link-nya. Halaman publik baru
    `reminder.html?r=<id>&c=<classId>` (ships as `roomparent.com/r/<classId>/<reminderId>`), class/id tak dikenal =
    "This reminder isn't available". Description **tidak** ditambah: ditanyakan ke Mohit di spec/30 (Open from 6 Oct).
    Dicek di :4311: simpan/edit/validasi, 5 kasus halaman publik, 390 px tanpa overflow, e2e sign-up 8/8, donasi 17/17.
- [x] **L3 Spec: model kalender 3 tipe.** Tulis di spec/30 (Decided 6 Oct):
  - App dan CMS: hanya **Event, No School, Reminder**. To-Do dan Special dibuang dari app.
  - **No School hanya di master calendar** sekolah. Cek portal: form kalender kelas tidak boleh menawarkan No School.
  - Portal dan app sinkron dua arah untuk ketiga tipe.
  - Reminder room parent = seluruh kelas, masuk Daily Brief.
  - Ditunda: To-Do room parent yang di-assign masuk Daily Brief orang itu (roadmap).
  - Pertanyaan terbuka untuk Tony/Mohit: "upload" master calendar yang sudah ada = impor file (CSV/ICS) atau input
    manual? Kalau impor, itu layar baru di Master Calendar.
  - **Dijawab Ahmad 6 Okt:** upload = **impor file**; reminder **tanpa Description**. Impor dirilis **v2026-10-06.3** (item 58, https://github.com/Fauz2808/roomparent-portal/issues/2#issuecomment-6011731043):
    tombol Import Calendar di Master Calendar, .ics/.csv, review per baris (No School ditebak dari judul, bisa diganti;
    duplikat dan tanggal lewat tidak dicentang), lalu Add N. Waktu UTC dikonversi ke zona waktu sekolah. Test baru
    `tools/e2e-calendar-import.html` 19/19, sign-up 8/8, donasi 17/17. Tanya Tony: event impor = Email to parents
    (dibangun) atau Students only?
  - **Dikerjakan 6 Okt:** spec/30 "Decided 6 Oct" (tabel 3 tipe, sync dua arah, To-Do/Special dibuang, to-do
    ter-assign ditunda) + spec/15 (halaman reminder). Portal dicek: picker No School (`#evTypeField`) hanya muncul di
    Master Calendar (`resetEventFormFields`, `editEvent`), jadi tidak perlu diubah.

## M · Sprout Assist versi agent (setelah K dan L; bukan target minggu ini)

- [x] **M1 Riset Muse.** Pakai Muse sungguhan, screenshot alur inti:
  chat biasa; agent sedang mengerjakan tugas (progress/step); **browser view** saat agent buka situs; **link payment**
  di dalam chat; konfirmasi sebelum bayar; hasil tugas selesai; riwayat. Tambah pembanding: browser di Claude dan
  ChatGPT. Simpan di `08 - Generated Screens/AI Assist/references/` (bukan di repo publik).
  - **Riset publik selesai 6 Okt:** `08 - Generated Screens/AI Assist/research/2026-10-06-agentic-landscape.md`
    (Muse = Meta, Dot = OpenAI dots, Grok Bot, Google CC, Instinct, Fambot, Stripe Link). Yang masih butuh app asli:
    layout browser Muse, layar link Link pertama kali, apakah feed Muse bisa dicentang.
  - **Tanya Tony:** yang dia coba itu ChatGPT dots atau Google CC?
- [x] **M2 Ronde 1: Claude dari screenshot, tanpa gaya Sprout.** **Draft 6 Okt:**
  `08 - Generated Screens/AI Assist/family-agent-r1-reference.html`, 8 layar (onboarding pilih pengirim, family chat,
  working + browser mini, your turn/login, approve Link di HP Lydia, kartu sama di HP Matt, Daily Brief "Done yesterday
  by Pip", memory Family/Just me). Dibuat dari riset publik; dikoreksi setelah screenshot Muse asli masuk. Input: screenshot M1 + daftar use case keluarga
  (kalender, reminder, daftar summer camp + bayar, beli barang, isi form sekolah) + aturan **satu agent, dua orang tua di
  chat yang sama**. Pakai metode recreate. Hasil = referensi, tidak dikirim sebagai desain final.
- [x] **M3 Ronde 2: gaya Sprout.** **Draft 6 Okt:** `08 - Generated Screens/AI Assist/family-agent-r2-sprout.html`,
  8 layar yang sama dalam UI Sprout (token Daily Brief + class chat iOS, agen = "Sprout" dengan stipple orb, Myself/Spouse
  faces, tab bar Daily Brief → Events → Chat → Clubs). Tiap panel punya baris "Round 1 → now" untuk perbandingan. Dari ronde 1, buat **2–3 arah konsep** (aturan: konsep dulu sebelum redesign),
  kirim ke Tony berdampingan. Yang wajib terlihat: dua orang + agent di satu chat, browser view, kartu payment.
  - Jangan pakai logo atau nama Muse di layar; "steal the UI" = pola interaksi, bukan merek.
  - Hubungkan dengan F6 (onboarding dari email, Daily Brief dari email): arah yang sama, satu cerita.
- [x] **M4 Landing page Sprout Assist (web).** **Draft 6 Okt:** `01 - Website/sprout-reach-scene-iteration/assist.html`
  (konsep A: hero = chat keluarga yang memutar cerita camp + lock screen Matt). Coming soon + waitlist (prototipe, tidak
  mengirim apa pun). Review headless: `node review/assist-landing-shots.mjs` (lulus: tanpa overflow 1440/390, tanpa error).
  Belum dideploy ke link review Vercel.

- [x] **M5 Mascot Sprout (konsep A: biji dengan dua daun = dua orang tua, satu Sprout).** Muse dan Grok punya
  mascot, Sprout belum. **Ronde 1, 6 Okt:** `09 - Logo/Sprout Mascot/` — model Blender dari skrip
  (`build_mascot.py`, render headless, semua tampilan = parameter), `sprout-mascot.blend`, 12 render di `renders/`,
  papan review `mascot-review.html` (3 warna badan × 3 ekspresi, diuji di hero, avatar 54 px, favicon 16/32 px,
  lock screen). **Dipilih: badan kuning, mata titik.** Terpasang di landing `assist.html` (hero, avatar, toast, brief,
  panel objek, penutup, favicon); Thinking Orb tinggal sebagai indikator "sedang berpikir" di pill status.

- [x] **M6 Film Sprout Assist (Video 7).** Konsep 3 arah di `SPROUT VIDEO/Video 7 - Sprout Assist/CONCEPT.md`
  (1 seminggu bersama Sprout · 2 dua HP satu Sprout, rekomendasi · 3 night shift). Produksi: mascot di Blender (loop
  + kostum), UI di HTML/HyperFrames, render MP4. Teaser arah 2 sudah main di landing sampai film jadi. **Pilih arah.**

## N · Punya Tony / Mohit / Syed (track, bukan kita)

**Tony**
- Lihat update + link yang Ahmad kirim pagi ini, kasih feedback.
- Riff dengan Mohit di Claude soal teknis Sprout Assist + fase.
- Tes TestFlight (dia + istri).

**Mohit**
- CMS: Venmo default paling atas (sudah ada di desain), attachments + bold/underline di compose (besok).
- API Daily Brief dinamis (besok), lalu reminder suara tanpa ElevenLabs.
- Sinkron CMS ↔ app untuk Event / No School / Reminder; buang To-Do dan Special di app; assign-to di app opsional dibuang.
- Reminder di CMS: link opsional, tanpa pilihan penerima.
- Build ke Tony tiap hari minggu ini; daftar perubahan CMS untuk Senin.

**Syed**
- Daily Brief baru (fokus penuh, target besok), lalu K1 dan halaman Sprout Assist (K2).

## P · Terbawa dari 5 Okt

- **Semua sudah clear** (dikonfirmasi Ahmad 7 Okt): H1, H3, H4, F1, F4, F6, F7, C8, G9.

## Catatan

- Next action: **L1** (komentar issue #2 soal v2026-10-05.4), lalu **K1** dua varian untuk Tony sebelum Syed mulai besok.
