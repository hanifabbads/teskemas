# TesKemas — Uji dulu, cetak kemudian.

Landing page interaktif dan prototipe konsep **TesKemas** untuk **VibeIT 2026**.

## Fitur Utama
- **Hero & Animasi Cara Kerja** — transisi scroll 6 langkah alur pengujian desain kemasan (dengan latar titik WebGL2 & efek sobek kemasan pada canvas).
- **Simulasi Uji Kemasan (4 Langkah)** — unggah 2 desain sendiri secara lokal atau pakai desain contoh, pilih desain & alasan, saksikan pengelompokan 30 jawaban (29 contoh + 1 jawaban pengunjung), lalu baca Rapor Kemasan dengan filter & akordeon tema.
- **Paket & Harga Usulan** — Cek Kesan Pertama, Duel Desain, Peringkat 3 Desain, dan Paket Program Binaan.
- **Simulasi Biaya Sebelum Cetak** — kalkulator interaktif dengan slider harga, selector jumlah kemasan, angka bergulir, dan bar perbandingan biaya.
- **Tab Peran (`Untuk Siapa`)** — UMKM, Lembaga Pembina, Panelis, dan Desainer.
- **Tanggapan & FAQ** — contoh feedback panelis dan akordeon pertanyaan umum.

## Pengungkapan Simulasi
- 29 jawaban panelis adalah **data contoh buatan tim** (sintetis), ditambah 1 jawaban pengunjung.
- Pengelompokan tema alasan pada prototipe ini memakai **aturan kata kunci di browser**, bukan model AI.
- Gambar yang diunggah pada dialog simulasi **hanya dibaca di perangkat pengunjung** (`URL.createObjectURL`) dan tidak dikirim atau disimpan ke mana pun.
- Seluruh harga merupakan **harga usulan pada tahap konsep**.

## Tech Stack
- **React 18** + **Vite 6** + **JavaScript** + **CSS**
- Font lokal **Inter** & **Figtree** (`public/assets/`)
- WebGL2 ringan (latar titik, sinar CTA, kilau tombol) & dukungan `prefers-reduced-motion`

## Menjalankan Secara Lokal

```bash
npm install
npm run dev      # server pengembangan (http://localhost:5173)
npm run build    # build produksi ke dist/
npm run preview  # pratinjau hasil build produksi
```

## Struktur Folder
- `src/components/` — komponen landing page & dialog simulasi 4 langkah
- `src/data/` — konten statis, tema kata kunci, & logika simulasi
- `src/lib/` — modul animasi scroll, WebGL2, physics selector, & helper format
- `src/styles/` — token Figma (`tokens.css`) & stylesheet halaman (`landing.css`)
- `public/assets/` — font `.woff2`, gambar kemasan `.webp`, dan `logo.svg`
- `design-system/`, `prompt/`, `visual-reference/` — dokumen PRD, token desain, dan aset referensi
