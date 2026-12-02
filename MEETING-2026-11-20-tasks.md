# Meeting 2026-11-20 (Kamis 19 Nov US): agent registrasi Mohit, review Assist (playdate, sitter, date night, camps, after school), carpool dari Tony

Hadir: Tony, Mohit, Ahmad.
Sumber: `MEETING-2026-11-20-transcript.vtt` (salinan dari `~/Downloads/AI Assist and Registration Flow Review Transcription.vtt`)
+ pesan Tony soal carpool (chat, 20 Nov).
Lanjutan dari `MEETING-2026-11-19-tasks.md`. Prototype: `08 - Generated Screens/AI Assist/task-first-assist/`.

## Prioritas (Ahmad)

| # | Task | Kenapa urutan ini | Selesai kalau |
|---|---|---|---|
| 1 | **N1** Carpool sesuai urutan Tony | Tony tulis spec lengkap langsung ke Ahmad | Sekali / rutin → tanggal + jam pas → jemput dari → antar ke → satu arah / pulang-pergi → keluarga dekat yang anaknya ikut kegiatan sama → kirim ke grup chat atau pilih parent |
| 2 | **N5** Book a sitter: hapus "Book" dua kali | Tony ulang 3x ("we don't want that") | "Book Alex" langsung booked, pesan yang terkirim tampil, tanpa kartu estimasi + tombol Book kedua |
| 3 | **N6** Pesan ke sitter dari nomor parent sendiri | Tony: "I don't wanna send these texts from our random phone number" | Sheet iMessage native per sitter (parent + sitter + Sprout), Send → sitter berikutnya |
| 4 | **N4** Playdate: durasi pendek, daftar parent panjang, sisi Elena | Tony review langsung | Durasi 1–3 jam; ~20 parent dalam tile 2 kolom + search; layar Elena dengan Confirm / Suggest another time |
| 5 | **N7** Camps: peta + kartu geser, teman per minggu, header anak, minggu sisa | Tony review langsung | UI peta yang sama dengan birthday/date night; teman per minggu; "Maya's registration" besar + foto; akhir = minggu yang masih kosong saja, sudah terpilih |
| 6 | **N8** After school: UI peta yang sama + anak yang ikut | "I would use the same UI that we had before" | Program di peta + kartu geser, tiap program menampilkan teman yang ikut |
| 7 | **N2** Assist home: versi 8 tile kecil semua | "I wanna see both versions" | Dua versi berdampingan: sekarang (2×2 besar) vs 8 tile kecil (4 per baris), label "Babysitter" |
| 8 | **N3** Label sesi berjalan sesuai waktu | "If it's been a while, is it still gonna say just started?" | Label ikut umur sesi; sesi yang ada batas waktu (camps, sports) bilang kapan habis |

## Yang terjadi

1. **Agent registrasi Mohit** [00:00–10:34]: agent (Puppeteer + Chromium di server, bukan LLM) buka halaman detail liga
   dari public API, klik Register, isi form (data sudah diisi otomatis), centang checkbox (masih statis). Browser server
   tidak terlihat user; user cuma lihat sisi mobile. CAPTCHA "I'm not a robot" belum bisa dilewati otomatis; Muse bisa,
   Tony akan cek URL yang dipakai Muse. Situs Austin SSC diblok di India, Mohit pakai VPN. Mohit perlu login (Tony kirim
   kredensial) supaya registrasi lanjut sampai pembayaran. Besok: Loom registrasi lengkap + berapa lama dari data parent
   masuk sampai konfirmasi. Urutan: sports league dulu, lalu babysitter.
2. **Assist home** [10:34–12:09, 42:11–43:12]: Tony paling suka tile kecil (yang di Register my kids). "Just show me
   what it would look like with all the icons looking like this... I think this might actually be the winner, but I
   wanna see both versions." Label pendek: "babysitter, not book a sitter", play date, date night, birthday. Kalau satu
   baris 4 tile, Register my kids ikut kelihatan tanpa scroll.
