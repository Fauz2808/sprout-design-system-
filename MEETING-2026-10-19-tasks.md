# Meeting 2026-10-19: push spouse submit, kelas pertama masuk chat, email scraper v1, invite loop belum dilihat Tony

Hadir: Tony, Mohit, Ahmad, Syed. Tanggal disimpulkan (build Senin dari call 17 Okt sudah disubmit); ganti nama file kalau salah.
Sumber: `~/Downloads/Sprout Email Assist and Class Rollout Transcription.vtt` (00:00–26:15).

Lanjutan dari `MEETING-2026-10-17-tasks.md`.

## Prioritas (Tony)

1. **Rollout kelas pertama (kelas Miss Cruzona) ke class chat, besok pagi.** Mulai satu kelas, pastikan jalan, baru
   kelas kedua. Dua kelas = ~90 parent dari satu sekolah, titik density pertama. [02:00–02:15, 12:06–12:49, 22:53–24:24]
2. **Parent mengundang parent.** "The thing that we need to nail, Ahmad." Tiap user baru menarik satu user lain.
   [24:24–25:11]
3. **Email scraper: tidak buru-buru, yang penting benar.** Tony tes sendiri pakai inbox-nya. [08:50–09:04, 21:47–22:53]

## Yang terjadi

1. **Spouse sudah di Sprout = push, bukan SMS: jadi dan disubmit ke App Store review.** Belum member: SMS. Tony lihat
   notifikasi di HP Mohit ("invited you to join them in Sprout, open the app to accept"). Real time. Tony minta rekaman
   alurnya: push → accept lewat UI Daily Brief. [00:00–01:51]
2. **Isi build ini cuma dua:** desain deskripsi event baru (participants pindah ke deskripsi, teks lebih besar, desain
   Ahmad) + push spouse. Tidak perlu menunggu build ini untuk rollout kelas pertama. [01:55–02:36]
3. **Email scraper v1 (Mohit, Loom):** connect Gmail → analisis langsung → ringkasan, **tanpa input email guru**
   (sesuai keputusan 17 Okt). Desain UI belum dipakai, animasi pakai yang sama. Model: ChatGPT, 2–3 detik. Data: 20
   email yang Tony forward. [02:53–04:26, 06:02–06:17]
4. **Build khusus Tony besok malam** (bukan untuk review) supaya Tony connect inbox aslinya dan bandingkan dengan Muse.
   [04:26–05:29]
5. **Link di email belum ditarik** (SignUpGenius, Google Sheet newsletter guru). Hanya teks. Tony: banyak guru pakai
   Google Sheet untuk newsletter. Mohit: AI bisa, perlu dites; minta Tony tunjuk email mana yang punya data begitu.
   [05:29–07:12]
6. **LLM:** Muse tidak tersedia di India / perlu key. Claude perlu key berbayar. ChatGPT bahasanya paling ramah user,
   Perplexity terlalu teknis. Mohit mau tes Claude; Tony akan kasih API key. [07:12–08:50]
7. **Email + spouse: tiap akun connect email sendiri.** Sekarang satu email per akun; to-do yang dibuat dibagi ke
   berdua. Alasan Tony: email olahraga bisa cuma masuk ke salah satu parent, jadi dua inbox = gambaran lengkap.
   Risiko: duplikat (email guru masuk ke dua-duanya). Usul Mohit: **checkbox saat review task** supaya yang duplikat
   bisa di-uncheck sebelum dibuat. Hasil ringkasan masuk chat Sprout Assist dan Daily Brief. [09:04–12:01]
8. **Tony minta update dikirim minimal 15 menit sebelum meeting.** Update Ahmad masuk 2 menit sebelum; Tony membaca
   update untuk menyiapkan pertanyaan, jadi diskusinya hilang. [13:09–14:38]
