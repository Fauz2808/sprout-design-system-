# Meeting 2026-10-30: badge unread chat, edit to-do, verifikasi Google, video Tony UGC

Hadir: Tony, Mohit, Ahmad (Ahmad masuk ~00:14:30).
Sumber: `~/Downloads/Sprout Product, Verification, and Content Review Transcription.vtt` (00:00–01:20:29).

Lanjutan dari `MEETING-2026-10-29-tasks.md`. Video (01:10:13–01:20:20) tetap dikerjakan di **Codex**, di sini
dicatat feedback + tugasnya saja.

## Prioritas hari ini (Ahmad)

1. **A1 Badge unread di daftar chat: final + dev ready untuk Syed.** Ini satu-satunya desain yang Ahmad janjikan
   untuk Syed hari ini. Tony tanya "Mod, do we have anything else for him today?", Ahmad: "No. Just notification.
   The design there." [01:05:00–01:05:18]
2. **A2 Edit to-do: pastikan desain yang dipegang Mohit lengkap**, Mohit mengerjakan besok. [00:12:13–00:17:05, 01:03]
3. **A5 Update ke Tony ≥15 menit sebelum standup.**
4. Sesudah itu: A3 Sprout Assist versi pertama, A4 video (Codex).

## Yang terjadi

1. **Prompt judul to-do baru (dari contoh Tony) sudah dipakai Mohit**, judul + deskripsi digenerate dari prompt itu.
   Tony: cara dia membuatnya = 6 contoh → minta 3 opsi → pilih → minta AI menulis prompt yang bisa diulang. Event
   juga sudah masuk. [00:01:20–00:03:50]
2. **Bug sync Gmail ~150 email beres** (melebihi batas input token). Sekarang di-chunk lalu digabung; kalau gagal
   muncul pesan "try again", tidak tertahan di satu halaman. Sync berikutnya hanya ambil email baru sejak sync
   terakhir. [00:03:52–00:07:12]
3. **Push notification → summary + to-do diambil dari database**, tidak memanggil API lagi. Spouse bisa lihat email
   asli dari to-do bersama (disimpan di DB). [00:07:12–00:09:03]
4. **Event dan to-do dari email: default untuk kedua orang tua ("Both")**, bukan "only me". Kalau mau pribadi, pilih
   self. Mohit kerjakan. [00:10:43–00:12:01]
5. **Label waktu to-do sudah benar**: "Due tomorrow, 12:15 PM" dalam satu bubble. Tony cek di TestFlight. [00:12:42–00:14:30]
6. **Edit to-do**: desain dari Ahmad sudah ada, Mohit belum mengimplementasi. Tony lihat layarnya bareng
   [00:14:30–00:17:20]:
   - Bisa edit judul + tanggal/jam. Summary dan email asli **tidak** bisa diedit.
   - **"Who's this for"**: Tony "we should definitely add that". Dropdown-nya "almost looks like I can change it".
     Ahmad: bisa diubah langsung di situ. Mohit: tidak ada tombol Save, jadi pilihan di dropdown **langsung
     tersimpan**. Ahmad: "That's alright." Jadi: assignee bisa diganti langsung di layar detail, autosave.
   - Dua waktu di form tambah to-do (tanggal to-do vs deadline): Tony: tetap, "I think that's fine". [00:17:33–00:18:50]
7. **Ide lokasi di to-do (parkir, bukan sekarang)**: field lokasi opsional dengan dropdown alamat saat mengetik
   ("Austex pediatricians"), supaya spouse tidak perlu tanya "which doctor?". Tony: "not a big deal. We have a lot of
   fish to fry." [00:18:50–00:20:30]