3. **Playdate** [12:09–17:42]:
   - Pilihan jam terlalu panjang ("nine to twelve... four hours is a long playdate"). Persempit.
   - Daftar parent: nanti ~20 orang dari kelas, bukan satu. Tile parent, **dua per baris**, mungkin **search**.
   - Mau lihat **apa yang Elena terima dan cara dia membalas**: widget Confirm / Suggest another time. Ahmad tunjukkan
     layar dari sisi parent lain; Tony: "That's good. So now we could see that."
4. **Book a sitter** [17:42–28:00]:
   - "Book Alex" lalu muncul estimasi lalu "Book" lagi: **redundan**. Setelah pilih Alex: langsung "Alex is booked",
     tampilkan pesan yang terkirim, "I let Sam know you found someone", event di Daily Brief, bayar setelah selesai.
     Estimasi tidak perlu di situ.
   - **Pesan ke sitter harus dari nomor parent**, bukan nomor Sprout: Sprout siapkan pesan, sheet iMessage native
     muncul, parent tekan Send, lalu sitter berikutnya. Sprout ikut di thread itu. "We had that before, so let's make
     sure we have that."
   - Date night [25:48–27:42]: bagus. Text Dana the plan: Sprout tidak perlu masuk grup itu.
5. **Camps** [28:00–41:06]:
   - Daftar camp: pakai **UI lama: peta + kartu yang bisa digeser**. Versi sekarang terlalu panjang.
   - Website camp: **tetap di dalam app** (browser in-app seperti Instagram, tutup X kembali ke app). Mohit: Instagram
     memang buka di dalam app.
   - **Per minggu: anak teman/kelas mana yang ikut** minggu itu.
   - Form: harus jelas ini **untuk Maya**: "Maya's registration" besar + foto Maya, Pinecrest lebih kecil. Sama untuk Jake.
   - Akun provider: **tanya password yang parent mau**.
   - Akhir: header "I'll watch Pinecrest emails from your email" terlihat seperti email masuk. Ganti: "Maya and Jake
     are in", lalu satu baris email yang dipantau. Lalu **minggu yang masih kosong saja** ("remaining weeks open");
     minggu yang sudah dibooking di bawah / diringkas.
   - Buka putaran berikutnya: **minggu sisa sudah tercentang**, parent hapus centang kalau tidak mau.
6. **Sesi berjalan** [41:06–42:42]: "Pick up where you left off" bagus. Camps dan sports **time sensitive**: kalau
   pembayaran belum disetujui, nanti expire. Label di bawah judul harus ikut waktu, bukan selalu "just started".
7. **After school + tutoring** [43:12–46:07]: After school: pakai UI yang sama dengan sebelumnya, tampilkan anak yang
   ikut. Pickup 6 PM "either of us" jelas. Tony akan review tutoring + after school dan kirim feedback.
8. **Website** [46:07, 47:49–49:04]: Ahmad lanjut hero joinsprout.co. Tony kirim post X soal bikin website dengan AI:
   tentukan rasa dulu, copy tetap, ganti tampilan saja, halaman murah jadi buang saja, yang familiar di atas metafora
   pintar, simpan bagian yang disukai, bereaksi ke halaman asli, art digenerate + animasi pakai kode, potong lebih
   banyak dari yang ditambah, tulis ulang copy dengan kata sendiri. Ahmad kirim redesign website ke Tony.
9. **Google verification** [47:14–47:46]: belum ada balasan (portal + email). Tunggu Senin/Selasa, lalu email lagi.

## Feedback Tony via chat: carpool (20 Nov)

Urutan persis dari Tony:
1. Tanya sekali atau carpool rutin.
2. Sekali: tanya tanggal, jam (**jam pas, bukan rentang**), tawarkan **lokasi jemput** (Home, School, Soccer, apa pun
   yang sudah didaftarkan).
3. Opsi yang sama untuk **lokasi antar**.
4. Opsi **satu arah atau pulang-pergi**.
5. Cek **keluarga dekat** yang bagian dari sekolah, soccer, atau summer camp dan **anaknya juga ikut kegiatan itu**.
6. Tawarkan **kirim ke seluruh grup chat**, atau **pilih parent tertentu**.