9. **Update Ahmad:** Gmail connect di onboarding + Daily Brief (Continue with Google → loading → ekstrak ke to-do;
   contoh email berisi dua to-do jadi dua to-do di app). Mohit: Gmail sudah di-fetch untuk Calendar, satu email bisa
   jadi to-do. Tony: event (contoh "Friday is Bills day, wear blue and red") masuk Upcoming Events dengan tanggal, judul,
   deskripsi. Tony belum lihat (sedang menyetir). [14:38–17:25]
10. **Storyboard video reusable + contoh "free hero"**; diuji di video random dari internet karena belum ada raw video
    Tony. Ahmad kirim privat ke Tony. Training AI content Justin rilis Selasa. [17:25–19:01]
11. **Ide app clipping** (podcast 1 jam → 30 klip). Tony: nanti kalau sudah ada podcast. [19:09–20:08]
12. **Syed:** notifikasi + navigasi untuk to-do dan reminder baru; butuh schema detail page dari Mohit besok; kode
    belum di-push sampai siap. [20:21–21:10]
13. **Arah tim:** fase polishing, bukan UI besar baru. Ahmad ideasi UI email/Assist sementara Mohit riset model.
    [21:10–22:53]
14. **Invite parent:** Mohit ingatkan desain sheet hari ke-7 (rating + share) masih menunggu approval Tony. **Tony tidak
    tahu letaknya di Figma, minta Ahmad kirim ulang ke inbox.** [24:56–25:51]
15. TestFlight hari ini = build yang sama dengan yang disubmit. [25:51–26:09]

---

## A · Ahmad

- [x] **T1 Kirim ulang link invite loop ke Tony (PALING MENDESAK, hari ini).** **Sudah dikirim (Ahmad, 19 Okt); menunggu approval Tony.** Tony tidak bisa approve kalau tidak
  menemukannya. Kirim link node, bukan nama frame. [24:56–25:51]
  - Day-7 sheet (rekap minggu → Rate → Share → iMessage):
    https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/Sprout-Design--Prod-?node-id=13634-213791
  - Invite card di akhir Daily Brief + share sheet:
    https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/Sprout-Design--Prod-?node-id=13644-200138
  - Alur + alasan (4 aturan, link pribadi, Assist untuk 3 join): https://sprout-invite-concepts.vercel.app
  - Sertakan 2 pertanyaan terbuka dari 9 Okt: teman dari sekolah lain dihitung untuk Assist? Assist untuk pengundang
    saja atau sekeluarga?
- [ ] **T2 Kirim update ≥15 menit sebelum meeting**, mulai besok. [13:49–14:03]
- [x] **T3 Kirim video storyboard / free hero ke Tony secara privat.** **Sudah dikirim (Ahmad, 20 Okt).** [18:58–19:01]
- [x] **T4 Pastikan Tony sudah lihat review 17 Okt** **Sudah dikirim (Ahmad, 19 Okt); menunggu approval Tony.** (section Gmail `13997:20086`, carousel + Connect Gmail
  `14020:105494`, push kolom 7 A/B). Dia belum lihat di call ini.
