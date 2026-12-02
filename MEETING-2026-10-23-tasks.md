# Meeting 2026-10-23: Gmail connect sudah jalan, popup parent kedua, referral tracking, biaya scraper, rilis app

Hadir: Tony, Mohit, Ahmad.
Sumber: `~/Downloads/Daily Brief, Referrals, and App Release Transcription.vtt` (00:00–44:03).

Lanjutan dari `MEETING-2026-10-22-tasks.md`.

## Prioritas

1. **Mohit: alur first-time user selesai dulu** (connect → ringkasan → generate to-do → event), baru otomatisasi harian.
   [07:56–08:45]
2. **Ahmad: hari ini sedikit feedback UI, berikutnya eksplorasi edit video** (masterclass AI edit Justin), regroup
   dengan Tony besok. [40:47–42:26]
3. **Biaya scraper dipantau, belum urgent.** "I'm not too concerned with knowing it right now... Once we're there, I
   just wanna understand what that cost looks like." [40:06–40:31]

## Status (23 Okt, sore)

UI selesai: A1, A2 (termasuk kartu reward Settings), A3 landing referral (`14486:24265`, belum di-review). Sisa 4:
A6 kirim (draft siap, sudah ada poin 3 referral), A5 video (lanjut sekarang), A4/R4 menunggu jawaban Tony.

## Yang terjadi

1. **Gmail connect sudah jalan di build Mohit.** Sesudah connect, tombol Connect Gmail hilang dari Daily Brief, pindah
   ke menu samping (hamburger). Alur: kartu Connect → sheet statis → Continue → Google → layar sync → ringkasan
   (desain yang disepakati Ahmad + Mohit) → Generate to-dos (animasi shimmer) → list → Add. Disconnect dari menu.
   Tony: "this looks really good." [00:07–06:00]
2. **Teks "Thanks" di task hasil generate sudah dibuang** (Mohit). Tony harus disconnect, connect ulang, lalu tes lagi.
   [01:16–01:50]
