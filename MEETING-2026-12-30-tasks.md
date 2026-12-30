# Meeting 2026-12-30 | Neighborhood dari ZIP, admin, ikon, summer camp

Standup Tony, Mohit, Ahmad, Syed (21:17, [transkrip](MEETING-2026-12-30-transcript.vtt)). Transkrip tidak memuat tanggal. File diterima 30 Des 13:44 WIB. Mohit menyebut diskusinya dengan Ahmad "today", jadi rapat ini kemungkinan 29 Des malam WIB, dan "besok" dari Mohit berarti 30 Des.

**Inti.** Build Mohit mencari klub (jujitsu, gymnastics), padahal neighborhood adalah nama tempat orang tinggal. Tony memutuskan: satu neighborhood per orang tua, hapus "Add it", simpan hasil pencarian per ZIP, dan admin bisa memasukkan user ke neighborhood. Berikutnya untuk Ahmad: summer camp versi 1, karena pendaftaran dibuka sekitar akhir Januari.

## Keputusan

| # | Keputusan | Waktu | Dampak |
|---|---|---|---|
| K1 | Neighborhood = tempat tinggal (Circle C Ranch, Meridian, Avana), bukan klub | 02:49–05:58 | Mohit memperbaiki build |
| K2 | Satu neighborhood per orang tua untuk sekarang | 13:20–13:57 | Menutup M2 dari 29 Des. NB·17, 18, 19 tidak dipakai |
| K3 | Hapus "Add it" untuk neighborhood, andalkan pencarian | 10:31–10:49 | Lihat A1. "Add it" untuk sekolah tidak dibahas, jadi tetap |
| K4 | Hasil pencarian satu ZIP disimpan. Orang berikutnya dengan ZIP sama membaca dari database Sprout | 11:39–12:25 | Mohit |
| K5 | Tony bisa menambah neighborhood di admin, dan memasukkan user ke neighborhood lewat User management | 05:58–06:55, 15:31–15:42 | A2 dan Mohit |
| K6 | Tiap neighborhood punya chat dan directory, di samping sekolah dan olahraga | 14:44–15:11 | Sudah digambar (NB·05 sampai 08) |
| K7 | Urutan kerja tim: TAC, neighborhood, lalu agent + CAPTCHA untuk summer camp versi 1 | 19:48–20:41 | Summer camp aktif lagi (diparkir sejak 17 Nov) |

## Tugas Ahmad, urut prioritas

- [x] **A1. Hapus "Add it" untuk neighborhood dan lengkapi keadaan yang belum ada.** Paling mendesak, Mohit sedang membangun ini. (10:31–10:49, 11:07–11:35)
  - Hapus baris "Can't find your neighborhood? Add it" di tiga layar yang dipakai: ONB·11 `17327:100796`, NB·11 `17318:140187`, NB·11b `17868:149056`.
    - [x] NB·11 dan NB·11b: baris dihapus 30 Des. Catatan section `17303:60265` diperbarui, NB·17 sampai 19 ditandai "Not used".
    - [x] ONB·11: "Add it" sudah menjadi "Skip for now" (dicek 30 Des).
  - [x] Dipindah ke Archive `17922:70714`: ONB·10b `17327:101147`, ONB·10c `17327:101191`, NB·03 `17318:61098`, NB·03b `17318:61190`. NB·17 sampai 19, NB·21 dan NB·23 juga. NB·00, 01, 02 dan 04 juga dipindah (30 Des), karena tim membaca baris lama itu sebagai flow baru: anak sebelum neighborhood, dan "Add it" masih ada.
  - [x] Admin: hapus NB·21 "To check" dan NB·23 "baru dari orang tua", di Figma (section `17880:70578`) dan di `01 - Website/admin-dashboard-redesign/neighborhoods.js`. NB·26 "Review sync" perlu ditinjau, karena ZIP sekarang tersimpan otomatis. Masih ada, ditandai "mungkin tidak perlu", tanya Mohit.
  - [x] Desain keadaan baru (30 Des, menunggu review Ahmad):
    - **Loading.** Mohit menyebut 10 sampai 15 detik, bisa 30 detik, untuk ZIP yang pertama kali dicari. Layar: ONB·11b `17923:70059`, NB·11c `17924:70139`.
    - **Neighborhood tidak ada di daftar, atau hasilnya kosong.** Tanpa "Add it", orang tua buntu di ONB·11. Usulan: "Skip for now", lalu Tony memasukkannya dari admin (K5). NB·16 sudah menampung profil tanpa neighborhood. Layar: ONB·11d `17923:70260`, NB·11d `17924:70235`. "Skip for now" belum disetujui Tony.
    - **0 families.** Semua ZIP baru mulai dari nol (12:35). Jumlah diganti "New on Sprout" kalau nol. Layar: ONB·11c `17923:70166`.
    - **Jarak "0.3 miles away".** Hanya bisa tampil kalau Mohit punya koordinat. Kalau tidak, hapus. Tetap ada di ONB·11, menunggu jawaban Mohit.
  - Selesai bila: tidak ada jalan ke "Add it" neighborhood, dan keempat keadaan di atas punya layar.