- [x] **T7 Revisi komentar Tony di Figma invite loop (20 Okt).** **Selesai (Claude, 20 Okt); belum dicek Ahmad/Tony.**
  Komentar ada di `13634:213791` dan `13644:200138`. Komentar Figma belum dibalas.
  - Tile day-7 terlalu basic, tambah event + reminder: `DB / Stat Tile` jadi set 4 tone (`14104:21550`; Brand/Information/
    Warning/Success: chip ikon Phosphor + angka Heading/1 + label, Shadow XS). Sheet sekarang grid 2x2: 14 to-dos done
    with Dana, 6 events saved, 9 reminders set, 3 invites answered. "No School day caught early" dihapus.
    *Update 20 Okt (Ahmad minta ikon generate):* ikon Phosphor diganti ikon clay yang sudah ada (checkbox, kalender
    centang, lonceng, amplop) di atas latar krem `elevation/surface/default`; variant jadi `Stat=To-dos/Events/Reminders/Invites`.
    Belum ada: ikon clay khusus undangan/RSVP (amplop sekarang dobel dengan arti Gmail).
  - Share sheet (`13639:200105` + `13644:200623`): judul "You're Invited to Sprout", sub "Your school's parent
    community", link cover joinsprout.co di atasnya. Komponen `iOS / Share Sheet` dapat prop boolean `Link cover`;
    prop `Link` diganti nama jadi `Subtitle`. *20 Okt: Ahmad mematikan `Link cover` di kedua share sheet (sengaja); link cover hanya di iMessage.* Cover = komponen baru `Link / Cover Image` (`14104:207631`, gambar
    `sprout-website/assets/og/sprout-link.jpg`).
  - iMessage (`13641:17038`): teks dari Tony ("Hey, I started using Sprout for all my kids' school stuff...") + rich
    link preview (komponen baru `iOS / Link Preview` `14104:207658`). `iOS / Messages Compose Sheet` dapat prop
    `Link preview` (default off, jadi screen spouse 5.5a tidak berubah).
  - Popup setelah 1 minggu: screen baru `14104:207697` "Day 7 · Invite popup (after 1 week)" di section akhir brief,
    kartu di akhir brief tetap ada. Isi: wajah parent kelas, "One week on Sprout", "Who else should be here?",
    12 parents from Miss Taylor's class, Invite a parent / Maybe later.
  - Untuk Mohit nanti: og:title link undangan `/i/<handle>` = "You're Invited to Sprout", og:description = "Your
    school's parent community", gambar = cover joinsprout.co.
  - Pertanyaan untuk Tony: popup ini menggantikan sheet day-7 (rekap + share + rate) atau keduanya tampil?
- [ ] **T5a Sync dengan Mohit soal school email yang di-connect ke akun user di Sprout** (dijadwalkan Ahmad, 19 Okt).
  Bahas: satu akun = satu Gmail, spouse connect sendiri, dedup to-do antar dua inbox, tarik isi link/Google Sheet,
  desain UI scraper yang belum dipakai Mohit. Hasilnya menentukan T5 dan T6.
- [ ] **T5 Desain checkbox review task dari email** (usul Mohit): daftar to-do/event hasil scrape, semua tercentang,
  uncheck yang duplikat, lalu Add. Plus satu akun = satu Gmail, spouse connect sendiri; tanda sumber per inbox.
  [11:43–11:58] Tidak mendesak (Tony: "not in a huge rush").
- [ ] **T6 (nanti) Event dari email** di Upcoming Events: tanggal + judul + deskripsi dari email (contoh Bills day).
  Cek dulu apakah 3B·* di section Gmail sudah mencakupnya. [16:09–16:35]

