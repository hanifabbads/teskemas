# TesKemas — Product Requirements Document (PRD)

**Produk:** TesKemas · *Uji dulu, cetak kemudian.*
**Kompetisi:** VibeIT 2026 — Vibe Coding Landing Page UMKM · Informatics Expo, Universitas Islam Indonesia (UII)
**Jenis produk:** Interactive Single-Page Landing Website (satu landing page dengan demo produk yang berfungsi)
**Versi dokumen:** 1.0 · 22 Desember 2026
**Status:** Siap dipakai sebagai acuan tunggal untuk tahap vibe coding
**Tenggat pengumpulan karya:** 31 Desember 2026, 23.00 WIB

---

## Cara membaca dokumen ini

Dokumen ini terdiri dari tiga bagian:

| Bagian | Isi | Untuk siapa |
| --- | --- | --- |
| **Bagian I — Validation Report** | Hasil analisis dokumen sumber: yang terkonfirmasi, yang dikoreksi oleh Strict Master Prompt, yang belum terselesaikan, dan yang di luar cakupan | Tim, sebelum mulai coding |
| **Bagian II — PRD (Section 01–30)** | Spesifikasi lengkap produk sesuai struktur wajib 30 section | AI coding agent dan tim |
| **Bagian III — Lampiran** | Traceability matrix, feature acceptance checklist, technical implementation checklist, QA checklist, daftar asumsi tersisa, hasil self-audit | Tim, saat membangun dan menguji |

**Konvensi ID**

| Awalan | Arti | Contoh |
| --- | --- | --- |
| `C-xx` | Koreksi dari Strict Master Prompt terhadap dokumen konsep | C-01 |
| `UD-xx` | *Unresolved implementation decision*: tidak diatur sumber, diberi nilai default yang **wajib dipakai** sampai tim memutuskan lain | UD-01 |
| `OQ-xx` | Pertanyaan terbuka untuk tim (tidak menghalangi coding) | OQ-01 |
| `A-xx` | Asumsi | A-01 |
| `CR-xx` | Content requirement (konten statis halaman) | CR-02 |
| `FR-xx` | Functional requirement | FR-07 |
| `BR-xx` | Business rule (dari dokumen konsep, nomor tidak diubah) | BR-04 |
| `AC-xx.y` | Acceptance criterion ke-y milik FR-xx | AC-07.3 |
| `AC-G-xx` | Acceptance criterion global | AC-G-01 |
| `NFR-xx` | Non-functional requirement | NFR-03 |
| `EC-xx` | Edge case | EC-07 |
| `TC-xx` | Test case | TC-12 |
| `US-xx` | User story | US-01 |

**Kata kunci kewajiban:** **WAJIB** = harus diimplementasikan persis. **SEBAIKNYA** = dianjurkan, boleh ditunda ke P2. **DILARANG** = tidak boleh ada di build.

**Sumber yang dipakai**

| Prioritas | Sumber | Keterangan |
| --- | --- | --- |
| 1 | Strict Master Prompt — TesKemas PRD Generation | Lampiran chat ini. Sumber tertinggi. |
| 2 | Guidebook resmi VibeIT 2026 | **Tidak dilampirkan.** Aturan guidebook di dokumen ini diambil dari ringkasan di dokumen konsep (bagian 7) dan catatan tim sebelumnya. Lihat OQ-02. |
| 3 | Dokumen konsep "TesKemas — Konsep Produk untuk PRD" (rev. 17, 21 Des 2026) | Setara dengan `TesKemas for create PRD.md` yang disebut di Master Prompt. Bagian 0–10. |
| 3a | File desain referensi "Desain landing page TesKemas" (`project/Main.dc.html`, versi `1797871887-ab84`) | Dirujuk langsung oleh dokumen konsep sebagai referensi tampilan. Dipakai untuk nilai visual (warna, ukuran, radius), teks konten, dan data contoh 29 jawaban. Bila bertentangan dengan sumber 1–3, sumber 1–3 yang berlaku. |
| 4 | Keputusan pengguna di chat ini (22 Des 2026) | Hosting Vercel; pesan sukses formulir yang jujur; arah visual minimalis dan premium. |
| 5 | Rekomendasi teknis penyusun PRD | Hanya di tempat yang diizinkan Master Prompt (library kecil dengan manfaat jelas) dan selalu diberi label "Rekomendasi". |

---

# BAGIAN I — VALIDATION REPORT

## I.1 Ringkasan

- Dokumen konsep sudah lengkap untuk struktur halaman, enam kelompok fitur, data contoh, rumus, 11 aturan bisnis, isi FAQ, dan kriteria penerimaan dasar.
- Master Prompt **mengoreksi 7 hal** di dokumen konsep (AI, sumber data panelis, teks pengungkapan, penyimpanan formulir, tech stack, framing kalkulator, hosting). Ditambah 3 koreksi teks yang menyusul dari koreksi tersebut.
- Ada **15 keputusan implementasi** yang tidak diatur sumber mana pun. Semuanya diberi nilai default di PRD supaya AI coding agent tidak menebak sendiri. Dua di antaranya (UD-01, UD-02) sudah ditanyakan ke tim tetapi belum dijawab.
- Dengan 29 data contoh (19 memilih B, 10 memilih A), **hasil seri tidak mungkin terjadi** dan pemenang selalu Desain B dengan selisih kuat. Aturan seri (BR-04) dan aturan selisih tipis (BR-05) tetap wajib diimplementasikan dan diuji lewat unit test dengan data buatan.

## I.2 Confirmed — terkonfirmasi dari sumber

| No | Temuan | Sumber |
| --- | --- | --- |
| V-01 | Produk lomba = satu landing page, 10 bagian berurutan: Navigasi, Hero, Masalah, Cara kerja, Coba jadi panelis, Untuk siapa, Harga, FAQ, Daftar tunggu, Footer | Konsep §3 |
| V-02 | Enam kelompok fitur F-01 s.d. F-06, F-01 adalah fitur inti dengan prioritas tertinggi | Master §4; Konsep §4 |
| V-03 | Dua desain contoh keripik pisang: A (merah, ramai, "PISANG KRIUK! PEDAS MANIS"), B (kraft cokelat, minimalis, "Pisang Kriuk · 100% pisang lokal"), dibuat tim sendiri | Konsep §4, §7 |
| V-04 | Enam tombol alasan cepat: Terlihat premium, Warnanya mencolok, Terkesan sehat, Tulisan mudah dibaca, Bikin lapar, Unik | Konsep §4 |
| V-05 | Proses simulasi 3 langkah tercentang berurutan + progress bar + "Langkah N dari 3", ±2 detik, lebih singkat bila reduced motion | Konsep §4, §5 |
| V-06 | Isi Rapor Kemasan: pemenang + persentase, ringkasan, saran, grafik suara, 4 tema (jumlah + desain terkait), jawaban pengunjung, tombol masukan, tombol ulangi | Master §4 F-01; Konsep §4 |
| V-07 | Data contoh: 29 jawaban, 19 memilih B dan 10 memilih A, masing-masing satu kalimat alasan | Konsep §6; data lengkap di referensi desain |
| V-08 | Rumus persentase: A = round(A ÷ 30 × 100), B = 100 − A | Konsep §6; BR-03 |
| V-09 | Pemenang = suara terbanyak, seri → Desain B | BR-04 |
| V-10 | Selisih ≥ 20 poin = pemenang kuat; < 20 = belum ada pemenang kuat, saran redesign | BR-05 |
| V-11 | Maksimal 4 tema, urut dari jumlah terbanyak | BR-06 |
| V-12 | Enam tema dengan daftar kata kunci pemicu | Konsep §6 |
| V-13 | Kalkulator: slider Rp500–Rp10.000 kelipatan Rp500 bawaan Rp2.000; jumlah 100/250/500/1.000 bawaan 500; biaya = harga × jumlah; persentase = 49.000 ÷ biaya × 100; format Indonesia (contoh 4,9%) | Konsep §4, §6; BR-11 |
| V-14 | Empat tab peran: UMKM, Lembaga pembina, Panelis, Desainer muda; tiap tab berisi judul, deskripsi, 3 manfaat, tombol "Daftar sebagai …" yang menggulir ke formulir dan memilih peran | Master F-03; Konsep §4 |
| V-15 | Lima pertanyaan FAQ beserta jawabannya; pertanyaan pertama terbuka di awal; hanya satu terbuka; ikon + / − | Konsep §4, §6; Master F-04 |
| V-16 | Formulir: peran (UMKM / Panelis 18+ / Desainer / Lembaga pembina), nama, email atau WhatsApp; nama dan kontak wajib; peran bawaan UMKM | Konsep §4; BR-10 |
| V-17 | Navigasi menempel, scroll halus, hover kartu, reaksi tombol, animasi mati saat reduced motion | Konsep §4 F-06; Master F-06 |
| V-18 | Harga ditampilkan dengan label "Harga usulan · tahap konsep" | BR-09 |
| V-19 | Arah visual: latar abu muda hangat, teks hampir hitam, aksen oranye, Space Grotesk (judul), Inter (isi), layout editorial minimalis, motif crop mark. Pengguna menambahkan: kesan **minimalis dan premium** (selaras, tidak mengubah identitas) | Master §9; Konsep §7; keputusan pengguna |
| V-20 | Responsif 390 px dan 1440 px, tanpa scroll horizontal, kontras ≥ 4,5:1, target sentuh ≥ 44 × 44 px, fokus terlihat, elemen HTML asli | Master §9; Konsep §7 |
| V-21 | Larangan: tidak ada tombol ke halaman yang tidak ada; tidak ada testimoni, jumlah pengguna, atau statistik karangan; aset buatan sendiri atau berlisensi bebas | Konsep §7 |
| V-22 | Bahasa antarmuka: Bahasa Indonesia | Konsep §9 |
| V-23 | Tim 2 orang, siswa SMK DKV, kemampuan vibe coding menengah | Konsep §9 |
| V-24 | Isi FAQ no. 3 menyebut "alasannya dirangkum AI". Ini menjelaskan **layanan yang diusulkan**, bukan demo, sehingga **dipertahankan** sesuai larangan mengubah isi FAQ. Pengungkapan di demo (FR-13) menjelaskan bahwa prototipe tidak memakai AI | Master F-04, §3.1 |

## I.3 Corrected by this prompt — dikoreksi oleh Strict Master Prompt

| ID | Isi dokumen konsep / referensi desain | Koreksi yang berlaku | Dasar |
| --- | --- | --- | --- |
| **C-01** | AI sungguhan "bila memungkinkan" (Konsep §1, §6 "Versi dengan AI sungguhan", §8, §9 Integrasi). BR-08: bila AI gagal, pakai kata kunci | **Tidak ada AI saat runtime.** Analisis selalu memakai pengelompokan kata kunci deterministik. BR-08 diganti maknanya menjadi "satu-satunya jalur analisis adalah kata kunci" (lihat §14). Tidak ada API key, tidak ada panggilan jaringan | Master §3.1, §3.4 |
| **C-02** | Data panelis: 29 contoh **atau** 30 jawaban asli dari uji kecil tim (Konsep §1, §6, §8; BR-01 "(atau asli)"; BR-07 "data asli wajib menyebut sumbernya") | **Tepat 29 jawaban sintetis buatan tim + 1 jawaban pengunjung = 30.** Opsi data asli dihapus dari MVP | Master §3.2 |
| **C-03** | Label pengungkapan "Simulasi · data contoh" (Konsep §3, §4; BR-07) | Label wajib: **"Simulasi · 29 Data Contoh + 1 Jawaban Pengunjung"** | Master §3.2 |
| **C-04** | Penyimpanan formulir masih terbuka, opsi Google Sheets (Konsep §4 F-05, §8, §9 Database) | **Tidak disimpan.** Tanpa database, tanpa pengiriman ke luar, tanpa penyimpanan data pribadi persisten (termasuk `localStorage`). Pengunjung diberi tahu bahwa data tidak disimpan | Master §3.3 |
| **C-05** | Tech stack usulan: HTML + CSS + JS, atau React + Vite (Konsep §9) | **React + Vite + JavaScript + CSS.** Tanpa backend, database, autentikasi, pembayaran, API AI | Master §3.4 |
| **C-06** | F-02 disebut "Kalkulator risiko salah cetak" (Konsep §3, §4); "Menghitung risiko salah cetak" (Konsep §2); desain: "Hitung risiko salah cetakmu", "Uang yang dipertaruhkan per desain" | Label wajib **"Simulasi Biaya Sebelum Cetak"**. Persentase adalah **perbandingan biaya**, bukan peluang gagal atau pengurangan risiko. Teks yang menyiratkan risiko diganti (lihat FR-16) | Master F-02 |
| **C-07** | Pesan sukses "Terima kasih, [nama]! Kamu tercatat sebagai [peran]." (Konsep §4) dan "Kami kabari saat pilot dimulai" (desain) menyiratkan data disimpan dan akan dihubungi | Teks jujur (keputusan pengguna): **"Terima kasih, [nama]! Pendaftaranmu sebagai [peran] berhasil disimulasikan. Data ini tidak disimpan."** Kalimat pengantar formulir juga tidak boleh menjanjikan kabar lanjutan (lihat CR-06) | Master §3.3; keputusan pengguna |
| **C-08** | Hosting belum diputuskan (Konsep §8, §9) | **Vercel**, terhubung ke repo GitHub publik | Master §3.5; keputusan pengguna |
| C-09 | Teks demo di referensi desain: "AI TesKemas sedang bekerja", "Ringkasan AI", "Dikelompokkan AI dari alasan tertulis panelis" | Diganti teks yang tidak mengklaim AI (lihat tabel teks FR-06, FR-10) | Turunan C-01 |
| C-10 | Teks setelah tombol masukan: "Terima kasih, masukanmu membantu AI merangkum lebih baik." | Diganti: **"Terima kasih atas masukanmu. Di prototipe ini, masukan tidak disimpan."** | Turunan C-01, C-04 |

## I.4 Unresolved — belum terselesaikan oleh sumber

Setiap butir di bawah **sudah diberi default** di PRD. AI coding agent WAJIB memakai default ini. Tim boleh mengubahnya; bila diubah, perbarui PRD dan test case terkait.

| ID | Persoalan | Default yang dipakai | Status |
| --- | --- | --- | --- |
| **UD-01** | Satu alasan bisa cocok ke lebih dari satu tema (4 dari 29 data contoh begitu, mis. "minimalis dan premium"). Konsep §6 hanya menyebut "setiap alasan dicocokkan ke tema" | **Dihitung ke semua tema yang cocok** (sama dengan referensi desain). Jumlah orang per tema bisa melebihi 30 bila dijumlahkan | Ditanyakan, **belum dijawab**. OQ-03 |
| **UD-02** | Format kontak. Konsep hanya mewajibkan "diisi"; Master meminta validasi input dan menyebut kasus "kontak tidak valid" | **Validasi format**: email ATAU nomor WhatsApp Indonesia (aturan di FR-21) | Ditanyakan, **belum dijawab**. OQ-03 |
| UD-03 | Urutan tema yang jumlahnya sama | Urutan tabel tema (§15.3) sebagai penentu. Dengan data contoh, 3 tema sama-sama 6 orang | Default |
| UD-04 | Desain terkait suatu tema bila jumlah pemilih A dan B di tema itu sama | **Desain B**, konsisten dengan BR-04 | Default |
| UD-05 | Format persen kalkulator: "satu angka desimal" (Konsep §6) bisa berarti selalu 1 desimal ("98,0%") atau maksimal 1 desimal ("98%") | **Maksimal 1 desimal** (sama dengan referensi desain): 4,9% · 98% · 0,5% | Default |
| UD-06 | Tombol alasan cepat diklik berulang | Setiap klik menambahkan teks, termasuk duplikat. Tidak memengaruhi hitungan karena satu jawaban dihitung sekali per tema | Default dari referensi desain |
| UD-07 | Alasan pengunjung tidak cocok dengan tema mana pun | Suara tetap dihitung; alasan tidak masuk tema; kartu jawaban pengunjung menampilkan catatan (teks di FR-10) | Default |
| UD-08 | Pola navigasi di layar 390 px (referensi desain memakai baris link yang membungkus, tanpa menu hamburger) | Ikuti referensi (membungkus). Bila tinggi header menempel > 160 px di lebar 390 px, baris link diganti menjadi satu baris yang bisa digeser horizontal **di dalam header** (bukan halaman) | Default |
| UD-09 | Durasi persis simulasi analisis | 700 ms per langkah × 3 = 2.100 ms; reduced motion 150 ms × 3 = 450 ms (dari referensi desain) | Default |
| UD-10 | Kalimat ringkasan dan saran. Referensi desain menulis "Alasan paling sering dari pemilihnya: X (N orang)", padahal N adalah total tema (bisa termasuk pemilih desain lain) → angka bisa tidak konsisten. Saran referensi memuat contoh "tambahkan aksen warna atau info rasa" yang hanya cocok untuk data sekarang | Template ditulis ulang supaya angkanya sama dengan daftar tema dan sarannya umum (template di FR-09) | Default |
| UD-11 | Kartu contoh di Hero menampilkan A 30% vs B 70% (statis), sedangkan hasil demo selalu 37/63 atau 33/67 | Kartu Hero tetap statis dengan label "Contoh tampilan". Tidak dipakai sebagai hasil demo | Default; OQ-04 |
| UD-12 | Tombol masukan "Ya / Kurang": boleh diganti setelah diklik? | Sekali klik; tombol diganti pesan terima kasih; reset saat "Ulangi uji" | Default dari referensi desain |
| UD-13 | Perpindahan fokus keyboard setelah rapor tampil dan setelah ulangi uji | Fokus ke judul rapor saat rapor tampil; fokus ke judul demo setelah ulangi uji | Default (aksesibilitas) |
| UD-14 | Panjang maksimum teks alasan dan nama | Tidak dibatasi (tidak menambah ambang baru). Teks panjang wajib membungkus dan tidak menyebabkan scroll horizontal | Default |
| UD-15 | Urutan link menu (… Harga, Untuk siapa …) berbeda dari urutan bagian halaman (… Untuk siapa, Harga …) | Ikuti dokumen konsep apa adanya: urutan menu dan urutan halaman seperti tertulis | Default |

**Pertanyaan terbuka untuk tim (tidak menghalangi coding)**

| ID | Pertanyaan | Dampak bila tidak dijawab |
| --- | --- | --- |
| OQ-01 | Nama tim, nama sekolah, logo sekolah untuk footer, README, poster, video | Footer memakai placeholder `[NAMA TIM]` dan `[NAMA SEKOLAH]`; **wajib diganti sebelum dikumpulkan** |
| OQ-02 | Guidebook VibeIT 2026 tidak dilampirkan. Cocokkan Section 29–30 dengan guidebook asli | Risiko checklist lomba kurang satu syarat |
| OQ-03 | Konfirmasi UD-01 (cara hitung tema) dan UD-02 (validasi format kontak) | Default tetap berlaku |
| OQ-04 | Angka kartu Hero (UD-11): tetap 30/70 atau disamakan dengan hasil demo? | Default: tetap 30/70 berlabel "Contoh tampilan" |

## I.5 Out of scope — di luar cakupan MVP

Registrasi dan login · akun pengguna · dasbor admin · dasbor UMKM · unggah desain kemasan sungguhan · rekrutmen panelis sungguhan · aplikasi panelis "Juri Rak" · pemrosesan pembayaran · manajemen transaksi · marketplace / direktori desainer · dasbor lembaga · manajemen panelis real-time · backend · database · integrasi API AI saat runtime · infrastruktur analytics (termasuk Google Analytics, pixel, tag) · penyimpanan formulir (termasuk Google Sheets) · pengumpulan 30 jawaban asli · fitur apa pun di luar F-01 s.d. F-06.

Pertimbangan masa depan (di luar MVP, **tidak dibangun**): lihat Section 08.

## I.6 Catatan kepatuhan lomba

| Syarat | Status di PRD |
| --- | --- |
| Semua fungsi berjalan; tidak ada tombol ke halaman yang tidak ada | FR-23, AC-G-03 |
| Informasi tidak menyesatkan (label konsep, simulasi, harga usulan; tanpa testimoni/statistik karangan; tanpa klaim AI palsu) | FR-13, CR-01, CR-05, C-01, C-07, AC-G-04 |
| Aset buatan sendiri atau berlisensi bebas | NFR-09 |
| Repo GitHub publik + README rapi | Section 29 |
| Website publik tanpa login, jalan di HP dan desktop | Section 18, 29 |
| Konsistensi nama/tagline di landing page, poster, video, README | Section 30 |
| Poster, video 3–5 menit, surat pernyataan | Section 30 (di luar kode, dicantumkan sebagai checklist) |

---

# BAGIAN II — PRD

## 01. Executive Summary

TesKemas adalah **konsep layanan validasi desain kemasan** untuk UMKM. UMKM mengunggah beberapa alternatif desain, panelis konsumen memilih desain yang paling ingin mereka beli beserta alasannya, lalu hasilnya disusun menjadi **Rapor Kemasan** sebelum UMKM mengeluarkan biaya cetak.

Yang dibangun untuk VibeIT 2026 **bukan platform tersebut**, melainkan **satu landing page interaktif** yang:

1. Menjelaskan masalah, cara kerja, harga usulan, dan siapa yang dilayani TesKemas.
2. Memberi pengunjung (terutama juri) pengalaman langsung lewat demo **"Coba jadi panelis"**: memilih Desain A atau B, menulis alasan, lalu melihat Rapor Kemasan yang dihitung dari 29 jawaban contoh + jawaban pengunjung sendiri.
3. Menyediakan kalkulator **Simulasi Biaya Sebelum Cetak**, tab peran, FAQ, dan formulir daftar tunggu prototipe.

Semua logika berjalan di browser. Tidak ada backend, database, login, pembayaran, atau AI saat runtime. Analisis memakai aturan kata kunci deterministik dan diberi label simulasi dengan jelas.

**Prioritas:** F-01 (demo panelis + Rapor Kemasan) adalah P0. Halaman inti dan tata letak responsif juga P0. F-02 s.d. F-06 adalah P1. Animasi dan polesan adalah P2.

**Stack:** React + Vite + JavaScript + CSS, di-deploy ke Vercel dari repo GitHub publik.

## 02. Product Background

- **Konteks lomba:** VibeIT 2026, Informatics Expo UII, tema UMKM. Penilaian: Fungsionalitas 25%, Kreativitas & Inovasi 25%, Implementasi Vibe Coding 20%, Kesesuaian Tema 15%, UI/UX 15% (Konsep §1).
- **Konteks bisnis (konsep):** UMKM biasanya memilih desain kemasan berdasarkan selera pemilik, keluarga, atau percetakan, lalu langsung mencetak dalam jumlah minimum ratusan. Contoh di marketplace: pouch custom Rp2.000/pcs, minimal 500 pcs, sekitar Rp1 juta per desain dibayar di muka (Konsep §3; referensi desain).
- **Rancangan layanan (masa depan, bukan MVP):** (1) UMKM mengirim alternatif desain, (2) panelis memilih desain favorit, (3) masukan dikumpulkan dan dikategorikan, (4) analisis menghasilkan Rapor Kemasan, (5) UMKM menerima insight dan rekomendasi (Master §1).
- **Tim:** 2 siswa SMK DKV dengan kemampuan vibe coding menengah. AI dipakai saat pengembangan (vibe coding), bukan sebagai dependensi aplikasi.

