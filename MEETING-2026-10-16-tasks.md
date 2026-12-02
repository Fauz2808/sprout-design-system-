# Meeting 2026-10-16: build iOS baru di-submit, subgroup belum muncul di app, konten pakai Claude

Hadir: Tony, Mohit, Ahmad. Jumat 16 Okt.
Sumber: `~/Downloads/App Release, Subgroups, and AI Content Transcription.vtt` (00:00–28:19).

Lanjutan dari `MEETING-2026-10-15-tasks.md`.

## Prioritas (Tony)

1. **Build iOS baru masuk review sekarang.** Build lama yang masih in review ditarik, build baru (ElevenLabs) di-submit.
   "I wanna make sure the experience is good so where they don't lose trust on day one." Mohit: sudah di-submit.
   [01:08–02:25, 27:25–27:30]
2. **Join subgroup lewat web harus langsung muncul di app.** Satu-satunya yang belum beres dari batch ini.
   [05:08–13:29, 28:08–28:13]
3. **Sesudah itu Mohit masuk AI email assistant (scraper).** [25:28–25:41]

## Yang terjadi

1. **Reminder dites Tony: ElevenLabs "so much smoother", teks tidak loncat-loncat lagi.** To-Do sudah berisi semua
   item. Spouse belum dites (Tony tes dengan HP istrinya sesudah call). Loading pertama tidak lambat lagi seperti
   Whisper. [00:00–01:50, 27:30–27:42]
2. **Empat poin dari pagi beres semua (Mohit)** [06:33–07:45]:
   - To-Do: siapa saja bisa bikin dan centang, bisa di-share, yang di-share tampil.
   - **History dinamis dengan pagination**, scroll ke bawah, tampil siapa yang centang (dengan foto).
   - **Reminder real time**: perubahan langsung tampil di HP spouse.
   - To-Do menampilkan semua event tanggal mendatang.
   - QR jalan. Whisper sudah diganti ElevenLabs.
   - Invite link jalan, tapi **perlu dua halaman lagi** karena ada tiga link berbeda untuk pekerjaan yang sama. Mohit
     tambahkan besok.
3. **URL chatroom baru sudah live** (temp URL dihapus). Halaman undangan subgroup di web mobile: "looks good".
   [02:39–03:17, 04:49–05:08]
4. **Bug: Tony join "September 16" subgroup di Ridgemont High lewat web, tidak muncul di Chat maupun di directory
   app.** Halaman web bilang "You're in", di DB kelima anggota tercatat. Mohit: subgroup itu dibuat akun Syed di bawah
   club lain ("team group") / subgroup Room Parent, dan kemungkinan masalahnya Tony join subgroup tanpa jadi anggota
   induknya. Tony: "But I'm already in the room parent group." **Mohit: masalah di backend, fix API, tidak perlu
   update app.** Tony minta dikabari begitu bisa join. [03:17–13:29, 28:08–28:13]
5. **Judul undangan subgroup: tanpa tanda kutip.** Build menampilkan `Join "Miss Taylor's Class" group now`. Tony:
   "join, no quotes, whatever the subgroup name is, and then group now." Mohit fix saat itu juga. Referensi kita di
   `01 - Website/group-invite-card/api/join.js` sudah tanpa kutip. [14:02–14:55]
6. **Tony buka design system Ahmad** (color, spacing, type, brand, color style, core components, icons, font style,
   mockup yang sedang dikerjakan). Tony belum tahu cara pakainya; Ahmad: tinggal minta di chat, jelaskan mau bikin apa.
   Tony: "Is this the design system we use for the website too?" Ahmad: "Basically, yes." Tony: "And you'll fix
   these." Ahmad: "Yeah." [15:00–16:31]
