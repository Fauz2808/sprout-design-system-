# 29 Des 2026 | Feedback Tony (neighborhood, Discovery) dan call Ahmad + Mohit

Dua sumber: pesan Tony ke Ahmad dengan screenshot tab Events, dan call singkat Ahmad + Mohit (2:33, [transkrip](MEETING-2026-12-29-mohit-transcript.vtt)). Transkrip tidak memuat tanggal; dicatat pada hari Ahmad mengirimnya.

## Call Ahmad + Mohit: neighborhood di profil

**Inti.** Mohit butuh desain neighborhood di profil (profil sendiri, profil publik, edit). Belum pasti satu atau beberapa neighborhood per orang tua, ditanyakan ke Tony. Daftar neighborhood akan disimpan di Sprout dan dikelola dari admin, dan Mohit mengerjakan admin itu dulu.

| Topik | Isi | Waktu |
|---|---|---|
| Profil | Neighborhood tampil di profil sendiri dan profil publik, dan bisa diedit | 00:02–00:19 |
| Satu atau beberapa | Ahmad: sekarang masih satu. Mohit: orang tua bisa ikut beberapa grup. Tanya Tony. Kalau satu tampil satu, kalau beberapa tampil semua | 00:19–01:05 |
| Sumber daftar | Mohit: kalau langsung dari Google, bagaimana cara mengeditnya? Menyimpan semua datanya tidak masuk akal | 01:12–01:39 |
| Admin | Mohit membuat panel admin untuk sync neighborhood ke database Sprout, dan bisa menambah manual. Admin dikerjakan dulu | 01:56–02:19 |

### Tugas

- [x] **M1. Ahmad: desain profil.** Selesai di Figma 29 Des, belum direview Ahmad. Section Neighborhood [`17303:60265`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17303-60265), semuanya clone layar Prod:
  - NB·13 `17867:148070` profil sendiri, NB·14 `17867:148299` yang dilihat orang tua lain, NB·15 `17867:148538` edit, NB·16 `17867:148716` belum punya neighborhood, NB·11b `17868:149056` menambah dari profil.
  - Menunggu jawaban Tony: NB·17 `17867:148894` dan NB·18 `17867:149134`, versi beberapa neighborhood.
  - [x] NB·19 `17879:70452` profil publik dengan beberapa neighborhood. Neighborhood yang tidak kita ikuti tampil, tapi tidak bisa dibuka.
  - Di Edit, kolom ZIP diganti neighborhood, karena Tony sudah memindahkan ZIP dari profil (18 Des) dan ZIP diganti di Change neighborhood.
- [x] **M2. Ahmad: tanya Tony, satu atau beberapa neighborhood per orang tua.** **Terjawab di rapat berikutnya: satu** ([catatan 30 Des](MEETING-2026-12-30-tasks.md)). NB·17, 18, 19 tidak dipakai. Mohit condong ke beberapa (00:30). Usulan Claude: satu dulu. Dua rumah adalah kasus kecil, dan desain untuk beberapa sudah siap.
- [x] **M3a. Ahmad: desain panel admin.** Selesai 29 Des, belum direview Ahmad. Figma section [`17880:70578`](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17880-70578): NB·20 daftar, NB·21 To check, NB·22 edit, NB·23 baru dari orang tua, NB·24 merge, NB·25 tambah manual, NB·26 review sync. Versi klik: menu Neighborhoods di `01 - Website/admin-dashboard-redesign/index.html` (24 cek lulus).
  - **30 Des: Tony menghapus "Add it", jadi To check (NB·21) dan NB·23 tidak dipakai lagi.**
  - Aturan yang diusulkan: tambahan dari orang tua langsung terbuka lalu masuk To check. Sync hanya menambah, tidak mengganti nama atau menghapus. Neighborhood yang ada keluarganya hanya bisa di-merge, tidak bisa dihapus.