- [ ] **T8 Feedback Tony di Loom "Updating Onboarding and Gmail To Do Sync" (20 Okt).** Belum dieksekusi; tunggu arahan Ahmad.
  Sumber: https://www.loom.com/share/3cd1026e1f9b48ceaa319c61b03627b9 (komentar Tony, timestamp dicocokkan ke frame video).
  Carousel = section `14020:105494` "Splash Screen · Updated", slide 1–7 = `14023:21667` … `14023:23537`.
  - [x] **0:25 slide 4 "Wake up to your family's brief"** (`14023:22603`): "Looks good". Tidak ada perubahan.
  - [x] **0:35 slide 5 "All your class details, in one place"** (`14023:22915`): "We should show this one like we do for
    the invitation page, we should make it click and show different screens." Ahmad: "ok tony".
    *Arti "invitation page" (dicek 20 Okt):* halaman web Join Chat (section "Room Parent - Invitation" `13785:105796`,
    frame `13796:17323`), kartu "Chat, Calendar, Emails and important links - All in one place." berlabel EXAMPLE:
    satu layar kelas dengan tab Chat / Calendar / Updates / Links + pil "Tap a tab to look around", tiap tab ganti
    isi. Tony mau slide class details pakai pola itu, bukan tumpukan 3 HP.
    *Dikerjakan 20 Okt (Claude, Ahmad konfirmasi artinya):* komponen baru `Onboarding / Class Tabs` (`14126:21031`,
    varian Tab=Chat/Calendar/Updates/Links, isi sama dengan demo chat.html). Tab diklik = Change to varian lain
    (Smart Animate 250 ms), jadi bisa dicoba di prototype. Slide class details (sekarang slide 7) memakai bingkai HP
    + glow yang sama dengan slide brief; tumpukan 3 gambar HP dihapus di ketujuh strip. Audit 363 node: 0 masalah.
  - [x] **0:49 slide 6 "School emails in, your day out"** (`14023:23226`): "I like this but we should show it after the
    daily brief." Ahmad: "ok I'll switch it".
  - [x] **1:15 slide 6, chip "Gmail — Connected — Sprout"**: "Use the gmail logo there, not the generic mail icon."
    (Kemungkinan juga berlaku untuk ikon amplop di halaman Connect Gmail `14029:25483` dan banner 3A.)
  - [x] **1:58 slide 7 "Remind each other in seconds"** (`14023:23537`, quick add): "This should be right after the
    daily brief." Bentrok dengan 0:49: slide 6 dan 7 sama-sama minta tepat sesudah brief. Usul urutan baru:
    1 bond → 2 tribe → 3 parents → 4 brief → 6 school emails → 7 quick add → 5 class details (Get Started pindah ke
    slide terakhir).
  - *Dikerjakan 20 Okt (Claude):* urutan carousel jadi 1 bond → 2 tribe → 3 parents → 4 brief → 5 school emails →
    6 quick add → 7 class details (Get Started tetap di frame 7). Frame/ID tetap, yang digeser strip visual + blok judul,
    jadi link prototype dan dots tidak berubah. Logo Gmail asli (komponen `Logo / Gmail` `14120:20461`, dari Iconify
    `logos:google-gmail`, versi gradient 2025) menggantikan amplop di 9 tempat: chip slide 1–7, halaman Connect Gmail,
    banner sync di profil. Judul slide 4–6 sekarang pakai Heading/1. Catatan Connect Gmail: "carousel slide 5".
    *Susulan 20 Okt (Ahmad: "masih ada yang gak pake logo real gmail"):* 8 amplop lagi diganti `Logo / Gmail` di section
    `3 · School emails (Gmail)` `13997:20086`: banner connect 3A·1, 3A·2, 3B·4, 3B·5; sheet "Why connect Gmail" 3A·2;
    spinner sync 3A·3, 3A·4; header sheet to-do 3B·2 (`14001:20388`). Scan Exploration Page: tidak ada amplop lain yang
    terkait Gmail (sisa 3 = New Home lama + tile "invites answered").
    Belum: slide 7 class details "klik untuk lihat screen lain" (menunggu arti "invitation page").
  - [ ] **3:23 sync Gmail di Daily Brief (3A·3–3A·5)**: "I'd also like to look at how we make the user set it up during
    onboarding." Ahmad: "we have that as well" → kirim link Connect Gmail onboarding (`14029:25483`, section `14020:105494`).