7. **Konten pakai Claude.** Tony mengikuti kreator yang mengedit video cukup dengan satu kalimat ke Claude ("make it
   more aesthetic", "make it moody"), dengan storyboard sebelum render. Kreator itu punya prompt untuk membuat brand
   kit dan komunitas berbayar (Zoom 2× seminggu). [16:31–22:01]
   - **Tony mau brand kit** supaya semua konten dari footage mentah terlihat seragam. Tony sudah coba prompt-nya, tapi
     tidak mau menimpa yang sudah Ahmad kerjakan.
   - **Pembagian:** Tony bikin video UGC, Ahmad carousel dan sejenisnya, supaya output konten banyak. Tony juga mau
     bisa bikin video sendiri.
   - Tony join komunitasnya lalu kasih akunnya ke Ahmad, untuk lihat bagaimana mengatur Claude supaya kerja lebih baik
     buat konten.
   - **Ahmad minta Tony kirim link Instagram kreatornya dan video yang sudah direkam.** Catatan Ahmad: sebagian elemen
     (mis. struk keluar dari printer) bisa dibuat Claude, tapi footage di belakangnya harus dari Tony. Claude
     menggabungkan semuanya dari brief. [22:01–23:13]
8. **Arah besar (Tony):** sesudah build iOS dan dua kelas Tony jalan, tambah sekolah, AI scrape email untuk Daily
   Brief, lalu "it's all just a content game". Parent dari sekolah mana pun dapat manfaat di hari pertama tanpa room
   parent. [24:17–25:20]
9. **Nanti, tidak menahan rilis** [26:11–27:22]:
   - **Reminder boleh dua baris** (maks. 2, "I would just keep it to two"). Tony: "Ahmad has the design for that."
   - **Tap reminder untuk detail** (bottom sheet, seperti yang dulu pernah ada di Daily Brief lalu dihapus), lalu
     mark as done dari situ.

---

## A · Ahmad

- [x] **A1 Kirim ke Mohit desain reminder dua baris + detail sheet.** **Sudah dikerjakan (Ahmad, 16 Okt).** Dari Dev Ready Daily Brief (`13266:240565`):
  baris reminder yang judulnya turun ke 2 baris (maks. 2, sesudahnya terpotong "…"), dan sheet detail dari A4 15 Okt
  (tap reminder → sumber, ringkasan, link, Mark done). Bilang jelas dua-duanya **tidak menahan rilis**. Kalau belum ada
  frame yang menunjukkan judul 2 baris secara eksplisit, tambahkan satu contoh (judul panjang, chip jam + asal di
  bawahnya) supaya Mohit tidak menebak batasnya. (Tidak sempat dicek otomatis: Desktop Bridge Figma tidak tersambung.)
- [x] **A2 Rapikan design system yang Tony buka.** Ahmad sudah bilang "yeah" ke "you'll fix these". Yang dimaksud
  "these" tidak terbaca dari transkrip (layar Tony); kalau tidak ingat, tanya Tony bagian mana. Selesaikan juga bagian
  mockup yang masih dikerjakan, dan pastikan cocok dengan website (Tony menganggap ini juga design system website).
- [x] **A3 Catatan singkat cara pakai design system untuk Tony.** Tony bilang tidak tahu cara menemukan dan memakainya.
  Satu paragraf + 2–3 contoh prompt ("buat carousel 5 slide tentang X pakai design system Sprout"), supaya dia bisa
  jalan sendiri.
- [x] **A4 Brand kit untuk konten.** Satu kit yang bisa dibaca Claude untuk video dan carousel: warna (cream `#f4f1ea`,
  hijau `#186338`), Playfair Display × Inter, gaya caption, gaya foto/footage, logo, aturan copy (English, tanpa emoji).
  Ambil dari yang sudah ada, jangan mulai dari nol; minta hasil percobaan Tony dari prompt kreator itu supaya formatnya
  sama dengan yang dia pakai.
  *Progres 19 Okt:* bagian video + inti brand sudah jadi sebagai skill `sprout-talking-head`
  (`SPROUT VIDEO/_Kit/sprout-talking-head/`): `references/brand-core.md` (warna, tipe, logo, ikon, gambar, copy;
  berlaku juga untuk carousel), visual guide, sound guide, planning page, scaffold. Diuji di klip Arthur Brooks
  (`Video 10 - Happiness Test/kit-test/`). Belum: modul khusus carousel, dan format prompt Tony.
- [x] **A5 Coba alur edit video pakai Claude** **Sudah dikerjakan (Ahmad, 16 Okt).** begitu Tony kirim link IG + footage mentah. Target: brief satu kalimat →
  storyboard → render, dengan elemen yang Claude buat sendiri (teks, kartu, struk) di atas footage Tony. Alat yang sudah
  ada: skill `hyperframes` dan pipeline Video N (`SPROUT VIDEO/`).

## S · Punya Tony / Mohit (track)

**Mohit**
1. Fix API: subgroup yang di-join lewat web tidak muncul di Chat / directory app (tanpa update app). Kabari Tony.
2. Tambah dua halaman untuk invite link (tiga link untuk pekerjaan yang sama). Target besok.
3. Sesudah itu: AI email assistant (scraper) dari email kelas yang Tony kirim.
4. Cek judul undangan subgroup di link asli sesudah fix-nya: harus `Join Miss Taylor's Class group now`, tanpa kutip,
   tanpa "group" dobel (referensi: `01 - Website/group-invite-card/api/join.js`).
5. Nanti: reminder dua baris, tap untuk detail (desain dari A1).
- Status 15 Okt: History, real time, ElevenLabs, QR **beres**. Build baru di-submit ke App Store, build lama ditarik.

**Tony**
- Tes reminder spouse dengan HP istrinya.
- Kirim semua email kelas ke Mohit untuk tes AI (hari ini).
- Join komunitas kreator, kasih akunnya ke Ahmad, kirim link IG kreator + footage mentah.
- Pakai Sprout tiap hari dengan istrinya ("send it in Sprout. That's the only way I'm gonna look at things").

## Catatan

- Akar bug subgroup belum pasti. Versi Mohit: subgroup "September 16" ada di bawah club "team group" yang Tony bukan
  anggotanya. Tapi data juga menunjukkan subgroup itu di bawah Room Parent Ridgemont High, yang Tony anggotanya.
  Kalau benar join subgroup mensyaratkan keanggotaan induk, alur web (number → code → in) perlu memutuskan: otomatis
  masukkan ke induk, atau tolak. Spec 24 rule 2 bilang nomor yang terverifikasi bisa join. Pantau jawaban Mohit.
- Nomor telepon yang Tony sebut di 23:23 tidak dicatat di sini.