- [ ] **M3b. Mohit: bangun panel admin.** Belum diputuskan: pesan lama di grup yang ditutup saat merge, dan siapa di tim yang mengecek To check.
- [ ] **M4. Mohit: pilih sumber daftar sebelum membuat sync.** Dicek di dokumen Google 29 Des:
  - Nama dan alamat dari Google Places tidak boleh disimpan di database sendiri. Yang boleh disimpan terus hanya place ID, dan lat/lng maksimal 30 hari ([policies](https://developers.google.com/maps/documentation/places/web-service/policies), [service terms](https://cloud.google.com/maps-platform/terms/maps-service-terms)).
  - "neighborhood" tidak bisa dipakai sebagai filter pencarian, hanya di Autocomplete ([place types](https://developers.google.com/maps/documentation/places/web-service/place-types)). Jadi "semua neighborhood untuk ZIP 78739" tidak bisa ditarik langsung.
  - Usulan: Sprout punya daftar sendiri di admin, mulai dari Austin, diisi manual atau dari data terbuka, ditambah yang diketik orang tua lewat "Add it". Lisensi data terbuka perlu dicek.
  - Aturan yang sama berlaku untuk pencarian bisnis di Discovery.
- [ ] **M5. Ahmad: tanya Tony siapa yang boleh melihat neighborhood di profil.** Ini menunjukkan kira-kira di mana anak tinggal. Desain hanya menampilkan nama, tanpa ZIP atau alamat.

## Feedback Tony

- [x] **T1. Satu ikon untuk semua neighborhood.** Komponen `Avatar / Neighborhood` `17862:149176`, dipakai di directory, chat, info dan leave (NB·05 sampai NB·12). Menutup pertanyaan ikon sejak 18 Des.
- [x] **T2. Daftar neighborhood tanpa ikon.** ONB·11 `17327:100796`, NB·01, NB·02, NB·11.
- [ ] **T3. Tab Events menjadi Discovery.** Figma selesai: navbar master `16121:176380` dan 79 layar dengan label lepas. Belum: prototype Assist yang live, website, dan app. Dikerjakan setelah arah T4 dipilih.
- [ ] **T4. Discovery: events, babysitter, tutor, tukang ledeng, tukang atap, listrik, rumput, renovasi, dengan komentar tetangga.** Prototype tiga arah siap. Keputusan Ahmad 29 Des: tunjukkan ketiganya ke Tony. **Link review: https://sprout-discovery.vercel.app**, Ahmad yang kirim. Update link: `deploy-review.sh` di [folder discovery](<08 - Generated Screens/Events/discovery/>).
  - A: dua tab, Events dan Services. B: delapan kotak kategori (usulan Claude, tidak ditulis di halaman review). C: feed tetangga.
  - 22 layar tanpa error, 17 jalur klik lulus, juga di link live. Belum di-commit.
  - Setelah dipilih: layar Figma, ganti nama di prototype live dan website, handoff.
- [ ] **T5. Tanya Tony soal Discovery:** boleh pemilik bisnis menambah dirinya sendiri? Tampilkan neighborhood lain juga? Nomor babysitter tetap privat lewat "Ask for an intro"?

## Draf untuk Tony

**Digantikan draf di [catatan 30 Des](MEETING-2026-12-30-tasks.md).**

> Here are three ways Discovery could work: https://sprout-discovery.vercel.app
>
> A keeps Events as it is and adds a Services tab. B opens on tiles: events, babysitters, plumbers and so on. C is a feed of what neighbors recommend. In all three, parents can add a business they've used, comment, and ask their neighborhood. Which one feels right?
>
> The neighborhoods now share one icon, and the onboarding list has no icons.
>
> Four quick questions:
> 1. Can business owners add themselves, or only parents who've used them?
> 2. For babysitters I kept the phone number private. Parents ask the neighbor for an intro. OK?
> 3. Can a parent join one neighborhood or several? Mohit expects several. I'd start with one.
> 4. Who can see a parent's neighborhood on their profile? It hints at where their kids live.

## Draf untuk Mohit

**Digantikan draf di [catatan 30 Des](MEETING-2026-12-30-tasks.md). "Add it" sudah dihapus Tony.**

> The neighborhood designs are in Figma.
>
> Profiles (yours, what other parents see, edit): https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17303-60265
> Admin panel (list, edit, merge, add, sync): https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17880-70578
>
> I drew both one and several neighborhoods, and I'm asking Tony which.
>
> Before you build the sync: Google doesn't allow saving neighborhood names in our database, only place IDs, and you can't search by "neighborhood" for a ZIP. So the list needs another source. We could start with Austin by hand, plus what parents add.
>
> Two questions:
> 1. Which source could we sync from?
> 2. When two neighborhoods are merged, can the old chat messages move too, or does that chat just close?
