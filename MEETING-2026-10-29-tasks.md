# Meeting 2026-10-29: halaman registered disetujui, subgroup, member tag, request sekolah, detail event kalender

Hadir: Tony, Mohit, Ahmad (Ahmad keluar di 01:08:56, sisanya Tony + Mohit).
Sumber: `~/Downloads/Product UX, Daily Brief, and Room Parent Review Transcription.vtt` (00:00–01:36:36).

Lanjutan dari `MEETING-2026-10-28-tasks.md`. Bagian video (52:27–01:07:53) dikerjakan Ahmad di
**Codex**, di sini cuma dicatat feedback-nya, tidak jadi tugas Claude.

## Prioritas

1. **Ahmad: A1 dev-ready untuk Syed besok.** Tony: "Make sure that Syed has the dev-ready adjustments for tomorrow."
   Syed kerjakan mobile web join dulu, lalu sisanya. Tidak ada backend, cuma layout + copy. [01:07:53–01:08:42]
2. **Ahmad: sisa desain (A2, A3, A4, A5) juga ke Syed/Mohit untuk besok**, sesudah A1. [01:07:53]
3. **Mohit: video cara event tampil** (Tony belum lihat event sama sekali), hapus background warna di email compose.

## Yang terjadi

1. **Sebelum Tony masuk, Mohit usul "Phone verified ✓ / Profile pending ○ / Download".** Alasan: langkah "Code"
   tidak ada artinya buat parent. Ikon belum selesai: abu-abu (bukan silang merah). [00:03:25–00:07:10]
2. **Tony: syarat pertama, tombol App Store + Google Play harus kelihatan tanpa scroll** di HP sungguhan (dengan
   address bar Safari di atas). Minta preview dulu sebelum desain apa pun: "that is our ultimate template". Mohit:
   kalau perlu, buang ikon Sprout di kartu karena logo sudah ada di atas. [00:07:58–00:10:17]
3. **Tony menolak "Profile pending"**: terbaca seperti profil adalah langkah berikutnya, padahal profil diisi sesudah
   download. "Phone verified" juga: "who cares?". Yang penting buat parent: sudah registered, langkah berikutnya
   download. [00:10:33–00:11:20]
4. **Copy final mobile, diedit live di Figma bareng Tony** [00:11:20–00:20:12]:
   - Kartu kelas: tag **"YOU'RE REGISTERED"** (menggantikan "CLASS GROUP CHAT", "people get that") + "Mrs. Taylor's
     Class" + "1st Grade · Kiker Elementary".
   - Kartu Sprout: header **"Almost there, Tony."** → subheader **"Next step: Download Sprout"** (font sama dengan
     header, lebih kecil; Tony tidak suka font deskripsi untuk baris ini) → detail **"Your class chat is waiting in
     the app."** → App Store / Google Play → "Sign in to Sprout with the same number, …".
   - "Shared by the room parent of Mrs. Taylor's Class" tetap di bawah.
   - Dibuang: "You're registered" yang dobel di kartu Sprout, kalimat "The chat is in the Sprout app" (sudah dikatakan
     "waiting in the app"), checklist 1-2-3, "Next step" sebagai pill terpisah.
   - Tony: "It's almost there, Tony. Like, you're not in. And then it clearly says what to do." Perkiraan Tony:
     **naik 30–50%** registered → download. Ukuran sukses = lebih banyak yang download. [00:22:07]