## Task Ahmad

- [x] **N1** Carpool sesuai urutan Tony (satu flow, menggantikan A + B dari 19 Nov)
  `/plan-carpool/` (juga di `/review/` dan `/carpool/`). Sekali: anak + tanggal + satu jam jemput → jemput dari → antar ke (dari pendaftaran anak: Home, School, Soccer, Summer camp, alamat lain) → satu arah / pulang-pergi (jam pulang) → keluarga dekat yang anaknya ikut kegiatan sama → grup chat atau pilih parent. Yang pertama bilang ya yang menyetir, tanpa konfirmasi kedua. Rutin: hari + sampai kapan, lalu jadwal giliran (tap untuk ganti). Kedua cabang dicek di browser, 0 error. Belum ada di home (titik masuk masih terbuka).
- [x] **N2** Assist home: versi 8 tile kecil, 4 per baris, label "Babysitter"; halaman bandingkan dua versi
  `/assist/?home=small`. Bandingkan di `/assist-home/` dan dua HP pertama `/review/` (keduanya dengan 3 sesi berjalan). Versi kecil: sesi, kedua grup dan Saved details muat satu layar.
- [x] **N3** Label sesi berjalan ikut waktu + batas waktu camps/sports
  Baris bawah = status terakhir + kapan berubah ("· 2h ago", "· 2 days ago"); "Started 3 days ago" bukan "Just started"; sesi dengan batas waktu dapat pill kuning "Closes Fri". Berapa lama sebelum expire masih pertanyaan terbuka.