8. **Web class chat (Syed) sudah deploy desain baru.** Tag masih statis, gambar belum dari API. [00:22:16–00:22:52]
9. **Badge unread di daftar chat app, didesain live di Figma oleh Ahmad** [00:22:52–00:44:16]:
   - Masalah sekarang: badge terlalu kecil dan tidak proporsional dengan ikon grup bulat ("this circle is so big").
   - Opsi Apple (bubble dengan isi pesan menutupi foto): ditolak, berantakan.
   - Badge angka **lebih besar**, ditarik masuk sampai **kira-kira setengahnya di dalam ikon** (sekarang baru sepertiga).
     Mohit sempat minta sedikit keluar lagi, versi sebelumnya dinilai lebih baik.
   - **Tanpa border putih** (Tony: "I don't like the border").
   - **Satu warna untuk semua ikon**, ada foto atau tidak (Mohit usul abu-abu untuk yang tanpa foto, Tony: "let's just
     stick to one"). Warna: hijau yang lebih terang, dicoba di ikon hijau dan ikon biasa.
   - **Bulat**, bukan persegi panjang.
   - Ide "4 unread" sebagai chat bubble dengan ekor di tengah/kanan ikon (dari ChatGPT Mohit, latar cream): dicoba,
     **ditolak**. "It sounded better in our minds." Masalah tambahan: nama grup 2 baris ("Miss Taylor's group chat")
     tidak menyisakan ruang.
   - Keputusan Tony: "We'll just tell Syed, make the bubbles bigger, use this background color, and then it's just
     more obvious."
10. **Morning brief Tony hari ini hanya cuaca**, to-do tidak jalan. Mohit dapat notifikasi kosong juga, ada
    screenshot. Mohit cek. [00:44:16–00:46:06]
11. **Verifikasi Google (Gmail, restricted scope)** [00:09:06–00:10:23, 00:46:06–01:02:09]:
    - Branding sudah terverifikasi. Data verification (video YouTube, privacy policy, halaman) sudah disubmit Mohit.
    - Developer email masih `moat@meetingpoint.co` (project dibuat di org Meeting Point). Tony coba beri akses IAM ke
      `mohit@joinsprout.co`, gagal karena domain-restricted sharing. Mohit: biarkan dulu, branding lolos dengan
      domain joinsprout. Kalau ditolak, pindah project / submit dari akun Tony.
    - Menurut Claude-nya Tony: 4–8 minggu, tahap 2 = **CASA tier 2** dari lab pihak ketiga (ratusan dolar, budget
      lab, diulang tiap tahun). Tanpa verifikasi: maksimal 100 user + layar peringatan. Sekarang 6 user.
    - Tony: "This is where we do kinda everything." Juga menghambat konten "look how it pulls in my emails".
12. **Rencana Mohit besok**: edit to-do fungsional, tweak kecil hari ini, lalu **admin portal**: jumlah reminder /
    to-do / event per user per hari, DAU/MAU (Firebase sudah terpasang, digabung ke admin). [01:02:44–01:04:46]
13. **Modul Homework (statis, tidak fungsional) dibuang dari app.** Tony: "Let's get rid of it." [01:05:28–01:05:53]
14. **Sprout Assist** [01:05:54–01:10:13]:
    - Ahmad masih eksplorasi. Tony: lanjut, "we wanna see a first version of it, for different core actions".
    - Mohit: Assist harus seperti **Muse**: tap tombol → halaman kosong, ketik atau ucapkan (buat event, club,
      "tell me about my to-dos", "what about my events"), tanpa pindah menu. Usul RAG agent. Tony setuju soal tampilan.
    - Tony ke Ahmad: pahami **cara frontier lab menjalankan agent** (loop vs prompt, Claude Managed Agents, bagaimana
      Muse bekerja, bagaimana agent bisa membeli sesuatu di website). "I don't wanna find out that we're doing it the
      old way." Sifatnya riset pasif, bukan blocker.
15. **Video 16 Tony UGC (versi ke-10) ditonton** [01:10:13–01:20:20]:
    - Tony: "great first version", kritik terbesarnya ke naskahnya sendiri, bukan editing. "You polished a turd pretty
      good."
    - **Logo**: Tony lebih suka logo versi Ahmad yang lebih tebal/bulky. **Logo di dalam app icon terlalu kecil**,
      logo asli di icon kita lebih besar.
    - Naskah berikutnya dari Tony pakai **hook** ("I wish I knew this before I was a parent", "5 things that drive me
      nuts about being a parent"), visual lain selain dia duduk di meja yang sama.
    - Tony mau lihat gaya **Justin / "Moms Hear This" (Video 15)**: orang di layar sepanjang video, elemen pendukung
      muncul di sekitarnya (bubble chat di dekat kepala saat bilang "can you pick up the kids?", bertambah satu per
      satu), bukan pindah ke panel desain layar penuh + voice over. Tony tidak peduli dia terlihat melirik
      teleprompter. "It would be fun to see if we did this type of video for what we just did." Lalu: "maybe we'll
      try that type of version on the next one."
    - Workflow Ahmad (diceritakan ke Tony): cut filler → caption → desain statis → animasi → SFX, tidak sekaligus.

---

## A · Ahmad

Urutan: A1 → A2 → A5 → A3 → A4.

- [x] **A1 Badge unread daftar chat: final + dev ready untuk Syed (hari ini).** **Beres (Ahmad, 30 Okt).**
  - Ambil frame yang dikerjakan live di meeting (node belum tercatat, cari di Figma; kandidat: daftar chat
    `14.1 Chat` `14694:189898` di section "Add Sub Group", Exploration Page).
  - Spec final: lingkaran angka lebih besar, ~50% masuk ke ikon grup, posisi kanan atas, tanpa border putih, satu
    warna hijau terang untuk ikon berfoto dan tidak berfoto. Tunjukkan di beberapa baris sekaligus (ada/tidak ada
    unread, ikon hijau vs foto, nama 2 baris).
  - Ikat warna ke variable lokal (badge = brand green yang lebih terang, cek token yang ada sebelum bikin baru),
    audit text/effect style, tandai Dev Ready, rapikan versi yang ditolak (bubble "4 unread", varian border putih,
    persegi panjang) ke Archive.
  - Kirim node link ke Syed: ukuran badge (px), offset terhadap ikon, warna token, angka maks (99+?).
- [x] **A2 Edit to-do: cek desain sebelum Mohit mulai besok.** **Beres (Ahmad, 30 Okt).**
  - Layar edit: judul + tanggal/jam bisa diedit; summary + email asli read-only.
  - **"Who's this for"** ada dan bisa diganti langsung di layar detail, **autosave tanpa tombol Save** (disepakati
    di meeting). Pastikan state dropdown terbuka ada di desain.
  - Default assignee untuk to-do/event dari email = **Both** (ubah state default di Figma kalau masih "only me").
  - Kirim node link ke Mohit.
- [ ] **A3 Sprout Assist: versi pertama untuk beberapa core action.** **Dibangun (Claude, 30 Okt), menunggu review
  Ahmad.** Section K3 `14837:30930`, dua baris baru di atas (baris 1–3 lama digeser ke bawah, tidak diubah):
  **A · Open Sprout Assist**: A·1 `14865:32812` (tab Assist langsung ke chat ala Muse, tanpa menu "What are we
  creating": sapaan "What can I take off your plate?", kartu "Sprout noticed" dari email Miss Taylor dengan logo Gmail
  + quick reply, 4 tile clay: Remind someone / Plan an event / Start a club / What's on this week) → A·2 `14865:32908`
  (tap mic: kartu listening yang sama dengan 143, satu check, tanpa transkrip). **B · Core actions di chat yang sama**:
  B·1 Reminder `14865:33004` (Me / Dana / Both, Dana terpilih karena disebut) → B·2 Event `14865:33100` (Send invites
  ke 22 keluarga) → B·3 Club `14865:33196` → B·4 My week `14865:33292` (to-do + event per hari, tag "Needs you").
  Tiap aksi = kartu yang bisa dicek/diedit, tidak ada yang ditambah/dikirim sebelum tap. Tanpa anotasi Dev Mode.
  Audit: 0 pelanggaran (shadow kartu listening → Shadow M). `SA / Message` You: bubble dibatasi max 256 px.
  - **Tanpa nav bar + tombol X (Ahmad setuju, 30 Okt).** Assist = layar penuh di atas app, ditutup dengan X kiri atas
    (bukan back arrow: banyak pintu masuk, tidak ada parent; back arrow dipakai untuk layar di dalam Sprout). `SA / Chat
    Header` dapat properti **Show close** (default off, instance lama tidak berubah); A·1–B·4 nav dibuang, chat mengisi.
  - **Animasi buka/tutup, dua versi untuk dibandingkan:** prototipe
    `08 - Generated Screens/AI Assist/assist-open-transition/index.html` (dua HP berdampingan, slow motion 0.25×,
    toggle "Sprout is working" = titik hijau di clover sesudah tutup). **A** = tumbuh dari clover seperti app iPhone
    dibuka, mengecil kembali ke clover. **A+C** = slide up layar penuh, Daily Brief mundur, clover tetap terbang jadi orb.
    Keduanya ~500 ms buka / ~380 ms tutup, spring tanpa goyang, bisa dibalik di tengah jalan. Figma: baris **C** di K3
    (layer asli, bisa diputar di Figma). **Keputusan Ahmad: dua-duanya dipakai, A dan A+C, tidak pilih salah satu.**
  - **Dua section terpisah, desain sama, motion beda (Ahmad, 30 Okt).** Baris C di K3 dihapus, K3 kembali seperti
    semula. **K4 · Motion A** `14892:33651` dan **K5 · Motion A+C** `14892:38913` (di bawah K3, Exploration Page).
    Isi masing-masing: 6 layar terbuka (A·1, A·2, B·1–B·4) + 6 state tertutup (Daily Brief, satu per layar supaya
    Smart Animate menutup ke layar yang benar dan membuka lagi ke tempat terakhir). Tap clover = buka (spring 282/33.6),
    X = tutup (488/44); tile Remind/Event/Club/My week, mic, tombol check, Add reminder, Send invites, Create club,
    Open Daily Brief semua tersambung (22 hotspot per section). Flow: "Sprout Assist · Motion A" dan
    "Sprout Assist · Motion A+C". Batas Smart Animate tetap: jalur orb lurus, konten tanpa stagger, Daily Brief cuma
    meredup; versi lengkap di HTML.
  - **Dibersihkan (Ahmad, 30 Okt):** semua anotasi dihapus di K3, K4, K5 (Dev Mode annotations 19 + 12 + 12, dan
    semua frame catatan/label/judul baris). Kartu **"Sprout needs you"** dibuang dari Daily Brief di 24 frame K4/K5
    ("we don't want something new for now"); background Daily Brief di prototipe HTML diekspor ulang tanpa kartu itu.
    K3 3·4 (layar "Sprout needs you" dari 29 Okt) tidak disentuh.
  - **Orb asli (animasi) dipakai, bukan gambar statis (Ahmad, 30 Okt).** Sumber: `thinking-orb.js` (RareFormLabs
    thinking-orbs, tinta hijau Sprout). Prototipe HTML: orb canvas hidup di flyer, tetap jadi orb header selama Sprout
    terbuka. Figma K4/K5: 68 orb (header, flyer, avatar pesan, orb listening) diganti GIF yang dirender dari orb itu
    sendiri (`tools/orb-gif.mjs`, loop mulus: working 2,27 s, listening 4,83 s, latar cream). GIF berputar di Present;
    renderer screenshot MCP tidak menampilkan GIF; **Ahmad cek di Figma: orb beranimasi (30 Okt).**
  - **K3 disamakan (Ahmad, 30 Okt):** 13 layar Sprout lama (1·1–1·6, 2·1–2·4, 3·1–3·3) sekarang tombol X di header,
    tanpa nav bar, chat mengisi ruang. 2·4 Maya's profile tetap back arrow (layar di dalam Sprout). 3·4 Daily Brief
    tetap pakai nav (bukan layar Sprout). 44 orb di K3 juga diganti GIF orb asli.
  - **Orb header K4/K5 masih diam di Present (Ahmad, 30 Okt).** Penyebab yang paling mungkin: orb yang terlihat adalah
    layer flyer yang diubah ukurannya oleh Smart Animate (24 → 40), dan GIF di layer itu membeku. Diubah: orb header
    (cuma pindah posisi, tidak berubah ukuran) yang terlihat di semua frame, orb flyer disembunyikan saat diam.
    **Ahmad cek: orb header sekarang beranimasi (30 Okt).**
  - **Orb masih diam di Present (Ahmad, 30 Okt, kedua kali) → GIF ditinggalkan.** Sekarang komponen interaktif
    **SA / Live Orb · Working** `14930:1654` (30 frame, 76 ms, loop 2,27 s) dan **SA / Live Orb · Listening**
    `14930:1751` (48 frame, 101 ms, loop 4,85 s) di halaman Components: tiap varian = frame PNG transparan dari
    `thinking-orb.js` (`tools/orb-frames.mjs`), After delay → Change to varian berikutnya. Dipasang di `SA / Chat
    Header` dan `SA / Message` (jadi semua instance ikut) + 14 orb langsung per section di K4/K5. Tidak ada lagi
    DB / Thinking Orb di K4/K5. **K3 sudah tidak ada di file** (bukan dihapus Claude). **Ahmad cek di Present: Live Orb beranimasi (30 Okt).**
  - **Daily Brief diganti ke desain terbaru (Ahmad, 30 Okt):** sumber `14282:23224` "7·2 Happening today · busy
    day" (To-Do List dari Gmail, Your Invitations, Happening today). Di 24 frame K4/K5 layer "Daily Brief" = clone
    yang dipotong ke 393×852 (nav + home indicator menempel di bawah lewat constraint). Posisi clover tetap
    (185, 763), jadi hotspot dan flyer tidak berubah. Background Daily Brief di prototipe HTML diekspor ulang.
- [ ] **A4 (Codex) Video:**
  - Video 16: logo pakai versi bulky Ahmad; perbesar logo di dalam app icon sesuai icon asli.
  - Coba versi gaya Video 15 untuk naskah Video 16: Tony di layar terus, bubble chat muncul di dekat kepala.
    Tony bilang "fun to see", bukan wajib hari ini; minimal siapkan untuk naskah berikutnya.
  - Tunggu naskah Tony berikutnya (dengan hook).
- [x] **A5 Update ke Tony ≥15 menit sebelum standup** **Beres (Ahmad, 30 Okt).**: link A1 dev ready + node A2, status A3.
- [ ] **Bawaan 29 Okt**: A2–A6 di `MEETING-2026-10-29-tasks.md` belum dicentang (subgroup avatar, member tag,
  sekolah sementara, detail event kalender portal). Tidak dibahas di meeting ini; centang yang sudah beres.

## S · Punya Tony / Mohit / Syed (track)

**Syed**
1. Badge unread daftar chat: lebih besar, warna baru (desain A1).
2. Web class chat: tag fungsional, gambar dari API.

**Mohit**
1. Edit to-do fungsional (besok), termasuk "Who's this for" autosave.
2. Event + to-do dari email default "Both".
3. Buang modul Homework.
4. Cek kenapa morning brief hari ini tanpa to-do (Tony + Mohit).
5. Admin portal: reminder/to-do/event per user per hari, DAU/MAU dari Firebase.
6. Verifikasi Google: pantau review; kalau ditolak, pindah dari org Meeting Point / submit dari akun Tony. Siapkan
   CASA tier 2 (vulnerability scan dasar sekarang).

**Tony**
- Kirim teks jawaban AI soal verifikasi Google ke Mohit.
- Naskah video berikutnya dengan hook.
- Ide lokasi di to-do: parkir.

## Catatan

- Transkrip menulis "Ahmed/Emmett/Amit/Mod/MSR" = Ahmad, "Moe/Moet/mode/moat" = Mohit, "Saeed/site" = Syed,
  "Jag GPT" = ChatGPT, "cloud" = Claude, "Austex" = nama klinik contoh, "Instinct" = agent belanja (tidak jelas
  produknya), "Cloud poker setup" = latar video Tony (kursi merah, dinding abu-abu).
- Node Figma badge (A1) tidak bisa diketahui dari transkrip.
- "v10" yang disebut Ahmad = versi ke-10 edit Video 16 Tony UGC; referensi gaya = Video 15 "Moms Hear This".
