# Meeting 2026-11-12: read ticks live, logo generator, Assist tab bar, sports card, marketing tile, voice → event

Hadir: Tony, Mohit, Ahmad. (Internet Ahmad putus ~00:17–00:28; Tony buka sendiri file Figma-nya dan Mohit menunjukkan
konsep tab bar dari app India.)
Sumber: `~/Downloads/Sprout Assist Product and Design Review Transcription.vtt` (00:00:02–01:04:56).

Lanjutan dari `MEETING-2026-11-11-tasks.md` (A3 tab bar, A2/D·1 sports, K15 sign-ups card, A8 voice → event, A6 ticks).

## Prioritas hari ini (Ahmad)

Tony: **"The one that we wanna nail is the sports registration and the marketing on the page."** Tab bar diputuskan
**besok**.

Urutan kerja (breakdown 12 Nov). Yang blok orang lain dulu, lalu "must nail" Tony, lalu yang diputuskan besok.

| # | Task | Kenapa urutan ini | Selesai kalau |
|---|---|---|---|
| 1 | **A7** Pesan ke Mohit: link push pagi + aturan read ticks baru | 5 menit, Mohit sedang membangun ticks dengan aturan lama | Pesan terkirim, draf A6 kemarin tidak dipakai |
| 2 | **A1** Kartu liga SSC Kids di chat Assist | "Must nail" Tony | D·1 dilebur, rain dates/latihan/division dibuang, chip Register / Remind me later / Not this season, layar Remind me later |
| 3 | **A2** Tile marketing di atas To-Do List | "Must nail" Tony | Tile soccer + camps, latar flat + objek, logo SSC Kids, tap → Assist |
| 4 | **A5** Cuaca satu baris | Ruang untuk tile A2, layar yang sama | Daily Brief dengan cuaca 1 baris + tile A2 |
| 5 | **A3** Tab bar, 2 kandidat | Tony putuskan besok | Docked A++ dan layout Mohit (lingkaran kiri + 4 tab kanan), logo Ahmad, pop-up, tanpa glass/abu |
| 6 | **A4** App icon logo Ahmad | Ikut A3, logo yang sama | 1024 iOS + Android adaptive, latar tetap |
| 7 | **A6** Voice → event copy + tanggal akhir | Kecil, disimpan untuk beta | E·0 header/contoh/subteks, kontrol tanggal akhir di sheet event |
| 8 | **A8** Update ke Tony | ≥15 menit sebelum standup | Link A1, A2, A3, A4 terkirim |
| 9 | **A9** Film Assist gaya mate | Tony suka, tapi belum ada brief | Beat sheet + pertanyaan footage untuk Tony (bukan render) |
| — | **A10** Push berbasis lokasi | Eksplorasi nanti | Tidak dikerjakan hari ini |

Sudah selesai hari ini: 34 komentar Figma lama di-resolve (tanpa balasan).

## Status (Claude, 12 Nov, saat Ahmad tidur)

| # | Status | Hasil |
|---|---|---|
| A7 | Draf siap, Ahmad yang kirim | Lihat "Handoff hari ini" di bawah |
| A1 | Selesai | K12 v2 baris baru y=3500: **P·1b** `15854:53563` (kartu memuat tier + "$135 + 3% fee" + Full details; rain dates, latihan, tombol di kartu dibuang; chip Register Jake / Remind me later / Not this season; pager dots), **M·1** Remind me later `15855:53765` (Jul 29 / Next week / Pick a date), **M·2** reminder set `15855:54295` (to-do Jul 29). Link: chip → P·2 / M·1 / Q·1, M·1 chip → M·2. D·1 dibiarkan di tempat (sudah digantikan P·1b). |
| A2 | Selesai | K15 baris baru y=1400: **MT·1** soccer `15856:54202`, **MT·2** camps `15856:54509`. Tile di atas To-Do, latar flat + objek (2 gambar generate Figma AI, salinan di `08 …/Home/marketing-tile-assets/`), tombol "Let Sprout do it" (Playfair). Tap → P·1b / K10 v3 P·1. |
| A5 | Selesai | Di MT·1 dan MT·2: blok "Your day, in order" + kartu cuaca diganti satu baris "Full, but manageable. · ☀ 68–86° · Sunny". |
| A3 | Selesai | Figma section `15691:52058` baris v2 y=1500: **T·1 Docked** `15860:54395`, **T·2 Split** `15860:54716`. Prototype `08 …/Home/assist-tab-motion/index.html` sekarang docked vs split (v1 disimpan di `index-v1-11nov.html`), logo Ahmad, tombol putih + ring hijau, pop-up hijau. Diverifikasi: dua ponsel buka Assist, 0 error. |
| A4 | Selesai | `09 - Logo/App Icon - Assist Clover (12 Nov)/`: `sprout-app-icon-1024.png` (iOS, tanpa alpha), Android adaptive 432 (foreground + background), `preview-old-vs-new.png`, `make_icon.py` (bisa dijalankan ulang). Di Figma `15862:54550`. |
| A6 | Selesai | E·0 `15694:141534`: "Add a to-do or event.", subteks pendek, contoh Presley. Sheet A `15694:141768`: "Repeats · Every Tuesday" + baris baru **"Ends · Add an end date"**, subjudul "When does it end?". |
| A8 | Draf di bawah | |
| A9 | Selesai (beat sheet) | `SPROUT VIDEO/Video 18 - Assist in Real Life/BEATS.md`: 8 beat, 60 s, hanya fitur yang sudah ada, 4 keputusan untuk Tony. |

Logo yang dimaksud Tony (konfirmasi Ahmad): rajutan clover di layar 135, `12798:18370` (gambar yang sama dengan ikon Sprout Assist di nav bar sekarang).

### A8 · Draf update ke Tony (Ahmad kirim ≥15 menit sebelum standup) · ditulis ulang 12 Nov malam

> Updates from today:
> 1. SSC Kids sign-up demo for Mark, ready for your Loom. Daily Brief banner > Assist > waiver > team request > pay > registered.
>    On your phone: https://sprout-ssc-kids-prototype.vercel.app
>    Figma prototype, every tap wired: https://www.figma.com/proto/EhpRiGZ5eJnBb132X9zewg/Sprout-Design--Prod-?node-id=15866-59799&starting-point-node-id=15866%3A59799&scaling=scale-down&content-scaling=fixed&hide-ui=1
> 2. New Daily Brief top: "Morning, Tony", one-line weather, and the SSC Kids banner (4 classmates going, Sign Jake up, $135).
> 3. Tab bar: both options now use the clover and button you approved on 11 Nov. Docked or split?
>    Live: https://sprout-assist-tab.vercel.app/docked-vs-split.html
>    Figma: https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15691-52058
> 4. Voice to calendar event: every row now has its edit pop-up (day and time, where, repeats, ends, notes), plus editing
>    after it's saved: https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15694-141532
>    Three questions: can a repeating event have no end date? Should your spouse get a push on every change or only
>    day and time? Google Calendar sync now, or the iPhone calendar first?
> 5. App icon with the Assist clover, background unchanged: https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15862-54550
> 6. Sports card and marketing tile from yesterday's notes are in K12 and K15. Film in the mate style: 60 s beat sheet ready.
>    Real family, stock, or AI footage?

## Handoff hari ini (Mohit + Syed)