## 03. Problem Statement

**Masalah UMKM (konteks produk):**

1. Desain kemasan dipilih berdasarkan tebakan, bukan pendapat calon pembeli.
2. Biaya cetak minimum besar dan dibayar di muka, sehingga salah pilih desain merugikan.
3. Riset konsumen yang ada tidak ramah UMKM: dibuat untuk merek besar, atau berupa kuesioner panjang; polling media sosial hanya dijawab pengikut sendiri.

**Masalah yang diselesaikan landing page (konteks lomba):** juri dan pengunjung harus bisa memahami konsep TesKemas dan **merasakan** layanannya dalam satu kunjungan singkat, tanpa disesatkan bahwa layanan, data, atau AI-nya sudah berjalan sungguhan.

## 04. Product Vision

Untuk produk penuh (konsep): *UMKM cukup mencetak desain yang sudah teruji di calon pembeli.* Tagline: **"Uji dulu, cetak kemudian."**

Untuk landing page lomba: dalam ±30 detik, pengunjung memilih desain, mengirim jawaban, dan membaca Rapor Kemasan yang angkanya benar-benar dihitung dari datanya, sambil tahu dengan jelas bahwa ini simulasi prototipe.

## 05. Product Objectives

| ID | Tujuan | Cara mengukur (dapat diuji) |
| --- | --- | --- |
| OBJ-01 | Pengunjung menyelesaikan demo tanpa bantuan | Penguji baru menyelesaikan alur pilih → kirim → rapor tanpa instruksi lisan (TC-40) |
| OBJ-02 | Semua elemen interaktif berfungsi | 0 link/tombol mati pada QA checklist (AC-G-03) |
| OBJ-03 | Tidak ada informasi menyesatkan | Semua label wajib tampil (AC-G-04); tidak ada kata "AI" yang mengklaim memproses jawaban pengunjung |
| OBJ-04 | Angka rapor selalu konsisten dan benar | Unit test `computeReport` lulus untuk semua skenario di §15.6 |
| OBJ-05 | Tampil baik di HP dan desktop | Tidak ada scroll horizontal di 390 px dan 1440 px (AC-G-01) |
| OBJ-06 | Pengunjung bisa mencoba daftar tunggu sesuai perannya | Alur tab peran → formulir → pesan sukses berjalan untuk 4 peran (TC-30) |

## 06. Target Users and User Personas

Hanya ada **satu peran sistem: pengunjung publik**. Tidak ada login, akun, atau admin. Persona di bawah membedakan **kebutuhan**, bukan hak akses.

| Persona | Kebutuhan | Yang harus bisa dilakukan di halaman | Bagian utama |
| --- | --- | --- | --- |
| **P1 — Juri lomba** (utama) | Ide unik, fitur yang berjalan, kejujuran informasi, kualitas UI | Mencoba demo panelis sampai rapor; membaca masalah dan model bisnis dengan cepat | Hero, Coba jadi panelis, Harga |
| **P2 — Pemilik UMKM** | Apakah layanan berguna dan terjangkau | Membandingkan biaya cetak dengan harga uji; melihat harga; simulasi daftar sebagai UMKM | Masalah + kalkulator, Harga, Untuk siapa |
| **P3 — Lembaga pembina** | Cara mengukur dampak program kemasan | Membaca manfaat untuk lembaga; simulasi daftar sebagai lembaga | Untuk siapa, Harga |
| **P4 — Calon panelis** | Cara ikut dan imbalannya | Membaca syarat panelis; simulasi daftar sebagai panelis | Untuk siapa, FAQ |
| **P5 — Desainer muda** | Peluang order dan bagi hasil | Membaca bagi hasil 80%; simulasi daftar sebagai desainer | Untuk siapa, FAQ |

**Persona contoh (dari konsep bisnis):** Bu Rina, penjual keripik pisang, bingung memilih desain A (merah) atau B (kraft). Demo memakai produk keripik pisang yang sama.

## 07. Product Scope

**Dalam cakupan MVP (tepat enam kelompok fitur + konten statis):**

| Kode | Nama | Prioritas | Requirement |
| --- | --- | --- | --- |
| F-01 | Interactive Panelist Demo & Rapor Kemasan | **P0** | FR-01 – FR-13 |
| F-02 | Simulasi Biaya Sebelum Cetak (kalkulator) | P1 | FR-14 – FR-16 |
| F-03 | User Role Tabs | P1 | FR-17 – FR-18 |
| F-04 | FAQ Accordion | P1 | FR-19 |
| F-05 | Prototype Waitlist Form | P1 | FR-20 – FR-22 |
| F-06 | Navigation and Micro-interactions | P1 (animasi: P2) | FR-23 – FR-26 |
| — | Konten statis halaman (Hero, Masalah, Cara kerja, Harga, Pengantar daftar tunggu, Footer) | **P0** | CR-01 – CR-07 |

Konten statis bukan fitur baru; ini isi halaman yang ditetapkan dokumen konsep §3.

## 08. Out-of-Scope Requirements

**DILARANG ada di build lomba:**

| No | Item | Catatan implementasi |
| --- | --- | --- |
| OS-01 | Registrasi, login, akun | Tidak ada tombol "Masuk" / "Daftar akun" / "Dasbor" |
| OS-02 | Dasbor admin, UMKM, lembaga | — |
| OS-03 | Unggah desain kemasan sungguhan | Tidak ada `<input type="file">` |
| OS-04 | Rekrutmen dan manajemen panelis sungguhan / real-time | — |
| OS-05 | Pembayaran dan transaksi | Harga hanya informasi; tidak ada tombol "Bayar" / "Beli" |
| OS-06 | Marketplace / direktori desainer | — |
| OS-07 | Backend, server API, serverless function, database | Tidak ada folder `api/`, tidak ada `fetch()` ke server mana pun |
| OS-08 | API AI saat runtime | Tidak ada SDK AI, API key, atau variabel lingkungan AI |
| OS-09 | Analytics / tracking | Tidak ada skrip analytics, pixel, atau cookie pelacak |
| OS-10 | Penyimpanan data formulir atau jawaban demo | Termasuk `localStorage`, `sessionStorage`, cookie, IndexedDB |
| OS-11 | Fitur apa pun di luar F-01 – F-06 | Termasuk dark mode, multi-bahasa, chatbot, share ke media sosial, unduh rapor PDF |

**Pertimbangan masa depan (dicatat, tidak dibangun):** analisis tema oleh model AI sungguhan; pengumpulan 30 jawaban asli; penyimpanan daftar tunggu dengan pemberitahuan penggunaan data; format Uji 3 Detik dan Uji Peringkat di demo; semua komponen platform di Konsep §1 (ruang UMKM, aplikasi panelis, direktori desainer, dasbor lembaga).

## 09. Information Architecture

Satu halaman (`/`), tanpa routing. Navigasi antarbagian memakai anchor `#id`.

```mermaid
flowchart TD
    NAV["Navigasi (sticky)<br/>Masalah · Cara kerja · Coba jadi panelis · Harga · Untuk siapa · FAQ<br/>CTA: Gabung daftar tunggu"]
    NAV --> TOP["#top — Hero"]
    TOP --> MAS["#masalah — Masalah + F-02 Simulasi Biaya Sebelum Cetak"]
    MAS --> CK["#cara-kerja — Cara kerja (5 langkah)"]
    CK --> COBA["#coba — F-01 Demo panelis + Rapor Kemasan"]
    COBA --> US["#untuk-siapa — F-03 Tab peran"]
    US --> HRG["#harga — Harga usulan"]
    HRG --> FAQ["#faq — F-04 FAQ"]
    FAQ --> DFT["#daftar — F-05 Daftar tunggu"]
    DFT --> FT["Footer"]
    US -. "CTA Daftar sebagai … (pilih peran)" .-> DFT
    TOP -. "Coba jadi panelis" .-> COBA
    TOP -. "Lihat cara kerjanya" .-> CK
```

**Daftar anchor (WAJIB persis):** `top`, `masalah`, `cara-kerja`, `coba`, `untuk-siapa`, `harga`, `faq`, `daftar`.

## 10. Landing Page Structure

Urutan bagian WAJIB seperti tabel ini (Konsep §3). Teks di kolom "Konten" diambil dari referensi desain kecuali ditandai koreksi.

| No | Bagian | id | Konten | Interaksi | Req |
| --- | --- | --- | --- | --- | --- |
| 1 | Navigasi | — | Logo (ikon kemasan + "TesKemas"), 6 link, tombol "Gabung daftar tunggu" | Sticky, anchor, scroll halus | FR-23, FR-24 |
| 2 | Hero | `top` | Lihat CR-01 | 2 tombol anchor | CR-01 |
| 3 | Masalah | `masalah` | Lihat CR-02 + kalkulator | F-02 | CR-02, FR-14–16 |
| 4 | Cara kerja | `cara-kerja` | Lihat CR-03 | Hover kartu | CR-03, FR-25 |
| 5 | Coba jadi panelis | `coba` | Pengantar + demo | F-01 | CR-04, FR-01–13 |
| 6 | Untuk siapa | `untuk-siapa` | Judul + tab | F-03 | FR-17–18 |
| 7 | Harga | `harga` | Lihat CR-05 | Hover kartu | CR-05 |
| 8 | FAQ | `faq` | Judul + 5 pertanyaan | F-04 | FR-19 |
| 9 | Daftar tunggu | `daftar` | Lihat CR-06 + formulir | F-05 | CR-06, FR-20–22 |
| 10 | Footer | — | Lihat CR-07 | — | CR-07 |

### Content requirements

**CR-01 — Hero (`#top`)** · P0

| Elemen | Teks / isi |
| --- | --- |
| Label atas | "Konsep bisnis · Prototipe untuk VibeIT 2026" |
| Judul (h1) | "Uji dulu, cetak kemudian." |
| Subjudul | "TesKemas membantu UMKM mengetahui desain kemasan mana yang dipilih pembeli muda, sebelum uang habis untuk mencetak ratusan kemasan." |
| Tombol utama | "Coba jadi panelis (30 detik)" → `#coba` |
| Tombol kedua | "Lihat cara kerjanya" → `#cara-kerja` |
| 3 angka | "≤24 jam" / "target hasil uji" · "30" / "panelis per uji" · "Rp49rb" / "harga usulan Uji Duel" |
| Kartu contoh | Judul "Uji Duel · Keripik pisang", label "Contoh tampilan", mini Desain A & B dengan motif crop mark, bar "A · 30%" dan "B · 70% menang", teks "Ringkasan: desain B dinilai lebih premium dan terkesan alami. Desain A unggul soal warna yang mencolok di rak." Statis (UD-11). Bukan elemen interaktif |

**CR-02 — Masalah (`#masalah`)** · P0

| Elemen | Teks |
| --- | --- |
| Label | "Masalahnya" |
| Judul (h2) | "Kemasan UMKM sering dipilih pakai tebakan, padahal mencetaknya mahal." |
| Kartu 01 | "Dipilih pakai feeling" — "Desain diputuskan oleh pemilik, keluarga, atau percetakan, bukan oleh calon pembeli." |
| Kartu 02 | "Cetak minimal ratusan" — "Contoh di marketplace: pouch custom Rp2.000/pcs, minimal 500 pcs. Sekitar Rp1 juta per desain, dibayar di muka." |
| Kartu 03 | "Riset konsumen tidak ramah UMKM" — "Layanan riset dibuat untuk merek besar atau berupa kuesioner panjang. Polling medsos hanya dijawab pengikut sendiri." |
| Panel kalkulator | Lihat FR-14 – FR-16 |

**CR-03 — Cara kerja (`#cara-kerja`)** · P0

Label "Cara kerja"; judul "Dari unggah desain ke Rapor Kemasan"; 5 kartu bernomor "Langkah 1–5":

1. "Unggah 2–3 desain" — "UMKM memilih format uji dan target panel, lalu membayar."
2. "30 panelis memilih" — "Konsumen muda memilih desain yang paling ingin dibeli dan menulis alasannya."
3. "Jawaban disaring" — "Jawaban asal (terlalu cepat, gagal pertanyaan jebakan) tidak dihitung."
4. "AI merangkum" — "Alasan panelis dikelompokkan jadi tema dan ditulis dalam bahasa sehari-hari."
5. "Cetak atau perbaiki" — "Ada pemenang kuat? Cetak. Semua lemah? Pesan redesign, lalu uji ulang."

Bagian ini menjelaskan **layanan yang diusulkan**. Untuk mencegah salah paham dengan demo, di bawah judul WAJIB ada kalimat kecil: **"Alur layanan yang diusulkan. Demo di bawah mensimulasikan langkah 2–4."** (koreksi turunan C-01; teks baru, satu kalimat).

**CR-04 — Pengantar demo (`#coba`)** · P0

Label "Coba sekarang"; judul "Jadilah panelis ke-30"; paragraf "29 panelis contoh sudah menjawab uji ini. Pilih desain yang paling ingin kamu beli, tulis alasanmu, lalu lihat Rapor Kemasan yang diterima UMKM."; badge pengungkapan **"Simulasi · 29 Data Contoh + 1 Jawaban Pengunjung"** (C-03). Catatan: kata "contoh" ditambahkan pada "29 panelis contoh" supaya tidak menyiratkan panelis sungguhan.

**CR-05 — Harga (`#harga`)** · P0

Label "Harga"; judul "Lebih murah daripada salah cetak"; badge **"Harga usulan · tahap konsep"** (BR-09). Empat kartu:

| Kartu | Harga | Deskripsi | Catatan |
| --- | --- | --- | --- |
| Uji 3 Detik | Rp39rb | "1 desain, 30 responden. Apakah pesan utamanya tertangkap? Plus peta klik." | — |
| Uji Duel | Rp49rb | "2 desain, 30 responden, alasan dan ringkasan AI." | **Disorot** (kartu gelap / aksen) |
| Uji Peringkat | Rp79rb | "3 desain diurutkan, 30 responden." | — |
| Paket Lembaga | Rp3jt | "Per angkatan: hingga 30 UMKM × 2 uji (sebelum–sesudah) dan laporan dampak program." | — |

Catatan di bawah kartu: "Juga tersedia Paket Cetak Aman: 5 uji Rp199rb, berlaku 3 bulan." Kartu harga **tidak memiliki tombol beli** (OS-05).

**CR-06 — Pengantar daftar tunggu (`#daftar`)** · P0

Label "Daftar tunggu"; judul "Jadi yang pertama mencoba TesKemas"; paragraf (C-07): **"TesKemas masih tahap konsep. Coba simulasi pendaftaran sebagai UMKM, panelis, desainer, atau lembaga pembina."** Kalimat referensi "kami kabari saat pilot dimulai di Bogor" **dihapus** karena data tidak disimpan.

**CR-07 — Footer** · P0

"TesKemas · Uji dulu, cetak kemudian." dan "Tim [NAMA TIM] · [NAMA SEKOLAH], Kabupaten Bogor · VibeIT 2026, Informatics Expo UII". Placeholder wajib diganti (OQ-01). Footer tidak berisi link sosial media, alamat, atau kontak yang tidak ada.

## 11. Functional Requirements

Format setiap requirement mengikuti standar Master Prompt §8: ID, nama, Description, User Interaction, System Behavior, Input Requirements, Output Requirements, Validation Rules, Error States, Edge Cases, Acceptance Criteria, Priority. Teks antarmuka di dalam tanda kutip **WAJIB dipakai persis** kecuali disebut lain.

---

### F-01 — Interactive Panelist Demo & Rapor Kemasan

Demo punya tiga tahap (state `stage`): `pick` (memilih) → `loading` (simulasi analisis) → `result` (Rapor Kemasan). Diagram state ada di Section 22.

#### FR-01 — Tampilan Dua Desain Kemasan

- **Description:** Demo menampilkan pertanyaan "Mana yang lebih ingin kamu beli?" dan dua kartu desain kemasan keripik pisang buatan tim: Desain A dan Desain B.
- **User Interaction:** Pengunjung melihat kedua kartu berdampingan, lalu mengklik salah satu (lihat FR-02).
- **System Behavior:**
  - Kedua kartu tampil berdampingan (2 kolom) di semua lebar layar ≥ 360 px, karena perbandingan berdampingan adalah inti uji duel. Ilustrasi kemasan menyesuaikan lebar kolom.
  - **Desain A:** latar merah (`#E63B2E`, bayangan/sisi `#B82A20`), teks kuning `#FFE14D` bertumpuk "PISANG" / "KRIUK!" / "PEDAS MANIS", teks kecil "Netto 150 g". Kesan ramai dan mencolok.
  - **Desain B:** latar kraft cokelat (`#C9A27A`, sisi `#A9825B`), teks gelap "Pisang Kriuk", "100% pisang lokal", "Netto 150 g". Kesan minimalis.
  - Di bawah ilustrasi: nama "Desain A" / "Desain B" dan teks status (FR-02).
  - Ilustrasi dibuat dengan HTML/CSS atau SVG inline buatan tim. Tidak memakai gambar dari internet.
- **Input Requirements:** Tidak ada.
- **Output Requirements:** Dua kartu dengan ilustrasi, nama desain, dan teks status.
- **Validation Rules:** Tidak ada.
- **Error States:** Tidak ada (tidak ada aset eksternal yang bisa gagal dimuat).
- **Edge Cases:** Lebar 360–390 px: kedua kartu tetap muat tanpa scroll horizontal; teks "PEDAS MANIS" tidak keluar dari kemasan.
- **Acceptance Criteria:**
  - AC-01.1 Di lebar 390 px dan 1440 px, kedua kartu tampil berdampingan dan halaman tidak bisa digeser horizontal.
  - AC-01.2 Teks "Desain A" dan "Desain B" terlihat di bawah ilustrasi masing-masing.
  - AC-01.3 Tab Network DevTools tidak menunjukkan permintaan gambar eksternal untuk ilustrasi kemasan.
- **Priority:** P0

#### FR-02 — Pemilihan Desain

- **Description:** Pengunjung memilih tepat satu desain.
- **User Interaction:** Klik/tap kartu A atau B, atau fokus dengan Tab lalu tekan Enter/Space.
- **System Behavior:**
  - Setiap kartu adalah elemen `<button type="button">` dengan `aria-pressed`.
  - Klik kartu → `choice` = `'A'` atau `'B'`.
  - Kartu terpilih: bingkai 3 px (`#FF4D1C` untuk A, `#141418` untuk B), teks status **"Pilihanmu"**, `aria-pressed="true"`.
  - Kartu tidak terpilih: bingkai transparan, teks status **"Klik untuk memilih"**, `aria-pressed="false"`.
  - Klik kartu lain saat `stage = pick` → pilihan pindah ke kartu itu.
  - Klik kartu yang sudah terpilih → tidak berubah (tidak ada "batal pilih").
  - Label tombol kirim ikut berubah (FR-05).
  - Saat `stage` = `loading` atau `result`, kartu pilihan tidak dirender (digantikan layar berikutnya), sehingga pilihan tidak bisa diubah setelah dikirim.
- **Input Requirements:** Klik / Enter / Space pada kartu.
- **Output Requirements:** `choice ∈ {null, 'A', 'B'}`; tampilan kartu sesuai.
- **Validation Rules:** Paling banyak satu kartu `aria-pressed="true"`.
- **Error States:** Tidak ada.
- **Edge Cases:** Pengunjung mengganti pilihan berkali-kali (EC-04): hanya pilihan terakhir yang dipakai. Pengunjung mengisi alasan dulu, baru memilih: alasan tetap tersimpan.
- **Acceptance Criteria:**
  - AC-02.1 Setelah klik A, hanya A yang ber-`aria-pressed="true"` dan bertuliskan "Pilihanmu".
  - AC-02.2 Setelah klik A lalu B, hanya B yang terpilih; A kembali "Klik untuk memilih".
  - AC-02.3 Klik dua kali pada kartu yang sama tetap membuatnya terpilih.
  - AC-02.4 Kartu bisa dipilih hanya dengan keyboard (Tab + Enter dan Tab + Space).
- **Priority:** P0

#### FR-03 — Kolom Alasan Tertulis (Opsional)

- **Description:** Pengunjung boleh menulis alasan memilih desain.
- **User Interaction:** Mengetik di `<textarea>` berlabel **"Kenapa kamu memilihnya? (opsional)"**.
- **System Behavior:**
  - Nilai disimpan di state `reason` (controlled input), bisa diisi sebelum atau sesudah memilih desain.
  - Placeholder: "Tulis alasan singkat".
  - Tidak ada batas panjang (UD-14). Teks panjang membungkus di dalam kolom.
  - Saat dikirim (FR-05): `reason.trim()`; bila hasilnya kosong, alasan dicatat sebagai **"tanpa alasan tertulis"** (BR-02).
- **Input Requirements:** Teks bebas, boleh kosong.
- **Output Requirements:** `reason` (string).
- **Validation Rules:** Tidak ada validasi; kosong diperbolehkan.
- **Error States:** Tidak ada.
- **Edge Cases:** Hanya spasi → diperlakukan kosong (EC-02). Teks sangat panjang tanpa spasi → `overflow-wrap: anywhere` mencegah scroll horizontal (EC-17). Tekan Enter → baris baru, tidak mengirim.
- **Acceptance Criteria:**
  - AC-03.1 Mengirim tanpa alasan menghasilkan teks “tanpa alasan tertulis” di kartu jawaban pengunjung pada rapor.
  - AC-03.2 Mengirim alasan "   " (spasi saja) menghasilkan hasil yang sama dengan AC-03.1.
  - AC-03.3 Kolom punya `<label>` yang terhubung (klik label memfokuskan kolom).
- **Priority:** P0

#### FR-04 — Tombol Alasan Cepat

- **Description:** Enam tombol menambahkan teks alasan siap pakai ke kolom alasan.
- **User Interaction:** Klik tombol **"+ Terlihat premium"**, **"+ Warnanya mencolok"**, **"+ Terkesan sehat"**, **"+ Tulisan mudah dibaca"**, **"+ Bikin lapar"**, **"+ Unik"**.
- **System Behavior:**
  - Bila `reason.trim()` kosong → `reason = label` (huruf besar di awal tetap, mis. "Terlihat premium").
  - Bila tidak kosong → `reason = reason.trimEnd() + ", " + label.toLowerCase()`.
  - Tombol tidak memilih desain dan tidak mengirim jawaban.
  - Setiap label pasti cocok dengan tepat satu tema (lihat §15.4).
- **Input Requirements:** Klik tombol.
- **Output Requirements:** `reason` diperbarui dan terlihat di kolom.
- **Validation Rules:** Tidak ada.
- **Error States:** Tidak ada.
- **Edge Cases:** Tombol yang sama diklik berulang → teks ditambahkan lagi (UD-06, EC-03); tidak memengaruhi hitungan karena satu jawaban dihitung sekali per tema. Pengunjung mengedit teks hasil tombol → hasil edit yang dipakai.
- **Acceptance Criteria:**
  - AC-04.1 Kolom kosong + klik "Terlihat premium" → isi kolom "Terlihat premium".
  - AC-04.2 Lanjut klik "Unik" → isi kolom "Terlihat premium, unik".
  - AC-04.3 Klik "Unik" dua kali dari kosong → "Unik, unik"; tema "Unik dan beda" bertambah tepat 1 dibanding tanpa alasan.
  - AC-04.4 Klik tombol alasan cepat tidak mengubah `choice`.
- **Priority:** P0