- [x] **A2. Desain "tambah user ke neighborhood" di admin.** (06:37–06:55, 15:31–15:42)
  - Menu Users di prototype admin baru punya View dan Ban, belum ada Edit. Tambahkan satu field Neighborhood di drawer user, memakai parts yang ada.
  - Usulan: pilih banyak user sekaligus lalu "Add to neighborhood", karena Tony bilang akan melakukannya untuk hampir semua orang.
  - Selesai bila: user bisa dipasang, diganti, dan dikosongkan, dan neighborhood menampilkan jumlah barunya.
  - Hasil (30 Des, menunggu review Ahmad): Figma `17946:70156`, NB·27 sampai 36, dan prototype admin `#users`. Tanya Tony: apakah orang tua dapat push saat ditambahkan admin, dan apakah pasangannya ikut pindah?
- [x] **A3. Pilihan ikon neighborhood lain.** Tony: "Can you try some more of these for me". Yang sekarang boleh dipakai dulu. (13:57–14:51)
  - Yang sekarang: `Avatar / Neighborhood` `17862:149176`. Satu alternatif sudah ada: `Events/discovery/art/neighborhood-alt-one-home.png`.
  - Buat 4 sampai 6 pilihan gaya clay, lalu tampilkan di ukuran sebenarnya: baris chat, badge directory, dan header chat. Tetap satu ikon untuk semua neighborhood.
  - Hasil (30 Des, menunggu pilihan Tony): Figma `17957:70056`, 7 pilihan termasuk yang sekarang, di ukuran asli. Saran: nomor 2, rumah di sekitar pohon. Aplikasi tetap memakai nomor 1.
  - Kalau Tony sudah memilih: ganti gambar di `Avatar / Neighborhood` `17862:149176`, lalu ganti juga `neighborhood.webp` di prototype admin dan Discovery.
- [x] **A4. Flow summer camp versi 1.** (18:31–20:41)
  - **Tambahan 30 Des (Ahmad): form akun camp di chat.** Buat akun atau login (email atau user ID + password), seperti Secure Form di Grok Bot. "I'm not a robot" cuma muncul kalau situs camp memintanya. User ID dan password tersimpan di Sprout AI → Accounts and cards, password disembunyikan, dibuka pakai Face ID. Sports memakai form yang sama. Empat layar baru di `/camps-review/`. Sudah live 30 Des 19:15.
  - Pertanyaan baru untuk Mohit: password disimpan di mana dan dienkripsi bagaimana, dan apakah pasangan boleh melihat atau memakainya.
  - Jangan mulai dari nol. Flow sudah live di https://sprout-assist-tasks.vercel.app/summer-camps/ dengan urutan Tony 19 Nov: minggu, anak, camp, formulir, akun, bayar, sisa minggu.
  - Yang belum ada di flow itu:
    1. ~~Pendaftaran belum dibuka: ingatkan, atau siapkan formulir lebih dulu.~~ Dihapus 30 Des (Ahmad): fitur camp belum live, jadi versi 1 mulai saat pendaftaran sudah buka. Kode lama ada di `a97fe8e`.
    2. Agent tertahan CAPTCHA: orang tua menyelesaikannya di browser dalam app, lalu Sprout lanjut.
    3. Pendaftaran gagal atau camp penuh saat dikirim.
  - Bisa dimulai sekarang: keadaan 2 dan 3. Menunggu Tony: data yang diminta tiap camp.
  - Hasil (30 Des, sudah live atas permintaan Ahmad): https://sprout-assist-tasks.vercel.app/camps-review/, 6 ponsel, masing-masing terbuka di keadaannya. Empat rute: `summer-camps-robot-check`, `-full`, `-one-spot`, `-site-error`. Aturannya ada di README `task-first-assist`, bagian 30 Des.
  - Tambahan di luar daftar itu: satu tempat untuk dua anak, dan daftar tunggu.
  - Perlu keputusan Tony: apakah pembayaran di flow utama juga ditagih setelah camp mengonfirmasi, bukan saat disetujui.
  - Perlu jawaban Mohit: apakah halaman camp milik agent bisa dibuka di HP orang tua, supaya mereka mengetuk "I'm not a robot" di sesi yang sama.