Yang siap dibangun hari ini, semua desainnya sudah ada. Yang BUKAN handoff hari ini: tab bar + app icon (Tony putuskan
besok), kartu liga, tile marketing, cuaca, voice → event (masih desain).

| # | Ke | Apa | Figma | Catatan |
|---|---|---|---|---|
| H1 | Mohit + Syed | Read ticks: aturan "seen" baru + perbaikan waktu | 8C `15067:37369` (tidak berubah) | Bukan desain baru. Ganti draf A6 11 Nov |
| H2 | Mohit | Push pagi desain baru | push `14270:21863`, section 6 `14270:21838` | Tony minta di meeting |
| H3 | Mohit | Reward history + status view-only | Settings A1·1 `15688:51871` → A1·2 → A1·3/A1·4 | Mohit bilang 11 Nov "tomorrow I will complete that". Kirim kalau belum |
| H4 | Mohit | App Store: upload art search/header + screenshot V.11 | zip `exports/v11/Sprout Store Assets V.11.zip` (dikirim 10 Nov) | Dari A7 11 Nov; card search live = asset lama |

### Draf pesan (Ahmad kirim)

**Ke Mohit + Syed, read ticks (H1):**

> Mohit, Syed: one change to read ticks from today's call. Same design as before (8C):
> https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15067-37369
> New rule for "seen": when the spouse opens the app and the Daily Brief to-do list is on screen, every to-do shown
> there gets two ticks. They don't need to open the to-do. (This replaces the 5 Nov rule of opening the sheet.)
> The time under the ticks is when it was actually seen. On TestFlight it showed Nov 7 for a to-do seen today.
> One gray tick = only the creator has seen it. Done to-dos drop the ticks.

**Ke Mohit, push pagi (H2):**

> Mohit, the morning push design Tony mentioned:
> https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14270-21863
> Title "Good morning! You have 4 updates", body as in the frame (to-dos + events, then "Tap to view."). Leave out a part that is zero
> (only to-dos: "2 to-dos"), and use singular for 1 ("1 event"). The full flow is section 6:
> https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14270-21838

**Ke Mohit, reward history (H3), kalau belum terkirim:**

> Mohit, reward history from your 11 Nov feedback, ready to build:
> https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15688-51871
> Settings keeps the reward card short with one "Reward history" row. Tap it for the history page (newest first).
> Status is a 3-step progress bar, view only, no tap targets. Status only changes from admin.

**Ke Mohit, App Store (H4):**

> Mohit, about Tony's App Store search card: what's live is an older upload. Can you swap in the V.11 search +
> header art and the V.11 screenshots from the zip I sent on 10 Nov (Sprout Store Assets V.11.zip)? The search art is
> 3:2 and fits the card as is, no crop.

Belum dicek: apakah H3 dan H4 sudah dikirim kemarin (catatan 11 Nov tidak mencatat terkirim).

## Yang terjadi

1. **Read ticks di TestFlight (Tony + Mohit)** [00:00:02–00:03:19]:
   - Tony cuma lihat satu centang di HP-nya dan HP istrinya. Mohit: centang dua muncul **setelah to-do dibuka**
     (sesuai aturan 5 Nov). Setelah dibuka, centang dua muncul, tapi **tanggalnya salah**: tertulis Nov 7 padahal baru
     dilihat sekarang. Mohit: "It is not okay."
   - **Aturan berubah: "dilihat" = pasangan membuka app dan melihat Daily Brief, bukan membuka sheet to-do.** Tony:
     "once they open the app and they see this page, we can have that as a check mark that they've seen it." Mohit:
     tidak wajib tap, semua to-do otomatis centang dua saat layar itu tampil. Alasan Tony: to-do seperti "bawa Rome ke
     dokter" cukup dilihat, tidak perlu dibuka, tapi istrinya perlu tahu dia sudah lihat.
   - Ini membalik aturan Mohit 5 Nov ("seen = opened the to-do's bottom sheet"). Draf handoff A6 kemarin masih memakai
     aturan lama.
2. **Bug: anak tidak sinkron antar pasangan** [00:03:19–00:04:40]: satu pasangan beta, yang satu 2 anak, yang satu 3.
   Anak yang ditambah satu pasangan setelah invite tidak ikut ke akun pasangannya. Harus sinkron. Mohit perbaiki.
3. **Gmail Assist ke parent beta** [00:04:40–00:05:08]: Tony mengajak parent lain connect Gmail Sprout Assist (istrinya
   sudah 2 hari lalu), untuk dapat feedback. Dia jelaskan peringatan Google karena masih beta.
4. **Push pagi tidak masuk hari ini** [00:05:08–00:05:24]: Mohit cek log server.
5. **Reminder bekerja "really great"** [00:05:24–00:05:44]: Tony: "It totally just reminds me before I need to do stuff."
6. **Push pagi desain baru** [00:05:44–00:06:44]: "Good morning. You have four updates", belum di-update di app. Mohit
   minta link Figma. Ahmad kirim. Node: push `14270:21863`, section 6 `14270:21838`.
7. **Exploration Page baru** [00:06:44–00:07:16]: Ahmad tunjukkan section + status (new, replies waiting, ready for dev,
   in dev, reference). Tony: "This looks better. It's easier to follow."
8. **Generator logo sekolah (Mohit, admin)** [00:07:16–00:16:31]: tombol Generate di halaman edit sekolah, ~1 menit,
   tidak tersimpan sampai tombol Save. Dicoba Bear Creek Elementary dan Kiker: warna mirip, tapi **beruangnya bikin
   sendiri, bukan logo asli**. Prompt saat ini: kalau logo ketemu, pakai sebagai referensi lalu gambar ulang di "house
   style". Tony mau **logo asli yang dipakai**. Mohit: "If you found it, use the same logo." Juga jalan untuk gambar kelas.
9. **Tab bar Assist** [00:17:00–00:36:48], Tony review sendiri lalu dengan Ahmad:
   - **Ikon abu-abu: tidak suka.** Dua yang dia suka = versi hijau.
   - **Docked di bawah > floating.** "More efficient use of space." "We get some more pixels back."
   - **Bubble peek menyatu dengan latar.** "Soccer sign-ups are open for Jake" warnanya sama dengan background, susah
     dibaca. Mohit: "It's not looking like a button."
   - **Animasi pop-up buka-tutup: suka.** "The animation I think is important to it all." Peek + Glow: "That's kind of a
     lot."
   - **Konsep Mohit (Zepto, Blinkit di India):** tombol spesial terpisah dari kelompok menu biasa. Tony suka konsepnya,
     tapi: **lingkaran Sprout Assist di KIRI** (dekat Daily Brief), **4 tab lain berkelompok di kanan**, mengambang, dan
     **tanpa efek glass** (terlalu banyak teks di belakangnya). Versi Zepto yang tombolnya terpotong: tidak suka, "you
     don't really know what the heck that is."
   - Keputusan besok antara **(a) docked** (A++) dengan animasi + pop-up, atau **(b) konsep Mohit**: lingkaran kiri +
     4 tab kanan, animasi + pop-up yang sama.
   - **Logo:** animasi masih pakai logo lama (yang Tony buat dengan AI). Tony lebih suka **logo Assist buatan Ahmad**
     (yang tampil di app saat buka Sprout Assist, "fuller"): "You got me to like it." Animasikan logo itu. Dan **app
     icon diganti logo itu**: "I want the same color as the background and everything, but I just want that logo."
