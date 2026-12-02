# Meeting 2026-10-10: reminder dites Tony, screenshot App Store, outreach

Hadir: Tony, Mohit, Syed, Ahmad.
Sumber: `~/Downloads/Reminders, App Release, and Outreach Transcription.vtt` (00:00–26:55).
Tanggal tidak tertulis di transkrip. Dari isinya: Tony baru dapat build reminder (9 Okt Mohit bilang "besok"), "update
a build this weekend", perubahan reminder "on Monday". Jadi kemungkinan Sabtu 10 Okt waktu Austin.

Lanjutan dari `MEETING-2026-10-09-tasks.md`.

## Prioritas (Tony)

1. **Rilis iOS hari ini.** Satu-satunya yang ditunggu: screenshot App Store ukuran baru. Begitu live, Tony mulai kirim
   undangan ke kelas. [17:48–19:33, 21:32–21:58]
2. **Perubahan reminder (Mohit, Senin):** reminder pribadi lepas dari kelas/subgroup, jam tampil, huruf pertama kapital.
   [07:20–17:48, 22:27–22:49]
3. **Sesudah rilis: daycare.** [24:07–26:28]

## Yang terjadi

1. **Awal call (sebelum Tony):** Ahmad dan Mohit cek ukuran screenshot. Apple ubah halaman upload (tambah perangkat
   seperti watch, ukuran berubah), jadi screenshot dari Ahmad ditolak ("images are invalid"). Mohit kirim ukuran baru,
   Ahmad kerjakan saat itu juga. [00:00–02:49, 17:52–18:59]