#### FR-05 — Tombol Kirim Jawaban

- **Description:** Tombol untuk mengirim jawaban; aktif hanya setelah desain dipilih (BR-02).
- **User Interaction:** Klik tombol kirim.
- **System Behavior:**
  - `choice = null` → tombol `disabled` (atribut HTML asli), label **"Pilih desain dulu"**, latar `#8E8D86`, kursor `not-allowed`, tanpa efek hover.
  - `choice = 'A' | 'B'` → tombol aktif, label **"Kirim jawaban untuk Desain A"** / **"Kirim jawaban untuk Desain B"**, latar `#141418`, teks putih.
  - Klik saat aktif dan `stage = pick`: bentuk `visitorResponse = { id: 'V', choice, reason: reason.trim() || 'tanpa alasan tertulis', isVisitor: true }`, bekukan nilai itu, lalu `stage = 'loading'` (FR-06).
  - Klik ketika `stage ≠ pick` diabaikan (cegah kirim ganda).
  - Teks kecil di bawah tombol: **"Jawabanmu digabung dengan 29 jawaban contoh. Tidak ada data yang dikirim ke mana pun."**
  - Tidak ada permintaan jaringan.
- **Input Requirements:** `choice`, `reason`.
- **Output Requirements:** `visitorResponse` beku; transisi ke `loading`.
- **Validation Rules:** `choice` wajib terisi.
- **Error States:** Tombol nonaktif adalah satu-satunya "error state"; tidak ada pesan galat tambahan.
- **Edge Cases:** Klik ganda cepat (EC-05) → hanya satu proses simulasi yang berjalan. Pengunjung belum memilih (EC-01) → tidak terjadi apa-apa.
- **Acceptance Criteria:**
  - AC-05.1 Saat halaman dimuat, tombol `disabled` dan bertuliskan "Pilih desain dulu".
  - AC-05.2 Setelah memilih B, tombol aktif dan bertuliskan "Kirim jawaban untuk Desain B".
  - AC-05.3 Klik dua kali dengan cepat hanya menampilkan satu urutan layar proses (langkah tidak berulang/melompat).
  - AC-05.4 Tab Network tidak mencatat permintaan baru setelah klik kirim.
- **Priority:** P0

#### FR-06 — Simulasi Proses Analisis

- **Description:** Layar sementara yang menampilkan proses analisis secara visual dan diberi label simulasi.
- **User Interaction:** Tidak ada; pengunjung menunggu ±2 detik.
- **System Behavior:**
  - Konten (C-09):
    - Badge: **"Simulasi"**
    - Judul: **"Simulasi analisis TesKemas"**
    - Subjudul: **"Tampilan proses ini adalah simulasi. Hasil dihitung dengan aturan kata kunci, bukan AI."**
    - Judul langkah aktif (berganti): "Menyaring 30 jawaban…" → "Mengelompokkan alasan…" → "Menulis ringkasan…"
    - Daftar 3 langkah: "Menyaring jawaban asal", "Mengelompokkan alasan jadi tema", "Menulis ringkasan dan saran". Langkah selesai: titik terisi `#141418` + tanda centang; langkah aktif: titik berbingkai `#FF4D1C`, teks tebal; langkah belum: titik berbingkai `#CFCEC6`, teks `#6B6A63`.
    - Progress bar: 33% → 67% → 100%.
    - Teks: "Langkah 1 dari 3" → "Langkah 2 dari 3" → "Langkah 3 dari 3".
  - Waktu (UD-09): `loadStep` 0 pada t = 0, 1 pada t = 700 ms, 2 pada t = 1.400 ms, `stage = 'result'` pada t = 2.100 ms. Bila reduced motion aktif: 150 ms per langkah (total 450 ms).
  - Wilayah judul langkah memakai `aria-live="polite"`.
  - Semua timer disimpan dan dibersihkan saat komponen di-unmount atau demo di-reset.
  - Tidak ada jawaban yang benar-benar dibuang; ke-30 jawaban dihitung.
- **Input Requirements:** `visitorResponse` beku dari FR-05.
- **Output Requirements:** Transisi ke `result`.
- **Validation Rules:** Hanya bisa dimasuki dari `pick` dengan `choice` terisi.
- **Error States:** Tidak ada (tidak ada proses jaringan yang bisa gagal).
- **Edge Cases:** Pengunjung menggulir ke bagian lain selama loading → proses tetap selesai. Reduced motion (EC-15) → total ≤ 450 ms dan tanpa animasi denyut.
- **Acceptance Criteria:**
  - AC-06.1 Setelah kirim, ketiga langkah tercentang berurutan dan rapor muncul 2,0–2,6 detik setelah klik (reduced motion: ≤ 0,6 detik).
  - AC-06.2 Teks "Simulasi analisis TesKemas" dan subjudul pengungkapan terlihat selama loading.
  - AC-06.3 Layar loading tidak memuat teks "AI TesKemas sedang bekerja", "AI sedang", atau klaim serupa.
  - AC-06.4 Pindah dari demo (unmount) saat loading tidak menimbulkan error/warning di Console.
- **Priority:** P0

#### FR-07 — Perhitungan Suara dan Pemenang

- **Description:** Menghitung jumlah suara, persentase, pemenang, selisih, dan vonis dari 30 jawaban.
- **User Interaction:** Tidak ada (otomatis saat masuk `result`).
- **System Behavior** (fungsi murni `computeVotes(responses)` di `src/lib/analysis.js`):
  1. `responses` = 29 `SAMPLE_RESPONSES` + 1 `visitorResponse` → `total = 30` (BR-01).
  2. `countA` = jumlah `choice === 'A'`; `countB = total − countA`.
  3. `pctA = Math.round(countA / total × 100)`; `pctB = 100 − pctA` (BR-03).
  4. `winner = countB >= countA ? 'B' : 'A'` (BR-04: seri → B). `loser` = desain lainnya.
  5. `gap = |pctA − pctB|`; `isStrong = gap >= 20` (BR-05).
  6. Vonis:
     - `isStrong` → **"Selisih {gap} poin: pemenang cukup kuat untuk dicetak."**
     - tidak → **"Selisih hanya {gap} poin: belum ada pemenang kuat."**
  7. `winnerPct = winner === 'A' ? pctA : pctB`.
  - Catatan pembulatan: `countA × 100 / 30` tidak pernah berakhiran ,5 sehingga `Math.round` tidak ambigu.
- **Input Requirements:** Array 30 respons valid (`choice ∈ {A, B}`).
- **Output Requirements:** `{ total, countA, countB, pctA, pctB, winner, loser, winnerPct, gap, isStrong, verdict }`.
- **Validation Rules:** `total === 30`; `countA + countB === 30`; `pctA + pctB === 100`. Bila salah satu gagal (hanya mungkin karena bug data), fungsi melempar `Error` di mode development (`import.meta.env.DEV`) dan unit test gagal.
- **Error States:** Lihat aturan validasi; di produksi data sudah teruji sehingga kondisi ini tidak terjadi.
- **Edge Cases:** Seri 15–15 (EC-07) tidak mungkin dengan data sekarang (maksimal A = 11) tetapi WAJIB menghasilkan pemenang B, 50%/50%, gap 0, vonis "belum ada pemenang kuat" pada unit test dengan data buatan.
- **Acceptance Criteria:**
  - AC-07.1 Pengunjung memilih A → A 11 suara (37%), B 19 suara (63%), pemenang B, "Selisih 26 poin: pemenang cukup kuat untuk dicetak."
  - AC-07.2 Pengunjung memilih B → A 10 suara (33%), B 20 suara (67%), pemenang B, "Selisih 34 poin: pemenang cukup kuat untuk dicetak."
  - AC-07.3 Unit test dengan data buatan 15 A / 15 B → pemenang B, 50/50, gap 0, isStrong false.
  - AC-07.4 Unit test dengan data buatan 16 A / 14 B → pctA 53, pctB 47, pemenang A, gap 6, isStrong false.
  - AC-07.5 Di semua skenario §15.6, `pctA + pctB = 100` dan `countA + countB = 30`.
- **Priority:** P0

#### FR-08 — Kategorisasi Tema Alasan (Kata Kunci)

- **Description:** Mengelompokkan alasan ke enam tema berdasarkan kata kunci (§15.3), menghitung jumlah per tema dan desain yang paling sering dikaitkan.
- **User Interaction:** Tidak ada.
- **System Behavior** (fungsi murni `computeThemes(responses, themes)`):
  1. Normalisasi alasan: `toLowerCase()`, lalu ganti spasi beruntun dengan satu spasi.
  2. Sebuah respons **cocok** dengan tema bila **salah satu** kata kunci tema muncul sebagai substring alasan yang sudah dinormalisasi.
  3. Satu respons dihitung **satu kali per tema**, dan boleh dihitung di **beberapa tema** (UD-01).
  4. Per tema: `count`, `countA`, `countB`; `side = countA > countB ? 'A' : 'B'` (UD-04: sama → B).
  5. Buang tema dengan `count = 0`.
  6. Urutkan: `count` menurun; bila sama, urutan tabel tema (UD-03).
  7. `allThemes` = daftar lengkap terurut (dipakai FR-09). `topThemes` = 4 teratas (BR-06) untuk ditampilkan.
  8. `share = count / 30` untuk lebar bar.
- **Input Requirements:** 30 respons; konfigurasi `THEMES`.
- **Output Requirements:** `allThemes[]`, `topThemes[]` (panjang 0–4), masing-masing `{ key, label, count, countA, countB, side, share }`.
- **Validation Rules:** `topThemes.length <= 4`; setiap `count >= 1`.
- **Error States:** Tidak ada.
- **Edge Cases:** Alasan "tanpa alasan tertulis" tidak cocok dengan tema apa pun (EC-06). Alasan pengunjung yang tidak cocok (EC-06) tidak menambah tema. Jumlah tema sama (EC-08) → urutan tabel. Kurang dari 4 tema bernilai > 0 → tampilkan yang ada saja. Keterbatasan: negasi ("tidak premium") tetap dihitung "Terlihat premium"; substring bisa salah tangkap ("terasa" → "rasa"). Keterbatasan ini dicatat di README.
- **Acceptance Criteria:**
  - AC-08.1 Data contoh saja (29 respons) menghasilkan: Terlihat premium 9 (B), Terkesan sehat dan alami 6 (B), Warna mencolok di rak 6 (A), Tulisan jelas dan rapi 6 (B), Menggugah selera 4 (A), Unik dan beda 2 (A).
  - AC-08.2 Pengunjung memilih B tanpa alasan → 4 tema teratas: Terlihat premium 9 · Terkesan sehat dan alami 6 · Warna mencolok di rak 6 · Tulisan jelas dan rapi 6 (urutan persis ini).
  - AC-08.3 Pengunjung memilih A + "Warnanya mencolok" → urutan: Terlihat premium 9 · Warna mencolok di rak 7 · Terkesan sehat dan alami 6 · Tulisan jelas dan rapi 6.
  - AC-08.4 Tidak ada nilai tema yang ditulis langsung (hardcode) di komponen rapor; semua berasal dari `computeThemes`.
- **Priority:** P0

#### FR-09 — Ringkasan dan Saran Deterministik

- **Description:** Menyusun kalimat ringkasan dan saran dari hasil FR-07 dan FR-08 dengan template tetap (UD-10).
- **User Interaction:** Tidak ada.
- **System Behavior** (fungsi murni `buildSummary(votes, allThemes)`):
  - `topWin` = tema pertama di `allThemes` dengan `side === winner` (boleh tidak ada).
  - `topLose` = tema pertama di `allThemes` dengan `side === loser` (boleh tidak ada).
  - `labelLower` = `label.toLowerCase()`.
  - **Ringkasan** = gabungan kalimat berikut (dipisah satu spasi):
    1. `Desain {winner} unggul dengan {winnerPct}% suara.`
    2. bila `topWin`: `Tema yang paling sering dikaitkan dengan Desain {winner}: "{topWin.labelLower}" ({topWin.count} orang).`
    3. bila `topLose`: `Tema yang paling sering dikaitkan dengan Desain {loser}: "{topLose.labelLower}".`
  - **Saran:**
    - `isStrong = false` → `Selisihnya tipis, jadi belum ada pemenang kuat. Pertimbangkan redesign yang menggabungkan kekuatan keduanya, lalu uji ulang.`
    - `isStrong = true` dan ada `topLose` → `Cetak Desain {winner}, dan ambil satu kekuatan Desain {loser}: {topLose.labelLower}.` ditambah, bila ada `topWin`: ` Terapkan tanpa menghilangkan kesan "{topWin.labelLower}" yang membuat Desain {winner} unggul.`
    - `isStrong = true` tanpa `topLose` → `Cetak Desain {winner}.`
  - Tanda kutip dalam template memakai tanda kutip lurus `"` seperti tertulis.
- **Input Requirements:** Hasil FR-07, `allThemes` dari FR-08.
- **Output Requirements:** `{ summary: string, advice: string }`.
- **Validation Rules:** Angka di ringkasan harus sama dengan angka di grafik suara dan daftar tema.
- **Error States:** Tidak ada.
- **Edge Cases:** Tidak ada tema untuk sisi pemenang/kalah → kalimat terkait dihilangkan. Selisih tipis (EC-07) → saran redesign.
- **Acceptance Criteria:**
  - AC-09.1 Pengunjung memilih B tanpa alasan → ringkasan persis: `Desain B unggul dengan 67% suara. Tema yang paling sering dikaitkan dengan Desain B: "terlihat premium" (9 orang). Tema yang paling sering dikaitkan dengan Desain A: "warna mencolok di rak".`
  - AC-09.2 Skenario yang sama → saran persis: `Cetak Desain B, dan ambil satu kekuatan Desain A: warna mencolok di rak. Terapkan tanpa menghilangkan kesan "terlihat premium" yang membuat Desain B unggul.`
  - AC-09.3 Pengunjung memilih A + "Terlihat premium" → ringkasan diawali `Desain B unggul dengan 63% suara.` dan menyebut "terlihat premium" (10 orang).
  - AC-09.4 Unit test 15/15 → saran = teks "Selisihnya tipis…".
- **Priority:** P0

#### FR-10 — Tampilan Rapor Kemasan

- **Description:** Menampilkan seluruh hasil dalam satu kartu rapor.
- **User Interaction:** Membaca; berinteraksi dengan FR-11 dan FR-12.
- **System Behavior:** Hasil dihitung **sekali** saat masuk `result` dari `visitorResponse` beku (memo). Urutan isi WAJIB:
  1. **Kepala rapor**
     - Label kecil: "Rapor Kemasan · Uji Duel"
     - Judul (h3, `tabIndex = -1`, menerima fokus — UD-13): **"Pemenang: Desain {winner} ({winnerPct}%)"**
     - Meta: "Keripik pisang · 30 jawaban"
     - Badge: **"Simulasi · 29 Data Contoh + 1 Jawaban Pengunjung"**
  2. **Kartu ringkasan** (aksen oranye)
     - Label: **"Ringkasan otomatis"**; sublabel: **"Disusun dengan aturan kata kunci dari 30 alasan"** (C-09)
     - Teks `summary` (FR-09)
     - Subjudul "Saran untuk UMKM" + teks `advice`
  3. **Hasil suara**
     - Judul "Hasil suara"
     - Baris A: "Desain A · {countA} suara" + "{pctA}%" + bar lebar `pctA%` warna `#FF4D1C`
     - Baris B: "Desain B · {countB} suara" + "{pctB}%" + bar lebar `pctB%` warna `#141418`
     - Kalimat `verdict` (FR-07)
     - Bar bersifat dekoratif (`aria-hidden="true"`); angka tetap tertulis sebagai teks.
  4. **Tema alasan terbanyak**
     - Judul "Tema alasan terbanyak"; sublabel **"Dikelompokkan dengan kata kunci dari alasan tertulis"** (C-09)
     - Untuk tiap `topThemes` (maks. 4): label tema; chip **"Pemilih {side}"** (A: latar `#FFE3D9` teks `#8A2A0B`; B: latar `#E6E5DF` teks `#141418`); teks **"{count} orang"**; bar lebar `share × 100%` (warna A `#FF4D1C`, B `#141418`, `aria-hidden`).
  5. **Jawaban pengunjung**
     - Judul "Jawabanmu ikut dihitung"
     - Teks: `Desain {choice} · “{reason}”` (tanda kutip melengkung). `reason` adalah alasan beku (bisa "tanpa alasan tertulis").
     - Bila alasan pengunjung tertulis (bukan "tanpa alasan tertulis") dan tidak cocok dengan tema mana pun (UD-07): catatan **"Alasanmu tidak cocok dengan tema kata kunci mana pun, tetapi pilihanmu tetap dihitung."**
  6. **Masukan kegunaan** (FR-11)
  7. **Tombol "Ulangi uji"** (FR-12)
  8. **Catatan kaki pengungkapan** (FR-13)
- **Input Requirements:** Hasil FR-07, FR-08, FR-09, `visitorResponse`.
- **Output Requirements:** Kartu rapor sesuai urutan di atas.
- **Validation Rules:** Semua angka di kartu berasal dari satu objek `report` yang sama.
- **Error States:** Tidak ada.
- **Edge Cases:** Alasan pengunjung sangat panjang → membungkus. Kurang dari 4 tema → daftar lebih pendek tanpa baris kosong.
- **Acceptance Criteria:**
  - AC-10.1 Urutan blok rapor sesuai butir 1–8.
  - AC-10.2 Persentase di judul rapor sama dengan persentase desain pemenang di "Hasil suara".
  - AC-10.3 Jumlah suara A + B yang tertulis = 30.
  - AC-10.4 Setelah rapor tampil, fokus keyboard berada di judul rapor.
  - AC-10.5 Tidak ada teks "Ringkasan AI" atau "Dikelompokkan AI" di rapor.
  - AC-10.6 Alasan "kemasannya lucu" (tidak cocok) memunculkan catatan UD-07; alasan kosong tidak memunculkannya.
- **Priority:** P0

#### FR-11 — Tombol Masukan Kegunaan Ringkasan

- **Description:** Pengunjung bisa menilai apakah ringkasan membantu.
- **User Interaction:** Klik **"Ya"** atau **"Kurang"** di bawah pertanyaan **"Ringkasan ini membantu?"**.
- **System Behavior:** `feedback = 'ya' | 'kurang'`; kedua tombol diganti teks **"Terima kasih atas masukanmu. Di prototipe ini, masukan tidak disimpan."** (C-10). Tidak ada penyimpanan atau pengiriman. Nilai direset menjadi `null` oleh FR-12 (UD-12).
- **Input Requirements:** Klik salah satu tombol.
- **Output Requirements:** Pesan terima kasih.
- **Validation Rules:** Hanya satu klik dihitung; setelahnya tombol tidak dirender.
- **Error States:** Tidak ada.
- **Edge Cases:** Klik sangat cepat dua tombol → yang pertama berlaku; tombol kedua sudah hilang.
- **Acceptance Criteria:**
  - AC-11.1 Klik "Ya" menampilkan teks terima kasih dan menghilangkan kedua tombol.
  - AC-11.2 Setelah "Ulangi uji" lalu kirim lagi, tombol "Ya/Kurang" muncul kembali.
  - AC-11.3 Tidak ada permintaan jaringan atau penulisan storage setelah klik.
- **Priority:** P0

#### FR-12 — Ulangi Uji

- **Description:** Mengembalikan demo ke kondisi awal.
- **User Interaction:** Klik **"Ulangi uji"**.
- **System Behavior:**
  - Set `stage = 'pick'`, `choice = null`, `reason = ''`, `loadStep = 0`, `feedback = null`, `visitorResponse = null`; bersihkan timer.
  - Gulir bagian `#coba` ke tampilan (halus, kecuali reduced motion) dan pindahkan fokus ke judul demo "Jadilah panelis ke-30" (UD-13).
  - State fitur lain (kalkulator, tab, FAQ, formulir) tidak berubah.
  - Data contoh tidak berubah; tidak ada akumulasi jawaban pengunjung sebelumnya (setiap sesi selalu 29 + 1).
- **Input Requirements:** Klik tombol.
- **Output Requirements:** Demo kembali ke tampilan FR-01 dengan tombol kirim nonaktif.
- **Validation Rules:** Tidak ada.
- **Error States:** Tidak ada.
- **Edge Cases:** Ulangi lalu kirim pilihan berbeda (EC-09) → total tetap 30, bukan 31.
- **Acceptance Criteria:**
  - AC-12.1 Setelah "Ulangi uji", tidak ada kartu terpilih, kolom alasan kosong, tombol kirim "Pilih desain dulu".
  - AC-12.2 Kirim A, ulangi, kirim B → rapor kedua menunjukkan A 10 / B 20 (bukan 11/21 atau total 31).
  - AC-12.3 Nilai kalkulator dan isi formulir yang sudah diisi tidak berubah setelah "Ulangi uji".
- **Priority:** P0

#### FR-13 — Pengungkapan Simulasi

- **Description:** Memastikan pengunjung tahu bahwa data contoh dan analisis adalah simulasi (BR-07, Master §3.1–3.2).
- **User Interaction:** Membaca.
- **System Behavior:** Teks berikut WAJIB tampil:
  1. Badge **"Simulasi · 29 Data Contoh + 1 Jawaban Pengunjung"** di pengantar demo (CR-04) **dan** di kepala rapor (FR-10).
  2. Catatan di bawah tombol kirim (FR-05).
  3. Subjudul layar loading (FR-06).
  4. Catatan kaki rapor: **"Simulasi prototipe: 29 jawaban contoh buatan tim + jawabanmu. Tema, ringkasan, dan saran disusun dengan aturan kata kunci, bukan model AI. Pada layanan yang diusulkan, ringkasan direncanakan ditulis oleh model AI."**
  - DILARANG di area demo (`#coba`): teks yang menyatakan AI sedang/sudah memproses jawaban pengunjung, termasuk "AI TesKemas sedang bekerja", "Ringkasan AI", "Dikelompokkan AI", "membantu AI".
  - Teks yang menjelaskan **layanan yang diusulkan** di luar demo (CR-03 langkah 4, CR-05 kartu Uji Duel, FAQ no. 3) boleh menyebut AI.
- **Input Requirements:** Tidak ada.
- **Output Requirements:** Teks pengungkapan di atas.
- **Validation Rules:** Badge memakai teks persis.
- **Error States:** Tidak ada.
- **Edge Cases:** Layar sempit → badge boleh membungkus ke dua baris, teks tidak dipotong (tanpa ellipsis).
- **Acceptance Criteria:**
  - AC-13.1 Badge muncul dua kali (pengantar demo dan rapor) dengan teks persis.
  - AC-13.2 Pencarian teks di DOM `#coba` (semua tahap) tidak menemukan frasa terlarang.
  - AC-13.3 Catatan kaki rapor terlihat tanpa perlu interaksi tambahan.
- **Priority:** P0

---

### F-02 — Simulasi Biaya Sebelum Cetak

Panel kalkulator berada di dalam bagian `#masalah`, di bawah tiga kartu masalah, berlatar gelap `#141418` dengan teks `#F4F4F0`.

#### FR-14 — Input Harga Cetak per Kemasan