5. **Desktop: copy C boleh tetap** ("You're registered" · "One last step: get Sprout" · "The class chat happens in the
   Sprout app. Download it to join Mrs. Taylor's Class." + QR), tapi **format disamakan dengan mobile**. [00:21:16–00:22:05]
6. **Subgroup "pick a group first" (A2 28 Okt) disetujui.** "This makes a lot more sense to me." [00:23:13]
7. **Baris subgroup: ganti preview pesan terakhir dengan deretan avatar anggota + jumlah anggota.** Mohit: parent yang
   belum join memang tidak boleh lihat pesan. Tombol Join / Requested tetap di baris. Halaman Members terpisah: Tony
   "indifferent", tidak wajib. [00:23:48–00:25:12]
8. **Member tag (A7 28 Okt) disetujui dengan perubahan** [00:25:12–00:32:45]:
   - Format **"Max's dad"**, bukan "Dad of Max". "That's how everyone does it."
   - **Hanya tag milik sendiri**, bukan mengatur tag orang lain ("I'm not gonna know every single parent's kids").
   - **Satu tag per grup**, tiap grup simpan tag sendiri (seperti WhatsApp). Mis. di Circle C Dads: "I've got four
     kids" / "Father of four".
   - Pilihan dari anak di Sprout (Max's dad, Kennedy's dad) atau tulis sendiri.
   - **Kapan diminta: bottom sheet saat pertama kali masuk chat grup itu**, bukan disembunyikan di halaman Members
     seperti WhatsApp. Edit nanti tetap bisa lewat Members.
9. **Request sekolah (A3 28 Okt) dirombak: parent langsung membuat sekolah sementara, bukan request yang ditunggu**
   [00:32:52–00:48:49]:
   - **Satu field**: ketik nama sekolah → saran alamat dari Google (seperti field lokasi event di portal) → pilih.
     Field "Address (optional)" terpisah dibuang ("I'm typing the same thing again"). Tidak ada saran = kirim nama saja.
   - **Tidak ada "Send request"**. Halaman berikutnya: nama sekolah + daftar grade **Pre-K sampai 12th** (semua,
     dibuat otomatis di backend), parent centang grade anak-anaknya. Tidak bisa edit nama grade.
   - Backend membuat **sekolah sementara** (gambar placeholder, chat per grade langsung jalan). Tim nanti ganti logo
     dan pangkas grade yang tidak ada. Parent **tidak diberi notifikasi** "sekolah sudah siap", gambarnya saja yang
     berubah.
   - Sesudah itu langsung ke **Daily Brief** (bisa connect Gmail, tambah spouse). Layar "We're adding your school /
     We'll text you" (4.16d) dibuang.
   - Mohit: boleh halaman baru khusus pilih grade (bukan pakai ulang daftar sekolah yang bisa di-collapse); Tony
     bebas. Urutan onboarding sekarang (Mohit): sign up → activities → child → **school** → edit profile.
   - Mohit tetap khawatir data sampah ("Mohit's class"); Tony: tidak masalah, tim yang verifikasi.
10. **Portal: sign-up nomor HP + Details (A4 28 Okt) disetujui.** [00:49:08–00:49:29]
11. **Detail event dari kalender** (baru): kalender menampilkan label jumlah volunteer, tap event → **detail event**
    dengan urutan: gambar → judul → tanggal + jam → deskripsi singkat → **Volunteers** (nama per window) → **Going**
    (daftar RSVP). Halaman detail sign-up tetap ada, tapi dari kalender yang dibuka adalah detail event. [00:49:29–00:52:19]
12. **Video (Codex):** Tony suka versi pertama (animasi, UI muncul di atas parent, caption). Masalah: segmen kedua
    "drunk" karena "..." di naskah; "my favorite part is the daily brief" (orang tidak tahu Daily Brief), ganti jadi
    "an app for families that keeps track of all my kids' school stuff"; penutup "not carrying it by myself" → "not
    keeping all these to-dos in my head anymore, it's all in one place, Sprout. It's free, check it out"; momen
    "Sprout" harus menampilkan logo + wordmark; UI "Connect Gmail" kosong diganti scroll isi brief (dengan spouse).
    **Ahmad kirim naskah + daftar scene ke Tony, Tony edit copy-nya.** Tony juga akan rekam raw footage satu topik
    hari ini. [00:52:27–01:07:53]
13. **(Sesudah Ahmad keluar) Mohit: ringkasan email sekarang panjang + bullet, judul mengikuti contoh Tony, to-do
    "saudara" sudah dibuang (detail = attachment + original email), push "tidak ada update" sudah ada.** Tony suka
    bullet-nya. [01:09:00–01:11:27]
14. **Judul to-do semuanya "If your child…, …"**: efek contoh di prompt. Mohit minta Tony kirim screenshot + judul yang
    benar untuk tiap to-do, untuk dijadikan contoh di prompt. Contoh bagus: "Book character dress up day". [01:14:41–01:20:20]
15. **Event belum muncul di app Tony** (build lama). Mohit kirim video besok pagi. [01:11:57–01:26:00]
16. **Layar "Tony added these to-dos" hanya untuk spouse / yang belum menambahkan**, bukan untuk yang sudah
    menambahkan. Mohit perbaiki. Ini sesuai desain 22–23 Okt. [01:16:42–01:17:55]
17. **Portal live (Mohit):** sign-up flow selesai di `roomparent.com/signup`, detail sign-up (slot terisi + nama),
    kalender → volunteer → halaman yang sama, keep me signed in 30 hari, desain URL Links diperbarui. Link lama masih
    `undefined` (dibuat sebelum fix). Tombol "Send to parents" sebenarnya hanya mengaktifkan link (draft → public),
    **belum di-rename**. Tony: sign-up kita sekarang "way better than SignUpGenius". [01:27:30–01:33:01]
18. **Email compose dari portal: buang background warna**, font + format (bold helpful links) tetap. Sesudah itu Tony
    kirim semua email kelas lewat Room Parent. Mohit: besok. [01:33:01–01:36:36]

---

## A · Ahmad

Urutan: A1 → A2 → A3 → A4 → A5 (semua untuk Syed/Mohit besok) → A6 update Tony.

- [x] **A1 Halaman registered: rapikan + HTML + handoff ke Syed.** Disetujui Tony. **Beres (Ahmad, 29 Okt).**
  - Figma: mobile final = [`14737:112529`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14737-112529)
    (dibangun live di meeting, ruang 115px di atas = simulasi address bar). Rename frame (masih "Option B"), audit
    variable/text style (diedit cepat saat meeting), tandai Dev Ready. Frame perantara
    [`14737:112400`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14737-112400) ada typo "You'r
    Registered": hapus atau pindah ke area explore.
  - Desktop [`14691:24949`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14691-24949): samakan format
    dengan mobile (Almost there, Tony. → Next step: Download Sprout → Your class chat is waiting in the app. → QR).
    Kartu kelas kiri sekarang kosong besar, cek proporsinya.
  - Cek **tanpa scroll di 375×667 dengan address bar Safari**: tombol store harus kelihatan (syarat Tony).
  - HTML: `01 - Website/room-parent-portal-redesign/chat.html` (`okTitle` :604, kartu `appCard` :612),
    `event-preview.html:108,183`, spec `spec/24-web-group-chat.md` (state Joined). Referral landing
    [`14486:24265`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14486-24265) langkah 4 dan alur
    request-to-join joinsprout (`home-v2.html`) ikut disamakan.
  - Rilis `./tools/release.sh`, kirim link + ringkasan copy manual ke Syed (handoff.mjs buta copy halaman publik).
- [x] **A2 Subgroup: baris = avatar anggota + jumlah, bukan pesan terakhir.** **Sudah diimplementasi (Ahmad, 2 Nov).** **Dibangun (Claude, 29 Okt), menunggu
  review Ahmad:** [`15.1 - Manage Sub Groups · Member avatars` `14750:31592`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14750-31592),
  clone "Manage Kiker" `14724:31285` (tidak diubah), ditaruh tepat di bawahnya di section "New Chat UI". Di 4 baris
  (joined / requested / 2× can join), teks preview diganti deretan 4 avatar 20px (tumpuk −6, ring 1.5px
  `color/background/default`) + "10 / 14 / 23 / 17 members" (Paragraph/3, `color/text/subtle`). Foto = anggota dari
  15.2 Members. Baris "joined" juga diganti supaya konsisten (Tony: "more of a standard feel when you're looking at a
  group"). Audit: 0 pelanggaran; 2 fill warisan (Header, tombol back) diikat ke variable di clone saja.
  Basis 14.2 `14724:31364` → 15.1.
  - **Section "New Chat UI" `14694:189897` dibersihkan untuk handover (29 Okt, Ahmad minta):** sisa 5 frame satu baris
    = 14.1 Chat `14694:189898` → 14.2 Pick a group `14724:31364` → 15.1 Member avatars `14750:31592` → 15.2 Members
    `14726:112174` → 15.3 Edit your tag `14726:112323`. 7 frame dipindah (bukan dihapus) ke section
    "Archived 29 Oct · New Chat UI" `14758:84256` di halaman 🗑️ Archive: 2 varian 14.1 Chat (typing, tooltip + AD),
    2 search, 15.1 lama (pemilih logo), Manage Kiker lama (preview pesan), frame "78" Sub-Group Info.
  Deretan 3–4 avatar + "24 members", tombol Join / Requested tetap. Kirim node link ke Mohit (backend tinggal rename
  parent-child). Juga: Mohit bilang implementasi sekarang tidak menyorot grup yang terpilih (desain: terpilih penuh,
  lainnya 60% opacity), sebut di handoff. Update memory `sprout-messaging-subgroups-redesign-2026-09`: Tony setuju.
- [x] **A3 Member tag: revisi.** **Sudah diimplementasi (Ahmad, 2 Nov).** **Dibangun (Claude, 29 Okt), menunggu review Ahmad.** Section "New Chat UI" sekarang
  6 frame: 14.1 → 14.2 → 15.1 → **15.2 Chat · First open · Your member tag**
  [`14761:46081`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14761-46081) (baru: clone layar grup
  16.2 `1143:26959` dari halaman App Screenshot, header jadi "Miss Taylor’s Classes · 10 members", sheet muncul saat
  pertama buka: Max’s dad terpilih / Kennedy’s dad / Write your own / No tag, subjudul "How parents in Miss Taylor’s
  Classes will know you. Your other groups keep their own.") → **15.3 Members** `14726:112174` (dulu 15.2) → **15.4
  Members · Edit your tag** `14726:112323` (dulu 15.3, jalur edit belakangan, Kennedy’s dad ditambah). Semua tag jadi
  "Max’s dad / Lily’s dad / Ethan & Ava’s dad / Noah’s dad / Noah’s mom / Mia’s dad". Audit 14.2–15.4: 0 pelanggaran
  (teks bubble chat warisan → Subhead/2, Caption/3, Heading/6; fill mentah diikat). **14.1 Chat masih 32 pelanggaran
  warisan prod** (teks tanpa style, badge tanpa effect style), tidak disentuh.
  Basis lama: 15.2 `14726:112174` + 15.3 `14726:112323`.
  - **Revisi Ahmad (29 Okt): tap subgroup → UI Sub-Group Info (frame Ahmad "78" `14764:114031`) + opsi edit tag.**
    15.3 = [`15.3 - Sub Group · Info · Edit tag` `14765:33068`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14765-33068)
    (clone "78", baris baru "You · Max’s dad" + chip "Edit tag" di atas daftar anggota, tepat sesudah Invite via link),
    15.4 = [`15.4 - Sub Group · Info · Edit your tag` `14765:33342`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14765-33342)
    (sheet edit tag di atas Info). Tag di clone diseragamkan ke format Tony: "Robert’s mom", "Flore’s mom", "Howard’s
    mom", "Hawkins’ dad" (frame asli Ahmad masih "Robert’s Mom" / "Hawkins Dad"). 15.3/15.4 Members lama dipindah ke
    Archive `14758:84256`. Frame "78" asli tetap di section (di bawah baris flow), tidak disentuh. Audit clone: fill/stroke
    solid + 2 teks 10px (→ Caption/3) diikat; sisa 7 **gradient** warisan (ikon Add parents / Invite, badge daun di
    avatar) tidak bisa diikat variable.
  - **Pertanyaan Syed (29 Okt): "Have you changed this view for the member listing?" Ahmad: ya, pakai screen baru.**
    Member list subgroup = daftar anggota di 15.3 Sub-Group Info. Screen Members lama di prod (Club Details 18.4
    `1:14750`, 18.9 `1:14606`, 18.10 `1:15165`, 18.13 `1:15633`, format "Dad of Max") tidak dipakai untuk subgroup.
    Dicatat sebagai **anotasi Dev Mode** di file (tidak ada screen baru): 15.3 frame (Development: pengganti 18.x),
    daftar anggota `14765:33098` (Content: format "Max's dad", baris You + Edit tag → 15.4), tombol ⋮ `14765:33135`
    (Interaction: aksi dari 18.10, Remove Co-Admin / Remove member), 15.1 (avatar + jumlah, tap → 15.3), 15.4 (tag
    per grup). Section sekarang "Add Sub Group" di Exploration Page. Frame "78" sudah tidak ada di file.
  - **15.2 sempat dibangun ulang lalu dibatalkan (29 Okt):** Ahmad: tidak perlu. Frame `14797:223764` dipindah ke Archive
    `14758:84256`, section kembali 14.1 → 14.2 → 15.1 → 15.3 → 15.4.
  - **15.5 Member view (29 Okt, Ahmad: "design member list yang satunya lagi" = versi member biasa):**
    [`15.5 - Sub Group · Info · Member view` `14801:31535`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14801-31535).
    Clone 15.3, bagian khusus admin disembunyikan: kartu join request (Approve/Deny), pensil edit grup, tombol ⋮ di
    baris anggota lain, Delete sub-group. Tetap: Add parents, Invite via link, baris You + Edit tag → 15.4, Leave group.
    Pasangan admin/non-admin ini menggantikan 18.9 (Admin) / 18.4 (Not Admin) di prod. Anotasi Development di frame.
    Audit: sama dengan 15.3 (7 gradient warisan + vector di dalam instance status bar / back arrow).
  - "Dad of Max" → **"Max's dad"** di semua tempat (juga cek prod 18.9 `1:14606`, jangan diubah, cuma catat).
  - 15.3 jadi **bottom sheet saat pertama buka chat grup**: "Your member tag" + pilihan Max's dad / Kennedy's dad
    (dari anak di Sprout) / Write your own / No tag. Tag berlaku untuk grup ini saja.
  - Edit belakangan lewat Members (15.2) tetap ada. Hanya tag milik sendiri.
- [x] **A4 Onboarding "can't find your school" → sekolah sementara.** **Sudah diimplementasi (Ahmad, 2 Nov).** **Dibangun (Claude, 29 Okt), menunggu review
  Ahmad.** Section "Ai Onboarding Flow" `14694:191295`, baris bawah:
  4.16a `14697:31089` ("Can't find your school? **Add it**") → 4.16b `14697:31161` (kartu "Add “Maple Creek”", "We may
  not have it yet. You can add it yourself." / "Pick the address, then your kids’ grades.") →
  [4.16c Add your school · Address suggestions `14771:30958`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14771-30958)
  (satu field "School name", dropdown 2 alamat Google + baris "Continue with “Maple Creek” / No address? Add it with the
  name only"; tap baris = lanjut, tanpa tombol) →
  [4.16d Add your school · Pick grades `14771:31073`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14771-31073)
  (clone 4.18: "Which grades are your kids in?", kartu Maple Creek Elementary dengan logo placeholder, Pre-K…12th,
  K + 2nd dicentang, Continue → Daily Brief).
  **Revisi Ahmad (29 Okt): jangan langsung lanjut saat tap, salah tap harus ketahuan.** Tambah
  [4.16c2 Selected `14776:30945`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14776-30945)
  di antara 4.16c dan 4.16d: tap saran = baris terpilih (latar `color/background/brand/subtle` + Check
  `color/text/brand/default`), field jadi Filled "Maple Creek Elementary", tombol **Continue** muncul. 4.16c (mengetik)
  tetap tanpa tombol. Kartu sekolah di 4.16d sekarang menampilkan **alamat** ("1200 Maple Creek Dr, Austin", bukan
  jarak) + link **Change** (Subhead/3, underline, brand) kembali ke 4.16c. 4.16c/d lama ("Send request" / "We're adding your school") dipindah ke
  Archive `14771:116142`. Audit: fill/stroke diikat, teks ke style lokal (nama sekolah Playfair SemiBold 14 → Heading/5,
  huruf grade Inter SemiBold 12 → Subhead/3, karena tidak ada style SemiBold); sisa effect "GLASS" di Progress Line
  warisan prod, tidak ada effect style-nya. **Untuk handoff Mohit (bukan di frame):** sekolah sementara dibuat di
  backend saat Continue (nama + alamat terpilih, grade Pre-K–12 otomatis, gambar placeholder), tim ganti logo + pangkas
  grade nanti, parent tidak dinotifikasi.
  Basis lama: 4.16c + 4.16d (`14697:31233`, `14697:31305`); 4.16a/b tetap.
  - 4.16c: **satu field** nama sekolah dengan dropdown saran alamat (pola field lokasi event di portal). Tanpa field
    Address terpisah, tanpa "Send request".
  - 4.16d baru: nama sekolah terpilih + "Which grades are your kids in?" + chip Pre-K, K, 1st … 12th, centang
    beberapa. CTA lanjut → Daily Brief. Tanpa "we'll text you".
  - Catat di frame: backend bikin sekolah sementara, placeholder gambar, tim rapikan nanti, parent tidak dinotifikasi.
- [ ] **A5 Portal: detail event dari kalender.** `01 - Website/room-parent-portal-redesign/index.html`, kalender
  (chip volunteer sudah ada di `index.html:4544`). Tap event → detail: gambar, judul, tanggal + jam, deskripsi,
  **Volunteers** (nama per window), **Going** (RSVP). Spec + e2e, rilis, kirim ke Mohit. Mohit sekarang mengarahkan
  chip ke detail sign-up: catat bahwa yang benar detail event.
- [ ] **A6 Update ke Tony ≥15 menit sebelum standup:** link A1 dev ready + rilis, A2–A5 node link.
- [ ] **(Codex) Video:** kirim naskah + scene list ke Tony. Tidak dikerjakan di sini.

## S · Punya Tony / Mohit / Syed (track)

**Syed**
1. A1 mobile web join (besok), lalu sisanya.

**Mohit**
1. Video/screenshot event di app (besok pagi).
2. Layar "added today's to-dos" hanya untuk spouse / yang belum menambahkan.
3. Email compose: buang background warna, format tetap (besok).
4. Rename "Send to parents" di sign-up link (hanya mengaktifkan, tidak mengirim).
5. Prompt judul to-do dari contoh Tony (tunggu Tony).
6. Struktur sekolah sementara + grade Pre-K–12 otomatis (A4); hidden "no school" kalau perlu.
7. Subgroup di bawah sekolah/club + avatar/jumlah anggota (A2); highlight grup terpilih.
8. Member tag per grup (A3).

**Tony**
- Kirim screenshot to-do + judul yang benar ke Mohit.
- Rekam raw footage satu topik.
- Edit copy naskah video Ahmad.
- Sesudah format email beres: semua email kelas lewat Room Parent.

## Catatan

- Transkrip menulis "Ahmed/Emmett/Tom", "Moe/Moet", "Caicar/Keiko" = Kiker, "JettyPT" = ChatGPT (tool karakter
  versi kedua, belum dicek), "cloud" = Claude, "Said/Psy" = Syed, "Roam parent" = Room parent, "Volley" = sistem
  volunteer sekolah, "Dms.mxjoinstar.com" = URL CMS Mohit (tidak jelas).
- [00:03:55] Ahmad ke Mohit: "Tony agreed with option B here… profile", soal "club link". Konteksnya tidak jelas dari
  transkrip (halaman join club di web?). Cek ke Ahmad.
- Status A1–A7 di `MEETING-2026-10-28-tasks.md`: A1 dan A2 disetujui di meeting ini, A3 dan A7 disetujui dengan
  revisi (lihat A4 dan A3 di atas).