- [x] **T9 Manage Gmail: disconnect + beda to-do manual vs Gmail (20 Okt).** **Dibangun (Claude, 20 Okt); belum dicek Tony.**
  Pertanyaan Ahmad: (1) cara disconnect Gmail, (2) beda to-do manual dan dari Gmail. Baris baru **3C · Manage Gmail**
  di section `3 · School emails (Gmail)` `13997:20086`:
  - Pembeda: komponen `DB / Source Face / Gmail` (`14143:21428`, logo Gmail di lingkaran putih) masuk slot Face
    `DB / Reminder Row`. To-do yang ditambah keluarga = wajah Tony/Dana + nama kelas; dari Gmail = logo Gmail +
    "From Miss Taylor's email". Satu list (Tony). Dipasang di semua baris email: 3A·4, 3B·1–3B·3, carousel slide 1–7.
    (Instance lama tidak punya slot Face, jadi dibuat ulang dari varian yang sama; chip tanggal disalin.)
  - 3C·1 daftar campuran (`14145:21521`).
  - *Revisi 20 Okt (Ahmad: logo saja tidak bisa membedakan Gmail spouse A vs B):* slot Face sekarang = wajah pemilik
    inbox + badge Gmail kecil di kanan bawah. Komponen `DB / Avatar · From Gmail` (`14157:21880`, Person=Tony/Dana/Both,
    auto layout, badge absolut). Picture day = Tony, soccer (Austin FC) = Dana, sack lunch (email kelas ke dua inbox)
    = Both, digabung jadi satu to-do. Onboarding = wajah user sendiri. Komponen lama logo-saja dihapus.
  - **Masalah UX yang ditemukan, belum diperbaiki:** foto `DB / Avatar Person=Tony` (pria kulit gelap) beda dengan foto
    user di header Daily Brief dan To-Do List (pria kulit terang). Karena wajah sekarang berarti "inbox siapa", parent
    tidak akan mengenali dirinya sendiri. **Diperbaiki 20 Okt (Ahmad pilih foto header):** `Person=Tony` (`13147:19241`)
    sekarang pakai foto header Daily Brief dengan crop yang sama; berlaku ke 177 instance Tony di file.
  - *Revisi 20 Okt (Ahmad: "keep design yang ada, bukan revamp UI"):* halaman detail Gmail dan kartu "Connected accounts"
    dihapus. Sekarang clone persis Settings prod (`17 - Profile` `1:15766`) + SATU baris Gmail di kartu Profile (logo
    Gmail, alamat, tombol Destructive XSmall "Disconnect"): 3C·2 `14151:102785`, 3C·3 sheet "Disconnect Gmail?"
    `14151:209265`, 3C·4 sesudah disconnect `14151:209335` ("Not connected" + Connect + toast). Raw value di clone
    diikat ke token terdekat (17), tampilan tidak berubah; audit 189 node: 0 masalah. Settings prod tidak disentuh.
  - Sisa temuan audit hanya bawaan base Daily Brief di 3C·1 (sama dengan 3B·1).
  - Section "Exploration Onboarding" digeser turun 1163 px supaya tidak tertimpa.
  - **Tanya Tony:** sesudah disconnect, to-do/event dari Gmail tetap ada (usul) atau ikut dihapus?

## S · Punya Tony / Mohit / Syed (track)

**Mohit**
1. Kirim rekaman push spouse → accept di Daily Brief ke Tony.
2. Build khusus Tony besok malam untuk tes email scraper dengan inbox asli.
3. Tes tarik isi link (Google Sheet, SignUpGenius) di email.
4. Tes Claude begitu dapat API key; tulis catatan ke Tony.
5. Schema detail page ke Syed besok.

**Tony**
- Tonton Loom email scraper Mohit; tunjuk email yang punya link/sheet.
- Kasih Mohit API key Claude.
- Kirim undangan chat kelas Miss Cruzona besok pagi; kabari berapa yang join. Lalu kelas kedua.
- Review invite loop (setelah Ahmad kirim link).

**Syed**
- Notifikasi + navigasi to-do dan reminder; push kode setelah siap.

## Catatan

- Transkrip menulis "Ahmed", "Moe", "Said", "cloud", "Entropic": maksudnya Ahmad, Mohit, Syed, Claude, Anthropic.
- "Miss Cruzona" ejaan dari transkrip, belum dicek.
- Belum diputuskan: cara dedup to-do antar dua inbox spouse (checkbox Mohit hanya satu opsi).