- **Description:** Slider untuk harga cetak per kemasan.
- **User Interaction:** Geser slider, atau fokus lalu tekan panah kiri/kanan/atas/bawah, Home, End.
- **System Behavior:** `<input type="range">` berlabel **"Harga cetak per kemasan"**; `min = 500`, `max = 10000`, `step = 500`, nilai awal `2000`. Nilai tampil di samping label dalam format Rupiah ("Rp2.000"). `aria-valuetext` = teks Rupiah yang sama. Warna aksen `#FF4D1C`. Perubahan dibaca dari event `input` (bukan hanya `change`) sehingga hasil ikut bergerak saat slider digeser.
- **Input Requirements:** Bilangan bulat 500–10.000 kelipatan 500.
- **Output Requirements:** `price` (number).
- **Validation Rules:** Dibatasi kontrol asli; tidak ada input teks bebas.
- **Error States:** Tidak ada.
- **Edge Cases:** Nilai minimum Rp500 dan maksimum Rp10.000 (EC-10) bisa dicapai dengan mouse dan keyboard.
- **Acceptance Criteria:**
  - AC-14.1 Nilai awal tampil "Rp2.000".
  - AC-14.2 Tekan Home → "Rp500"; tekan End → "Rp10.000".
  - AC-14.3 Satu kali panah kanan dari Rp2.000 → "Rp2.500".
- **Priority:** P1

#### FR-15 — Pilihan Jumlah Minimum Cetak

- **Description:** Empat pilihan jumlah minimum cetak.
- **User Interaction:** Klik salah satu tombol **"100 pcs"**, **"250 pcs"**, **"500 pcs"**, **"1.000 pcs"**.
- **System Behavior:** Grup tombol berlabel **"Jumlah minimum cetak"** (`role="group"` + `aria-labelledby`); tiap tombol `aria-pressed`. Nilai awal 500. Tepat satu terpilih. Terpilih: latar `#FF4D1C`, teks `#141418`, bingkai `#FF4D1C`. Tidak terpilih: latar transparan, teks `#F4F4F0`, bingkai `#6B6A70`.
- **Input Requirements:** Salah satu dari 100, 250, 500, 1000.
- **Output Requirements:** `qty` (number).
- **Validation Rules:** Hanya empat nilai itu.
- **Error States:** Tidak ada.
- **Edge Cases:** Klik tombol yang sudah terpilih → tidak berubah.
- **Acceptance Criteria:**
  - AC-15.1 Saat dimuat, "500 pcs" ber-`aria-pressed="true"`.
  - AC-15.2 Klik "1.000 pcs" → hanya tombol itu yang terpilih.
- **Priority:** P1

#### FR-16 — Perhitungan dan Tampilan Hasil Simulasi Biaya

- **Description:** Menghitung estimasi biaya cetak dan membandingkannya dengan harga Uji Duel (BR-11), dengan framing perbandingan biaya (C-06).
- **User Interaction:** Tidak ada aksi khusus; hasil berubah saat FR-14/FR-15 berubah.
- **System Behavior** (fungsi murni di `src/lib/calculator.js`):
  - `printingCost = price × qty`
  - `testingFee = 49000` (konstanta dari konfigurasi harga)
  - `comparisonPct = testingFee ÷ printingCost × 100`
  - Format Rupiah: `"Rp" + Math.round(n).toLocaleString('id-ID')` → "Rp1.000.000".
  - Format persen: `comparisonPct.toLocaleString('id-ID', { maximumFractionDigits: 1 }) + "%"` (UD-05) → "4,9%".
  - Tampilan panel:
    - Judul panel: **"Simulasi Biaya Sebelum Cetak"**
    - Output 1: label **"Estimasi biaya cetak per desain"**, nilai `printingCost`.
    - Output 2: label **"Biaya uji yang diusulkan (Uji Duel)"**, nilai **"Rp49.000"**, keterangan **"Harga usulan"**.
    - Output 3: label **"Perbandingan biaya"**, kalimat **"Biaya Uji Duel Rp49.000 setara {comparisonPct} dari estimasi biaya cetak."** + bar lebar `min(100, comparisonPct)%` (`aria-hidden`).
    - Catatan: **"Angka ini hanya perbandingan biaya, bukan peluang gagal atau besarnya risiko."**
  - Hasil diperbarui seketika tanpa tombol hitung. Wilayah hasil memakai `aria-live="polite"`.
  - Teks referensi "Hitung risiko salah cetakmu" dan "Uang yang dipertaruhkan per desain" **tidak dipakai** (C-06).
- **Input Requirements:** `price`, `qty`.
- **Output Requirements:** `printingCost`, `testingFee`, `comparisonPct` dalam format di atas.
- **Validation Rules:** `printingCost ≥ 50.000` selalu (500 × 100), sehingga `comparisonPct ≤ 98` dan tidak pernah dibagi nol.
- **Error States:** Tidak ada.
- **Edge Cases:** Nilai ekstrem (EC-10): Rp500 × 100 → Rp50.000 dan 98%; Rp10.000 × 1.000 → Rp10.000.000 dan 0,5%. Pembulatan "2,45" → "2,5%".
- **Acceptance Criteria:**
  - AC-16.1 Rp2.000 × 500 pcs → "Rp1.000.000" dan "4,9%" (kriteria Konsep §10).
  - AC-16.2 Rp500 × 100 pcs → "Rp50.000" dan "98%".
  - AC-16.3 Rp10.000 × 1.000 pcs → "Rp10.000.000" dan "0,5%".
  - AC-16.4 Rp2.000 × 1.000 pcs → "Rp2.000.000" dan "2,5%".
  - AC-16.5 Menggeser slider memperbarui ketiga output tanpa klik tambahan.
  - AC-16.6 Teks "Simulasi Biaya Sebelum Cetak" tampil; kata "risiko" hanya muncul di kalimat catatan penyangkalan.
- **Priority:** P1

---

### F-03 — User Role Tabs

#### FR-17 — Tab Peran

- **Description:** Empat tab yang menampilkan isi khusus per peran.
- **User Interaction:** Klik tab; (SEBAIKNYA, P2) panah kiri/kanan berpindah tab saat fokus di daftar tab.
- **System Behavior:**
  - Bagian berlabel "Untuk siapa", judul **"Empat pihak, satu tujuan: kemasan yang laku"**.
  - Pola ARIA tabs: wadah `role="tablist"`, tiap tab `<button role="tab" aria-selected aria-controls>`, panel `role="tabpanel" aria-labelledby`.
  - Tab awal: indeks 0 (UMKM). Tab aktif: latar `#141418`, teks putih. Tidak aktif: latar putih, teks `#141418`, bingkai `#CFCEC6`.
  - Isi panel (dari referensi desain), tepat 4 peran:

| Tab | Judul | Deskripsi | 3 manfaat | Tombol |
| --- | --- | --- | --- | --- |
| UMKM | Cetak dengan yakin, bukan menebak | Unggah 2–3 desain kemasan dan dapatkan Rapor Kemasan dari 30 calon pembeli muda dalam 24 jam. | Harga mulai Rp39.000 per uji, lebih murah dari salah cetak · Tahu desain pemenang beserta alasannya · Desain kalah? Pesan redesign lalu uji ulang | Daftar sebagai UMKM |
| Lembaga pembina | Ukur dampak program kemasan | Inkubator, program BUMN, dan dinas bisa membuktikan desain baru UMKM binaan memang lebih disukai pembeli. | Uji sebelum–sesudah untuk hingga 30 UMKM per angkatan · Satu laporan dampak untuk seluruh program · Paket Rp3 juta per angkatan (usulan) | Daftar sebagai lembaga |
| Panelis | Suaramu menentukan produk lokal | Jawab uji 1–2 menit dari ponsel dan kumpulkan poin yang bisa ditukar pulsa atau saldo. | Untuk usia 18 tahun ke atas · Poin hanya untuk jawaban yang valid · Pelajar ikut lewat kerja sama sekolah dengan izin orang tua | Daftar sebagai panelis |
| Desainer muda | Dapat order dan bukti karya | Terima order redesign dari UMKM yang desainnya kalah uji, lalu buktikan hasilmu lewat uji ulang. | Menerima 80% dari nilai order · Dana ditahan aman sampai UMKM menerima hasil · Portofolio dengan bukti, misalnya “menang 70% di panel” | Daftar sebagai desainer |

  - Label tab memakai "Lembaga pembina" (huruf kecil di kata kedua, sesuai referensi). Master Prompt menulis "Lembaga Pembina"; maknanya sama.
- **Input Requirements:** Klik tab.
- **Output Requirements:** `activeTab ∈ {0,1,2,3}`; panel sesuai.
- **Validation Rules:** Tepat satu tab `aria-selected="true"`.
- **Error States:** Tidak ada.
- **Edge Cases:** Berpindah peran berulang (EC-12) → panel selalu sesuai tab terakhir. Layar 390 px → tab membungkus ke dua baris; setiap tab ≥ 44 px tinggi.
- **Acceptance Criteria:**
  - AC-17.1 Saat dimuat, tab UMKM aktif dan panel menampilkan "Cetak dengan yakin, bukan menebak".
  - AC-17.2 Klik "Panelis" → panel menampilkan "Suaramu menentukan produk lokal" dan 3 manfaat panelis.
  - AC-17.3 Hanya ada 4 tab.
- **Priority:** P1

#### FR-18 — Tombol "Daftar sebagai …" pada Tab

- **Description:** Tombol di panel tab membawa pengunjung ke formulir dengan peran sudah terpilih.
- **User Interaction:** Klik tombol daftar di panel aktif.
- **System Behavior:**
  - Elemen `<a href="#daftar">` dengan handler klik.
  - Set `waitlistRole` sesuai pemetaan: UMKM → `UMKM`; Lembaga pembina → `Lembaga`; Panelis → `Panelis`; Desainer muda → `Desainer`.
  - Set `waitlistSubmitted = false` (formulir tampil lagi bila sebelumnya sudah sukses); nilai Nama dan Kontak yang sudah diketik dipertahankan; pesan galat yang sudah tampil tetap ada sampai field terkait diubah (FR-21).
  - Gulir ke `#daftar` (halus kecuali reduced motion), lalu fokus ke kolom **Nama**.
- **Input Requirements:** Klik.
- **Output Requirements:** Formulir tampil dengan peran terpilih.
- **Validation Rules:** Nilai peran harus salah satu dari 4 nilai `<select>`.
- **Error States:** Tidak ada.
- **Edge Cases:** Pengunjung sudah mengubah `<select>` manual, lalu klik tombol tab lain → nilai tab terakhir yang berlaku (EC-12). Formulir sudah sukses → kembali ke formulir (EC-13).
- **Acceptance Criteria:**
  - AC-18.1 Tab "Desainer muda" → klik "Daftar sebagai desainer" → halaman di `#daftar`, `<select>` bernilai "Desainer", fokus di kolom Nama.
  - AC-18.2 Ulangi untuk 4 tab; masing-masing memilih peran yang benar.
  - AC-18.3 Setelah pesan sukses tampil, klik tombol daftar di tab mana pun menampilkan formulir lagi dengan peran baru.
- **Priority:** P1

---

### F-04 — FAQ Accordion

#### FR-19 — Akordeon FAQ

- **Description:** Lima pertanyaan umum yang bisa dibuka-tutup, hanya satu terbuka.
- **User Interaction:** Klik/Enter/Space pada pertanyaan.
- **System Behavior:**
  - Label "Pertanyaan umum", judul **"Yang sering ditanyakan"**.
  - State `openFaq`: awal `0` (pertanyaan pertama terbuka).
  - Klik pertanyaan `i`: bila `openFaq === i` → `openFaq = -1` (semua tertutup); bila tidak → `openFaq = i` (yang lain otomatis tertutup).
  - Setiap pertanyaan adalah `<button aria-expanded aria-controls>` di dalam heading (h3); jawaban di wilayah dengan atribut `hidden` saat tertutup.
  - Ikon: "+" saat tertutup (latar `#ECEBE5`, teks `#141418`), "−" (U+2212) saat terbuka (latar `#141418`, teks putih). Ikon `aria-hidden`.
  - Isi (dari dokumen konsep §6, teks lengkap dari referensi desain; DILARANG menambah pertanyaan):

| No | Pertanyaan | Jawaban |
| --- | --- | --- |
| 1 | Siapa yang membayar? | UMKM membayar per uji atau paket, mulai Rp39.000. Lembaga pembina bisa membayar Paket Lembaga untuk seluruh UMKM binaannya. Semua harga masih usulan pada tahap konsep. |
| 2 | Kenapa panelis mau menjawab dengan jujur? | Poin hanya diberikan untuk jawaban valid. Jawaban yang terlalu cepat, gagal pertanyaan jebakan, atau berasal dari akun ganda dibuang. Panelis juga punya skor kepercayaan. |
| 3 | Apa bedanya dengan polling Instagram? | Polling Instagram dijawab pengikut sendiri dan tanpa alasan terstruktur. Di TesKemas, panel dipilih sesuai target pasar, alasannya dirangkum AI, dan ada jalur langsung ke redesign. |
| 4 | Apakah desain saya aman? | Panelis menyetujui aturan kerahasiaan, gambar diberi tanda air, dan uji bisa dibatasi untuk panel tertentu saja. |
| 5 | Bagaimana desainer dibayar? | Desainer menerima 80% dari nilai order dan TesKemas 20%. Dana dari UMKM ditahan dulu, lalu diteruskan ke desainer setelah UMKM menerima hasilnya. |

- **Input Requirements:** Klik pertanyaan.
- **Output Requirements:** `openFaq ∈ {-1, 0..4}`.
- **Validation Rules:** Paling banyak satu `aria-expanded="true"`.
- **Error States:** Tidak ada.
- **Edge Cases:** Klik pertanyaan yang sedang terbuka → semua tertutup. Jawaban panjang di 390 px membungkus.
- **Acceptance Criteria:**
  - AC-19.1 Saat dimuat, hanya pertanyaan 1 terbuka dengan ikon "−".
  - AC-19.2 Klik pertanyaan 3 → pertanyaan 3 terbuka, pertanyaan 1 tertutup.
  - AC-19.3 Klik pertanyaan 3 lagi → tidak ada yang terbuka; semua ikon "+".
  - AC-19.4 Tepat 5 pertanyaan dengan teks sesuai tabel.
- **Priority:** P1

---

### F-05 — Prototype Waitlist Form

#### FR-20 — Field Formulir

- **Description:** Formulir daftar tunggu prototipe dengan tiga field.
- **User Interaction:** Memilih peran, mengisi nama dan kontak, klik **"Gabung daftar tunggu"**.
- **System Behavior:**
  - `<form noValidate>` dengan `onSubmit` yang memanggil `preventDefault()` (tidak ada pengiriman, tidak ada reload).
  - Field 1: `<select>` berlabel **"Saya mendaftar sebagai"**. Opsi (nilai → teks): `UMKM` → "UMKM", `Panelis` → "Panelis (18+)", `Desainer` → "Desainer", `Lembaga` → "Lembaga pembina". Nilai awal `UMKM` (BR-10).
  - Field 2: `<input type="text" autocomplete="name">` berlabel **"Nama"**.
  - Field 3: `<input type="text" autocomplete="off">` berlabel **"Email atau WhatsApp"**.
  - Tombol submit **"Gabung daftar tunggu"**.
  - Teks di bawah tombol (selalu tampil): **"Prototipe: data hanya tampil di layar ini dan tidak dikirim atau disimpan ke mana pun."**
  - `waitlistRole` disimpan di komponen induk (App) karena juga diubah FR-18.
- **Input Requirements:** Peran, nama, kontak.
- **Output Requirements:** State `{ role, name, contact }`.
- **Validation Rules:** Lihat FR-21.
- **Error States:** Lihat FR-21.
- **Edge Cases:** Tekan Enter di kolom Nama/Kontak → menjalankan submit (perilaku form asli) dengan validasi FR-21.
- **Acceptance Criteria:**
  - AC-20.1 Saat dimuat, `<select>` bernilai UMKM dan menampilkan 4 opsi sesuai urutan.
  - AC-20.2 Setiap field punya `<label>` terhubung.
  - AC-20.3 Submit tidak memuat ulang halaman dan tidak membuat permintaan jaringan.
- **Priority:** P1

#### FR-21 — Validasi Formulir

- **Description:** Validasi sisi klien dengan pesan kontekstual per field.
- **User Interaction:** Klik submit dengan isian tidak lengkap/tidak valid.
- **System Behavior:** Validasi dijalankan saat submit:
  1. `name.trim() === ''` → galat Nama: **"Isi nama dulu, ya."**
  2. `contact.trim() === ''` → galat Kontak: **"Isi email atau nomor WhatsApp dulu, ya."**
  3. Kontak tidak kosong tetapi bukan email valid **dan** bukan nomor WhatsApp valid (UD-02) → galat Kontak: **"Format belum benar. Contoh: nama@email.com atau 081234567890."**
  - **Email valid:** `contact.trim()` cocok dengan `^[^\s@]+@[^\s@]+\.[^\s@]+$`.
  - **WhatsApp valid:** setelah menghapus spasi, tanda hubung, titik, dan tanda kurung, cocok dengan `^(\+62|62|0)8[0-9]{7,11}$`.
  - Galat tampil tepat di bawah field terkait, warna teks `#C93A0F`, field diberi `aria-invalid="true"` dan `aria-describedby` ke pesan galat.
  - Fokus pindah ke field pertama yang galat.
  - Galat sebuah field hilang saat nilainya diubah.
  - Nama tidak divalidasi formatnya (huruf, angka, simbol diterima).
- **Input Requirements:** `name`, `contact`.
- **Output Requirements:** `errors = { name?: string, contact?: string }`.
- **Validation Rules:** Seperti di atas.
- **Error States:** Tiga pesan di atas.
- **Edge Cases:** Field kosong semua (EC-11) → dua galat sekaligus, fokus ke Nama. Kontak "081234567890" valid; "+62 812-3456-7890" valid; "62812345" tidak valid (terlalu pendek); "nama@email" tidak valid; "budi@mail.co.id" valid (EC-11b).
- **Acceptance Criteria:**
  - AC-21.1 Submit kosong → dua pesan galat tampil dan fokus di kolom Nama.
  - AC-21.2 Nama terisi, kontak "abc" → hanya galat format kontak.
  - AC-21.3 Contoh valid/tidak valid di Edge Cases memberi hasil persis seperti tertulis.
  - AC-21.4 Mengetik di kolom yang galat menghilangkan pesan galatnya.
- **Priority:** P1

#### FR-22 — Pesan Sukses dan Pengungkapan

- **Description:** Konfirmasi setelah validasi lolos, dengan teks jujur (C-07).
- **User Interaction:** Membaca pesan.
- **System Behavior:**
  - `waitlistSubmitted = true`; formulir diganti panel sukses.
  - Judul (`tabIndex = -1`, menerima fokus): **"Terima kasih, {nama}!"** dengan `nama = name.trim()`.
  - Teks: **"Pendaftaranmu sebagai {roleLabel} berhasil disimulasikan. Data ini tidak disimpan."** dengan `roleLabel`: `UMKM` → "UMKM", `Panelis` → "panelis", `Desainer` → "desainer", `Lembaga` → "lembaga pembina".
  - Nama ditampilkan sebagai teks biasa (escape otomatis React; DILARANG `dangerouslySetInnerHTML`).
  - Tidak ada `fetch`, `localStorage`, `sessionStorage`, cookie.
  - Formulir hanya muncul kembali lewat FR-18 atau memuat ulang halaman.
- **Input Requirements:** Data lolos validasi.
- **Output Requirements:** Panel sukses.
- **Validation Rules:** Hanya tampil jika FR-21 lolos.
- **Error States:** Tidak ada.
- **Edge Cases:** Nama berisi `<script>` → tampil apa adanya sebagai teks (EC-14). Muat ulang halaman → formulir kosong kembali (bukti tidak disimpan).
- **Acceptance Criteria:**
  - AC-22.1 Nama "Rina", peran Panelis, kontak valid → "Terima kasih, Rina!" dan "Pendaftaranmu sebagai panelis berhasil disimulasikan. Data ini tidak disimpan."
  - AC-22.2 Setelah sukses, Application › Storage di DevTools kosong untuk domain situs.
  - AC-22.3 Nama `<b>x</b>` ditampilkan sebagai teks literal.
  - AC-22.4 Teks "tercatat" dan "kami kabari" tidak muncul di bagian `#daftar`.
- **Priority:** P1

---

### F-06 — Navigation and Micro-interactions

#### FR-23 — Navigasi Menempel dan Anchor

- **Description:** Menu atas yang selalu terlihat dan menuju setiap bagian.
- **User Interaction:** Klik logo, link, atau tombol menu.
- **System Behavior:**
  - `<header>` dengan `position: sticky; top: 0; z-index: 10`, latar `rgba(244,244,240,0.94)`, garis bawah 1 px `#DEDDD6`.
  - Isi `<nav aria-label="Navigasi utama">`: logo (ikon + "TesKemas") → `#top`; link "Masalah" → `#masalah`, "Cara kerja" → `#cara-kerja`, "Coba jadi panelis" → `#coba`, "Harga" → `#harga`, "Untuk siapa" → `#untuk-siapa`, "FAQ" → `#faq`; tombol "Gabung daftar tunggu" → `#daftar`.
  - Semua tujuan memakai `<a href="#…">`.
  - Setiap link punya area klik ≥ 44 px tinggi.
  - Layout 390 px mengikuti UD-08.
- **Input Requirements:** Klik.
- **Output Requirements:** Halaman bergulir ke bagian tujuan.
- **Validation Rules:** Setiap `href="#x"` di halaman harus punya elemen `id="x"`.
- **Error States:** Tidak ada.
- **Edge Cases:** Halaman dibuka dengan hash (mis. `/#faq`) → langsung di FAQ dengan judul tidak tertutup header.
- **Acceptance Criteria:**
  - AC-23.1 Ketujuh tujuan menu dan logo menuju bagian yang benar.
  - AC-23.2 Header tetap terlihat saat menggulir di 390 px dan 1440 px.
  - AC-23.3 Skrip pengecekan (TC-35) menemukan 0 anchor tanpa target.
- **Priority:** P1

#### FR-24 — Scroll Halus dan Offset Header

- **Description:** Perpindahan antarbagian bergulir halus dan judul bagian tidak tertutup header.
- **User Interaction:** Klik anchor.
- **System Behavior:** `html { scroll-behavior: smooth; }`; setiap `section[id]` diberi `scroll-margin-top` sebesar tinggi header + 8 px (nilai lewat variabel CSS `--header-offset`, disesuaikan untuk mobile dan desktop setelah diukur). Reduced motion → `scroll-behavior: auto`.
- **Input Requirements:** Klik anchor.
- **Output Requirements:** Judul bagian terlihat penuh di bawah header.
- **Validation Rules:** Tidak ada.
- **Error States:** Tidak ada.
- **Edge Cases:** Header lebih tinggi di mobile (membungkus) → offset mobile lebih besar.
- **Acceptance Criteria:**
  - AC-24.1 Setelah klik setiap link menu, judul bagian tujuan terlihat penuh (tidak tertutup header) di 390 px dan 1440 px.
  - AC-24.2 Dengan reduced motion aktif, perpindahan langsung tanpa animasi.
- **Priority:** P1

#### FR-25 — Status Interaksi Tombol dan Kartu