2. **Tony tes reminder: "It's working."** [05:51–07:07]
   - **Pertama kali buka, model listening lama loading.** Mohit: model offline, inisialisasi sekali saja; tutup app tidak
     mengulang. [06:05–06:59]
   - **Huruf pertama harus kapital** (sekarang huruf kecil semua). Tony: "fine for now", masuk radar. [07:07–07:16, 22:27–22:49]
   - **Cuma tertulis "Due today".** Kalau reminder punya jam, jamnya harus tampil. Mohit: desain Ahmad sudah ada jamnya,
     dia update. [07:16–08:10]
   - **Belum ada push untuk reminder berjam.** Tony mau push ~30 menit sebelumnya, Mohit setuju 30 menit. [08:10–08:56]
   - Centang, uncentang, pindah ke Done: jalan. Hari libur 12 Okt (Indigenous Peoples' Day) sudah masuk Daily Brief
     dari master list Kiker. [09:04–09:46]
3. **Bug: reminder pribadi nyasar ke kalender subgroup.** Reminder Tony muncul di kalender Miss Taylor tapi tidak di Miss
   Carusona. Sebab: reminder dibuat tanpa memilih sekolah/kelas, sistem default ke Kindergarten (kelas Miss Taylor), dan
   label "Kindergarten" ikut tampil. Mohit mengira reminder = reminder kalender. [10:17–15:18]
   **Aturan dari Tony (dikonfirmasi bolak-balik dengan Mohit):**
   - Reminder dari tombol plus / suara → **hanya di To-Do list Daily Brief** (diri sendiri dan spouse). Tidak masuk
     kelas, subgroup, atau sekolah mana pun. **Tanpa label kelas.** "I don't think we want that labeling."
   - Reminder dari **roomparent.com** → tampil di Daily Brief **dengan asalnya** ("Miss Taylor's class") dan juga di
     kalender kelas itu. "If it's a reminder not from your spouse or yourself, it should say where it originated from."
   - Reminder lama hilang dari tampilan sesudah ~sehari; Tony oke. [13:19–13:59]
   [12:07–17:48]
4. **Suara + getar saat model mulai mendengar.** Tony mau haptic waktu tombol ditekan. Mohit usul bunyi pendek tanda
   "sudah aktif, silakan bicara". Tony: ramah, tenang, "not like a fucking alarm system going off". Mohit kirim 2 pilihan
   bunyi ke group chat, Tony pilih, dipasang Senin. [20:03–21:06, 22:53–23:02]
5. **Website dikonfirmasi Tony:** QR di desktop ada, di HP "Join your schools" langsung ke App Store, link footer jalan
   (Syed: ya). [22:00–22:27]
6. **Rencana Tony:** ~80 parent Kiker (dua kelasnya + yang sudah ada), lalu kabari room parent lain ("almost 100 parents
   at Kiker") dengan website + **video buatan Ahmad**. Sesudah itu daycare: ~600 di area, mulai dari 5, dekati
   owner/direktur. Argumen: gratis, membangun komunitas parent, retensi; parent anak usia 1–4 belum banyak pakai app, jadi
   sudah di Sprout saat masuk SD. Langkah berikut: daftar daycare, **daycare ditambahkan ke daftar sekolah**. [23:02–26:28]
7. **Akhir call:** Ahmad kirim screenshot baru, Mohit tes upload: "It's okay." Mohit kabari Tony begitu sudah di-push.
   [26:33–26:55]

---

## A · Ahmad

- [x] **A1 Screenshot App Store ukuran baru.** Dikirim ke Mohit saat call, Mohit tes upload berhasil. Sisanya di Mohit
  (upload + submit for review).
- [x] **A2 Jam di baris reminder.** Desain sudah ada (`08 - Generated Screens/Home/daily-brief-reminder-loop.html`:
  "Today · 2:00 PM"). Cek frame Dev Ready Daily Brief `13266:240565` punya dua state yang jelas untuk Mohit: dengan jam
  ("Today · 2:00 PM") dan tanpa jam ("Due today"). Kalau belum, tambahkan sebelum Senin.
  - **Dicek di Figma 12 Okt: belum ada.** Komponen `DB / Reminder Row` (13149:19270) sanggup (Meta default "2:00 PM ·
    for Dana"), tapi tidak ada satu pun layar Dev Ready yang memakai jam. Reminder hasil suara "pick up Presley … at 2PM"
    tampil sebagai "Added just now" tanpa chip (1B·4 `13363:193442`) dan "Due today" dengan Meta kosong (2B·4
    `13386:29263`). Itu persis yang dibangun Mohit dan dikomplain Tony. Mohit kemungkinan melihat default komponen.
- [x] **A3 Label asal reminder di To-Do.** Aturan baru (lihat poin 3): reminder pribadi/spouse tanpa label; reminder
  dari roomparent.com pakai label kelas ("Miss Taylor's Class"). Pastikan baris To-Do di Figma punya state "dari kelas"
  dan tidak ada contoh yang memakai label grade ("Kindergarten").
  - **Dicek di Figma 12 Okt: sebagian salah.** Reminder pribadi (Pick up Presley) sudah tanpa label, benar. Tapi 3 baris
    contoh di 64 instance pakai label grade: "1st Grade Class" (Sign Jake's permission slip), "4th Grade Class" (Bring
    towels for Water Day), dan "Miss Taylor Class" (tanpa 's). Belum ada contoh reminder kelas yang berjam
    ("2:00 PM · Miss Taylor's Class").
  - **Diterapkan 12 Okt (Ahmad setuju 1–3), lewat property instance, komponen tidak diubah:** Presley di 1B·4 dan
    2B·4 = chip "Due today" + Meta "2:00 PM". 64 baris contoh: "1st Grade Class" → "8:00 AM · Miss Taylor's Class",
    "Miss Taylor Class" → "Miss Taylor's Class", "4th Grade Class" → "Miss Cruszona's Class". Baris 2B·4 sempat
    kehilangan node Meta Text (override lama), di-reset lalu avatar, padding, divider dikembalikan sama dengan baris lain.
  - **Terbuka:** di tampilan Family (dua avatar) dan di 1A·4/1A·5, "8:00 AM · Miss Taylor's Class" turun ke 2 baris.
    Pilihan: biarkan wrap, atau Meta Text 1 baris + elipsis (ubah komponen), atau jam pindah ke chip.
- [x] **A4 Kirim desain push 30 menit ke Mohit.** Sudah didesain 10 Okt: kolom "6 · Spouse reminder" `13670:17393` di
  section Notification `13556:117832` (berlaku untuk semua reminder berjam, termasuk buatan sendiri). Mohit bilang push
  reminder belum ada, jadi node ini yang dia pakai.
  - **Dicek di Figma 12 Okt:** isi sesuai. Saat spouse bikin reminder: A "Dana first" / B "Reminder first". 30 menit
    sebelum: C "Countdown first" / D "Dana first" / E "Your own reminder". Aturan tertulis di note: tanpa jam = tanpa
    push, dilewati kalau sudah dicentang atau dibuat < 30 menit sebelumnya, Both = dua-duanya.
  - **Rekomendasi B + C (Ahmad, 12 Okt):** label B dan C di Figma diberi "· Recommended", note kolom diperbarui.
  - **Varian F ditambah 12 Okt** (`13682:17445`): reminder dari roomparent.com, "Class party drop-off in 30 min / From
    Miss Taylor's Class / Today at 2:00 PM. Tap to check it off.", instance `Push Notification` yang sama. Section
    Notification dipanjangkan ke 1223. Audit kolom 6: 0 masalah baru (latar panel abu #A6A6A6 mentah sudah ada di
    semua kolom sejak 7 Okt, tidak diubah).
  - Tinggal: kirim node `13670:17393` ke Mohit.
- [x] **A5 (nanti) Daycare di daftar sekolah.** Kalau Tony kirim daftar daycare: cara tampilnya di pencarian sekolah
  (website dan app), logo, label usia (bukan grade PK–5). Satu gaya dengan A5 logo Austin ISD di file 9 Okt.

## S · Punya Tony / Mohit / Syed (track)

**Mohit**
- Upload screenshot + submit for review hari ini, kabari Tony.
- Senin: reminder pribadi lepas dari kelas/subgroup/sekolah, label "Kindergarten" dibuang; reminder roomparent.com tampil
  di Daily Brief dengan nama kelas + di kalender kelas.
- Senin: jam di baris reminder, huruf pertama kapital, bunyi "mulai mendengar" (pilihan Tony) + haptic.
- Push 30 menit sebelum reminder berjam (A4).
- Dari 9 Okt, belum dikonfirmasi: link Android di halaman join kelas.

**Syed**
- ~~Link footer website, kontak footer~~: Tony konfirmasi jalan.

**Tony**
- Pilih bunyi dari 2 pilihan Mohit di group chat.
- Tes reminder dengan istri (assign ke spouse).
- Undang kelas (target ~80 Kiker), lalu kabari room parent lain dengan website + video.
- Daftar daycare, mulai dari 5.

## Catatan

- Hari libur master list Kiker ke Daily Brief (S Mohit 9 Okt): 12 Okt sudah muncul di build Tony. 9 Okt tidak
  disebut lagi.
- Video yang akan dikirim Tony ke room parent tidak disebut namanya ("the video that you created"). Kemungkinan Launch
  film Video 5; tanya kalau Tony minta versi khusus.