**Belum jelas.** Di 14:23 Tony menunjuk satu layar dan bertanya apakah masih dipakai. Jawaban Ahmad: "for a subgroup". Dugaan: NB·06 `17303:139120`. Ahmad yang tahu layar mana.

## Tugas orang lain

| Pemilik | Tugas | Waktu |
|---|---|---|
| Mohit | Ganti pencarian klub menjadi neighborhood per ZIP, simpan hasilnya, tambah user ke neighborhood dari admin. Janji: besok | 15:15–15:49 |
| Mohit | Neighborhood di profil sendiri, profil publik, dan edit | 13:02–13:20 |
| Mohit | TAC: 7 poin yang ditolak sudah diperbaiki dan dikirim ulang, masih direview. Kirim pesan ke support TAC untuk tanya status | 15:49–17:10 |
| Mohit | Agent CAPTCHA dengan Muse SDK: berhasil satu atau dua kali, belum konsisten | 17:54–18:20 |
| Syed | Profil babysitter di web dan chat di app disamakan dengan Figma. Video sudah dikirim | 17:25–17:43 |
| Tony | Menonton video Mohit dan Syed | 17:43, 20:20–21:09 |
| Tony | Mencari tanggal pendaftaran camp dan data yang diminta | 18:45–19:17 |

## Risiko yang perlu diputuskan

1. **Sumber nama neighborhood.** Dicek 30 Des. K4 bentrok dengan aturan Google kalau sumbernya Places atau Gemini dengan Google Search/Maps: hasilnya tidak boleh dijadikan database ([Gemini terms](https://ai.google.dev/gemini-api/terms), [Maps terms](https://cloud.google.com/maps-platform/terms/maps-service-terms)). Contoh yang Tony tunjukkan di rapat adalah bertanya ke AI (04:18). Untuk Gemini tanpa grounding, halaman itu tidak menyebut larangan menyimpan, tapi namanya bisa salah. Jadi Tony tetap perlu bisa mengedit dan merge di admin. Ini bacaan syarat, bukan nasihat hukum.
2. **CAPTCHA.** Melewatinya otomatis bisa melanggar aturan situs camp, dan akun orang tua bisa diblokir di minggu pendaftaran. Usulan: versi 1 menyerahkan CAPTCHA ke orang tua (A4 nomor 2).

## Tidak dibahas, masih terbuka dari 29 Des

- Pilihan arah Discovery (A, B, C): https://sprout-discovery.vercel.app
- Siapa yang boleh melihat neighborhood di profil (M5)
- Business owner dan nomor babysitter di Discovery (T5)

## Draf untuk Mohit

Menggantikan draf 29 Des.

> Quick summary for the neighborhood build after the call:
>
> 1. Neighborhoods only, no clubs. A ZIP returns places people live, like Circle C Ranch, Meridian and Avana.
> 2. One neighborhood per parent. Ignore NB·17, 18 and 19 in Figma.
> 3. No "Add it" for neighborhoods. I'm removing it from the designs. It stays for schools.
> 4. Save the results for each ZIP, so the next parent doesn't wait.
> 5. Tony needs to put a user in a neighborhood from User management. I'll send that design.
>
> One thing on the source: Google's terms don't allow building a database from Places results, or from Gemini when it uses Google Search or Maps. Tony's example in the call was a plain AI question. Gemini's terms don't list a storage limit for that, but names can be wrong, so Tony should be able to edit them in admin.
>
> Two questions:
> 1. Which source are you using now?
> 2. Do you get coordinates for each neighborhood? If not, I'll remove "0.3 miles away".

## Draf untuk Tony

Menggantikan draf 29 Des. Bagian Discovery dihapus kalau sudah dikirim.

> From the call: one neighborhood per parent, no "Add it", and you can put people in a neighborhood from admin. I'm updating the designs, and I'll send more icon options.
>
> For summer camps, we already have a first flow: https://sprout-assist-tasks.vercel.app/summer-camps/
> I'll add what happens when sign-ups aren't open yet, and when a site asks for a CAPTCHA.
>
> Three questions:
> 1. If a parent's neighborhood isn't on the list, can they skip it, and you add them later from admin?
> 2. If a camp site shows a CAPTCHA, can the parent tap it themselves in version 1? Getting past it automatically could get their account blocked.
> 3. Who can see a parent's neighborhood on their profile? It hints at where their kids live.
>
> And when you have a minute, which Discovery direction feels right? https://sprout-discovery.vercel.app