- **Description:** Umpan balik visual pada tombol dan kartu.
- **User Interaction:** Hover, tekan, fokus keyboard.
- **System Behavior:**
  - Tombol (`.btn`): hover `translateY(-1px)`; aktif `scale(0.98)`; transisi 150 ms. Tombol `disabled` tanpa efek.
  - Kartu (`.lift`) di Masalah, Cara kerja, Harga: hover `translateY(-4px)` + bayangan `0 12px 28px rgba(20,20,24,0.12)`; transisi 200 ms. SEBAIKNYA hanya di `@media (hover: hover)`.
  - Pill/chip (tombol alasan cepat, jumlah cetak, tab): hover bingkai `#141418` (pada latar terang).
  - Fokus keyboard semua elemen interaktif: `outline: 3px solid #2B44FF; outline-offset: 2px` lewat `:focus-visible` (kolom input juga saat `:focus`).
- **Input Requirements:** Pointer / keyboard.
- **Output Requirements:** Efek visual.
- **Validation Rules:** Tidak ada.
- **Error States:** Tidak ada.
- **Edge Cases:** Perangkat sentuh tanpa hover → tidak ada efek "macet".
- **Acceptance Criteria:**
  - AC-25.1 Menekan Tab dari atas halaman memperlihatkan outline biru di setiap elemen interaktif secara berurutan.
  - AC-25.2 Hover kartu harga mengangkat kartu; hover tombol kirim yang `disabled` tidak menggerakkannya.
- **Priority:** P1 (status fokus dan disabled) · P2 (animasi hover/press)

#### FR-26 — Dukungan Reduced Motion

- **Description:** Menghormati pengaturan "kurangi animasi" di perangkat.
- **User Interaction:** Tidak ada (pengaturan OS/browser).
- **System Behavior:**
  - `@media (prefers-reduced-motion: reduce)`: matikan semua `transition` dan `transform` hover/press, animasi denyut (pulse), dan scroll halus.
  - Hook `usePrefersReducedMotion()` membaca `matchMedia('(prefers-reduced-motion: reduce)')` dan mendengarkan perubahannya; dipakai FR-06 (durasi) dan FR-12/FR-18 (gaya gulir).
- **Input Requirements:** Preferensi sistem.
- **Output Requirements:** Antarmuka tanpa gerak.
- **Validation Rules:** Tidak ada.
- **Error States:** `matchMedia` tidak tersedia → anggap `false`.
- **Edge Cases:** Pengaturan diubah saat halaman terbuka → berlaku tanpa memuat ulang.
- **Acceptance Criteria:**
  - AC-26.1 Dengan emulasi `prefers-reduced-motion: reduce` di DevTools, hover kartu tidak bergerak dan scroll anchor langsung melompat.
  - AC-26.2 Dengan emulasi yang sama, rapor muncul ≤ 0,6 detik setelah kirim.
- **Priority:** P1

## 12. User Stories

| ID | Persona | Cerita | Requirement | Diterima bila |
| --- | --- | --- | --- | --- |
| US-01 | Juri | Sebagai juri, saya ingin langsung mencoba demo dari Hero supaya bisa menilai fungsionalitas dalam 30 detik | CR-01, FR-23 | Klik "Coba jadi panelis (30 detik)" membawa ke `#coba` (AC-23.1) |
| US-02 | Juri | Sebagai juri, saya ingin memilih desain dan mengirim jawaban supaya bisa merasakan peran panelis | FR-01 – FR-05 | AC-02.1, AC-05.2 |
| US-03 | Juri | Sebagai juri, saya ingin melihat Rapor Kemasan yang angkanya ikut berubah karena jawaban saya, supaya yakin demonya bukan gambar statis | FR-07 – FR-10 | Memilih A memberi 11/19, memilih B memberi 10/20 (AC-07.1, AC-07.2) |
| US-04 | Juri | Sebagai juri, saya ingin tahu dengan jelas bagian mana yang simulasi, supaya tidak merasa disesatkan | FR-13, CR-04, CR-05 | AC-13.1, AC-13.2 |
| US-05 | Juri | Sebagai juri, saya ingin bisa mengulang demo dengan pilihan lain | FR-12 | AC-12.2 |
| US-06 | Pemilik UMKM | Sebagai pemilik UMKM, saya ingin membandingkan biaya cetak saya dengan biaya uji, supaya tahu besar biayanya | FR-14 – FR-16 | AC-16.1, AC-16.5 |
| US-07 | Pemilik UMKM | Sebagai pemilik UMKM, saya ingin melihat harga usulan setiap jenis uji | CR-05 | 4 kartu + badge "Harga usulan · tahap konsep" tampil |
| US-08 | Lembaga pembina | Sebagai pengelola program pembina, saya ingin membaca manfaat TesKemas untuk lembaga lalu mencoba mendaftar sebagai lembaga | FR-17, FR-18 | AC-18.2 (tab Lembaga → `<select>` "Lembaga") |
| US-09 | Calon panelis | Sebagai calon panelis, saya ingin tahu syarat dan imbalan panelis | FR-17, FR-19 | Tab Panelis menampilkan "Untuk usia 18 tahun ke atas"; FAQ 2 bisa dibuka |
| US-10 | Desainer muda | Sebagai desainer muda, saya ingin tahu bagi hasil order redesign | FR-17, FR-19 | Tab Desainer muda menampilkan "Menerima 80% dari nilai order"; FAQ 5 bisa dibuka |
| US-11 | Semua | Sebagai pengunjung, saya ingin mencoba formulir daftar tunggu dan tahu bahwa data saya tidak disimpan | FR-20 – FR-22 | AC-22.1, AC-22.2 |
| US-12 | Semua | Sebagai pengguna keyboard, saya ingin memakai seluruh halaman tanpa mouse | FR-02, FR-25, Section 19 | AC-02.4, AC-25.1 |
| US-13 | Semua | Sebagai pengguna yang sensitif gerakan, saya ingin halaman tidak beranimasi | FR-26 | AC-26.1 |
| US-14 | Semua | Sebagai pengguna HP, saya ingin halaman nyaman dibaca tanpa geser ke samping | Section 18 | AC-G-01 |

## 13. User Flows

### 13.1 Alur utama pengunjung

```mermaid
flowchart TD
    A([Buka halaman]) --> B[Hero]
    B -->|"Coba jadi panelis (30 detik)"| D[Demo #coba]
    B -->|"Lihat cara kerjanya"| C[Cara kerja]
    B -->|scroll| M[Masalah + Simulasi Biaya]
    M --> C --> D
    D --> R[Rapor Kemasan]
    R --> U[Untuk siapa]
    U -->|"Daftar sebagai …"| W[Formulir daftar tunggu]
    U --> H[Harga] --> F[FAQ] --> W
    W --> S([Pesan sukses simulasi])
```

### 13.2 Alur demo panelis (F-01)

```mermaid
flowchart TD
    P0([stage = pick]) --> P1{Desain dipilih?}
    P1 -->|Belum| P2["Tombol nonaktif: 'Pilih desain dulu'"]
    P2 --> P1
    P1 -->|A atau B| P3["Tombol aktif: 'Kirim jawaban untuk Desain X'"]
    P3 --> P4[Opsional: tulis alasan / klik alasan cepat]
    P4 --> P5[Klik kirim]
    P5 --> P6["Bekukan visitorResponse<br/>alasan kosong → 'tanpa alasan tertulis'"]
    P6 --> L1([stage = loading])
    L1 --> L2["Langkah 1 → 2 → 3<br/>700 ms/langkah (reduced motion 150 ms)"]
    L2 --> R0([stage = result])
    R0 --> R1["computeReport(29 contoh + 1 pengunjung)"]
    R1 --> R2[Tampilkan Rapor Kemasan + fokus ke judul]
    R2 --> R3{Klik masukan?}
    R3 -->|Ya / Kurang| R4[Pesan terima kasih]
    R2 --> R5[Klik 'Ulangi uji']
    R4 --> R5
    R5 --> P0
```

### 13.3 Alur tab peran ke formulir (F-03 → F-05)

```mermaid
sequenceDiagram
    actor V as Pengunjung
    participant T as RoleTabs
    participant A as App (state waitlistRole)
    participant W as WaitlistForm
    V->>T: Klik tab "Panelis"
    T-->>V: Panel Panelis
    V->>T: Klik "Daftar sebagai panelis"
    T->>A: setWaitlistRole('Panelis'), setWaitlistSubmitted(false)
    A->>W: role = 'Panelis'
    T->>V: Gulir ke #daftar, fokus kolom Nama
```

### 13.4 Alur formulir daftar tunggu (F-05)

```mermaid
flowchart TD
    W0[Isi peran, nama, kontak] --> W1[Klik 'Gabung daftar tunggu']
    W1 --> W2{Nama kosong?}
    W2 -->|Ya| E1["Galat: 'Isi nama dulu, ya.'"]
    W2 -->|Tidak| W3{Kontak kosong?}
    W1 --> W3
    W3 -->|Ya| E2["Galat: 'Isi email atau nomor WhatsApp dulu, ya.'"]
    W3 -->|Tidak| W4{Format email / WA valid?}
    W4 -->|Tidak| E3["Galat format"]
    W4 -->|Ya| W5{Ada galat lain?}
    E1 --> F1[Fokus ke field galat pertama]
    E2 --> F1
    E3 --> F1
    W5 -->|Ya| F1
    W5 -->|Tidak| S1["Panel sukses:<br/>'Terima kasih, {nama}!'<br/>'Pendaftaranmu sebagai {peran} berhasil disimulasikan. Data ini tidak disimpan.'"]
```

### 13.5 Alur kalkulator (F-02)

Geser slider atau pilih jumlah → `printingCost` dan `comparisonPct` dihitung ulang → tiga output diperbarui seketika. Tidak ada tombol, tidak ada kondisi galat.

## 14. Business Rules

Nomor BR-01 s.d. BR-11 dari dokumen konsep §10 **dipertahankan**. Kolom "Status" menunjukkan apakah aturan dipakai apa adanya atau dikoreksi Master Prompt.

| ID | Teks asli (Konsep §10) | Status | Aturan yang berlaku di build | Req |
| --- | --- | --- | --- | --- |
| BR-01 | Uji Duel memakai 30 jawaban: 29 contoh (atau asli) + 1 jawaban pengguna | **Dikoreksi (C-02)** | Tepat 29 jawaban **sintetis** buatan tim + 1 jawaban pengunjung = 30. Opsi "asli" dihapus | FR-07 |
| BR-02 | Jawaban hanya bisa dikirim setelah desain dipilih; alasan boleh kosong (dicatat "tanpa alasan tertulis") | Dipertahankan | Tombol kirim `disabled` sampai `choice` terisi; alasan kosong/spasi → "tanpa alasan tertulis" | FR-03, FR-05 |
| BR-03 | Persentase dibulatkan; persentase A + B selalu 100% | Dipertahankan | `pctA = Math.round(countA/30×100)`, `pctB = 100 − pctA` | FR-07 |
| BR-04 | Pemenang = suara terbanyak; bila sama, Desain B | Dipertahankan | `winner = countB >= countA ? 'B' : 'A'` | FR-07 |
| BR-05 | Selisih ≥ 20 poin = pemenang kuat; < 20 = belum ada pemenang kuat, saran redesign | Dipertahankan | `gap = |pctA − pctB|` dari persentase yang sudah dibulatkan; `isStrong = gap >= 20` | FR-07, FR-09 |
| BR-06 | Rapor menampilkan maksimal 4 tema, diurutkan dari jumlah terbanyak | Dipertahankan | `topThemes` = 4 pertama dari tema ber-`count > 0` terurut menurun (seri: UD-03) | FR-08 |
| BR-07 | Data panelis contoh wajib diberi label "Simulasi · data contoh"; data asli wajib menyebut sumbernya | **Dikoreksi (C-02, C-03)** | Label wajib "Simulasi · 29 Data Contoh + 1 Jawaban Pengunjung"; klausul data asli tidak berlaku | FR-13 |
| BR-08 | Bila AI sungguhan gagal merespons, rapor tetap tampil memakai pengelompokan kata kunci | **Dikoreksi (C-01)** | Tidak ada AI saat runtime. Pengelompokan kata kunci adalah **satu-satunya** jalur analisis dan selalu dipakai | FR-08 |
| BR-09 | Harga ditampilkan dengan label "Harga usulan · tahap konsep" | Dipertahankan | Badge di bagian Harga; output kalkulator menulis "Harga usulan" | CR-05, FR-16 |
| BR-10 | Formulir daftar tunggu wajib mengisi nama dan kontak; peran bawaan UMKM | Dipertahankan (+ C-04) | Nama dan kontak wajib; peran awal UMKM; data tidak disimpan | FR-20, FR-21 |
| BR-11 | Kalkulator: biaya = harga per kemasan × jumlah minimum; persentase = 49.000 ÷ biaya × 100 | Dipertahankan (+ C-06 framing) | Rumus persis; label "Simulasi Biaya Sebelum Cetak"; persentase = perbandingan biaya | FR-16 |

**Aturan implementasi turunan (bukan aturan bisnis baru; mengisi celah sumber):** UD-01 (tema multi-label), UD-03 (seri urutan tema → urutan tabel), UD-04 (seri sisi tema → B), UD-05 (format persen), UD-07 (alasan tak cocok), UD-10 (template ringkasan/saran). Detail di Bagian I.4.

**Konsistensi angka (WAJIB, Master §6):**

1. Total respons per sesi selesai selalu 30.
2. Pilihan pengunjung selalu masuk hitungan suara.
3. `pctA + pctB = 100`.
4. Pemenang ditentukan dari suara hasil hitung, bukan teks tetap.
5. Tema dihitung dari data respons, bukan angka tetap.
6. Satu objek `report` menjadi sumber semua angka di rapor.

## 15. Data Model and Data Structures

Semua data adalah konstanta JavaScript di `src/data/` (dibaca saja) dan state React di memori. **Tidak ada penyimpanan persisten.**

### 15.1 Entitas

```mermaid
erDiagram
    RESPONSE {
        string id "S01..S29 atau V"
        string choice "A | B"
        string reason "teks alasan"
        boolean isVisitor
    }
    THEME {
        string key
        string label
        string[] keywords
        number order "0..5"
    }
    THEME_RESULT {
        string key
        string label
        number count
        number countA
        number countB
        string side "A | B"
        number share "count / 30"
    }
    REPORT {
        number total "selalu 30"
        number countA
        number countB
        number pctA
        number pctB
        string winner
        string loser
        number gap
        boolean isStrong
        string verdict
        string summary
        string advice
    }
    RESPONSE }o--o{ THEME : "cocok lewat kata kunci"
    THEME ||--o| THEME_RESULT : "dihitung menjadi"
    REPORT ||--|{ THEME_RESULT : "allThemes / topThemes"
    REPORT ||--|| RESPONSE : "visitorResponse"
```

### 15.2 `SAMPLE_RESPONSES` — 29 jawaban sintetis (WAJIB persis)

Dataset ini dibuat untuk tim TesKemas di file desain referensi. Tim mengadopsinya sebagai data contoh buatan tim. **19 memilih B, 10 memilih A.** Tidak boleh ditambah, dikurangi, atau diacak urutannya tanpa memperbarui test oracle §15.6.

| id | choice | reason | Tema yang cocok |
| --- | --- | --- | --- |
| S01 | B | kelihatan lebih premium | premium |
| S02 | B | warna kraftnya terkesan alami dan sehat | sehat |
| S03 | B | lebih elegan, cocok buat oleh-oleh | premium |
| S04 | B | tulisannya jelas dan rapi | jelas |
| S05 | B | kesannya produk sehat | sehat |
| S06 | B | simpel tapi berkelas | premium, jelas |
| S07 | B | kayak produk kafe, premium | premium |
| S08 | B | nama produknya gampang dibaca | jelas |
| S09 | B | natural dan kalem | sehat |
| S10 | B | kelihatannya lebih mahal | premium |
| S11 | B | rapi dan bersih | jelas |
| S12 | B | alami, ada keterangan pisang lokal | sehat |
| S13 | B | elegan | premium |
| S14 | B | cocok dijadikan hadiah | premium |
| S15 | B | kelihatan sehat | sehat |
| S16 | B | minimalis dan premium | premium, jelas |
| S17 | B | tulisan mudah dibaca | jelas |
| S18 | B | warna coklatnya kalem, alami | sehat |
| S19 | B | berkelas | premium |
| S20 | A | warnanya mencolok, langsung kelihatan | mencolok |
| S21 | A | cerah dan bikin lapar | mencolok, rasa |
| S22 | A | eye catching di rak | mencolok |
| S23 | A | ada info pedas manis jadi tahu rasanya | rasa |
| S24 | A | seru, cocok buat jajan | rasa, unik |
| S25 | A | warnanya menarik | mencolok |
| S26 | A | lebih kelihatan dari jauh | mencolok |
| S27 | A | unik, beda dari yang lain | unik |
| S28 | A | kesannya enak | rasa |
| S29 | A | cerah | mencolok |

Kolom "Tema yang cocok" adalah hasil yang diharapkan dari FR-08 (dipakai sebagai test oracle), bukan field data.

### 15.3 `THEMES` — tema dan kata kunci (WAJIB persis, urutan = penentu seri)

Sumber: dokumen konsep §6. (Referensi desain memakai pola sedikit berbeda, mis. `oleh` dan `kelihatan$`; **yang berlaku adalah tabel ini**.)

| order | key | label | keywords (substring, huruf kecil) |
| --- | --- | --- | --- |
| 0 | `premium` | Terlihat premium | premium, elegan, berkelas, mahal, mewah, hadiah, oleh-oleh, kafe |
| 1 | `sehat` | Terkesan sehat dan alami | sehat, alami, natural, lokal, kalem |
| 2 | `mencolok` | Warna mencolok di rak | mencolok, cerah, eye catching, dari jauh, menarik, langsung |
| 3 | `jelas` | Tulisan jelas dan rapi | jelas, baca, rapi, bersih, minimalis, simpel |
| 4 | `rasa` | Menggugah selera | rasa, pedas, lapar, enak, jajan |
| 5 | `unik` | Unik dan beda | unik, beda, seru |

### 15.4 `QUICK_REASONS` — tombol alasan cepat

| Urutan | Label | Tema yang dipicu |
| --- | --- | --- |
| 1 | Terlihat premium | premium ("premium") |
| 2 | Warnanya mencolok | mencolok ("mencolok") |
| 3 | Terkesan sehat | sehat ("sehat") |
| 4 | Tulisan mudah dibaca | jelas ("baca") |
| 5 | Bikin lapar | rasa ("lapar") |
| 6 | Unik | unik ("unik") |

### 15.5 Konfigurasi lain

| Konstanta | File | Isi |
| --- | --- | --- |
| `DEMO` | `src/data/demo.js` | `totalResponses: 30`, `sampleCount: 29`, `emptyReasonText: 'tanpa alasan tertulis'`, `strongGapThreshold: 20`, `maxThemes: 4`, `stepMs: 700`, `reducedStepMs: 150`, `disclosure: 'Simulasi · 29 Data Contoh + 1 Jawaban Pengunjung'` |
| `CALCULATOR` | `src/data/calculator.js` | `price: { min: 500, max: 10000, step: 500, default: 2000 }`, `quantities: [100, 250, 500, 1000]`, `defaultQty: 500`, `testingFee: 49000` |
| `ROLE_TABS` | `src/data/roles.js` | 4 objek `{ label, role, title, desc, points[3], cta }` sesuai tabel FR-17 |
| `WAITLIST_ROLES` | `src/data/roles.js` | `[{ value: 'UMKM', option: 'UMKM', successLabel: 'UMKM' }, { value: 'Panelis', option: 'Panelis (18+)', successLabel: 'panelis' }, { value: 'Desainer', option: 'Desainer', successLabel: 'desainer' }, { value: 'Lembaga', option: 'Lembaga pembina', successLabel: 'lembaga pembina' }]` |
| `FAQS` | `src/data/faqs.js` | 5 objek `{ q, a }` sesuai tabel FR-19 |
| `PRICING` | `src/data/pricing.js` | 4 kartu sesuai CR-05 + catatan Paket Cetak Aman + `badge: 'Harga usulan · tahap konsep'` |
| `NAV_LINKS` | `src/data/nav.js` | 6 link + CTA sesuai FR-23 |
| `CONTENT` | `src/data/content.js` | Teks statis Hero, Masalah, Cara kerja, pengantar demo, pengantar daftar tunggu, footer (CR-01 – CR-07) |

### 15.6 Objek `report` dan test oracle

**Algoritma `computeReport(sampleResponses, visitorResponse, themes)`** (fungsi murni, `src/lib/analysis.js`):

1. `responses = [...sampleResponses, visitorResponse]`
2. `votes = computeVotes(responses)` (FR-07)
3. `{ allThemes, topThemes } = computeThemes(responses, themes)` (FR-08)
4. `{ summary, advice } = buildSummary(votes, allThemes)` (FR-09)
5. `visitorMatched = themes.some(t => cocok(visitorResponse.reason, t))`
6. Return `{ ...votes, allThemes, topThemes, summary, advice, visitorResponse, visitorMatched }`

**Test oracle — hasil yang WAJIB keluar** (pengunjung + alasan → hasil). Kolom tema menulis `jumlah(sisi)` dalam urutan tampil (4 teratas):

| TC | Pilihan | Alasan pengunjung | A / B | % A / % B | Pemenang · gap | 4 tema teratas |
| --- | --- | --- | --- | --- | --- | --- |
| O-01 | A | (kosong) | 11 / 19 | 37 / 63 | B · 26 kuat | Premium 9(B) · Sehat 6(B) · Mencolok 6(A) · Jelas 6(B) |
| O-02 | A | Terlihat premium | 11 / 19 | 37 / 63 | B · 26 kuat | Premium 10(B) · Sehat 6(B) · Mencolok 6(A) · Jelas 6(B) |
| O-03 | A | Warnanya mencolok | 11 / 19 | 37 / 63 | B · 26 kuat | Premium 9(B) · Mencolok 7(A) · Sehat 6(B) · Jelas 6(B) |
| O-04 | A | Terkesan sehat | 11 / 19 | 37 / 63 | B · 26 kuat | Premium 9(B) · Sehat 7(B) · Mencolok 6(A) · Jelas 6(B) |
| O-05 | A | Tulisan mudah dibaca | 11 / 19 | 37 / 63 | B · 26 kuat | Premium 9(B) · Jelas 7(B) · Sehat 6(B) · Mencolok 6(A) |
| O-06 | A | Bikin lapar | 11 / 19 | 37 / 63 | B · 26 kuat | Premium 9(B) · Sehat 6(B) · Mencolok 6(A) · Jelas 6(B) — Rasa 5(A) di peringkat 5 |
| O-07 | B | (kosong) | 10 / 20 | 33 / 67 | B · 34 kuat | Premium 9(B) · Sehat 6(B) · Mencolok 6(A) · Jelas 6(B) |
| O-08 | B | Terlihat premium | 10 / 20 | 33 / 67 | B · 34 kuat | Premium 10(B) · Sehat 6(B) · Mencolok 6(A) · Jelas 6(B) |
| O-09 | B | Warnanya mencolok | 10 / 20 | 33 / 67 | B · 34 kuat | Premium 9(B) · Mencolok 7(A: 6 vs 1) · Sehat 6(B) · Jelas 6(B) |
| O-10 | B | Bikin lapar | 10 / 20 | 33 / 67 | B · 34 kuat | Premium 9(B) · Sehat 6(B) · Mencolok 6(A) · Jelas 6(B) — Rasa 5(A: 4 vs 1) |
| O-11 | B | Unik | 10 / 20 | 33 / 67 | B · 34 kuat | Premium 9(B) · Sehat 6(B) · Mencolok 6(A) · Jelas 6(B) — Unik 3(A: 2 vs 1) |
| O-12 | B | kemasannya lucu | 10 / 20 | 33 / 67 | B · 34 kuat | Sama dengan O-07; `visitorMatched = false` → catatan UD-07 tampil |
| O-13 | (data buatan) | 15 A / 15 B | 15 / 15 | 50 / 50 | B · 0 tipis | — (uji BR-04, BR-05) |
| O-14 | (data buatan) | 16 A / 14 B | 16 / 14 | 53 / 47 | A · 6 tipis | — (uji pemenang A) |
| O-15 | (data buatan) | 21 A / 9 B | 21 / 9 | 70 / 30 | A · 40 kuat | — (uji ringkasan sisi A) |

