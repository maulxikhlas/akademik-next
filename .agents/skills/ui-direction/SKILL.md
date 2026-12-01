---
name: ui-direction
description: Menentukan arah visual UI (palet 70-20-10, gaya UI, model tombol, library animasi GSAP/Motion/Lenis) sebelum agent menulis UI. Pakai saat membuat, mendesain ulang, atau menata halaman/komponen web, atau saat hasil UI terasa generik, polos, atau "buatan AI".
---

# UI Direction

Tujuan: UI punya arah yang jelas dan sesuai konteks, bukan default generik
(font Inter + abu-abu + gradient ungu + hero tengah dengan 3 kartu sama).

## Alur kerja (ikuti urutan ini)

1. **Konteks dulu.** Cari tahu: siapa penggunanya, domain/tema web, nuansa yang
   diinginkan, seberapa padat informasinya (landing/marketing vs dashboard/portal).
   Kalau belum jelas, tanya user (boleh pakai skill `grilling`). Jangan tebak.
2. **Pilih 1 palet** dari `references/palettes.md` yang cocok dengan konteks,
   atau turunkan palet baru dengan aturan di bawah. Jangan pakai palet default framework.
3. **Pilih 1 gaya UI utama** dari `references/styles.md` (maksimal 1 gaya utama + 1 sentuhan
   kecil). Pilih berdasarkan konteks, bukan selera acak.
4. **Tentukan model tombol** dari `references/buttons.md` sesuai gaya terpilih.
5. **Tentukan motion** dari `references/motion.md` (GSAP / Motion / Lenis) sesuai
   kebutuhan halaman. Default-nya hemat.
6. **Tulis hasilnya ke `DESIGN.md`** di root project (token warna, font, radius,
   tombol, motion, daftar larangan), lalu bangun UI mengikuti file itu.
7. **Cek akhir** dengan checklist di bawah.

## Aturan warna 70-20-10

- **70% dominan**: latar halaman dan area terbesar.
- **20% sekunder**: kartu, header, panel, teks besar.
- **10% aksen**: CTA, highlight, indikator penting. Hanya di titik yang ingin ditonjolkan.
- Total **3 warna inti**: 2 warna utama + 1 aksen. Aksen harus kontras tegas terhadap
  kedua warna utama (misal biru + putih dengan aksen kuning/oranye/pink).
- Tambahan netral (hitam/putih/abu) boleh untuk teks dan border, tapi bukan warna merek baru.
- Aksen tidak dipakai untuk blok teks panjang. Kalau aksen terang, label di atasnya gelap.
- Wajib cek kontras (teks biasa 4.5:1, teks besar/tebal 3:1, komponen UI 3:1).

## Gaya generik yang dilarang

- Gradient ungu-biru default, glow acak, kartu serba sama dengan shadow lembut.
- Emoji sebagai ikon. Ikon campur-campur gaya.
- Hero tengah + 3 kartu fitur sebagai satu-satunya layout.
- Font default tanpa alasan (Inter/Arial/system untuk semuanya).
- Semua tombol sama (primer, sekunder, hapus tampil serupa).
- Warna aksen dipakai di banyak tempat sampai tidak ada yang menonjol.
- Animasi di semua elemen. Satu momen utama lebih kuat dari sepuluh gerakan kecil.

## Checklist akhir

- [ ] Hanya 3 warna inti + netral; komposisi mendekati 70/20/10.
- [ ] Kontras lolos (lihat tabel di palettes.md untuk palet bawaan).
- [ ] Gaya UI konsisten di semua halaman, sesuai konteks.
- [ ] Tombol: primer/sekunder/tersier jelas; ada state hover, active, focus-visible,
      disabled, loading; target sentuh min. 44px.
- [ ] Motion menghormati `prefers-reduced-motion`; hanya animasi `transform`/`opacity`.
- [ ] Responsif di 390, 768, 1440 px; tidak ada scroll horizontal.
- [ ] `DESIGN.md` ada dan UI benar-benar mengikutinya.

## Konteks akademik

Untuk portal akademik, dashboard, atau sistem informasi: pilih gaya tenang
(Material You, Bauhaus bersih, Aurora Gradient halus), kepadatan informasi tinggi,
motion minimal, kontras tinggi. Hindari Lenis di halaman data/form. Gaya ekspresif
(Pixel Art, Vaporwave, Manga, Y2K) hanya jika temanya memang menuntut.