- [x] **N4** Playdate: durasi pendek; ~20 parent, tile 2 kolom + search; layar Elena (Confirm / Suggest another time / Can't)
  Quick: 10–11:30, 2–4, 4–5:30; jam selesai maks 4 jam. Kelas Maya 20 parent, Jake 14 (nama fiktif), 8 pertama + Show all + search parent/anak. Dipakai juga di Birthday dan Carpool. Sisi parent lain = `/playdate-invite/` (sudah ada, yang Tony lihat), sekarang + "Can't make it", dan ada di `/review/` di samping Playdate.
- [x] **N5** Book a sitter: "Book Alex" = booked, tanpa estimasi + Book kedua
  Chip "Book Alex · $25/hr" langsung booked; kartu booked menampilkan tarif + "pay in Sprout when they're done". Kalau cuma satu sitter yang bisa: "Book Alex" / "Not yet".
- [x] **N6** Pesan sitter lewat sheet iMessage dari nomor parent, satu per sitter, Sprout ikut di thread
  Sheet Messages per sitter ("1 of 3 · from your phone", To: sitter + Sprout), Send → sitter berikutnya. Pesan booking dan "we found someone" tetap dari Sprout di thread itu. Berlaku juga untuk sitter dari date night.
- [x] **N7** Camps: peta + kartu geser; teman per minggu; "Maya's registration" + foto; website in-app; tanya password;
  akhir = anak sudah masuk + minggu sisa (sudah tercentang)
  Dicek: Pinecrest (3 minggu, 1 penuh) sampai "Remaining weeks open" hanya Jun 21; Barton Swim (semua minggu) sampai "Every week you picked is covered". Website buka browser in-app, X kembali. Data teman per minggu = contoh fiktif.
- [x] **N8** After school: peta + kartu geser, tampilkan anak yang ikut
  Program di peta yang sama, tiap kartu: harga, pickup, jarak, teman yang ikut. Dicek sampai Approve + kalender, 0 error.
- [x] Update `/review/` + README, build, cek di browser, lalu deploy setelah Ahmad review
  `/review/` = 12 HP (home 2 versi, Plan something + sisi Ana, Register my kids, Carpool), README bagian 20 Nov. Ahmad review lokal OK 20 Nov, di-deploy: https://sprout-assist-tasks.vercel.app/review/ (9 route 200, 8 file sama dengan build lokal, carpool dicek di produksi, 0 error).
- [ ] Kirim link `/review/` ke Tony (Ahmad)
- [ ] Kirim redesign website (hero L9) ke Tony
- [ ] Update ke Tony ≥15 menit sebelum standup

## Task orang lain

- **Mohit:** login pakai kredensial Tony, lanjutkan registrasi sampai pembayaran, Loom besok. Ukur waktu dari data
  parent sampai konfirmasi. CAPTCHA. Sports league dulu, lalu babysitter. Google verification: tunggu sampai Senin/Selasa.
- **Tony:** kirim kredensial ke Mohit. Cek URL yang dipakai Muse. Review tutoring + after school, kirim feedback.

## Keputusan

- Pesan ke sitter dikirim dari nomor parent (sheet iMessage native), Sprout ikut di thread. Bukan dari nomor Sprout.
  Ini membalik L3 19 Nov (`sproutAsks()` mengirim atas nama parent).
- Booking sitter: satu tap "Book Alex" sudah final. Estimasi tidak ditampilkan sebagai langkah konfirmasi.
- Camps dan after school memakai UI peta yang sama dengan birthday dan date night.
- Link website dibuka di browser in-app, bukan keluar ke Safari.
- Agent registrasi: sports league dulu, babysitter berikutnya.

## Pertanyaan terbuka

- Carpool: keluarga yang belum pakai Sprout (kirim lewat grup chat kelas saja?).
- Assist home: tile kecil atau 2×2 besar? Tony lihat dua versi dulu.
- Sesi kedaluwarsa (camps/sports hold): berapa lama sebelum expire, dan siapa yang dikabari?

## Lanjutan 20 Nov (Ahmad): website + onboarding Google

- [x] **O1b** Onboarding, 2 opsi untuk meeting hari ini (Ahmad, 20 Nov: daftar tetap pakai HP, connect Google
  sesudahnya; opsi Google-atau-HP tetap disimpan sebagai pembanding). Halaman yang sama, 2 baris:
  **Opsi 1 (pilihan Ahmad)** intro + Get Started → HP → kode (semua tidak berubah) → layar baru "Connect your school
  email" (logo Gmail, contoh to-do, read only, Continue with Google / Not now) → akun Google → izin → membaca email →
  profil, anak, grup, Dana, Daily Brief terisi. **Opsi 2** = O1 di bawah. Keputusan di meeting.
- [x] **O1** Onboarding: daftar mulai dari Google (arah A dipilih Ahmad dari 3: A Google = sign-up, B langkah Connect
  dulu, C tunjukkan hasil dulu). Prototype: `08 - Generated Screens/Onboarding/google-first-signup/index.html`, 10 HP
  horizontal: slide intro terakhir "Continue with Google" (+ "Use my phone number instead") → pilih akun Google →
  izin baca Gmail (layar Google) → nomor HP (copy baru, alasan masih perlu) → kode (tidak berubah) → Sprout membaca
  email sekolah → profil terisi (nama + foto dari Google, ZIP dari alamat sekolah) → anak yang ditemukan (Maya, Jake,
  kelas + guru) → grup sudah dicentang (2 kelas Lincoln + SSC Kids) → undang Dana (ditemukan di email kelas) → Daily
  Brief pertama sudah berisi to-do + event. Diambil dari Prod Figma R01, R02 AUTH, R04, R05. Belum di Figma, belum ke
  Tony/Mohit.
- [x] **O2f** Website hero: Ahmad pilih **2b** (foto jadi background, inset dengan margin); 2a disimpan untuk Tony.
  Daily Brief lama (home-v2.js, Okt) diganti Daily Brief **terbaru** (Figma Prod BRIEF-10 `16180:365329` + BRIEF-09
  `16180:365753`), coded di `hero-photo-2026-11-20/brief.css` + `brief.js` (393×852, di-scale): header, Morning Tony +
  cuaca, banner SSC Kids, To-Do List dengan tanda seen + jam + badge Gmail, undangan, Happening today, upcoming, lunch,
  birthday, nav docked dengan clover. HP class chat dihapus, satu HP saja. Motion loop 16 dtk menunjukkan fungsinya:
  email guru jadi to-do di atas list, Dana centang satu, lalu brief scroll satu hari. Pill = fungsi ("From your school
  email", "Shared with Dana", "Every morning, in order"). Dicek desktop/tablet/HP, 0 error.
- [x] **O3** Website: sambungkan hero 2b ke sisa halaman joinsprout.co + update UI di seluruh situs ke UI app terbaru
  (Daily Brief, class chat, directory, dll. di home-v2 masih UI Oktober).
  `01 - Website/sprout-reach-scene-iteration/home-v3.html` (+ `home-v3.js`, `home-v3.css`, `daily-brief.js/.css`).
  Hero = 2b. Langit + portal maskot + catatan terbang dihapus. Section Daily Brief = Daily Brief terbaru, digerakkan
  scroll yang di-pin (email jadi to-do, Dana centang, hari scroll). Chat = layar Chat terbaru (badge sekolah, inisial
  kelas, tile subgroup, DM). Semua HP pakai nav docked + clover. Profil: anak bulat, Interests, User Event History.
  FAQ + baris trust "updates": Sprout baca email sekolah/coach/aktivitas, read only, tanpa daftar pengirim. Cek:
  `node review/home-v3-shots.mjs` lulus (desktop + HP, tanpa overflow/error, HP brief tidak menimpa copy).
  **home-v2 tidak diubah, masih yang diekspor ke situs live**; ganti ekspor ke v3 setelah Tony setuju.
  Penutup: ikon 3D lama diganti ilustrasi clay dari Assist home (playdate, babysitter, carpool, birthday, sports, date
  night, camps; `assets/illus/`), clover rajut di tengah menggantikan maskot.
  Assist teaser: maskot diganti clover rajut (seperti di tab bar app); hero-portal.js/css tidak dipakai lagi di v3.
  Fix: tab Calendar di class hub rusak (deskripsi acara jadi pill melayang) karena class `.p` dari pill hero; semua
  aturan hero sekarang di bawah `.hero2`.
  Di-deploy 20 Nov ke review Vercel: https://sprout-reach-scene-iteration.vercel.app/home-v3.html (file sama dengan
  lokal, `review/home-v3-shots.mjs` lulus di URL live). Situs live joinsprout.co (repo Mohit) tidak berubah.
  Belum: foto hero masih foto aset; ekspor ke situs live setelah Tony setuju.
- [x] **O2e** Website: Ahmad pilih versi 2 (judul tengah, 2 HP naik, foto keluarga di belakang). Diperbaiki di
  `hero-photo-2026-11-20/2a.html` (+ `2b.html`, `build2.py`, `hero2.css`, `hero2.js`): judul 2 baris di semua lebar
  (dicek 360/390/820/1440), baris "Kiker families…" dan "Free for parents" dihapus, HP 1 = Daily Brief coded asli dari
  `home-v2.js` dengan motion aslinya (notifikasi Lydia turun ke Family To-Do List, lalu brief scroll, loop 15 dtk),
  HP 2 = class chat coded (393 lebar, di-scale), top bar asli situs (HP: ikon + Room parent + Join satu baris),
  tanpa overflow. **2b**: foto jadi background hero dengan margin di semua sisi + sudut bulat, judul putih.
- [x] **O2d** Website: Ahmad pilih Timeleft (foto orang, nilai app) + Bevel (mockup bagus + interaksi) sebagai
  referensi. 3 hero gabungan di `01 - Website/sprout-reach-scene-iteration/hero-photo-2026-11-20/`: **1** foto keluarga
  penuh layar + judul di kartu krem dengan lokasi (Timeleft) + HP Daily Brief tegak dengan pill melayang (Bevel); **2**
  susunan Bevel (judul tengah, 2 HP naik: Daily Brief + class chat) keluar dari foto keluarga lebar; **3** foto penuh +
  judul di atas foto, HP memutar class chat yang membuat piknik ini terjadi (pesan muncul satu per satu, berakhir di
  kalender 4 keluarga). Interaksi: HP condong ke arah pointer, foto bergeser berlawanan. Foto = `family-neighborhood.webp`
  (aset yang ada); untuk situs asli lebih baik foto asli dari sekolah. Riset scroll Bevel/Timeleft di `research/`.
  Dicek desktop 1440 + HP 390, 0 error. Belum ke Tony.
- [x] **O2c** (ditolak) Website: Ahmad tolak variasi clover B–E (dipindah ke `sprout-reach-scene-iteration/_rejected/`), hero
  Tony tetap jadi dasar. Riset 11 situs app (Flighty, Bevel, Partiful, Timeleft, Copilot, Structured, Hinge, BeReal,
  Maple, Opal, Finch; screenshot desktop + HP di `hero-explorations-2026-11-20/research/`, `tools/refs.mjs`). 3
  eksplorasi di atas hero Tony (`hero-explorations-2026-11-20/`, `build.py`): **1** pagi yang datang (Flighty):
  notifikasi Sprout muncul satu per satu di sekitar HP (to-do dari email guru dengan logo Gmail asli, undangan playdate,
  Dana centang to-do, class chat); **2** dua HP (Bevel): HP class chat di belakang HP Daily Brief, sesuai dua janji
  headline; **3** kelas di sekitar HP (Partiful/Timeleft): wajah + pesan parent satu kelas, "Miss Taylor's class · 18
  parents". Dicek desktop 1440 + HP 390, 0 error. Belum ke Tony.
- [x] **O2b** (ditolak) Website: variasi dari hero yang Tony suka (`home-v2-hero-preview.html`: HP Daily Brief miring + clover
  rajut Sprout direntang di belakangnya). Halaman review `01 - Website/sprout-reach-scene-iteration/hero-clover-2026-11-20/`
  (A versi Tony sebagai acuan, B Wings: 4 daun jadi sayap di belakang HP, C Full colour: clover hijau asli besar keluar
  tepi, D Centered: judul di tengah, HP naik dari bawah, sayap selebar layar, E Leaves around the phone: 4 daun lepas
  melayang di sekitar HP). Copy, HP dan halaman di bawah sama. `build.py` membuat b–e dari file dasar; clover 408×451
  (`assets/clover-knit-700.webp`) supaya tajam. Dicek desktop 1440 + HP 390 (0 error, tanpa overflow). Belum ke Tony.
- [ ] **O2** Website: Ahmad tidak suka 4 arah 19 Nov. Tony suka satu desain hero yang pernah Ahmad tunjukkan (bukan salah satu dari 4). Tunggu file/link dari Ahmad. (Lama: lanjut dari 4 arah hero 19 Nov (`01 - Website/sprout-reach-scene-iteration/hero-directions-2026-11-19/`),
  cara Tony (post X): reaksi ke halaman asli, simpan satu bagian yang disukai, buang sisanya.)

Pertanyaan untuk Mohit (O1): akun jadi Google sign-in + nomor HP terverifikasi (bukan HP saja)? Scraper bisa kembalikan
sekolah, anak (nama, kelas, guru), grup dan email spouse, bukan hanya to-do?

## Feedback Tony via chat (20 Nov, setelah review `/review/`)

Tony kirim screenshot sheet Messages "1 of 3 · from your phone" (N6) dari `/review/` di HP-nya.

- [x] **N9** Sitter: **Sprout yang kirim teksnya**, dalam group chat berisi nomor parent + sitter (+ Sprout). Parent
  tidak perlu tekan Send 3x untuk 3 sitter. "It then makes it only 5 clicks and you have a sitter booked." Ini
  mengganti N6 (sheet Messages per sitter dari HP parent, dibangun pagi ini). Tetap satu group per sitter (nomor sitter
  tidak terlihat sitter lain). Pertanyaan: apakah teks tetap dari nomor Sprout di dalam group (Tony 20 Nov pagi: "I
  don't wanna send these texts from our random phone number"); jawabannya sekarang: boleh, asal parent ada di group.
- [x] **N10** Carpool one-time: update desainnya dengan cara yang sama (tanpa integrasi): Sprout kirim teks ke
  parent lain di group chat bersama parent, bukan lewat Sprout chat/DM saja.

- [x] **N11** Carpool: pilih lebih dari satu anak (Tony, screenshot "When is the ride?": "I need the option to select
  multiple kids"). Baris For sekarang multi-select (minimal satu); tempat jemput/antar = gabungan pendaftaran anak yang
  dipilih (Soccer · Jake, Summer camp · Maya); pesan dan kartu akhir menyebut "Maya and Jake". Dicek di browser, 0 error.
- [x] **N12** Assist home: bar "Ask Sprout anything" dihapus di halaman home ("I don't want people to type from this
  page"). Di dalam chat flow bar tetap ada.
- [x] **N13** Carpool di Assist home: baris lebar di bawah Plan something ("Carpool · One ride or every week, with
  families nearby", ilustrasi carpool), supaya grid 4 tile tetap utuh. Di kedua versi home (besar dan kecil).
  Di-deploy 20 Nov: https://sprout-assist-tasks.vercel.app/review/ (file sama dengan build lokal, home dicek di produksi, 0 error).

- [x] **N14** Assist home seperti Uber Services (Tony, screenshot Uber): Plan something = 3 tile (Playdate, Babysitter,
  Carpool) lalu 2 tile lebar (Date night, Birthday). Baris Carpool terpisah (N13) dan versi 2×2 / semua kecil (N2)
  diganti. Register my kids tetap 4 tile kecil. `/assist-ongoing/` sekarang hanya 1 sesi berjalan (sitter, 2h ago)
  supaya halaman utama kelihatan ("take off 2 of the pick up where you left off"). `/review/` dan `/assist-home/`
  sekarang 1 HP home. Dicek di browser, tile Carpool membuka flow, 0 error. Di-deploy 20 Nov (file sama dengan build lokal, home dicek di produksi).

- [x] **N15** Subjudul Assist home: "Tell me like you'd text Dana. I'll sort it out." diganti "I can get these done for
  you in a few taps." (Tony: "They aren't texting here", usulnya "in a matter of clicks"; di HP = taps). Semua versi home
  di `app.js`. Di-deploy 20 Nov (dicek di produksi).

  Dibangun 20 Nov: N9 = `groupTexts()` mengganti sheet Messages N6. Setelah "Ask Alex, Sam and Riley" Sprout langsung
  kirim satu group text per sitter (kamu + sitter + Sprout), preview menampilkan anggota group. Balasan, pesan booking
  dan "we found someone" juga di group text itu. Dari tile: Next, Next, Looks right, Ask, Book = 5 tap setelah tile.
  N10 = carpool "Parents I pick": group text per parent (kamu + parent + Sprout), bukan DM Sprout. Grup chat tim/kelas
  tetap di Sprout. Dicek di browser, 0 error. Di-deploy 20 Nov (file sama dengan build lokal, booking sitter dicek di produksi).

Ahmad: kerjakan website + onboarding Google dulu, N9/N10 sesudahnya.

- [x] **N16** Sisi parent lain (Ahmad 20 Nov: "we don't have any clear picture on how the other parents saw the message").
  Halaman presentasi `/other-side/` (`app/other-side.html`): 4 baris, kiri flow Tony dari awal, kanan HP penerima.
  Playdate = `/playdate-invite/` (Ana). Carpool team chat, carpool group text, sitter = `/receiver/?v=carpool-chat|carpool-text|sitter-text`
  (`app/receiver.html`): mulai dari lock screen, notifikasi terbuka sendiri setelah 3 detik (`auto=0` mematikan), jawaban
  Ya/Tidak dua-duanya jalan, tombol Ya berdenyut. Teks carpool "Parents I pick" sekarang suara Sprout ("It's Sprout,
  texting with Tony Martin"), sama di dua sisi. Dicek: 0 error, 8 iframe terisi, lebar HP 390 tanpa overflow.
  Di-deploy 20 Nov: https://sprout-assist-tasks.vercel.app/other-side/