Ringkasan dan saran yang diharapkan untuk O-07 tercantum di AC-09.1 dan AC-09.2. Unit test O-13 s.d. O-15 memanggil `computeVotes`/`buildSummary` langsung dengan array 30 respons buatan.

### 15.7 State aplikasi

| State | Pemilik | Tipe / nilai awal | Persisten? |
| --- | --- | --- | --- |
| `waitlistRole` | `App` | `'UMKM'` | Tidak |
| `waitlistSubmitted` | `App` | `false` | Tidak |
| `stage` | `PanelistDemo` | `'pick'` (`'pick' \| 'loading' \| 'result'`) | Tidak |
| `choice` | `PanelistDemo` | `null` (`null \| 'A' \| 'B'`) | Tidak |
| `reason` | `PanelistDemo` | `''` | Tidak |
| `loadStep` | `PanelistDemo` | `0` (`0..2`) | Tidak |
| `visitorResponse` | `PanelistDemo` | `null` | Tidak |
| `feedback` | `PanelistDemo` | `null` (`null \| 'ya' \| 'kurang'`) | Tidak |
| `price` | `CostSimulator` | `2000` | Tidak |
| `qty` | `CostSimulator` | `500` | Tidak |
| `activeTab` | `RoleTabs` | `0` | Tidak |
| `openFaq` | `FaqAccordion` | `0` (`-1..4`) | Tidak |
| `name`, `contact` | `WaitlistForm` | `''` | Tidak |
| `errors` | `WaitlistForm` | `{}` | Tidak |

Muat ulang halaman = semua state kembali ke nilai awal.

## 16. UI/UX Requirements

### 16.1 Prinsip

1. **Demo dulu, penjelasan secukupnya.** Jalur Hero → demo maksimal satu klik.
2. **Jujur terlihat.** Label konsep, simulasi, dan harga usulan selalu terlihat tanpa perlu dibuka atau di-hover.
3. **Minimalis dan premium** (keputusan pengguna, selaras dengan "minimalist editorial layout"): satu warna aksen (oranye), banyak ruang kosong, tipografi besar dan rapat untuk judul, tanpa gradien warna-warni, tanpa foto stok, tanpa ikon dekoratif berlebihan, tanpa emoji di antarmuka.
4. **Setiap elemen interaktif punya perilaku nyata** (Master F-06). Tidak ada tombol hiasan.

### 16.2 Tata letak global

- Wadah konten: `max-width: 1160px`, `margin: 0 auto`, padding horizontal 24 px (dari referensi desain).
- Wadah teks sempit (paragraf pengantar, FAQ, formulir): `max-width` 680–880 px (referensi memakai 680, 760, 860, 880 px; nilai persis divalidasi ke referensi per bagian).
- Setiap bagian adalah `<section id="…" aria-labelledby="…">` dengan pola kepala: label kecil (eyebrow) → judul h2 → isi.
- Hierarki heading: satu `h1` (Hero), `h2` per bagian, `h3` untuk kartu/subbagian. Tidak melompati level.

### 16.3 Spesifikasi per bagian

| Bagian | Desktop (≈1440 px) | Mobile (≈390 px) | Status khusus |
| --- | --- | --- | --- |
| Navigasi | Satu baris: logo kiri, 6 link, CTA kanan | Membungkus (UD-08); CTA tetap terlihat | Sticky |
| Hero | 2 kolom: teks kiri, kartu contoh Uji Duel kanan dengan crop mark | 1 kolom: teks, tombol bertumpuk lebar penuh, 3 angka, lalu kartu contoh | Kartu contoh berlabel "Contoh tampilan" |
| Masalah | 3 kartu sejajar; panel kalkulator gelap lebar penuh di bawahnya | Kartu bertumpuk; kalkulator: slider lebar penuh, 4 tombol jumlah dalam grid 2×2 atau satu baris yang membungkus | Output kalkulator `aria-live` |
| Cara kerja | 5 kartu langkah sejajar / membungkus | Kartu bertumpuk | Kalimat CR-03 di bawah judul |
| Coba jadi panelis | Kartu demo terpusat (`max-width` ±860 px): 2 kartu desain berdampingan, kolom alasan, chip, tombol kirim | 2 kartu desain tetap berdampingan; chip membungkus; tombol kirim lebar penuh | 3 tahap: pick / loading / result |
| Rapor Kemasan | Kartu tunggal; blok ringkasan di atas; suara dan tema boleh 2 kolom | Semua blok bertumpuk 1 kolom | Fokus ke judul rapor |
| Untuk siapa | Tab dalam satu baris; panel 2 kolom (teks + daftar manfaat) | Tab membungkus 2 baris; panel 1 kolom; tombol daftar lebar penuh | — |
| Harga | 4 kartu sejajar, Uji Duel disorot | Kartu bertumpuk | Badge "Harga usulan · tahap konsep" di atas kartu |
| FAQ | Daftar akordeon satu kolom, ±760–880 px | Lebar penuh | Pertanyaan 1 terbuka |
| Daftar tunggu | Pengantar + formulir dalam kartu; field bertumpuk | Lebar penuh | Galat per field; panel sukses |
| Footer | Satu/dua baris teks | Teks membungkus, rata kiri | — |

### 16.4 Status antarmuka per komponen

| Komponen | Kosong / awal | Loading | Berhasil | Galat | Nonaktif |
| --- | --- | --- | --- | --- | --- |
| Demo pilih | Tidak ada kartu terpilih | — | Kartu "Pilihanmu" | — | Tombol kirim "Pilih desain dulu" |
| Demo proses | — | 3 langkah + progress | — | — | — |
| Rapor | — | — | Rapor lengkap | — | — |
| Tombol masukan | "Ya / Kurang" | — | Teks terima kasih | — | — |
| Kalkulator | Nilai bawaan Rp2.000 × 500 | — | Selalu ada hasil | — | — |
| Tab | Tab UMKM aktif | — | — | — | — |
| FAQ | Pertanyaan 1 terbuka | — | — | — | — |
| Formulir | Field kosong, peran UMKM | — | Panel sukses | Pesan per field | — |

### 16.5 Teks antarmuka

Teks persis ada di CR-01 – CR-07 dan FR-01 – FR-26. Aturan menulis teks baru (bila benar-benar perlu): Bahasa Indonesia sehari-hari, sapaan "kamu", kalimat pendek, tanpa klaim jumlah pengguna, testimoni, atau statistik yang tidak bersumber.

## 17. Design System Requirements

Nilai di bawah **diambil dari file desain referensi** (`project/Main.dc.html`, versi `1797871887-ab84`). Butir bertanda **[validasi]** tidak tercantum eksplisit di referensi dan harus dicocokkan secara visual saat implementasi.

### 17.1 Warna

| Token CSS | Nilai | Pemakaian |
| --- | --- | --- |
| `--color-bg` | `#F4F4F0` | Latar halaman (abu muda hangat) |
| `--color-surface` | `#FFFFFF` | Kartu |
| `--color-surface-muted` | `#ECEBE5` | Latar ikon FAQ tertutup, blok sekunder |
| `--color-ink` | `#141418` | Teks utama, tombol utama, Desain B di grafik |
| `--color-ink-soft` | `#3A3934` | Teks paragraf |
| `--color-ink-muted` | `#4A4943` | Teks sekunder |
| `--color-ink-subtle` | `#6B6A63` | Teks keterangan, langkah belum aktif |
| `--color-border` | `#DEDDD6` | Garis tipis, garis bawah header |
| `--color-border-strong` | `#CFCEC6` | Bingkai tab/chip tidak aktif |
| `--color-accent` | `#FF4D1C` | Aksen oranye: tombol jumlah terpilih, bar Desain A, bingkai kartu A |
| `--color-accent-soft` | `#FF7A52` | Aksen di atas latar gelap |
| `--color-accent-text` | `#C93A0F` | Teks oranye di latar terang, teks galat |
| `--color-dark-panel` | `#141418` | Latar panel kalkulator |
| `--color-on-dark` | `#F4F4F0` | Teks di panel gelap |
| `--color-on-dark-border` | `#6B6A70` | Bingkai tombol jumlah tidak terpilih |
| `--color-disabled` | `#8E8D86` | Tombol kirim nonaktif |
| `--color-focus` | `#2B44FF` | Outline fokus |
| `--chip-a-bg` / `--chip-a-fg` | `#FFE3D9` / `#8A2A0B` | Chip "Pemilih A" |
| `--chip-b-bg` / `--chip-b-fg` | `#E6E5DF` / `#141418` | Chip "Pemilih B" |
| Ilustrasi Desain A | `#E63B2E`, `#B82A20`, `#FFE14D` | Hanya di ilustrasi kemasan |
| Ilustrasi Desain B | `#C9A27A`, `#A9825B`, `#2E2A24`, `#5A5247` | Hanya di ilustrasi kemasan |

DILARANG menambah warna aksen kedua. Warna ilustrasi kemasan tidak dipakai untuk UI.

### 17.2 Tipografi

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `--font-heading` | `'Space Grotesk', Inter, sans-serif`, berat 700, `letter-spacing: -0.02em` | h1, h2, h3, logo, angka besar |
| `--font-body` | `Inter, system-ui, sans-serif` | Isi |
| h1 | `clamp(44px, 6vw, 76px)` | Judul Hero |
| h2 | `clamp(32px, 4vw, 48px)` | Judul bagian |
| h3 / angka besar | 22–40 px (referensi memakai 22, 26, 28, 34, 40) **[validasi]** | Kartu, angka statistik, persentase rapor |
| Body besar | 17–19 px | Subjudul, paragraf pengantar |
| Body | 15–16 px | Teks umum |
| Kecil | 13–14 px | Label, keterangan, badge |
| Mikro | 8–12 px | **Hanya** di dalam ilustrasi kemasan (dekoratif) |

Teks yang harus dibaca pengunjung minimal 13 px.

### 17.3 Bentuk, jarak, bayangan, gerak

| Token | Nilai |
| --- | --- |
| Radius | 10 px (tombol kecil, input), 12 px (chip, kartu kecil), 16 px (kartu standar), 20–22 px (kartu besar / demo); ikon logo 8 px; pill 999 px **[validasi]** |
| Jarak | Skala kelipatan 4 px. Padding kartu 20–32 px; jarak antarbagian vertikal 72–120 px desktop, 56–72 px mobile **[validasi]** |
| Bayangan hover | `0 12px 28px rgba(20,20,24,0.12)` |
| Transisi | Tombol 150 ms ease; kartu 200 ms ease |
| Fokus | `outline: 3px solid #2B44FF; outline-offset: 2px` |
| Animasi denyut | `@keyframes pulse { from { opacity: .35 } to { opacity: 1 } }` (dipakai indikator proses; mati saat reduced motion) |

### 17.4 Motif crop mark

Elemen khas "desain cetak": tanda potong berupa garis siku kecil di empat sudut kartu ilustrasi (kartu contoh Hero dan kartu desain demo). Dibuat sebagai komponen `CropMarks` (4 elemen `span` absolut dengan garis 1–2 px warna `--color-ink-subtle` atau `--color-ink`), `aria-hidden="true"`. Ukuran dan ketebalan persis **[validasi]** ke referensi.

### 17.5 Komponen dasar

| Komponen | Varian | Catatan |
| --- | --- | --- |
| `Button` | `primary` (ink), `accent` (oranye, teks ink), `secondary` (garis), `ghost` | Tinggi minimal 44 px; `disabled` asli |
| `Badge` | `disclosure` (simulasi / harga usulan / konsep) | Teks tidak dipotong |
| `Card` | `default`, `lift` (hover naik), `dark` | — |
| `Chip` | `toggle` (aria-pressed), `tag` (Pemilih A/B) | — |
| `SectionHeader` | eyebrow + h2 + opsional paragraf | — |
| `ProgressBar` | dekoratif | `aria-hidden`; angka ditulis sebagai teks di tempat lain |
| `CropMarks` | — | Dekoratif |

## 18. Responsive Design Specifications

| Lebar | Perilaku |
| --- | --- |
| 360–389 px | Batas bawah yang didukung: tanpa scroll horizontal, kartu desain demo tetap 2 kolom |
| **≈390 px (target utama mobile)** | Semua bagian 1 kolom kecuali kartu desain demo (2 kolom), tombol jumlah cetak (membungkus), tab (membungkus) |
| 768 px | Kartu Masalah/Harga boleh 2 kolom |
| 1024 px | Kartu Masalah 3 kolom, Harga 4 kolom (atau 2×2), Hero 2 kolom |
| **≈1440 px (target utama desktop)** | Konten tetap dalam wadah 1160 px, terpusat |

**Aturan:**

- Mobile-first: gaya dasar untuk layar kecil, `@media (min-width: …)` untuk melebar.
- Grid kartu memakai CSS Grid (`repeat(auto-fit, minmax(…, 1fr))`) atau flex-wrap; lebar minimum kartu **[validasi]** supaya hasil di 390 px dan 1440 px sesuai tabel.
- `img`, `svg`, dan ilustrasi: `max-width: 100%`.
- Teks panjang: `overflow-wrap: anywhere` pada teks masukan pengunjung (alasan, nama).
- Tidak ada lebar tetap (px) yang lebih dari lebar viewport pada elemen mana pun.
- Target sentuh ≥ 44 × 44 px di semua lebar.
- Header menempel ≤ 160 px tinggi di 390 px (UD-08).

## 19. Accessibility Requirements

Target: **WCAG 2.1 level AA** untuk seluruh halaman.

| ID | Kebutuhan | Detail |
| --- | --- | --- |
| A11Y-01 | Elemen asli | `button`, `a`, `input`, `select`, `textarea`, `label`, `form`. DILARANG `div` yang bisa diklik |
| A11Y-02 | Keyboard | Semua fungsi bisa dipakai dengan Tab, Shift+Tab, Enter, Space, panah (slider) |
| A11Y-03 | Fokus terlihat | Outline 3 px `#2B44FF` (FR-25) |
| A11Y-04 | Kontras | Teks normal ≥ 4,5:1; teks besar dan komponen UI ≥ 3:1 (tabel di bawah) |
| A11Y-05 | Target sentuh | ≥ 44 × 44 px |
| A11Y-06 | Label | Setiap field punya `<label>`; grup tombol punya label (`aria-labelledby`) |
| A11Y-07 | Status | `aria-pressed` (kartu desain, chip jumlah), `aria-selected` (tab), `aria-expanded` (FAQ), `aria-invalid` + `aria-describedby` (galat) |
| A11Y-08 | Pengumuman dinamis | `aria-live="polite"` untuk langkah proses, hasil kalkulator, panel sukses formulir |
| A11Y-09 | Manajemen fokus | Rapor → fokus ke judul rapor; Ulangi uji → judul demo; CTA tab → kolom Nama; galat → field galat pertama; sukses → judul panel sukses |
| A11Y-10 | Ilustrasi | Kemasan A/B diberi teks alternatif lewat nama tombol, mis. `aria-label="Desain A: kemasan merah ramai bertuliskan Pisang Kriuk pedas manis"`; teks di dalam ilustrasi `aria-hidden` |
| A11Y-11 | Dekorasi | Crop mark, bar, ikon `aria-hidden="true"` |
| A11Y-12 | Bahasa | `<html lang="id">` |
| A11Y-13 | Reduced motion | FR-26 |
| A11Y-14 | Zoom | Halaman tetap bisa dipakai pada zoom 200% tanpa kehilangan konten |
| A11Y-15 | Skip link | SEBAIKNYA (P2) ada tautan "Lewati ke konten" yang muncul saat fokus |

**Kontras pasangan warna (dihitung dari nilai referensi):**

| Teks / elemen | Latar | Rasio | Hasil |
| --- | --- | --- | --- |
| `#141418` | `#F4F4F0` | 16,66 | Lolos |
| `#3A3934` | `#F4F4F0` | 10,49 | Lolos |
| `#4A4943` | `#F4F4F0` | 8,19 | Lolos |
| `#6B6A63` | `#F4F4F0` | 4,93 | Lolos (teks normal) |
| `#C93A0F` | `#F4F4F0` | 4,65 | Lolos (teks normal) |
| `#C93A0F` | `#FFFFFF` | 5,13 | Lolos |
| `#141418` | `#FF4D1C` | 5,54 | Lolos — **teks di atas oranye wajib ink** |
| `#FFFFFF` | `#FF4D1C` | 3,32 | Hanya untuk teks besar (≥ 24 px atau ≥ 18,66 px tebal). DILARANG untuk teks normal |
| `#FF4D1C` | `#F4F4F0` | 3,01 | Hanya untuk elemen non-teks (bar, bingkai) dan teks besar. Teks oranye kecil pakai `#C93A0F` |
| `#F4F4F0` | `#141418` | 16,66 | Lolos |
| `#FF7A52` | `#141418` | 7,14 | Lolos |
| `#8A2A0B` | `#FFE3D9` | 7,13 | Lolos |
| `#141418` | `#E6E5DF` | 14,56 | Lolos |
| `#6B6A70` (bingkai) | `#141418` | 3,43 | Lolos untuk komponen UI (≥ 3:1) |
| `#FFFFFF` | `#8E8D86` (nonaktif) | 3,33 | Dikecualikan WCAG (komponen nonaktif); tetap terbaca |
| `#2B44FF` (fokus) | `#F4F4F0` | 5,65 | Lolos untuk indikator fokus |

## 20. Technical Architecture

### 20.1 Stack

| Lapisan | Pilihan | Status |
| --- | --- | --- |
| Bahasa | JavaScript (ES2020+), JSX | Terkunci |
| UI | React (versi stabil dari template Vite) | Terkunci |
| Build | Vite (`npm create vite@latest` → template `react`, bukan `react-ts`) | Terkunci |
| Gaya | CSS biasa + CSS Modules (`*.module.css`, bawaan Vite, tanpa dependensi) + satu file token global | Terkunci (CSS) · CSS Modules = rekomendasi |
| Font | `@fontsource/space-grotesk` (700) dan `@fontsource/inter` (400, 500, 600, 700), di-bundle | **Rekomendasi**: tanpa permintaan ke server pihak ketiga, lisensi OFL. Alternatif yang diterima: `<link>` Google Fonts |
| Unit test | Vitest (devDependency) | **Rekomendasi**: satu-satunya cara cepat memastikan angka rapor dan kalkulator benar |
| Lint | ESLint bawaan template Vite | Bawaan |
| Runtime | Node.js LTS untuk pengembangan | — |
| Hosting | Vercel (situs statis) | Terkunci (C-08) |

**DILARANG:** Next.js, Remix, Express, server/serverless function, database/BaaS (Firebase, Supabase, dll.), library UI (MUI, Chakra, shadcn), Tailwind, state management (Redux, Zustand), router, library animasi, library form, SDK AI, analytics. Library lain hanya bila ada manfaat jelas dan disetujui tim (Master §3.4).

### 20.2 Gambaran arsitektur

```mermaid
flowchart LR
    subgraph Browser["Browser pengunjung (semua logika di sini)"]
        UI["React components<br/>(src/sections, src/components)"]
        LIB["Pure functions<br/>(src/lib: analysis, calculator, validation, format)"]
        DATA["Static data<br/>(src/data)"]
        UI -->|memanggil| LIB
        UI -->|membaca| DATA
        LIB -->|membaca| DATA
    end
    GH["GitHub repo publik"] -->|push → build otomatis| VC["Vercel<br/>(file statis dist/)"]
    VC -->|HTML, JS, CSS, font| Browser
```

Tidak ada panah dari browser ke server selain mengunduh file statis.

### 20.3 Struktur folder

```text
teskemas/
├── public/
│   └── favicon.svg
├── src/
│   ├── main.jsx                  # mount React
│   ├── App.jsx                   # susun section + state lintas bagian (waitlistRole, waitlistSubmitted)
│   ├── styles/
│   │   ├── tokens.css            # variabel CSS (Section 17)
│   │   └── global.css            # reset, base, font, focus, reduced motion, scroll
│   ├── data/                     # konstanta konten & konfigurasi (Section 15)
│   │   ├── sampleResponses.js
│   │   ├── themes.js
│   │   ├── quickReasons.js
│   │   ├── demo.js
│   │   ├── calculator.js
│   │   ├── roles.js
│   │   ├── faqs.js
│   │   ├── pricing.js
│   │   ├── nav.js
│   │   └── content.js
│   ├── lib/                      # logika bisnis murni, tanpa React
│   │   ├── analysis.js           # computeVotes, computeThemes, buildSummary, computeReport
│   │   ├── analysis.test.js
│   │   ├── calculator.js         # computeCost, formatPercentId
│   │   ├── calculator.test.js
│   │   ├── validation.js         # validateWaitlist, isEmail, isWhatsApp
│   │   ├── validation.test.js
│   │   └── format.js             # formatRupiah
│   ├── hooks/
│   │   └── usePrefersReducedMotion.js
│   ├── components/               # UI generik yang dipakai ulang
│   │   ├── Button/  Badge/  Card/  Chip/  SectionHeader/  ProgressBar/  CropMarks/
│   │   └── (tiap folder: Nama.jsx + Nama.module.css)
│   ├── layout/
│   │   ├── NavBar/
│   │   └── Footer/
│   └── sections/
│       ├── Hero/
│       ├── Problem/              # termasuk CostSimulator (F-02)
│       ├── HowItWorks/
│       ├── PanelistDemo/         # F-01: index + DesignPicker, ReasonInput, AnalysisSimulation, PackagingReport, PackageArt
│       ├── Audience/             # F-03: RoleTabs
│       ├── Pricing/
│       ├── Faq/                  # F-04: FaqAccordion
│       └── Waitlist/             # F-05: WaitlistForm
├── index.html                    # lang="id", title, meta description
├── package.json
├── vite.config.js
├── eslint.config.js
├── README.md
└── .gitignore
```

### 20.4 Konvensi kode

| Aspek | Aturan |
| --- | --- |
| Nama komponen | PascalCase, satu komponen per file (`PackagingReport.jsx`) |
| Nama fungsi/variabel | camelCase; konstanta data UPPER_SNAKE_CASE (`SAMPLE_RESPONSES`) |
| Pemisahan logika | Semua hitungan di `src/lib/` sebagai fungsi murni tanpa React; komponen hanya menampilkan |
| Data | Semua teks konten dan angka konfigurasi di `src/data/`; DILARANG menulis angka rapor langsung di JSX |
| CSS | Nilai warna/ukuran lewat variabel `tokens.css`; kelas lokal lewat CSS Modules |
| Teks UI | Bahasa Indonesia; komentar kode boleh Indonesia atau Inggris, singkat |
| Variabel lingkungan | **Tidak ada.** Tidak boleh ada file `.env` |
| Jaringan | DILARANG `fetch`, `XMLHttpRequest`, `navigator.sendBeacon`, WebSocket |
| Storage | DILARANG `localStorage`, `sessionStorage`, `document.cookie`, IndexedDB |