10. **Calendar by voice (A8)** [00:36:48–00:46:03]:
    - CTA ada di To-Do List padahal hasilnya bisa masuk Events. Tombol add event di Upcoming events? Tony: "we can solve
      for that later, maybe once we start using it."
    - **UI tetap fokus to-do.** Header jadi **"Add a to-do or event"**. Contoh dikembalikan ke **"Remind my spouse to
      pick up Presley from school at 2 PM today"** (bukan gymnastics). Subteks terlalu panjang: cukup "Say what needs
      doing, when, and who it's for." "I don't want them spending time reading this."
    - Kalau kalimatnya soal kalender ("add gymnastics to my calendar every Tuesday 3–4 PM"), Sprout mengenali event dan
      **menampilkan preview event**. Tony suka UI-nya ("Sprout heard a weekly event"). n8n bisa mengenali ini.
    - **Butuh tanggal akhir untuk acara berulang.** "Every Tuesday till June 2. How did it get that? I should be putting
      that in somewhere." Seminggu sekali sampai kapan, atau berapa kali.
    - Bukan tempat bikin acara ulang tahun. Disimpan dulu ("keep this in our back pocket"); Tony + istri uji di beta.
11. **Sports, kartu liga SSC Kids** [00:46:03–00:54:48]:
    - Buang **rain dates** ("AI just made that up") dan **detail latihan** (SSC tidak menampilkan). Team shirt, picture
      day, end-of-season party: "how would we get that information?" Team shirt boleh, sisanya pertanyaan.
    - Suka: lokasi + jarak, jendela pendaftaran + early bird (bikin ingin daftar cepat), harga + fee 3%, link full
      details, tempat logo.
    - "Jake's division, born 2020" tidak perlu.
    - **Tidak perlu halaman detail terpisah.** "There's not a lot different between it." Isi D·1 masuk ke kartu.
    - **Aksi jadi pilihan, bukan CTA di kartu:** Register / Not this season / Remind me later, dan **berlaku untuk kartu
      yang sedang tampil** di carousel. "If I slide it, whatever I'm looking at and I make an action for applies to
      whatever I'm looking at." Butuh flow **Remind me later**.
    - Satu kartu "4 spots left", satunya tidak.
12. **Kartu sign-ups di Daily Brief (K15)** [00:55:00–01:01:57]:
    - **Pindah ke ATAS To-Do List.** "I really want it to be pretty damn prominent."
    - **Jadi marketing, bukan kartu event.** Kartu event = langsung ya/tidak; ini masuk ke Sprout Assist, jadi bentuk event
      membingungkan. "Sign Jake up" terlalu cepat: harga belum terlihat. Model: carousel promo Amazon di paling atas.
      Copy arah: "Soccer season is coming. Have Sprout sign you up during early bird." / "Summer camp registration is
      coming. Have Sprout register for all your camps." Tap tile → flow Sprout Assist yang sudah ada.
    - **Visual:** latar satu warna (flat) dengan objek (anak, bola) supaya teks bisa ditaruh di atasnya. Bukan foto
      lapangan dengan pohon, langit, awan. Logo SSC Kids di tile (marketing untuk Austin SSC Kids).
13. **Cuaca** [01:00:46–01:01:53]: usul Ahmad, satu baris kecil. Tony setuju: "a pretty big chunk that I don't think we
    need", header sudah penuh dan tab bar memotong bawah. Cuaca tetap ada, lebih ringkas.
14. **Summer camp (K10 v3)** [01:02:02–01:02:56]: sudah diupdate dari komentar Senin. Tony review dan komentar. Tidak
    dikerjakan sekarang; sports dulu.
15. **Onboarding invites (A4 kemarin)**: Tony lihat sendiri. Konsep saja, "good to have a visual so I could think about it."

## A · Ahmad

- [ ] **A1 Kartu liga SSC Kids di chat Assist (K12 v2 `15492:51581`)**.
  - Lebur D·1 `15699:52380` ke kartu P·1: jendela pendaftaran + 3 tier early bird, harga + "3% fee", lokasi + jarak,
    link full details, tempat logo liga. Hapus D·1 dari flow (pindah ke Archive, jangan hapus).
  - Buang: rain dates, latihan weeknight, "Jake's division (born 2020)". Picture day + party: buang kecuali ada di data
    asli SSC; team shirt boleh tetap.
  - Ganti CTA di kartu dengan chip di bawah carousel: **Register · Remind me later · Not this season**. Chip berlaku
    untuk kartu yang sedang tampil (state aktif kartu harus jelas: dot pager / kartu tengah).
  - Layar baru **Remind me later** (kapan diingatkan, mis. sebelum early bird habis) + push pengingatnya.
    Tombol baru = layar baru ([[feedback-every-button-needs-a-screen]]).
  - "4 spots left" cuma di kartu yang memang hampir penuh.
- [ ] **A2 Tile marketing di Daily Brief (K15 `15736:60474`)**.
  - Posisi: di atas To-Do List (bukan di bawahnya).
  - Bentuk tile, bukan kartu event: latar flat satu warna, objek terpotong (anak/bola soccer), headline + satu baris,
    logo SSC Kids. Contoh: "Soccer season is coming" / "Have Sprout sign Jake up during early bird". Camps: "Summer
    camp sign-ups are coming" / "Have Sprout register for all your camps".
  - Tap tile → K12 P·1 (soccer) / K10 v3 P·1 (camps). Tidak ada tombol ya/tidak di tile.
  - Pertimbangkan carousel kalau ada >1 promo (pola Amazon yang Tony sebut). Harga boleh muncul ("from $135").
- [ ] **A3 Tab bar, dua kandidat, keputusan Tony besok.** Dua-duanya: logo Assist Ahmad (bukan PNG clover lama),
  animasi pop-up buka-tutup, tanpa glass, tanpa abu-abu.
  - **(a) Docked** = A++ `15704:52703` + animasi pop-up.
  - **(b) Konsep Mohit**: lingkaran Assist sendiri di kiri, 4 tab (Daily Brief, Events, Chat, Clubs) dalam satu pill
    mengambang di kanan.
  - Bubble peek: kontras dengan latar (isi solid/gelap, bukan krem), kelihatan seperti tombol.
  - Animasikan logo baru di prototype `08 - Generated Screens/Home/assist-tab-motion/` (sekarang pakai
    `assets/clover-textured-700.png` = logo lama). Peek + Glow dikurangi; Wave/pop-up yang dipertahankan.
  - Ahmad konfirmasi file logo mana yang dimaksud Tony (yang tampil di layar Sprout Assist di app).
- [ ] **A4 App icon dengan logo Assist Ahmad.** Latar dan warna icon sekarang tetap, cuma tandanya diganti. Siapkan
  ukuran iOS (1024) + Android adaptive. Catatan: app icon baru dipasang di set App Store V.11 (10 Nov); kalau icon
  berubah, export store perlu dicek ulang.
- [ ] **A5 Cuaca satu baris** di Daily Brief `14282:23224`: suhu + kondisi + mungkin tinggi/rendah, satu baris. Tile
  marketing (A2) menempati ruang yang dilepas.