3. **Dropdown "untuk siapa" belum benar di iOS**, Mohit perbaiki besok. [05:11–05:24]
4. **Alur harian belum dibangun.** Target: scraper jalan otomatis tiap pagi lalu push gabungan dua spouse ("6 new
   to-dos"). **Jam: sekitar 6:00** (sekolah mulai 7:40; Mohit usul 5:30–6:00). Ini beda dengan catatan 22 Okt
   (push 7:00). Token Google harus pakai refresh token supaya tidak kedaluwarsa. Tony: tanya AI cara Muse/Orbitz
   melakukannya. [06:37–11:43]
5. **Pembanding: Muse dan Orbitz** kirim banyak push sepanjang hari ("Property tax payment due, worth a reminder",
   "Bring small pumpkin to childcare"). Sprout cukup **sekali pagi**. [08:45–10:22]
6. **Layar parent kedua (B2·4) disetujui Tony, dengan perubahan:** [11:45–16:40]
   - Dua spouse dapat push yang sama. Siapa yang buka duluan memilih to-do dari dua inbox. Parent kedua yang buka
     sesudahnya melihat ringkasan "Dana added today's to-dos" sebelum masuk Daily Brief. Tony: "I do like this screen
     for the second parent... then I kinda know what the heck's going on."
   - **Hapus bagian "New since Dana's review / only mail that came in after her review"** (Mohit: tidak perlu, daftar
     sudah gabungan; Tony setuju). Scraper jalan sekali sehari, jadi tidak ada to-do baru sampai besok.
   - **Jadi popup, bukan halaman** (usul Ahmad, Mohit + Tony setuju), di atas Daily Brief.
   - Isi popup = **highlight saja** (siapa menambah + to-do yang ditambah). Detail sudah ada di Daily Brief.
   - **CTA bukan "Add 1 to-do"**, ganti jadi seperti "Go to full brief".
7. **Biaya AI (Mohit):** dua model, Haiku (ringkasan, murah) + Sonnet (to-do, lebih mahal). Tagihan hari itu: Haiku
   $0.02 + Sonnet $0.45 = **$0.48 untuk ~21 call** (2 user, termasuk sync awal). Biaya bergantung panjang email
   yang dikirim ke AI, bukan pada fetch email. Sync pertama paling mahal; harian cuma 1–10 email. Tony hitung kasar:
   6¢/hari × 30 = $1.80/bulan per pasangan, gratis untuk user, jadi perlu angka pasti. **Mohit: laporan biaya per
   satu request**, jalankan sekali besok. Spam diabaikan; yang diambil hanya event, to-do, data sekolah (+ olahraga).
   [16:37–40:31]
8. **Detail member tidak bisa di-tap** (Mohit hapus tap karena tidak ada isinya), jadi tidak crash lagi. Tony oke.
   [19:15–19:45]
9. **"Your invitations" kosong di Daily Brief sudah hilang.** [20:18–20:32]
10. **Invite parents di bawah menu hamburger (Mohit sudah taruh):** Tony suka lokasinya ("really front and center").
    [20:32–23:11]
    - **Teks salah:** "brings them straight to your class" padahal link cuma ke joinsprout.co. Harus diganti.
    - Pesan iMessage ("I started using Sprout for all my kids' stuff...") oke.
    - **Tony mau versi Ahmad yang menampilkan reward merch + progress**, bukan cuma satu tombol. "I'd rather show that
      you get merch if you invite people."
11. **Referral tracking, jalur disepakati:** [21:18–30:30]
    - Sekarang tidak ada tracking (link sama untuk semua, tanpa kode).
    - Mohit tunjukkan referral link Replit (URL membawa ID pengundang, halaman bilang "You're signing up using X's
      referral link").
    - Masalah: di HP, klik link → App Store/Play Store → link ke pengundang putus.
    - **Solusi:** link unik per user `joinsprout.co/<kode>` → landing page web **"Invited by Tony"** → nomor HP + OTP
      → "You're signed up" → Download Sprout. **Sama dengan alur web join event / group chat** (`chat.html`).
      Tony: "So we have a path to referrals then and tracking those."
12. **Build App Store:** build ini belum di-push. **Build tanpa Gmail di-push besok** (perbaikan lain sudah di branch
    lain). Tony lihat listing toko sudah tampil "Every parent in your class in one app". "When we do push, let's
    update these." [42:32–43:45]
13. **Ahmad belajar AI edit masterclass Justin** (resource FX, caption, overlay; dasarnya skill open editor dari
    GitHub yang dikustom). Tony: cari sumber gratisnya, pakai dengan gaya kita. Regroup besok. [40:57–42:26]

---

## A · Ahmad

Urutan: A1 → A2 → A3 (UI hari ini, kecil) → A6 update Tony → A5 video (lanjut besok).

- [x] **A1 B2·4 parent kedua → popup ringkas (UN-HOLD).** **Dibangun (Claude, 23 Okt); belum dicek Ahmad/Tony.**
  [B2·4 baru `14477:24202`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14477-24202), posisi sama
  (x2072, y1930), frame lama `14370:214933` dihapus (link lama di atas sudah mati).
  - Latar = salinan B·6 Daily Brief (toast disembunyikan) + scrim `color/background/scrim` 40%, pola sheet sama
    dengan A3·2. Sheet `14477:24431` tinggi 581 dari 852: grabber, banner B (wajah Dana + split 1/1/2), daftar 4 to-do
    yang ditambah (baris dirapatkan 12 → 8), tombol **"Go to full brief" → B·6**.
  - Dibuang: kartu "New since Dana's review", judul "Added by Dana · 4" (dobel dengan judul banner), dan kalimat
    "Only mail that came in after her review is left for you".
  - Catatan B2·4 `14371:24428`: tidak kuning lagi, "ON HOLD" diganti keputusan Tony 23 Okt.
  - Audit sheet: 0 fill/stroke/teks lepas dari library lokal.
  - Belum: belum ada link masuk ke B2·4 (push parent kedua belum ada di prototype). Section 6 tidak diubah, karena
    6·2 ("Dana already added this" per to-do) itu untuk pagi berikutnya, bukan parent kedua.
  Rencana awal: Section 3 `13997:20086`, frame B2·4 `14370:214933`
  (catatan sekarang kuning "ON HOLD", banner B `14380:23903`).
  [B2·4](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14370-214933) ·
  [banner B](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14380-23903). Dicek live 23 Okt.
  - Yang dihapus (node live): judul section kedua `14370:215104` + kartu "Pick up the Dads on Duty shirt"
    `14370:214945`, tombol footer `14370:215040` (sekarang "Add 1 to-do") + hint `14370:215041`.
  - Yang dipertahankan: banner `14380:23903` + judul `14370:215070` + "Added list" `14370:215071` (4 to-do).
  - Hapus kartu "New since Dana's review" + tombol "Add 1 to-do".
  - Ubah dari halaman penuh jadi popup/sheet di atas Daily Brief (B·6 sebagai latar).
  - Isi: banner B (wajah Dana + "Dana added today's to-dos" + rincian 1 for you / 1 for Dana / 2 for both) + daftar
    to-do yang ditambah. Tidak ada aksi edit.
  - CTA: "Go to full brief" (atau "See today's brief"). Tutup = Daily Brief dengan to-do terisi.
  - Catatan B2·4: hapus "ON HOLD", tulis keputusan 23 Okt.
  - Section 6 `14270:21838` (6·2a/6·2 pagi berikutnya): cek apakah alur parent kedua di sana juga perlu popup ini.
- [x] **A2 Teks Invite parents di menu hamburger.** **Copy diperbaiki (Claude, 23 Okt); pesan ke Mohit sudah di-draft,
  belum dikirim Ahmad.**
  - **Sumber teks salah ternyata juga di Figma:** instance `DB / Invite Card` di "Brief end · Invite card (nobody yet)"
    `13644:200139` punya override "Send Sprout to the parents you trade pickups with. Your link brings them straight to
    your class." Override dikembalikan ke teks komponen ("Invite 5 parents from your kids' classes and we'll send you a
    free Sprout hat and tote."). Varian Joined `13644:1753`: kalimat "Each one lands straight in Miss Taylor's class."
    dibuang. Text style tetap terpasang. Screenshot komponen dicek.
  - HTML `08 - Generated Screens/Home/invite-friends-concepts.html`: 3 teks di dalam phone diperbaiki + banner kuning
    "Superseded 23 Oct" di atas (alasan konsep, baris 215, sengaja tidak diubah).
  - Day-7 popup `14104:208061` ("Send your link to the parents you trade pickups with") tidak menjanjikan apa-apa, tidak diubah.
  - **Kelewatan di breakdown awal, dikerjakan 23 Okt (Ahmad):** di call [22:28–22:53] Ahmad usul ganti tombol satu
    itu jadi kartu yang "start from zero", Tony: "I'd rather show that you get merch if you invite people." Tiga frame
    Settings lama sekarang pakai kartu reward + foto hat & tote, bukan tombol hijau besar:
    [nobody yet `14287:22708`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14287-22708) (0 of 5),
    [share sheet `14287:22800`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14287-22800) (latar ikut),
    [1 joined `14287:22950`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14287-22950) (1 of 5, bar 1/5,
    4 to go). Ketiga catatan di bawahnya ditulis ulang. Bug ikut diperbaiki: Rewards · Settings `14292:23031` tertulis
    "0 of 5 · 4 to go", sekarang "5 to go".
  - **Catatan penting untuk Mohit:** progress "0 of 5 joined" butuh referral tracking, yang belum ada. Sampai tracking
    jadi, kartu tampil tanpa progress bar (atau progress disembunyikan).
  Rencana awal: Ganti "brings them straight to your class" (link hanya ke
  joinsprout.co). Usul: "Send Sprout to parents you trade pickups with. Invite 5 and get a free Sprout hat and tote."
  Pastikan kartu reward + progress (A4 22 Okt, section `13644:200138`) yang dipakai di menu, bukan tombol saja. Kirim
  node link ke Mohit.
  - **Sumber teks yang salah: bukan Figma**, tapi konsep HTML 9 Okt
    `08 - Generated Screens/Home/invite-friends-concepts.html:299` ("it brings them straight into your class"). Konsep itu
    mengandaikan deferred deep link ke kelas pengundang, yang tidak pernah dibangun. Perbaiki di file itu juga supaya
    tidak dipakai ulang.
  - **Yang Mohit bangun = versi satu tombol** (sama dengan
    [Settings · Invite parents (nobody yet)](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14287-22708)).
    **Yang Tony mau = versi reward:**
    [Settings 0 of 5](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14292-23031) ·
    [Settings 5 of 5](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14310-113686) ·
    [reward unlocked](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14292-23466) ·
    [claim](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14305-23418). Dicek live 23 Okt (screenshot).
  - **Belum ada di Figma: drawer hamburger itu sendiri.** Mohit menaruh Invite di bawah menu samping; Figma hanya punya
    halaman Settings. Minta screenshot build Mohit, atau tentukan: kartu reward di drawer, atau drawer cuma baris yang
    membuka Settings.
- [x] **A3 Landing referral "Invited by {name}" (web).** **Dibangun 23 Okt (Claude):** section baru
  [`14486:24265`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14486-24265) "Referral · Invited by
  {name} landing", di sebelah kanan "Room Parent - Invitation". Clone dari Join Chat (`13785:105796`): mobile 1 Invitation
  (Priya Shah, "Accept invite"), 2 Phone, 3 Code, 4 You're in ("Priya's invite is saved to it"), 5 Already on Sprout
  (tidak dihitung ke reward), 6 Link not recognized (tetap tawarkan download); desktop 1–4; note "How it works (for
  Mohit)": kode per user, simpan {kode → nomor} saat OTP, dihitung saat onboarding selesai, first inviter wins.
  Menunggu review Ahmad + Tony. Catatan asal: belum di-assign eksplisit, tapi ini web page pola yang sama
  dengan join group chat. Turunan dari `01 - Website/room-parent-portal-redesign/chat.html`: avatar + "Tony invited you
  to Sprout" → nomor → kode → "You're in" → Download Sprout. Tanpa nama (sama dengan keputusan 29 Sep). **Konfirmasi ke
  Tony dulu di update apakah ini tugas Ahmad.**
- [ ] **A4 App Store screenshots untuk rilis berikutnya.** Tony: "when we do push, let's update these." Folder
  `03 - App Marketplace Screenshots/` (sumber HTML: `app-store-screenshots-master.html`, `daily-brief-appstore.html`,
  dll; listing live "Every parent in your class in one app" belum dicocokkan ke file mana). Tanya Tony fitur mana yang ditonjolkan (Daily Brief, Gmail menyusul di build
  berikutnya). Build tanpa Gmail besok, jadi jangan tampilkan Gmail dulu.
- [ ] **A5 Eksplorasi edit video (masterclass Justin).** Kumpulkan resource FX/caption/overlay + sumber gratisnya
  (open editor GitHub), uji ke kit `sprout-talking-head`. Regroup dengan Tony besok.
- [ ] **A6 Update ke Tony ≥15 menit sebelum standup besok:** A1 popup + node link, A2 teks, pertanyaan A3/A4, R4.
  **Draft siap** (bagian paling bawah file ini, link Settings sudah yang baru); tinggal Ahmad kirim. Pesan ke Mohit
  juga belum dikirim: tambahkan `14287-22708` + `14287-22950`.
- [ ] **R4 (dari 22 Okt) masih terbuka:** sesudah disconnect Gmail, to-do dari email tetap ada atau hilang?

## S · Punya Tony / Mohit (track)

**Mohit**
1. Event dari email (besok), menyelesaikan alur first-time user.
2. Perbaiki dropdown untuk-siapa di iOS (besok).
3. Laporan biaya per satu request (Haiku + Sonnet), jalankan sekali besok.
4. Otomatisasi harian: scraper ~6:00 + push gabungan spouse + refresh token Google.
5. Referral: kode unik per user + landing web + OTP.
6. Push build tanpa Gmail ke App Store besok.
7. Ganti teks invite di menu (bareng A2).

**Tony**
- Disconnect + connect ulang Gmail, tes ulang generate (cek teks "Thanks" sudah hilang).
- Tanya AI cara Instinct melacak referral, cara Muse/Orbitz menjalankan scraper.
- Regroup video dengan Ahmad besok.

## Catatan

- Transkrip menulis "Ahmed", "Moe/Moet", "Roam" (beberapa = "from"/"home"), "Helico/Hiloku/LCO" = Haiku, "Sonet" =
  Sonnet, "Pinot" = Gmail, "Instinct" (belum dicek, mungkin nama app lain), "Sai" = Syed.
- $0.48 / 21 call ≈ 2,3¢ per call, tapi ini termasuk sync awal dan belum dipisah per user; tunggu laporan Mohit.
- Jam push pagi berubah: 22 Okt = 7:00 (bentrok dengan Morning Brief), 23 Okt = sekitar 6:00. Belum final.

## Draft update ke Tony (A6, belum dikirim)

```
Hi Tony, update from today's standup:

1. Second parent screen is now a popup over the Daily Brief
   https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14477-24202
   - Shows only the highlight: "Dana added today's to-dos", the split (1 for you, 1 for Dana, 2 for both) and the 4 to-dos she added.
   - Removed the "new since her review" part, since both inboxes are one list and we scrape once a day.
   - Button is "Go to full brief" instead of "Add 1 to-do".

2. Invite parents copy fixed
   - Removed "Your link brings them straight to your class", because the link only goes to joinsprout.co.
   - New line: "Invite 5 parents from your kids' classes and we'll send you a free Sprout hat and tote."
   - Sent Mohit the reward version you wanted (merch photo + progress) instead of the single button:
     Settings card, 0 of 5: https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14287-22708
     Settings card, 1 of 5: https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14287-22950
     Brief-end card: https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=13644-1771
     Reward unlocked: https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14292-23466
   - The "X of 5 joined" progress only works once referral tracking is live, so for now the card ships without it.

3. Referral landing page, the path we agreed on the call (unique link, "Invited by", phone + code, download)
   https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14486-24265
   - Same pattern as the group chat join page, with the inviter's photo and name instead of the class.
   - No name asked. The invite is saved to the phone number, so it still counts after the App Store.
   - Two extra states: number already on Sprout (doesn't count toward the reward) and a link that isn't recognized (still offers the download).
   - A short "how it works" note for Mohit is at the bottom of the section.

Questions:
- Does the referral page look right to you before Mohit builds it?
- For the App Store screenshots on the next push, which features do you want up front? The build tomorrow has no Gmail yet.
- If a parent disconnects Gmail, should the to-dos from email stay or go?

Today I'm also going through Justin's AI edit masterclass. Ready to regroup tomorrow.
```