### 20.5 Konvensi Git

- Branch `main` = yang di-deploy. Untuk tim 2 orang, boleh commit langsung ke `main` atau branch pendek `feat/<fitur>` lalu merge.
- Pesan commit: `feat: …`, `fix: …`, `style: …`, `docs: …`, `test: …`, `chore: …` (contoh: `feat: rapor kemasan dengan perhitungan tema`).
- Jangan commit `node_modules/` dan `dist/`.

## 21. Component Architecture

```mermaid
flowchart TD
    App --> NavBar
    App --> Hero
    App --> Problem
    App --> HowItWorks
    App --> PanelistDemo
    App --> Audience
    App --> Pricing
    App --> Faq
    App --> Waitlist
    App --> Footer
    Hero --> CropMarks1[CropMarks]
    Problem --> CostSimulator
    PanelistDemo --> DesignPicker
    DesignPicker --> PackageArt
    DesignPicker --> CropMarks2[CropMarks]
    PanelistDemo --> ReasonInput
    PanelistDemo --> AnalysisSimulation
    PanelistDemo --> PackagingReport
    PackagingReport --> VoteBars
    PackagingReport --> ThemeList
    PackagingReport --> FeedbackPrompt
    Audience --> RoleTabs
    Faq --> FaqAccordion
    Waitlist --> WaitlistForm
```

| Komponen | Tanggung jawab | Props utama | State lokal | Req |
| --- | --- | --- | --- | --- |
| `App` | Menyusun bagian; memegang state lintas bagian | — | `waitlistRole`, `waitlistSubmitted` | FR-18, FR-20 |
| `NavBar` | Header sticky + link | `links` | — | FR-23 |
| `Hero` | Konten CR-01 + kartu contoh | — | — | CR-01 |
| `Problem` | 3 kartu + `CostSimulator` | — | — | CR-02 |
| `CostSimulator` | Slider, tombol jumlah, output | `config` | `price`, `qty` | FR-14–16 |
| `HowItWorks` | 5 langkah | — | — | CR-03 |
| `PanelistDemo` | Mesin state demo, timer, memo `report` | — | `stage`, `choice`, `reason`, `loadStep`, `visitorResponse`, `feedback` | FR-01–13 |
| `DesignPicker` | 2 kartu desain | `choice`, `onChoose` | — | FR-01, FR-02 |
| `PackageArt` | Ilustrasi kemasan A/B (CSS/SVG) | `variant: 'A' \| 'B'` | — | FR-01 |
| `ReasonInput` | Textarea + 6 chip | `value`, `onChange`, `onQuickReason` | — | FR-03, FR-04 |
| `AnalysisSimulation` | Layar proses | `step` | — | FR-06 |
| `PackagingReport` | Rapor lengkap | `report`, `feedback`, `onFeedback`, `onRestart`, `headingRef` | — | FR-10–13 |
| `VoteBars` | Grafik suara | `countA`, `countB`, `pctA`, `pctB`, `verdict` | — | FR-10 |
| `ThemeList` | 4 tema | `themes` | — | FR-10 |
| `FeedbackPrompt` | Ya / Kurang | `value`, `onChange` | — | FR-11 |
| `Audience` / `RoleTabs` | Tab peran | `onRegister(role)` | `activeTab` | FR-17, FR-18 |
| `Pricing` | Kartu harga | `pricing` | — | CR-05 |
| `Faq` / `FaqAccordion` | Akordeon | `items` | `openFaq` | FR-19 |
| `Waitlist` / `WaitlistForm` | Formulir + sukses | `role`, `onRoleChange`, `submitted`, `onSubmitted` | `name`, `contact`, `errors` | FR-20–22 |
| `Footer` | CR-07 | — | — | CR-07 |

Prinsip: komponen di `sections/` boleh punya state; komponen di `components/` sebisa mungkin tanpa state. Tidak ada Context API, tidak ada router.

## 22. State Management Requirements

- Hanya `useState`, `useMemo`, `useRef`, `useEffect` bawaan React.
- State disimpan sedekat mungkin dengan pemakainya (Section 15.7). Satu-satunya state yang diangkat ke `App`: `waitlistRole` dan `waitlistSubmitted` (dipakai `RoleTabs` dan `WaitlistForm`).
- Data turunan (`report`, hasil kalkulator) dihitung dengan fungsi murni, bukan disimpan sebagai state terpisah:
  - `report = useMemo(() => visitorResponse ? computeReport(SAMPLE_RESPONSES, visitorResponse, THEMES) : null, [visitorResponse])`
  - `cost = computeCost(price, qty)` langsung saat render.
- Timer simulasi disimpan di `useRef` (array id), dibersihkan di cleanup `useEffect` dan saat reset.

**Mesin state demo:**

```mermaid
stateDiagram-v2
    [*] --> pick
    pick --> pick : pilih A/B, ubah alasan, klik chip
    pick --> loading : kirim [choice != null]\n/ bekukan visitorResponse
    loading --> loading : timer → loadStep 1, 2
    loading --> result : timer 3 × stepMs
    result --> result : klik Ya/Kurang (sekali)
    result --> pick : Ulangi uji\n/ reset semua state demo
```

Transisi yang tidak tercantum (mis. `loading → pick`, kirim saat `result`) **tidak boleh** terjadi.

## 23. Error Handling and Edge Cases

Aplikasi tidak memiliki jaringan, server, atau penyimpanan, sehingga "error" yang mungkin hanya galat validasi dan status yang dicegah oleh antarmuka.

| ID | Kasus (Master §11) | Perilaku yang WAJIB | Sumber | Req |
| --- | --- | --- | --- | --- |
| EC-01 | Pengunjung belum memilih desain | Tombol kirim `disabled`, label "Pilih desain dulu"; klik tidak berpengaruh | BR-02 | FR-05 |
| EC-02 | Kirim tanpa alasan tertulis (kosong / spasi) | Alasan = "tanpa alasan tertulis"; suara tetap dihitung; tidak masuk tema; catatan UD-07 **tidak** ditampilkan | BR-02 | FR-03, FR-10 |
| EC-03 | Tombol alasan cepat diklik berkali-kali | Teks ditambahkan setiap klik (duplikat boleh); hitungan tema per respons tetap maksimal 1 per tema | UD-06 | FR-04 |
| EC-04 | Pengunjung mengganti pilihan desain | Diizinkan selama `stage = pick`; pilihan terakhir yang dikirim | Referensi | FR-02 |
| EC-05 | Klik kirim berkali-kali dengan cepat | Hanya transisi pertama yang berlaku; transisi diabaikan bila `stage ≠ pick` | — | FR-05 |
| EC-06 | Alasan kosong atau tidak cocok dengan tema | Suara dihitung; alasan tidak menambah tema; bila alasan tertulis tapi tidak cocok → catatan UD-07 | UD-07 | FR-08, FR-10 |
| EC-07 | Suara seri | Pemenang B; 50/50; gap 0; vonis "belum ada pemenang kuat"; saran redesign. Tidak terjadi dengan data sekarang; dibuktikan dengan unit test O-13 | BR-04, BR-05 | FR-07, FR-09 |
| EC-08 | Jumlah tema sama | Urutan tabel tema (UD-03). Dengan data sekarang, 3 tema sama-sama 6 orang; urutannya Sehat → Mencolok → Jelas | UD-03 | FR-08 |
| EC-08b | Jumlah pemilih A dan B dalam satu tema sama | Sisi tema = B | UD-04 | FR-08 |
| EC-09 | Pengunjung mengulang demo | Semua state demo kembali awal; setiap sesi 29 + 1 = 30, tidak menumpuk | Master §6 | FR-12 |
| EC-10 | Kalkulator di nilai minimum / maksimum | Rp500 × 100 = Rp50.000 → 98%; Rp10.000 × 1.000 = Rp10.000.000 → 0,5%; slider tidak bisa melewati batas | BR-11 | FR-14–16 |
| EC-11 | Field formulir kosong | Pesan galat per field; fokus ke field pertama yang galat | BR-10 | FR-21 |
| EC-11b | Kontak tidak valid | Pesan "Format belum benar…" (UD-02) | UD-02 | FR-21 |
| EC-12 | Pengunjung berganti peran (tab atau `<select>`) | Tab: panel berganti. CTA tab menimpa nilai `<select>`. `<select>` boleh diubah manual setelahnya | — | FR-17, FR-18 |
| EC-13 | CTA tab diklik setelah formulir sukses | Formulir tampil lagi dengan peran baru; nama/kontak lama tetap terisi | — | FR-18 |
| EC-14 | Nama berisi HTML/skrip | Ditampilkan sebagai teks literal | — | FR-22 |
| EC-15 | Reduced motion aktif | Tanpa transisi/transform/pulse/scroll halus; simulasi analisis 450 ms | Master F-06 | FR-26 |
| EC-16 | Layar sempit (360–390 px) | Tanpa scroll horizontal; kartu desain 2 kolom; tab dan chip membungkus; target sentuh ≥ 44 px | Master §9 | Section 18 |
| EC-17 | Teks alasan/nama sangat panjang tanpa spasi | `overflow-wrap: anywhere`; tidak ada scroll horizontal | UD-14 | FR-03, FR-22 |
| EC-18 | Komponen demo di-unmount saat loading (mis. hot reload) | Timer dibersihkan; tidak ada warning "state update on unmounted component" | — | FR-06 |
| EC-19 | Halaman dibuka dengan hash (`/#faq`) | Langsung ke bagian; judul tidak tertutup header | — | FR-24 |
| EC-20 | JavaScript dimatikan | Di luar target. `index.html` SEBAIKNYA memuat `<noscript>` "Aktifkan JavaScript untuk mencoba demo TesKemas." | — | NFR-08 |
| EC-21 | `matchMedia` tidak tersedia | Reduced motion dianggap `false` | — | FR-26 |

## 24. Non-Functional Requirements

| ID | Kategori | Kebutuhan | Cara uji |
| --- | --- | --- | --- |
| NFR-01 | Ketersediaan | Situs publik di URL Vercel produksi, tanpa login atau proteksi deployment | Buka di jendela incognito dan di HP dengan data seluler |
| NFR-02 | Kompatibilitas | Chrome, Edge, Firefox, Safari versi terbaru (desktop); Chrome Android dan Safari iOS terbaru | Uji manual (Section 26.4) |
| NFR-03 | Performa | **Target rekomendasi** (bukan syarat lomba): Lighthouse Performance ≥ 90 di mode mobile; total JS (gzip) < 150 KB; tanpa gambar raster besar | Lighthouse di Chrome DevTools |
| NFR-04 | Privasi | Tidak ada pengiriman data, penyimpanan, cookie, atau pelacak | DevTools Network dan Application (TC-37) |
| NFR-05 | Keamanan | Tidak ada `dangerouslySetInnerHTML`, `eval`, kunci API, atau rahasia di repo | Pencarian teks di repo (TC-38) |
| NFR-06 | Aksesibilitas | WCAG 2.1 AA (Section 19); Lighthouse Accessibility ≥ 95 sebagai target rekomendasi | Lighthouse + uji keyboard |
| NFR-07 | Keterpeliharaan | Logika di `src/lib` terpisah dan diuji; konten di `src/data`; komponen < ±200 baris | Review kode |
| NFR-08 | Ketahanan | Tidak ada error di Console saat memakai semua fitur | DevTools Console (TC-39) |
| NFR-09 | Legal / hak cipta | Ilustrasi kemasan, ikon logo, dan semua gambar buatan tim; font berlisensi OFL; tidak ada aset berhak cipta pihak lain | Daftar aset di README |
| NFR-10 | Kejujuran informasi | Tidak ada testimoni, jumlah pengguna, logo mitra, atau statistik karangan; label simulasi/konsep/harga usulan selalu tampil | Checklist konten (AC-G-04) |
| NFR-11 | Determinisme | Input yang sama selalu menghasilkan rapor yang sama (tanpa `Math.random`, tanpa tanggal) | Unit test |
| NFR-12 | SEO dasar | `<title>TesKemas — Uji dulu, cetak kemudian</title>`, meta description, `lang="id"` | Lihat sumber halaman |

## 25. Acceptance Criteria

### 25.1 Global

| ID | Kriteria |
| --- | --- |
| AC-G-01 | Di lebar 390 px dan 1440 px, `document.documentElement.scrollWidth <= window.innerWidth` di setiap tahap demo dan setiap tab |
| AC-G-02 | Seluruh halaman bisa dipakai dengan keyboard saja dari atas sampai pesan sukses formulir |
| AC-G-03 | Tidak ada link/tombol mati: setiap `a[href^="#"]` punya target; setiap `button` memicu perubahan yang terlihat (kecuali saat `disabled`) |
| AC-G-04 | Label wajib tampil: "Konsep bisnis · Prototipe untuk VibeIT 2026" (Hero), "Simulasi · 29 Data Contoh + 1 Jawaban Pengunjung" (2×), "Harga usulan · tahap konsep" (Harga), catatan formulir "Prototipe: data hanya tampil di layar ini dan tidak dikirim atau disimpan ke mana pun." |
| AC-G-05 | Tidak ada permintaan jaringan selain file statis situs (dan font bila memakai Google Fonts) selama memakai semua fitur |
| AC-G-06 | Tidak ada data di Local Storage, Session Storage, Cookies, IndexedDB setelah memakai semua fitur |
| AC-G-07 | Console bebas error dan warning React |
| AC-G-08 | Semua unit test (`npm run test`) lulus |
| AC-G-09 | Repo GitHub publik dan README memenuhi Section 29.3 |
| AC-G-10 | Tepat enam kelompok fitur; tidak ada fitur di daftar Section 08 |

### 25.2 Per fitur

| Fitur | Kriteria penerimaan | Lulus bila |
| --- | --- | --- |
| F-01 | AC-01.1 – AC-13.3 | Semua lulus; khususnya AC-07.1, AC-07.2, AC-08.2, AC-09.1, AC-09.2, AC-12.2, AC-13.2 |
| F-02 | AC-14.1 – AC-16.6 | Semua lulus; khususnya AC-16.1 (Rp2.000 × 500 → Rp1.000.000 dan 4,9%) |
| F-03 | AC-17.1 – AC-18.3 | Semua lulus |
| F-04 | AC-19.1 – AC-19.4 | Semua lulus |
| F-05 | AC-20.1 – AC-22.4 | Semua lulus |
| F-06 | AC-23.1 – AC-26.2 | Semua lulus |

## 26. QA and Testing Strategy

### 26.1 Lapisan pengujian

| Lapisan | Alat | Cakupan | Kapan |
| --- | --- | --- | --- |
| Unit test | Vitest | `analysis.js`, `calculator.js`, `validation.js`, `format.js` | Setiap mengubah `src/lib` atau `src/data` |
| Uji manual fungsional | Browser + checklist Lampiran C | Semua FR | Setelah tiap fitur selesai, dan sebelum deploy final |
| Uji responsif | DevTools device mode + 1 HP Android/iOS nyata | 390 px, 1440 px, 360 px | Sebelum deploy final |
| Uji aksesibilitas | Keyboard, Lighthouse, emulasi reduced motion | Section 19 | Sebelum deploy final |
| Uji privasi/jaringan | DevTools Network & Application | NFR-04 | Sebelum deploy final |
| Uji produksi | URL Vercel di incognito + HP | NFR-01 | Setelah deploy final |

### 26.2 Unit test wajib

| TC | Fungsi | Skenario | Harapan |
| --- | --- | --- | --- |
| TC-01 | `computeVotes` | O-01 (A) | 11/19, 37/63, B, gap 26, kuat |
| TC-02 | `computeVotes` | O-07 (B) | 10/20, 33/67, B, gap 34, kuat |
| TC-03 | `computeVotes` | O-13 (15/15) | B, 50/50, gap 0, tidak kuat |
| TC-04 | `computeVotes` | O-14 (16/14) | A, 53/47, gap 6, tidak kuat |
| TC-05 | `computeVotes` | Semua skenario | `pctA + pctB === 100`, `total === 30` |
| TC-06 | `computeThemes` | 29 data contoh saja | Premium 9, Sehat 6, Mencolok 6, Jelas 6, Rasa 4, Unik 2; sisi sesuai AC-08.1 |
| TC-07 | `computeThemes` | O-03 | Urutan Premium 9, Mencolok 7, Sehat 6, Jelas 6 |
| TC-08 | `computeThemes` | Alasan "tanpa alasan tertulis" | Tidak cocok tema apa pun |
| TC-09 | `computeThemes` | Respons "Unik, unik" | Menambah tema Unik tepat 1 |
| TC-10 | `computeThemes` | Tema dengan countA = countB | `side = 'B'` |
| TC-11 | `computeThemes` | Hasil | `topThemes.length <= 4`, semua `count >= 1` |
| TC-12 | `buildSummary` | O-07 | Teks persis AC-09.1 dan AC-09.2 |
| TC-13 | `buildSummary` | O-13 | Saran "Selisihnya tipis…" |
| TC-14 | `buildSummary` | O-15 (A menang kuat) | Diawali "Desain A unggul dengan 70% suara." |
| TC-15 | `computeReport` | O-12 | `visitorMatched === false` |
| TC-16 | `computeCost` + `formatPercentId` | 2.000 × 500 | Rp1.000.000, "4,9%" |
| TC-17 | `computeCost` + `formatPercentId` | 500 × 100; 10.000 × 1.000; 2.000 × 1.000 | "98%", "0,5%", "2,5%" |
| TC-18 | `formatRupiah` | 1000000 | "Rp1.000.000" |
| TC-19 | `validateWaitlist` | Nama & kontak kosong | 2 galat |
| TC-20 | `isEmail` / `isWhatsApp` | Daftar contoh FR-21 | Sesuai harapan |
| TC-21 | Data | `SAMPLE_RESPONSES` | Panjang 29; 19 B; 10 A; id unik |

### 26.3 Uji manual (ringkas; checklist lengkap di Lampiran C)

| TC | Langkah | Harapan |
| --- | --- | --- |
| TC-30 | Untuk tiap 4 tab: klik CTA → isi nama "Uji" + "081234567890" → kirim | Pesan sukses dengan label peran yang benar (UMKM / lembaga pembina / panelis / desainer) |
| TC-31 | Demo: pilih A, klik "Terlihat premium", kirim | Loading ±2,1 s; rapor B 63%, A 11 suara, B 19 suara; tema Premium 10 orang |
| TC-32 | Ulangi uji → pilih B tanpa alasan → kirim | A 10, B 20; ringkasan dan saran persis AC-09.1/09.2; kartu jawaban “tanpa alasan tertulis” |
| TC-33 | Kalkulator: geser ke ujung kiri dan kanan untuk setiap jumlah | Nilai sesuai tabel EC-10 dan §15 |
| TC-34 | FAQ: klik 1, 3, 3 | Sesuai AC-19.1–19.3 |
| TC-35 | Konsol DevTools: `[...document.querySelectorAll('a[href^="#"]')].filter(a => !document.getElementById(a.hash.slice(1)))` | Array kosong |
| TC-36 | Emulasi reduced motion | AC-26.1, AC-26.2 |
| TC-37 | Pakai semua fitur sambil membuka tab Network & Application | Tidak ada permintaan baru; storage kosong |
| TC-38 | Cari di repo: `fetch(`, `localStorage`, `sessionStorage`, `cookie`, `dangerouslySetInnerHTML`, `api_key`, `openai`, `anthropic`, `gemini` | Tidak ditemukan di `src/` |
| TC-39 | Pakai semua fitur sambil membuka Console | Tanpa error/warning |
| TC-40 | Minta 1 orang yang belum pernah melihat situs mencoba demo dari HP tanpa instruksi | Sampai rapor tanpa bantuan |
| TC-41 | Cari teks di `#coba` (semua tahap): "AI sedang", "Ringkasan AI", "Dikelompokkan AI", "membantu AI", "AI TesKemas sedang bekerja" | Tidak ditemukan |
| TC-42 | Tab dari atas ke bawah halaman | Fokus terlihat di semua elemen; urutan logis |

### 26.4 Matriks perangkat

| Perangkat | Browser | Lebar | Wajib |
| --- | --- | --- | --- |
| Laptop | Chrome terbaru | 1440 px | Ya |
| Laptop | Firefox atau Edge terbaru | 1440 px | Ya |
| DevTools | Chrome device mode | 390 px, 360 px | Ya |
| HP Android | Chrome | ±390 px | Ya (minimal satu HP nyata) |
| iPhone | Safari | ±390 px | Bila tersedia |

### 26.5 Definisi selesai (Definition of Done) per fitur

1. Semua AC fitur lulus di 390 px dan 1440 px.
2. Unit test terkait lulus.
3. Tidak ada error Console.
4. Bisa dipakai dengan keyboard.
5. Teks sesuai PRD (tidak ada teks placeholder yang tertinggal selain OQ-01 sampai diganti).

## 27. Development Priorities

**Aturan:** P2 tidak boleh menunda P0. Jangan mulai P2 sebelum seluruh P0 lulus AC.

| Prioritas | Item | Urutan kerja |
| --- | --- | --- |
| **P0 — Critical** | Setup Vite + React + token CSS + global CSS | 1 |
| | Data `src/data` (29 respons, tema, chip, demo config) | 2 |
| | `src/lib/analysis.js` + unit test TC-01–TC-15, TC-21 | 3 |
| | F-01 lengkap: FR-01 – FR-13 | 4 |
| | Kerangka halaman + konten statis CR-01 – CR-07 + anchor | 5 |
| | Tata letak responsif 390/1440 untuk semua bagian di atas | 6 |
| **P1 — Important** | F-02 Simulasi Biaya (FR-14–16) + TC-16–18 | 7 |
| | F-05 Formulir (FR-20–22) + TC-19–20 | 8 |
| | F-03 Tab peran (FR-17–18) | 9 |
| | F-04 FAQ (FR-19) | 10 |
| | F-06 Navigasi, scroll offset, status fokus/disabled, reduced motion (FR-23, FR-24, FR-26, bagian P1 FR-25) | 11 |
| | Aksesibilitas Section 19 (kecuali A11Y-15) | 12 |
| | Deploy Vercel + README | 13 |
| **P2 — Polish** | Animasi hover/press (FR-25), pulse, transisi tahap demo | 14 |
| | Panah kiri/kanan di tab, skip link | 15 |
| | Penyempurnaan visual: crop mark, spasi, tipografi ke referensi | 16 |
| | Optimasi performa (NFR-03) | 17 |

Urutan P1 mengikuti dokumen konsep (F-01 → F-02 → F-05 → F-03 → F-04 → F-06).

## 28. Development Roadmap

Hari ini 22 Desember 2026. Tenggat 31 Desember 2026 pukul 23.00 WIB. Rencana menyisakan 1 hari cadangan.