- [ ] **A6 Voice → event (section `15694:141532`)**.
  - E·0 `15694:141534`: header **"Add a to-do or event"**, contoh **"Remind my spouse to pick up Presley from school at
    2 PM today"**, subteks cuma "Say what needs doing, when, and who it's for."
  - Sheet event (arah A `15694:141768`): **tanggal akhir eksplisit** untuk acara berulang ("Repeats every Tuesday ·
    until June 2" bisa diedit, atau jumlah minggu). Kalau kalimat tidak menyebut akhir, tanyakan, jangan mengarang.
  - Tidak ada perubahan lain; disimpan dulu sampai Tony + istri pakai di beta.
- [ ] **A7 Ke Mohit**:
  - Link push pagi: `?node-id=14270-21863` (section 6 `14270:21838`).
  - Koreksi read ticks: **dilihat = pasangan membuka app dan Daily Brief tampil** (semua to-do yang tampil otomatis
    centang dua), bukan membuka sheet. Waktu di bawah centang = waktu benar-benar dilihat (sekarang tertulis Nov 7).
    Ganti draf A6 kemarin sebelum dikirim.
- [ ] **A8 Update ke Tony ≥15 menit sebelum standup**: dua kandidat tab bar + logo, app icon, kartu liga, tile marketing,
  cuaca, voice copy.

## Tony via DM (12 Nov)

1. **mate launch film** (LinkedIn, Harry Dixon): "I like this concept to show off sprout assist." mate = shopping agent
   on iMessage + WhatsApp. Film 59 s: live action, no app screens, only chat bubbles beside the person. Agent starts
   the chat ("those red shoes you saved are 15% cashback today, want me to buy them?"). Reference + breakdown:
   `08 - Generated Screens/References/mate-2026-11-12/` (NOTES.md + contact sheet).
   - Ahmad's reply: same idea for Sprout, family near a sports club / summer camp → push with details → sign up in a
     few taps.
   - Note: in the film the "two blocks from you" moment answers the user's question ("where can we find pajamas
     nearby?"). It is not a push triggered by location. The proactive lines come from receipts, saved items, and a
     roommate's packages.

- [ ] **A9 Assist film in the mate style.** Parent's real morning, Assist bubbles in frame, no screens. Beats from what
  Assist does now: morning brief from email, spouse saw it, reminder before pickup, soccer early bird "want me to sign
  Jake up?". Ask Tony: live footage (him / parents) or stock, and length (59 s like mate, or a 9:16 cut).
- [ ] **A10 (exploration, later) Proactive push by location.** Before designing: location permission, push limit
  (once a day, 23 Oct), camp data accuracy (Mohit 11 Nov). Softer step first: distance on the card + seasonal push.

## S · Punya Tony / Mohit (track)

- [ ] **Mohit** · Read ticks: dilihat saat Daily Brief tampil (bukan buka sheet) + perbaiki tanggal dilihat.
- [ ] **Mohit** · Anak sinkron antar pasangan (tambah anak setelah invite tidak ikut).
- [ ] **Mohit** · Push pagi tidak masuk hari ini: cek log server.
- [ ] **Mohit** · Update push pagi ke desain baru (setelah link dari Ahmad).
- [ ] **Mohit** · Generator logo sekolah: kalau logo asli ketemu, pakai apa adanya (tidak digambar ulang).
- [ ] **Tony** · Keputusan tab bar besok.
- [ ] **Tony** · Ajak parent beta connect Gmail Assist, kumpulkan feedback.
- [ ] **Tony** · Review + komentar K10 v3 summer camps; lihat onboarding invites.
- [ ] **Tony** · Marketing Austin SSC Kids (lanjutan: Mark, API key LeagueLab, form asli dari 11 Nov).

## Catatan

- Aturan read ticks 5 Nov (buka sheet) diganti hari ini. Memori `sprout-todo-seen-receipt-2026-11` diperbarui.
- Tab bar 11 Nov: Ahmad approve A+/A++ dan motion. Hari ini Tony mempersempit ke docked atau konsep Mohit (floating A+
  dengan cradle di tengah tidak lagi kandidat); pilihan final besok.

## Tony via DM (12 Nov, later): full clickable demo for the SSC Kids owner

> "I met with the guy that runs the league today. I need you to build a full demo of the signup of the league
> registration process. Start with the daily brief and the banner ... make it clickable and then open up sprout assist
> ... get them signed up for the league. I need the demo in Figma and make it clickable, with every click a user would
> do. I will then create a [Loom] and send it to him. After we show it to him I'll ask to get access to their APIs."

- [x] **A11 Demo dibangun (Claude, 12 Nov).** Section `15866:54549` "DEMO · SSC Kids league sign-up · clickable", di ujung
  kanan baris ② (`15715:52840`, baris dilebarkan + ditinggikan ke 6900, masih di atas baris ③). Flow start
  **"SSC Kids sign-up demo (Tony to Mark, 12 Nov)"** di D·01.
  - 14 layar, satu klik per layar: D·01 Daily Brief (tile) → D·02 Assist + kartu SSC Kids → D·03 shirt size → D·04
    emergency contact → **D·05 medical notes (baru)** → **D·06 waiver, parent taps I agree (baru)** → D·07/08/09 team
    request (Leo, lalu Ava, lalu Request) → D·10 akun SSC Kids → D·11 Approve $139.05 → D·12 Signed up → D·13 Thanks →
    X → D·14 Daily Brief "Jake is registered" (tap tile = receipt).
  - Disesuaikan untuk Mark: hari demo **Senin 27 Juli** (sebelum early bird 1 Agu), to-do dan undangan diganti versi
    musim panas, Jake **umur 5** (lahir 14 Sep 2020), kartu "Northside" (liga karangan) dan "Checked 5 leagues" dibuang
    supaya cuma SSC Kids, "spot held until 6 PM" dibuang (butuh API), waktu approval 9:43 AM.
  - 58 link lama di dalam instance (orb, header, baris latar) yang keluar dari demo dihapus. Diverifikasi di player
    Figma: semua 14 layar tercapai berurutan lewat klik.
  - Link player: https://www.figma.com/proto/EhpRiGZ5eJnBb132X9zewg/Sprout-Design--Prod-?node-id=15866-59799&starting-point-node-id=15866%3A59799&scaling=scale-down&content-scaling=fixed&hide-ui=1
  - [x] **Placeholder diganti data asli (Claude, 12 Nov, Ahmad: "fix placeholders first").** Sumber: halaman LeagueLab
    SSC Kids. Lakeline Fall 2025 (`austinssckids.leaguelab.com/league/86685/details`): "REC Soccer (2020 - 2021 Birth
    Years) Pre-K & Kindergarten", co-ed, **$135 flat**, Sabtu **10:00 AM**, 8 game 13 Sep – 1 Nov, deadline **Min 17 Agu**,
    latihan 1x/minggu Sen atau Rab 4:30/5:00/5:30, team shirt + request teammates + end-of-season party. Spring 2026 dan
    BuildSoccer sama ($135 Pre-K & K). **Tidak ada di situs mana pun:** tier early bird/regular/late, "spots left",
    picture day, isi waiver, fee proses.
    - Diterapkan ke 14 layar: divisi "U7/U8" → **Pre-K & K · co-ed** (Jake lahir Sep 2020 = TK di fall 2026), musim
      **Sep 12 – Oct 31 · 10 AM** (pola 2025 digeser ke 2026), chip "4 spots left" → **"Closes Aug 16"**, tile "before
      sign-ups close Aug 16. $135.", 3 kotak tier harga dibuang, "Early bird" → "Fall rec · Pre-K & K", picture day
      dibuang, waiver tidak lagi mengarang isinya ("SSC Kids asks a parent to accept their waiver..."), to-do "1st grade"
      → "kindergarten", pesan pembuka "Pre-K & K team at Lakeline Park, Saturdays at 10". Rantai klik dicek ulang: utuh,
      0 link keluar.
    - **Masih asumsi, sebut ke Tony:** tanggal Fall 2026 (belum terbit, digeser dari 2025), **fee 3%** (dari layar
      checkout yang Tony tunjukkan 11 Nov, tidak ada di halaman publik), jarak 1.8 mi (dihitung Sprout dari alamat
      keluarga). Latihan (Sen/Rab) ternyata ADA di situs, tapi tetap tidak ditampilkan sesuai Tony 12 Nov; bisa
      ditambah satu baris kalau dia mau.
  - Draf ke Tony (Ahmad kirim):

  > Demo is ready, every tap is wired: Daily Brief soccer tile → Sprout Assist → shirt size, emergency contact, medical
  > notes, waiver (the parent taps I agree), team request, SSC Kids account, approve $139.05 → Jake is registered.
  > 14 screens, about a minute to click through:
  > https://www.figma.com/proto/EhpRiGZ5eJnBb132X9zewg/Sprout-Design--Prod-?node-id=15866-59799&starting-point-node-id=15866%3A59799&scaling=scale-down&content-scaling=fixed&hide-ui=1
  > All league details come from SSC Kids' own Lakeline page: Pre-K & K division, $135, Saturdays at 10 at Lakeline Park,
  > team shirt, teammate requests, end-of-season party. Fall 2026 isn't posted yet, so I moved last fall's dates to 2026
  > (Sep 12 – Oct 31, sign-ups close Aug 16). The 3% fee is from the checkout screen you showed us. Their site also lists
  > practice (Mon or Wed, 4:30–5:30); want that line back on the card since it's real?

