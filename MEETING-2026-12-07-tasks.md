# Tugas Sprout | Senin, 7 Desember 2026

Dari rapat Jumat 4 Desember (waktu US) dengan Tony, Mohit dan Syed. Sebagian besar rapat membahas sertifikasi keamanan Google dan update build TestFlight. Hanya satu tugas desain yang diberikan langsung ke Ahmad. Satu tugas lain bergantung pada hasil cek cuaca Mohit hari Senin. Waktu bertanda “Rapat” mengacu ke VTT.

## Pekerjaan desain Ahmad

- [x] **Tampilkan sitter yang tersimpan di Sprout saat membagikan sitter.** Syed meminta rekomendasi babysitter di chat. Tony menekan Share a sitter, tapi build TestFlight hanya membuka daftar Contacts. Padahal Tony sudah menyimpan empat babysitter di akun Sprout-nya. Ia ingin melihat keempatnya di sheet itu dan cukup mengetuk sitter yang mau dikirim ke Syed. Tony bilang akan meminta Ahmad mengerjakan desainnya. Mohit menunggu desain itu sebelum mengubah build. Rapat 10:13–11:13.
  - **Yang berubah dari 25 Nov.** Prototipe [`shareSheet()` di sitter-v3.js](<08 - Generated Screens/AI Assist/task-first-assist/app/sitter-v3.js:1561>) membuka “Choose from contacts” terlebih dahulu. “Your sitters” ada di bawah, tidak dipilih, dan hanya muncul di route review `/sitter-v3-share-saved/`. Keputusan itu mengikuti Tony 25 Nov: “no one's gonna have them”. Tony sekarang punya sitter tersimpan dan tidak bisa memilihnya di build. Jadi, jika orang tua punya sitter tersimpan, “Your sitters” perlu tampil di atas sebagai baris yang bisa langsung diketuk. Contacts tetap tersedia di bawahnya untuk menambah orang lain.
  - **Kasus yang perlu dicek.** Tidak ada sitter tersimpan: pakai tampilan Contacts seperti sekarang. Empat sitter atau lebih: semuanya terlihat tanpa scroll panjang. Satu sitter tersimpan dan sudah ada di Contacts: jangan tampil dua kali. Akses Contacts terbatas atau mati: sitter tersimpan tetap bisa dikirim. Tetap ikuti aturan yang sudah ada: nomor hanya terlihat oleh penanya dan tidak diposting di chat kelas.
  - **Hasil.** Sheet sekarang dibuka dengan “Your sitters”. Priya punya empat sitter tersimpan, yaitu Taylor, Jamie, Casey dan Lena. Satu ketukan memilih sitter dan membuka catatan opsional. Di bawahnya ada baris putih “Choose from contacts” untuk orang yang belum tersimpan. Casey tersimpan sekaligus ada di Contacts, jadi picker menampilkannya sebagai “In your sitters” dan nonaktif. Jika Contacts dimatikan, sitter tersimpan tetap bisa dikirim. Jika belum ada sitter tersimpan, sheet tetap dimulai dari Contacts. Semua kasus ini sudah dicek di browser lokal tanpa error di console. [Frame Figma BS·18b](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=16916-2) · [Render](<08 - Generated Screens/AI Assist/task-first-assist/verification/2026-12-07-share-saved-sitters-first.png>) · [Handoff Mohit](<08 - Generated Screens/AI Assist/task-first-assist/HANDOFF-MOHIT-2026-12-07.md>) · Prototipe lokal: `/sitter-class-chat/` dan `/sitter-v3-share-none/`
  - [x] Sudah di-deploy ke Vercel dan dicek ulang di tautan publik. [Share a sitter di Vercel](https://sprout-assist-tasks.vercel.app/sitter-class-chat/) · [Tanpa sitter tersimpan](https://sprout-assist-tasks.vercel.app/sitter-v3-share-none/)
  - [ ] Konfirmasi pengiriman handoff ke Mohit. Kirim tautan Vercel, frame Figma BS·18b, dan [catatan handoff](<08 - Generated Screens/AI Assist/task-first-assist/HANDOFF-MOHIT-2026-12-07.md>).

- [ ] **Siapkan pengganti cuaca jika Mohit menemukan masalah.** Mohit akan mengecek data cuaca hari Senin. Ia menduga ada yang berubah setelah update desain, karena sebelumnya data cuaca tampil benar. Tony tidak yakin cuaca sering dipakai. Kalau datanya tidak andal, ia lebih memilih CTA Invite parents di posisi itu. Rapat 08:04–09:12.
  - Cuaca sekarang tampil sebagai pill di samping sapaan ([`renderDay()` di app.js:839](<08 - Generated Screens/AI Assist/task-first-assist/app/app.js:839>)). Kartu Invite parents dari 3 Des ada di bagian paling bawah brief ([index.html:65](<08 - Generated Screens/AI Assist/task-first-assist/app/index.html:65>)). Yang perlu disiapkan adalah versi ringkas yang muat di baris sapaan, bukan kartu penuh.
  - Kerjakan setelah Mohit melapor. Jika cuaca benar, tugas ini batal.

- [ ] **Terima masukan TestFlight dari Tony.** Selama akhir pekan, Tony menguji notifikasi dan Live Activities Babysitter. Ia menyukai semua perbaikan desain di build dan label “Sprout Assist” di bawah ikon. Ia akan mengirim masukan dan sync desain dengan Ahmad. Rapat 07:05–07:35 dan 09:41–10:13.

### Sisa dari 4 Desember

- [ ] Konfirmasi pengiriman [tautan Carpool dan Babysitter](https://sprout-carpool-babysitter-handoff.meetingpoint-8674.chatgpt.site/) ke Syed.
- [ ] Konfirmasi pengiriman [ZIP App Store V43](<../Downloads/Sprout App Store - iPhone Screenshots V43.zip>) ke Mohit.

## Tindak lanjut tim

- **Mohit | Sertifikasi CASA untuk verifikasi Google.** Ini menjadi syarat Gmail di Daily Brief. Asesmen dibayar sekali per aplikasi. Mohit tidak mau paket tahunan karena Sprout hanya punya satu aplikasi. Hasil riset Tony: TAC Security adalah lab CASA pilihan Google dengan tarif tier 2 yang sudah didiskon. Basic termasuk dua kali revalidasi, sedangkan Premium tidak terbatas. Keduanya butuh dua sampai tiga minggu sampai Letter of Validation keluar. Tony menyarankan Premium karena scan pertama hampir pasti menemukan sesuatu yang harus diperbaiki. VTT menulis harga $6.75 dan $8.55, kemungkinan maksudnya $675 dan $855. Belum dicek. Target Tony: selesai sebelum 1 Januari. Rapat 02:04–06:07.
- **Mohit | Review keamanan dengan AI.** Review pertama memakai Opus 5.5 dan menemukan dua masalah pada cara token disimpan. Mohit akan menjalankan review yang sama dengan Fable, lalu menargetkan semuanya selesai Senin. VTT menulisnya “open five point five” dan “table”. Rapat 06:07–07:05.
- **Mohit | Live Activities.** Notifikasi dan Live Activity Babysitter sudah berjalan. Alur Carpool selesai, sedangkan notifikasi dan Live Activity Carpool sedang dikerjakan. Playdate menyusul setelahnya. Rapat 07:48–08:04.
- **Syed.** Tidak ada blocker. Perbaikan desain yang ia kerjakan bersama Ahmad sudah masuk TestFlight. Rapat 09:32–09:41.
- **Tony.** Akan memilih lab CASA dan membayar tagihan vendor hari itu. Rapat 14:14–14:28.

[Sumber transkrip rapat](<../Downloads/Security Review and Sprout App Updates Transcription.vtt>)