| Tanggal | Target | Keluaran | Gerbang |
| --- | --- | --- | --- |
| Sel 22 Des | Setup proyek, repo GitHub publik, token CSS, data, `analysis.js` + unit test | Repo + test hijau | TC-01–15, TC-21 lulus |
| Rab 23 Des | F-01 bagian pilih + proses (FR-01–06) | Demo bisa dikirim | AC-01–06 |
| Kam 24 Des | F-01 Rapor Kemasan + ulangi + pengungkapan (FR-07–13) | Demo lengkap | Seluruh AC F-01 |
| Jum 25 Des | Konten statis CR-01–07, navigasi, anchor, responsif dasar | Halaman utuh | AC-G-01, AC-23.1 |
| Sab 26 Des | F-02, F-05 | Kalkulator + formulir | AC F-02, F-05 |
| Min 27 Des | F-03, F-04, F-06, aksesibilitas | Semua fitur | AC F-03, F-04, F-06 |
| Sen 28 Des | Deploy Vercel, QA penuh (Lampiran C, D), perbaikan, README | URL publik | Semua AC global |
| Sel 29 Des | P2 polish (bila P0/P1 sudah lulus); rekam video demo | Video draf | — |
| Rab 30 Des | Video final di YouTube, poster PDF (QR ke GitHub & YouTube), surat pernyataan | Materi lomba | Checklist Section 30 |
| Kam 31 Des | **Cadangan**; kirim Google Form sebelum 23.00 WIB (disarankan siang) | Pengumpulan | — |

Setelah dikumpulkan: **jangan push perubahan** ke `main` sampai penilaian selesai (yang dinilai adalah versi saat tenggat).

## 29. Deployment Requirements

### 29.1 Repo

- GitHub, **publik**, nama yang disarankan `teskemas` (bebas).
- Berisi semua source code, `README.md`, `package.json`, `package-lock.json`.
- Tanpa `.env`, rahasia, `node_modules/`, `dist/`.

### 29.2 Vercel

| Pengaturan | Nilai |
| --- | --- |
| Import | Project dari repo GitHub |
| Framework preset | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |
| Install command | `npm install` (bawaan) |
| Environment variables | Tidak ada |
| Production branch | `main` |
| Deployment Protection | **Pastikan URL produksi bisa dibuka tanpa login** (cek di incognito). Proteksi preview boleh aktif, tetapi URL yang dikumpulkan harus URL produksi |
| Domain | Subdomain `*.vercel.app` bawaan sudah cukup |

`package.json` scripts minimal: `dev`, `build`, `preview`, `test` (`vitest run`), `lint`.

### 29.3 README (wajib)

1. Nama + tagline: "TesKemas — Uji dulu, cetak kemudian."
2. Deskripsi singkat konsep dan pernyataan bahwa ini **prototipe landing page untuk VibeIT 2026**.
3. Link demo (URL Vercel produksi) dan link video YouTube.
4. Daftar fitur F-01 – F-06.
5. **Pengungkapan:** 29 data contoh buatan tim + 1 jawaban pengunjung; analisis memakai aturan kata kunci, bukan AI; formulir tidak menyimpan data; harga adalah usulan.
6. Keterbatasan analisis kata kunci (negasi, substring).
7. Tech stack (React, Vite, JavaScript, CSS) dan cara menjalankan: `npm install`, `npm run dev`, `npm run test`, `npm run build`.
8. Struktur folder singkat.
9. **Proses vibe coding:** tools AI yang dipakai saat pengembangan dan untuk apa (mendukung kriteria Implementasi Vibe Coding 20%).
10. Kredit aset (font OFL, ilustrasi buatan tim).
11. Tim: nama tim, anggota, sekolah (OQ-01).

### 29.4 Verifikasi pasca-deploy

- Buka URL produksi di incognito desktop dan di HP dengan data seluler.
- Jalankan TC-31, TC-32, TC-30 di URL produksi.
- Pastikan link di README, poster, dan video sama persis dengan URL produksi.

## 30. Competition Submission Checklist

> Butir lomba di luar kode diambil dari ringkasan guidebook di dokumen konsep §7 dan catatan tim sebelumnya. **Cocokkan dengan guidebook asli (OQ-02).**

**Karya**

- [ ] Landing page terbuka publik tanpa login di URL produksi Vercel
- [ ] Semua fitur F-01 – F-06 berfungsi di HP dan desktop
- [ ] Tidak ada tombol/link mati (AC-G-03)
- [ ] Label "Konsep bisnis · Prototipe", "Simulasi · 29 Data Contoh + 1 Jawaban Pengunjung", "Harga usulan · tahap konsep" tampil
- [ ] Tidak ada testimoni, jumlah pengguna, atau statistik karangan
- [ ] Ilustrasi, ikon, dan font buatan sendiri atau berlisensi bebas
- [ ] Placeholder `[NAMA TIM]` dan `[NAMA SEKOLAH]` sudah diganti

**Source code**

- [ ] Repo GitHub publik
- [ ] README lengkap (Section 29.3)
- [ ] Link repo sama persis dengan QR code di poster

**Video demo**

- [ ] Durasi 3–5 menit, di YouTube dengan setelan Publik atau Tidak Publik (Unlisted)
- [ ] Urutan: pembuka (identitas tim, anggota, sekolah, logo sekolah, logo UII) → product overview → demo lengkap (kalkulator, demo panelis sampai rapor, tab peran, FAQ, formulir)
- [ ] Menceritakan proses vibe coding (tools AI yang dipakai)
- [ ] Menyebut bahwa data panelis adalah contoh dan analisisnya simulasi kata kunci

**Poster (PDF, maksimal 10 MB)**

- [ ] Kiri atas: logo UII dan logo sekolah
- [ ] Kanan bawah: QR code ke repo GitHub dan QR code ke video YouTube (diuji dengan HP)
- [ ] Kiri bawah: nama tim, nama sekolah, nama anggota
- [ ] Foto dan nama setiap anggota

**Administrasi**

- [ ] Surat pernyataan (keaslian karya, penggunaan AI, anti-plagiarisme, kesediaan hadir di Expo 7 Januari 2027) diisi lengkap
- [ ] Semua materi dikirim lewat Google Form sebelum **31 Desember 2026, 23.00 WIB**
- [ ] Nama, tagline, dan klaim sama di landing page, poster, video, dan README
- [ ] Semua link bisa dibuka panitia tanpa izin akses
- [ ] Tidak ada perubahan ke situs/repo setelah tenggat

---

# BAGIAN III — LAMPIRAN

## Lampiran A — Requirement Traceability Matrix

### A.1 Master Prompt F-01 → PRD

| Sumber (Master §4 F-01) | FR | AC | TC | Komponen |
| --- | --- | --- | --- | --- |
| 1. Tampilkan Desain A dan B | FR-01 | AC-01.1–01.3 | TC-31 | `DesignPicker`, `PackageArt` |
| 2. Pengunjung memilih satu desain | FR-02 | AC-02.1–02.4 | TC-31, TC-42 | `DesignPicker` |
| 3. Status terpilih yang jelas | FR-02 | AC-02.1 | TC-31 | `DesignPicker` |
| 4. Masukan tertulis opsional | FR-03 | AC-03.1–03.3 | TC-32 | `ReasonInput` |
| 5. Enam tombol alasan cepat | FR-04 | AC-04.1–04.4 | TC-09, TC-31 | `ReasonInput` |
| 6. Kirim hanya setelah desain dipilih | FR-05 | AC-05.1–05.4 | TC-31 | `PanelistDemo` |
| 7. Simulasi proses analisis | FR-06 | AC-06.1–06.4 | TC-31, TC-36 | `AnalysisSimulation` |
| 8. Hasilkan Rapor Kemasan | FR-10 | AC-10.1–10.6 | TC-31, TC-32 | `PackagingReport` |
| 9. Hasil voting dinamis | FR-07 | AC-07.1–07.5 | TC-01–05 | `analysis.js`, `VoteBars` |
| 10. Tema masukan terkategori | FR-08 | AC-08.1–08.4 | TC-06–11 | `analysis.js`, `ThemeList` |
| 11. Ringkasan dan rekomendasi | FR-09 | AC-09.1–09.4 | TC-12–14 | `analysis.js` |
| 12. Ulangi demo | FR-12 | AC-12.1–12.3 | TC-32 | `PanelistDemo` |
| Rapor: pemenang | FR-07, FR-10 | AC-07.1, AC-10.2 | TC-01, TC-02 | `PackagingReport` |
| Rapor: persentase suara | FR-07 | AC-07.5 | TC-05 | `VoteBars` |
| Rapor: visualisasi suara | FR-10 | AC-10.3 | TC-31 | `VoteBars` |
| Rapor: 4 tema paling relevan | FR-08 | AC-08.2 | TC-11 | `ThemeList` |
| Rapor: jumlah per tema | FR-08, FR-10 | AC-08.1 | TC-06 | `ThemeList` |
| Rapor: preferensi desain terkait | FR-08 | AC-08.1 | TC-10 | `ThemeList` |
| Rapor: ringkasan analisis | FR-09 | AC-09.1 | TC-12 | `PackagingReport` |
| Rapor: rekomendasi | FR-09 | AC-09.2 | TC-12 | `PackagingReport` |
| Rapor: jawaban pengunjung | FR-10 | AC-10.6 | TC-15, TC-32 | `PackagingReport` |
| Rapor: tombol kegunaan | FR-11 | AC-11.1–11.3 | TC-37 | `FeedbackPrompt` |
| Rapor: aksi ulangi | FR-12 | AC-12.1 | TC-32 | `PackagingReport` |
| Master §3.1 label simulasi / tanpa klaim AI | FR-06, FR-13 | AC-06.3, AC-13.2 | TC-41 | `AnalysisSimulation`, `PackagingReport` |
| Master §3.2 disclosure 29 + 1 | FR-13, CR-04 | AC-13.1 | TC-41 | `PanelistDemo` |

### A.2 Fitur lain → PRD

| Sumber | FR / CR | AC | TC | Komponen |
| --- | --- | --- | --- | --- |
| F-02 slider harga | FR-14 | AC-14.1–14.3 | TC-33 | `CostSimulator` |
| F-02 pilihan jumlah | FR-15 | AC-15.1–15.2 | TC-33 | `CostSimulator` |
| F-02 total biaya, biaya uji, persentase, label | FR-16 | AC-16.1–16.6 | TC-16–18 | `calculator.js`, `CostSimulator` |
| F-03 empat tab + isi | FR-17 | AC-17.1–17.3 | TC-30 | `RoleTabs` |
| F-03 CTA → formulir + peran | FR-18 | AC-18.1–18.3 | TC-30 | `RoleTabs`, `App` |
| F-04 akordeon | FR-19 | AC-19.1–19.4 | TC-34 | `FaqAccordion` |
| F-05 field & peran | FR-20 | AC-20.1–20.3 | TC-30 | `WaitlistForm` |
| F-05 validasi | FR-21 | AC-21.1–21.4 | TC-19, TC-20 | `validation.js`, `WaitlistForm` |
| F-05 sukses + tidak disimpan | FR-22 | AC-22.1–22.4 | TC-30, TC-37 | `WaitlistForm` |
| F-06 sticky + anchor | FR-23 | AC-23.1–23.3 | TC-35 | `NavBar` |
| F-06 smooth scroll | FR-24 | AC-24.1–24.2 | TC-36 | `global.css` |
| F-06 status tombol & kartu | FR-25 | AC-25.1–25.2 | TC-42 | `Button`, `Card`, `global.css` |
| F-06 reduced motion | FR-26 | AC-26.1–26.2 | TC-36 | `usePrefersReducedMotion`, `global.css` |
| Konsep §3 bagian 2, 3, 4, 7, 9, 10 | CR-01 – CR-07 | AC-G-04 | TC-35 | Section components |

### A.3 Aturan bisnis → PRD

| BR | FR | AC | TC |
| --- | --- | --- | --- |
| BR-01 | FR-07 | AC-07.5 | TC-05, TC-21 |
| BR-02 | FR-03, FR-05 | AC-03.1, AC-05.1 | TC-08, TC-32 |
| BR-03 | FR-07 | AC-07.5 | TC-05 |
| BR-04 | FR-07 | AC-07.3 | TC-03 |
| BR-05 | FR-07, FR-09 | AC-07.3, AC-09.4 | TC-03, TC-13 |
| BR-06 | FR-08 | AC-08.2 | TC-11 |
| BR-07 | FR-13 | AC-13.1 | TC-41 |
| BR-08 | FR-08 | AC-08.4 | TC-38 |
| BR-09 | CR-05, FR-16 | AC-G-04 | TC-33 |
| BR-10 | FR-20, FR-21 | AC-20.1, AC-21.1 | TC-19 |
| BR-11 | FR-16 | AC-16.1 | TC-16 |

## Lampiran B — Feature Acceptance Checklist

**F-01 — Demo Panelis & Rapor Kemasan (P0)**

- [ ] Dua kartu desain berdampingan di 390 px dan 1440 px
- [ ] Hanya satu desain bisa dipilih; "Pilihanmu" tampil; bisa ganti pilihan
- [ ] Tombol kirim nonaktif "Pilih desain dulu" → aktif "Kirim jawaban untuk Desain X"
- [ ] Kolom alasan opsional; kosong → "tanpa alasan tertulis"
- [ ] 6 chip alasan cepat menambah teks sesuai FR-04
- [ ] Layar proses 3 langkah + progress + "Langkah N dari 3", berlabel simulasi, ±2,1 s
- [ ] Rapor: judul pemenang + %, badge disclosure, ringkasan otomatis, saran, hasil suara + bar + vonis, ≤ 4 tema dengan jumlah dan "Pemilih A/B", jawaban pengunjung, Ya/Kurang, Ulangi uji, catatan kaki
- [ ] Pilih A → 11/19 (37/63); pilih B → 10/20 (33/67)
- [ ] Ringkasan & saran O-07 persis AC-09.1/09.2
- [ ] Ulangi uji mengembalikan semua ke awal, total tetap 30
- [ ] Tidak ada klaim AI di area demo

**F-02 — Simulasi Biaya Sebelum Cetak (P1)**

- [ ] Judul "Simulasi Biaya Sebelum Cetak"
- [ ] Slider Rp500–Rp10.000 langkah Rp500, awal Rp2.000
- [ ] Jumlah 100/250/500/1.000, awal 500
- [ ] Rp2.000 × 500 → Rp1.000.000 dan 4,9%
- [ ] Output berubah seketika
- [ ] Catatan "bukan peluang gagal atau besarnya risiko" tampil

**F-03 — Tab Peran (P1)**

- [ ] Tepat 4 tab; UMKM aktif di awal
- [ ] Isi tiap tab sesuai FR-17
- [ ] CTA tiap tab → `#daftar`, peran terpilih benar, fokus ke Nama

**F-04 — FAQ (P1)**

- [ ] 5 pertanyaan sesuai FR-19
- [ ] Pertanyaan 1 terbuka di awal; satu terbuka saja; klik ulang menutup; ikon +/−

**F-05 — Daftar Tunggu (P1)**

- [ ] Peran awal UMKM, 4 opsi
- [ ] Galat per field untuk nama kosong, kontak kosong, format kontak salah
- [ ] Sukses: "Terima kasih, {nama}!" + "Pendaftaranmu sebagai {peran} berhasil disimulasikan. Data ini tidak disimpan."
- [ ] Catatan prototipe selalu tampil; storage dan network bersih

**F-06 — Navigasi & Micro-interaction (P1/P2)**

- [ ] Header menempel; 6 link + CTA + logo menuju bagian yang benar
- [ ] Judul bagian tidak tertutup header setelah lompat
- [ ] Fokus biru terlihat di semua elemen interaktif
- [ ] Hover kartu dan tombol halus (P2)
- [ ] Reduced motion mematikan semua gerak

## Lampiran C — Technical Implementation Checklist

**Setup**

- [ ] `npm create vite@latest teskemas -- --template react`
- [ ] Hapus file contoh template (logo Vite/React, `App.css` bawaan)
- [ ] `index.html`: `lang="id"`, `<title>TesKemas — Uji dulu, cetak kemudian</title>`, meta description, `<noscript>`
- [ ] Pasang font (`@fontsource/space-grotesk`, `@fontsource/inter`) atau `<link>` Google Fonts
- [ ] Pasang Vitest (`npm i -D vitest`), tambah script `test`
- [ ] Buat `src/styles/tokens.css` (Section 17) dan `global.css` (focus, reduced motion, scroll, `overflow-wrap`)

**Data & logika**

- [ ] `src/data/*` sesuai Section 15 (29 respons persis, 6 tema persis)
- [ ] `src/lib/analysis.js`: `computeVotes`, `computeThemes`, `buildSummary`, `computeReport`
- [ ] `src/lib/calculator.js`: `computeCost`, `formatPercentId`
- [ ] `src/lib/format.js`: `formatRupiah`
- [ ] `src/lib/validation.js`: `isEmail`, `isWhatsApp`, `validateWaitlist`
- [ ] Unit test TC-01 – TC-21 lulus

**Komponen**

- [ ] `App` dengan state `waitlistRole`, `waitlistSubmitted`
- [ ] `NavBar`, `Footer`
- [ ] `Hero`, `Problem` + `CostSimulator`, `HowItWorks`, `Pricing`
- [ ] `PanelistDemo` + `DesignPicker`, `PackageArt`, `ReasonInput`, `AnalysisSimulation`, `PackagingReport`, `VoteBars`, `ThemeList`, `FeedbackPrompt`
- [ ] `Audience` + `RoleTabs`
- [ ] `Faq` + `FaqAccordion`
- [ ] `Waitlist` + `WaitlistForm`
- [ ] Komponen dasar `Button`, `Badge`, `Card`, `Chip`, `SectionHeader`, `ProgressBar`, `CropMarks`
- [ ] Hook `usePrefersReducedMotion`

**Kebersihan**

- [ ] Tidak ada `fetch`, storage, cookie, `dangerouslySetInnerHTML`, `Math.random` di `src/`
- [ ] Tidak ada angka rapor ditulis langsung di JSX
- [ ] `npm run lint` tanpa error
- [ ] `npm run build` sukses, `npm run preview` berjalan

**Deploy**

- [ ] Repo GitHub publik, `.gitignore` berisi `node_modules`, `dist`
- [ ] Project Vercel terhubung, preset Vite, output `dist`
- [ ] URL produksi terbuka di incognito tanpa login
- [ ] README sesuai Section 29.3

## Lampiran D — QA Checklist

**Fungsional**

- [ ] TC-30 (4 peran) · TC-31 · TC-32 · TC-33 · TC-34
- [ ] AC-07.1, AC-07.2 dicek manual di UI
- [ ] Ulangi uji 3 kali berturut-turut dengan pilihan berbeda: angka tidak menumpuk

**Edge case**

- [ ] EC-01 – EC-21 dicek sesuai Section 23

**Responsif**

- [ ] 360 px, 390 px, 768 px, 1024 px, 1440 px: tanpa scroll horizontal (AC-G-01)
- [ ] Header ≤ 160 px di 390 px
- [ ] Minimal satu HP nyata

**Aksesibilitas**

- [ ] TC-42 keyboard penuh
- [ ] Lighthouse Accessibility (target ≥ 95)
- [ ] Reduced motion (TC-36)
- [ ] Zoom 200%

**Privasi & kejujuran**

- [ ] TC-37 network & storage bersih
- [ ] TC-38 pencarian kode bersih
- [ ] TC-41 tidak ada klaim AI di demo
- [ ] AC-G-04 semua label tampil
- [ ] Tidak ada testimoni / statistik karangan

**Teknis**

- [ ] TC-39 Console bersih
- [ ] `npm run test` hijau
- [ ] Lighthouse Performance (target ≥ 90 mobile)

**Produksi**

- [ ] Section 29.4 selesai di URL produksi

## Lampiran E — Asumsi dan Keputusan Tersisa

| ID | Asumsi / keputusan | Dampak bila salah | Pemilik |
| --- | --- | --- | --- |
| A-01 | Dokumen "TesKemas — Konsep Produk untuk PRD" (rev. 17) adalah dokumen `TesKemas for create PRD.md` yang dimaksud Master Prompt | Bila ada versi lain yang lebih baru, beberapa teks/aturan bisa berbeda | Tim |
| A-02 | File desain referensi versi `1797871887-ab84` adalah referensi visual final | Nilai warna/teks bisa berubah | Tim |
| A-03 | 29 data contoh di referensi desain diadopsi sebagai "data sintetis buatan tim" | Bila tim membuat data baru, test oracle §15.6 wajib dihitung ulang | Tim |
| A-04 | Teks konten tab peran, FAQ lengkap, Hero, Masalah, Cara kerja, Harga diambil dari referensi desain karena dokumen konsep hanya memuat ringkasannya | Perbedaan kecil kata | Tim |
| A-05 | Isi guidebook sesuai ringkasan di dokumen konsep §7 dan catatan tim (OQ-02) | Checklist lomba bisa kurang | Tim |
| UD-01 | Tema dihitung multi-label | Jumlah per tema berubah bila tim memilih satu tema per alasan | Tim (OQ-03) |
| UD-02 | Kontak divalidasi formatnya | Bila tim memilih "cukup tidak kosong", hapus galat format dan TC-20 | Tim (OQ-03) |
| UD-03 – UD-15 | Default di Bagian I.4 | Lihat tabel | Tim |
| OQ-01 | Identitas tim belum ada | Placeholder harus diganti sebelum pengumpulan | Tim |
| OQ-04 | Angka kartu Hero 30/70 tetap | Juri mungkin membandingkan dengan hasil demo 33/67 atau 37/63 | Tim |

## Lampiran F — Hasil Self-Audit (Stage 4)

| Pemeriksaan | Hasil |
| --- | --- |
| Tidak ada fitur di luar cakupan | **Lulus.** Hanya F-01 – F-06 + konten statis dari Konsep §3. Teks baru yang ditambahkan hanya untuk koreksi kejujuran (C-06, C-07, C-09, C-10, CR-03 satu kalimat, CR-04 kata "contoh", UD-07 catatan) dan pesan galat kontekstual yang diminta Master F-05 |
| Tidak ada requirement yang dihapus diam-diam | **Lulus.** Semua butir Konsep §4 dipetakan; yang berubah dicatat sebagai C-01 – C-10 |
| Aturan bisnis konsisten | **Lulus.** BR-01 – BR-11 dipertahankan nomornya; tiga dikoreksi dengan alasan (BR-01, BR-07, BR-08) |
| Rumus benar | **Lulus.** Persentase suara, gap, kalkulator diverifikasi dengan menjalankan simulasi terhadap data §15.2 (hasil di §15.6 dan contoh FR-16) |
| Perhitungan data koheren | **Lulus.** Total 30, A + B = 100%, tema dari data. Ditemukan dan diperbaiki: kalimat ringkasan referensi menyebut jumlah tema sebagai "pemilih pemenang" (UD-10) |
| Alur pengguna lengkap | **Lulus.** Section 13 mencakup demo, kalkulator, tab → formulir, formulir |
| Kriteria penerimaan terukur | **Lulus.** Setiap AC berupa nilai/teks/perilaku yang bisa dicek |
| Keputusan teknis mengikuti stack terkunci | **Lulus.** React + Vite + JS + CSS; tambahan hanya rekomendasi kecil (Vitest dev-only, @fontsource) dengan alasan |
| Keterbatasan prototipe transparan | **Lulus.** FR-13, FR-22, CR-04, CR-06, README |
| Persyaratan lomba tercakup | **Lulus dengan catatan.** Guidebook asli tidak dilampirkan (OQ-02) |
| Hal yang tidak bisa dipastikan | Seri suara dan selisih tipis tidak dapat terjadi dengan data sekarang; diuji lewat unit test data buatan |