- [x] **A12 Versi HTML interaktif untuk dibandingkan dengan Figma (Claude, 12 Nov, Ahmad).** Figma demo tetap apa adanya.
  - Live: **https://sprout-ssc-kids-demo.vercel.app** (noindex, deploy Vercel CLI dari folder scratch, `--name
    sprout-ssc-kids-demo`). Sumber: `08 - Generated Screens/AI Assist/ssc-kids-signup-demo/index.html` + `assets/`
    (aset asli dari Figma: render Daily Brief full-length 2x, foto liga, orb, avatar Tony/Dana/Priya/Aisha/Elena, clover
    nav). Redeploy setelah tiap perubahan (salin ke scratch, `vercel deploy --prod --yes --name sprout-ssc-kids-demo`).
  - Alur dan copy sama dengan Figma D·01–D·14. Bedanya: pesan Sprout datang dengan titik mengetik, **form Jake terisi di
    tempat** (field baru muncul, counter 2→6 of 6, progress bar) alih-alih kartu baru tiap jawaban, centang Leo/Ava
    langsung dan tombol berubah "Request Leo and Ava", "Creating your SSC Kids account" berputar lalu jadi centang,
    Approve memunculkan Face ID → Confirmed → kartu jadi "Paid", tutup X → Daily Brief "Jake is registered".
  - Di HP: layar penuh, tab bar menempel di bawah, Daily Brief bisa di-scroll; Add to Home Screen = tanpa bar browser
    (ikon = app icon sekarang). Jalur di luar demo (Remind me later, Decline, dst.) memunculkan toast "Not part of this
    demo". Restart: tahan 1 detik di Daily Brief akhir, atau tombol Restart di desktop.
  - Diverifikasi di 375×812: semua 14 langkah lewat, kartu muat satu baris, 0 error (selain vibrate yang sekarang
    dijaga). Desktop: ponsel di tengah + panjelasan + link ke versi Figma, menyusut kalau layar pendek.

- [x] **A13 Banner + header Daily Brief dikerjakan ulang di HTML dulu (Claude, 12 Nov, Ahmad).** Live di link yang sama;
  `?tile=a|b|c` memilih versi (default A), di desktop ada tombol A/B/C di panel kiri. Versi lama disimpan `index-v1.html`.
  - Bagian atas Daily Brief sekarang dikoding (header, baris hari, banner); dari To-Do ke bawah tetap render Figma
    (`assets/db-rest.webp`).
  - **Baris hari:** "Full, but manageable." → **"A light Monday" (Playfair italic) + "3 to-dos"**. **Cuaca:** glyph ☀ tipis
    diganti chip putih dengan ikon matahari SVG (gradien kuning-oranye) + **98°** tebal + 78° pudar.
  - **Banner, semua versi:** judul satu baris "Soccer sign-ups open", sub satu baris "$135 · closes Aug 16", akhir:
    "Jake is registered" / "First game Sat, Sep 12 · 10 AM".
    - **A · Hero** (148 pt, gambar flat yang sama): tombol pil putih + clover Assist "Sign Jake up ›".
    - **B · Card** (seperti kartu To-Do): thumbnail anak, tombol hijau penuh "Let Sprout sign Jake up".
    - **C · Carousel** (116 pt): geser ke slide camps, tombol bulat panah, titik halaman.
  - Dicek di 375×812: judul + sub muat satu baris di ketiganya, alur penuh lewat di ketiganya, 0 error.
  - Belum: pilih versi, lalu bawa ke Figma (MT·1 / D·01 / D·14). Ikon matahari = SVG, bukan clay; kalau mau seragam
    dengan set clay, perlu generate clay "sun".
  - **Ahmad pilih A · Hero (12 Nov)**, tapi masih akan diiterasi. Jangan bawa ke Figma atau ubah apa pun dulu sampai
    Ahmad memberi arahan berikutnya. B dan C tetap ada di `?tile=b|c` sebagai pembanding.
- [x] **A14 Tiga iterasi dari A (Claude, 12 Nov, Ahmad).** Live: `?tile=a1|a2|a3` (A asli tetap `?tile=a`); tombol desktop
  sekarang A / A1 / A2 / A3, B dan C masih bisa lewat URL. Versi sebelumnya disimpan `index-v2-abc.html`.
  - **A1 · Sprout speaks:** eyebrow = Sprout bicara ("Sprout found this for Jake", clover), liga pindah ke sub
    ("SSC Kids · $135 · by Aug 16"), tombol hijau solid "Sign him up". Akhir: "Sprout signed Jake up".
  - **A2 · Class proof:** sub = wajah Priya/Aisha +2 "4 classmates going", tag "Closes Aug 16" di atas gambar, harga di
    tombol "Sign Jake up · $135". Akhir: tag "Paid", "Team with Leo and Ava".
  - **A3 · Bold:** panel hijau brand dengan teks putih + tepi melengkung, gambar di kanan, tombol putih.
  - Dicek 375×812: judul/sub/baris kelas muat satu baris di semua (open + registered), alur penuh lewat di A2. A3: bola
    sedikit tertutup tepi panel.
- [x] **A15 Iterasi ronde 3: banner A4–A6 + judul hari D1–D4 + cuaca W1–W4 (Claude, 12 Nov, Ahmad).** Semua versi lama
  tetap. URL: `?tile=a…a6&day=d1…d4&wx=w1…w4`; desktop punya 3 baris tombol. Backup `index-v3-a123.html`.
  - Banner: **A4** Sprout + class (A1+A2 digabung, tombol hijau "Sign him up · $135"); **A5** Yes / not now ("Soccer for
    Jake?", tombol "Yes, sign up" + link "Not now", pola push Assist); **A6** Art band (gambar jadi pita atas, teks di
    dasar putih, satu tombol bulat clover).
  - Judul hari: **D1** Mood ("A light Monday · 3 to-dos"), **D2** Greeting ("Morning, Tony"), **D3** Facts (chip "3
    to-dos" + "1 sign-up"), **D4** Sprout says (clover + "3 to-dos, then you're free").
  - Cuaca (ikon matahari baru: sinar kapsul, bola bergradasi, bayangan lembut): **W1** chip 98°/78°, **W2** tile kotak
    58 pt, **W3** pil hangat "98° Sunny", **W4** baris tips "98° and sunny. Sunscreen and water today."
  - Dicek 375×812: 16 kombinasi judul×cuaca tanpa overflow, banner baru muat (open + registered), alur penuh dari A5 Yes.
- [x] **A16 A7 · Class proof v2 + 4 warna (Claude, 12 Nov, Ahmad: chip "Closes Aug 16" menutupi wajah, warna hijau kusam).**
  `?tile=a7&k=k1…k4`. Versi lama tetap; backup `index-v4-round3.html`.
  - Deadline pindah ke baris atas sebagai pil kecil ("SSC Kids [⏱ Closes Aug 16]"), tidak ada lagi yang menutupi anak.
    Akhir: pil jadi "✓ Paid".
  - Anak + bola dipotong dari latar sage (rembg isnet + bola diperbaiki dengan fit lingkaran; skrip
    `assets/make_cutout.py`, hasil `assets/kid-cutout.webp`), jadi tile bisa warna apa pun. Tambahan: cahaya lembut di
    belakang anak, garis lapangan samar, anak "melompat" 3 px pelan, kilau menyapu tile tiap 6 dtk (mati kalau reduced
    motion).
  - **K1 Sunshine** kuning hangat, **K2 Sky** biru muda, **K3 Pitch green** hijau brand pekat teks putih + pil kuning,
    **K4 Sunset** peach-oranye. Tombol hijau penuh (putih di K3).
  - Dicek 375×812: teks dan anak tidak bertumpuk di semua warna (teks berakhir di x 221, anak mulai x 223), kepala
    16 pt dari atas, alur penuh lewat ke "Paid".
- [x] **A17 Ronde dari kombinasi favorit Ahmad (A2 + D2 + W3), 12 Nov.** Preset `?h=h1|h2|h3` (desktop: baris paling
  atas). Backup `index-v5-a7.html`.
  - **H1 · Polished**: kombinasi Ahmad dirapikan. Sage tetap (tema baru K0), deadline pindah ke baris atas (tidak
    menutupi wajah), anak cut-out + glow + hop, tombol pil putih.
  - **H2 · Greeting + line**: H1 + satu baris di bawah "Morning, Tony": "3 to-dos · 1 sign-up for Jake" → setelah
    daftar "Jake is in. 3 to-dos today" (judul hari D5 baru).
  - **H3 · Warm match**: H1 dengan banner butter pucat (tema K5) yang senada dengan pil cuaca hangat, tombol hijau.
  - Dicek 375×812 + alur penuh di H2 (baris sapaan ikut berubah setelah daftar).
- [x] **A18 Riset + moodboard warna banner (Claude, 12 Nov, Ahmad: "warna terlalu subtle, riset dulu").** Belum ada yang
  dibangun di demo. `08 - Generated Screens/References/promo-banner-moodboard-2026-11-12/index.html` (+ `fetch_refs.py`,
  48 screenshot App Store di `shots/`).
  - Temuan: sage 1.15:1 terhadap halaman krem dan saturasi 17%, hampir sama dengan kartu To-Do putih (1.13:1), jadi
    terbaca sebagai kartu biasa. Banner yang di-tap (DoorDash, Instacart, Nike Run Club, Duolingo, Headspace) memakai satu
    warna jenuh, subjek cut-out, tombol pil gelap, satu tag kecil.
  - 4 arah, digambar langsung di banner kita: **1 Lime & Forest** (pasangan Instacart, teks 8.9:1), **2 Forest & Gold**
    (hijau Sprout penuh + emas, 7.3:1 vs halaman), **3 Sport Orange** (komplementer hijau, teks gelap 7.5:1), **4 Warna per
    aktivitas** (soccer oranye, camps biru, swim teal).
  - Rencana: pilih 1–2 arah → 3 versi di demo HTML → cek di HP dengan angka kontras → Ahmad + Tony pilih di link → bawa
    ke Figma. Rekomendasi Claude: mulai dari 1 dan 2.
- [x] **A19 Lime & Forest, 3 iterasi bersih (Claude, 12 Nov, Ahmad).** Ahmad: suka Lime & Forest; tidak suka Forest & Gold,
  Sport Orange, warna per aktivitas. Tetap layout A2 dengan pil deadline di baris "SSC Kids". Tombol = pil putih
  setengah lebar dengan clover Assist rajutan (logo hari ini), bukan tombol penuh. Backup `index-v6-h.html`.
  - **Perbaikan kaki**: gambar anak dulu turun 2 pt di bawah tepi banner (kaki terpotong). Sekarang di dalam banner,
    8 pt dari bawah, di semua tema A7.
  - **L1 · Clean lime** (`?h=l1`): lime datar dengan gradien tipis, teks forest, tanpa garis lapangan/kilau, pil putih.
  - **L2 · White + lime** (`?h=l2`): kartu putih seperti brief, lime hanya sebagai lingkaran di belakang Jake, pil
    forest dengan clover di lingkaran putih kecil.
  - **L3 · Lime to mint** (`?h=l3`): lime ke mint lembut, pil putih.
  - Semua dengan "Morning, Tony" + pil cuaca hangat. Dicek 375×812: anak di dalam banner, tombol ±55% lebar, clover
    warna asli, teks tidak menabrak anak, alur penuh sampai "Paid".
- [x] **A20 Warna brand terang + elevasi (Claude, 12 Nov, Ahmad).** Ahmad: arah desain suka, warna lime bukan brand,
  animasi terlalu ramai. Tetap banner terang dengan hijau Sprout, terlihat lewat bayangan dan "melayang". Backup
  `index-v7-lime.html`.
  - Semua: latar hijau muda brand (`#e2e9e3` brand subtle, gradien ke lebih terang), teks hijau gelap, pil putih
    setengah lebar dengan clover rajutan. **Tanpa animasi berulang** (hop, kilau, garis lapangan dibuang): cuma naik
    sekali 8 pt saat brief dibuka (posisi saja, tidak pernah opacity, jadi tidak pernah transparan kalau animasi
    tertahan) + efek tekan saat di-tap.
  - **E1 · Soft lift** (`?h=e1`): highlight putih di atas + satu bayangan lembut.
  - **E2 · Floating** (`?h=e2`): naik 3 pt, bayangan lebih panjang di bawah, terbaca sebagai lapisan paling atas.
  - **E3 · Green edge** (`?h=e3`): garis tipis hijau Sprout + bayangan hijau, pil deadline dan tombol hijau Sprout
    (clover di lingkaran putih).
  - Dicek 375×812: 0 animasi berulang, opacity 1, anak di dalam banner, tombol ±55%, alur penuh sampai "Paid".
- [x] **A21 APPROVED oleh Ahmad (12 Nov): A7 class proof · K9 soft lift · D2 "Morning, Tony" · W3 pil cuaca hangat.**
  Jadi default demo: https://sprout-ssc-kids-demo.vercel.app (tanpa parameter). Snapshot `index-v8-approved.html`.
  Isi: latar hijau muda brand (#e2e9e3 → #eef4ec), highlight putih + satu bayangan lembut, naik sekali saat dibuka,
  tanpa animasi berulang; "SSC Kids [⏱ Closes Aug 16]"; "Soccer sign-ups open"; Priya/Aisha +2 "4 classmates going";
  pil putih setengah lebar "Sign Jake up · $135" dengan clover rajutan; anak cut-out di kanan, utuh di dalam banner.
  - Belum: bawa ke Figma (MT·1, D·01, D·14 + aset cut-out), dan Figma demo D·01/D·14 masih banner lama.
- [x] **A22 Link prototype bersih untuk dites di HP (Claude, 12 Nov, Ahmad).** Figma belum diubah (sesuai permintaan).
  - **HTML: https://sprout-ssc-kids-prototype.vercel.app** — cuma app, layar penuh di HP, tanpa panel kiri / tombol
    versi, terkunci ke desain approved (parameter `?tile=` dll. diabaikan). Desktop: ponsel di tengah. noindex.
  - Dibangun oleh `ssc-kids-signup-demo/build_prototype.py` dari `index.html` (output `prototype/`). Ubah demo →
    `python3 -I build_prototype.py prototype` → `cd prototype && vercel deploy --prod --yes --name sprout-ssc-kids-prototype`.
  - Link review (dengan semua versi) tetap: https://sprout-ssc-kids-demo.vercel.app
  - **Figma prototype** (masih banner lama di D·01/D·14):
    https://www.figma.com/proto/EhpRiGZ5eJnBb132X9zewg/Sprout-Design--Prod-?node-id=15866-59799&starting-point-node-id=15866%3A59799&scaling=scale-down&content-scaling=fixed&hide-ui=1
  - Dicek 375×812: tanpa panel, tanpa scroll ke samping, alur penuh sampai "Paid", URL dengan versi lain tetap
    menampilkan desain approved.
- [x] **A23 Banner approved dibawa ke Figma (Claude, 12 Nov, Ahmad: "approve everything, update Figma").**
  - Komponen baru di section K15 `15736:60474` (y 2560): **`DB / Sign-up Banner (approved 12 Nov)`** set `15897:56978`,
    varian **State=Open** `15897:56930` dan **State=Registered** `15897:56954`; **`DB / Day Greeting (approved 12 Nov)`**
    `15897:56985` ("Morning, Tony" + pil cuaca dengan matahari).
  - Dipasang di **MT·1** `15856:54202`, **D·01** `15866:59799` (Open) dan **D·14** `15866:65587` (Registered),
    menggantikan tile lama + baris cuaca. Klik demo diperbarui: D·01 banner → D·02, D·14 banner → D·12. Rantai demo
    D·01→D·14 utuh, 0 link keluar.
  - Semua warna ke variabel lokal (brand/subtle, neutral/white, warning/subtle, text/brand/bold, text/warning/bold,
    text/default), teks ke text style (Heading/3, Heading/5, Subhead/2/3, Paragraph/3, Caption/1), efek Shadow L +
    Shadow XS. Aset baru: anak cut-out (image) + matahari SVG, sumbernya di section K15.
  - Beda dengan HTML karena aturan style lokal: judul 18 (Heading/3) bukan 20, pil cuaca warning/subtle datar bukan
    gradien, tanpa glow putih di belakang anak, naik-sekali tidak ada di Figma (prototype).
  - Pengecualian: matahari = ilustrasi dengan 9 gradien tanpa variabel (seperti clay icon). Kalau mau seragam, perlu
    generate "sun" di set clay.
  - Belum saat A23: komponen masih di Exploration Page, belum dipindah ke halaman Components; MT·2 (camps) masih gaya lama. See A24 for subsequent completion.

## A24 · Codex follow-up, 12 Nov

- Ahmad confirmed both HTML and Figma prototype links were already sent to Tony.
- Updated eight section status pills/colors and their About notes using the existing legend. Green means Tony-approved for implementation, not Ahmad-only approval. Read ticks and reward history retain ready status; updated morning push is ready. Tab bar, sports and banner are REVISED; voice events and onboarding are WAITING.
- Added the demo About card `15904:175422`: links sent, waiting for Tony/Mark review and API access. Updated Start here `15725:52802` with current decisions and the explicit Tony-approval rule.
- Moved masters `15897:56978` and `15897:56985` to Components page `2:6772`, in section `15904:175436`. Original IDs preserved.
- Built revised camps screen MT·2b `15904:175437` at 375 pt; original MT·2 preserved. Light green, soft shadow, white clover CTA, existing camps photo. One-line title/subtitle; children visible; banner links to K10 v3 `15525:43672`. This revision still needs review.
- Audited nine status cards and the new camps banner: no unbound solid fills/strokes or missing text styles. Visually checked the status guide, moved components, demo About card and camps screen. No HTML source change or redeploy was needed.
- Prepared `HANDOFF-ENGINEERING-2026-11-12.md` for read ticks, morning push and reward history. Prepared only, not sent. Other drafted messages remain unconfirmed.
- [x] **A24 Tab bar: Figma disamakan dengan localhost + iterasi di Daily Brief approved (Claude, 12 Nov, Ahmad).**
  - Salah warna di Figma: teks bubble "Soccer sign-ups are open for Jake" pakai `text/inverse/default` (#b3b8c1 abu)
    dan baris kedua #818898. Localhost pakai putih + putih 82%. Figma T·1/T·2 sekarang putih (neutral/white, 82%).
  - Iterasi: prototype `08 …/Home/assist-tab-motion/` sekarang di atas Daily Brief approved (Morning, Tony + banner
    approved); backup `index-v2-12nov.html`. Figma **T·1b** `15928:57503` dan **T·2b** `15928:57881` (section
    `15691:52058`, y 1500) = D·01 approved + tab bar yang sama, cocok 1:1 dengan localhost. Audit bersih.
  - localhost:4200 hidup lagi (server preview mati saat sesi berakhir). Link yang selalu hidup:
    **https://sprout-assist-tab.vercel.app** (`--name sprout-assist-tab`, redeploy setelah tiap perubahan).
- [x] **A25 A8 Voice → event: perilaku tiap baris dibangun (Claude, 12 Nov sore, Ahmad: "here, now").**
  9 layar baru di section `15694:141532` (baris y 2760 dan 3900): **E·6** hari + jam `15933:57439`, **E·7** Repeats
  `15933:57784`, **E·8** Ends ditanya (check mati sampai dijawab) `15934:57904`, **E·9** Ends (quick picks + kalender Mei
  2027 + On a date / After N / Never) `15933:58099`, **E·10** Where `15933:58507`, **E·11** Who drives (baris baru +
  sheet) `15934:58217`, **E·12** Notes `15934:58543`, **E·13** edit dari Upcoming (jam diubah 3:30–4:30, baris Ends)
  `15934:59158`, **E·14** Apply to (Just Oct 27 / All Tuesdays) `15934:59584`. "June 2" karangan diganti "May 28" di
  3 tempat (E·2, E·3). 23 klik: baris A → sheet, Done/Cancel → kembali, E·8 quick pick → E·1, E·2 jam → E·13 → E·14 →
  E·5. Audit bersih. Asumsi sampai Tony jawab: Ends wajib (Never boleh), 1 sopir per event, push cuma untuk
  jam/hari/sopir, fallback kalender iOS dulu. Belum: pindah ke Daily Brief approved; E·14 cuma 2 pilihan (spec: 3,
  "This and following" belum).
- [ ] (lama) **A25 A8 Voice → event belum selesai (Ahmad, 12 Nov sore).** Yang sudah: copy E·0 + baris "Ends · Add an end date"
  (A6 pagi). Belum: perilaku tiap baris (Where, waktu, Repeats, Ends, Notes, siapa nyetir, Google Calendar), edit setelah
  tersimpan dari Upcoming events, dan "until June 2" karangan masih di E·1–E·5. Spec perilaku + 9 layar baru + 4
  pertanyaan untuk Tony: `08 - Generated Screens/Home/voice-event-behaviour-spec-2026-11-12.md`.
- [x] **A26 A8 dirapikan jadi alur (Claude, 12 Nov, Ahmad).** Section `15694:141532` (sekarang 4304×3982, row parent
  dilebarkan). **B (calendar card preview) dihapus** beserta chip "NOT PICKED" dan catatannya.
  - **Flow 1 · Say it, then change any row:** E·0 → A → E·6 hari+jam → E·10 Where → E·7 Repeats → E·9 Ends → E·11 Who
    drives → E·12 Notes (urutan = urutan baris di sheet A). Baris asumsi + catatan Google Calendar di bawahnya.
  - **Flow 2 · Save:** E·8 Ends ditanya → E·1 Added → E·4 push Dana → E·5 Upcoming Dana.
  - **Flow 3 · After saving:** E·2 tap event → E·13 edit → E·14 apply to | E·3 stop.
  - Label/catatan tiap layar ikut pindah; link prototype tidak berubah.
- [x] **A27 A8 dirampingkan (Ahmad: "jangan bikin hal baru yang tidak ada").** Hanya field yang ada di sheet: judul, hari
  & jam, who's going, where, repeats, ends, notes. **E·11 Who drives dihapus** (layar + label + semua "Tony drives" di
  push/teks). **E·7** tanpa Custom. **E·10 Where** = komponen prod `Input Form 1` (kaca pembesar kiri, state Focused,
  "Gymnastics Acad") + keyboard native, hasil pencarian saja. **E·12 Notes** + keyboard. Teks penjelasan di dalam sheet,
  toggle All day, dan daftar opsi di Ends dibuang. Flow 1 sekarang 7 layar: E·0 → A → E·6 → E·10 → E·7 → E·9 → E·12.
- [x] **A28 A8 sheet edit jadi pop-up (Ahmad: "harus konsisten, sebelumnya pop-up").** 5 sheet di Flow 1 sekarang kartu
  melayang seperti "Sheet · Event details" di A: radius 24, fill + shadow sama, x 12, lebar 369, padding 16, grabber dibuang.
  Tanpa keyboard = di tengah layar: **E·6** hari+jam `15933:57439` (y238), **E·7** Repeats `15933:57784` (y295), **E·9**
  Ends `15933:58099` (y194). Dengan keyboard = 12 pt di atas keyboard: **E·10** Where `15933:58507` (y305), **E·12** Notes
  `15934:58543` (y371). Chip hari di E·6 jadi 2 baris (Mon–Fri, Sat Sun) karena kartu lebih sempit. Masih terbuka: E·14
  belum ada "This and following", A8 belum di Daily Brief approved, 4 pertanyaan Tony.
- [x] **A29 Tab bar 11 Nov dikembalikan (Ahmad: "versi kemarin yang Tony approve, jangan dihapus").** Versi 11 Nov tidak
  pernah hilang (`index-v1-11nov.html`), tapi link utama sudah ditimpa versi 12 Nov. Sekarang:
  `assist-tab-motion/index.html` = **11 Nov floating vs docked** (clover textured, tombol hijau muda, bubble peek terang),
  latarnya Daily Brief approved (Morning, Tony + banner SSC Kids). `docked-vs-split.html` = versi 12 Nov. Tombol pindah
  versi di atas tiap halaman. Backup: `index-v3-12nov-approved-bg.html`. Live: sprout-assist-tab.vercel.app (dua-duanya).
- [x] **A30 Figma tab bar = HTML, satu clover (Ahmad: "Figma beda dengan HTML; docked vs split pakai logo 11 Nov").**
  - Clover tab bar di semua frame sekarang PNG textured 11 Nov yang sama persis dengan HTML (`clover-textured-700.png`,
    hash Figma `12ec5d63…`), ukuran penuh tombol 64 pt seperti HTML (dulu crop 38/42 pt dari clover knitted, jadi kecil dan
    gelap). Berlaku di A+, A++, T·1, T·2, T·1b, T·2b. App icon tetap clover Ahmad (keputusan lain).
  - A+ / A++: shadow tombol = HTML (0 6 16 hijau 18% + 0 2 4 hitam 6%), efek glass di badge dibuang, A+ dapat bubble peek
    (dulu tidak ada), bubble = `color/secondary/100` #fbfaf7 + shadow 0 8 24, ekor tepat di tengah (x 196,5).
  - Baru: **A+b** `15962:846` dan **A++b** `15962:1280` = bar 11 Nov di atas Daily Brief approved, sama dengan
    localhost `assist-tab-motion/`. Section `15691:52058` dilebarkan ke 3771.
  - HTML `docked-vs-split.html` pakai clover 11 Nov juga (backup: `docked-vs-split-ahmad-clover-backup.html`).
    Vercel sprout-assist-tab.vercel.app diperbarui.
- [x] **A31 Tombol clover 12 Nov = tombol 11 Nov (Ahmad: "stroke-nya tebal, samakan dengan 11 Nov, lingkaran bersih").**
  Tombol putih + ring hijau 2 pt di docked vs split diganti tombol 11 Nov: lingkaran `#e2e9e3` + ring krem 4 pt `#eae6db`,
  shadow sama, badge tanpa glass. HTML `docked-vs-split.html` (backup `docked-vs-split-white-button-backup.html`) + Figma
  T·1 `15860:54631`, T·2 `15860:54950`, T·1b `15928:57873`, T·2b `15928:58245`. Pop-up hijau 12 Nov tidak diubah.
  Vercel diperbarui.
- [x] **A32 E·14 dapat pilihan ketiga (Ahmad: "yes, add it").** E·14 `15934:59584`: **Just Oct 27 · From Oct 27 on · All
  Tuesdays** (baru: `15970:129`), ditumpuk penuh lebar 52 pt karena 3 tile sejajar tidak muat di satu baris. Kata-kata
  sama dengan alur Stop ("Just Nov 3 / From Nov 3 on"). All Tuesdays tetap terpilih, tombol simpan tidak berubah. Sheet naik
  ke y 327 supaya bawahnya tetap di 735. Catatan di bawah layar diperbarui.
