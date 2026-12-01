# Motion: GSAP, Motion, Lenis

Instal: `npm i gsap @gsap/react motion lenis`. Cek dokumentasi versi yang terpasang
sebelum memakai API, karena detailnya bisa berubah antar versi.

## Pembagian peran (jangan tumpang tindih)

| Library | Pakai untuk | Jangan untuk |
|---|---|---|
| **Motion** (`motion/react`) | Animasi komponen React: masuk/keluar, hover/tap, layout, shared element, stagger sederhana | Timeline panjang berlapis |
| **GSAP** (+ `@gsap/react`, ScrollTrigger) | Timeline terurut, scroll storytelling, animasi SVG/teks, efek hero yang rumit | Hover/tap sepele (lebih ringkas pakai Motion) |
| **Lenis** | Smooth scroll global, halaman scroll panjang bergaya editorial/landing | Dashboard, tabel, form, area scroll bersarang |

Aturan: satu elemen dianimasikan oleh **satu** library. Jangan GSAP dan Motion
mengontrol properti yang sama pada elemen yang sama.

## Anggaran motion per konteks

| Konteks | Level |
|---|---|
| Portal akademik, dashboard, form | Rendah: Motion saja, transisi 150-250ms, tanpa Lenis |
| Portofolio, landing proyek | Sedang: Motion + sedikit GSAP ScrollTrigger |
| Branding/event/landing ekspresif | Tinggi: GSAP + Lenis + Motion, dengan satu momen utama di hero |

## Pola di Next.js (App Router)

- Komponen yang memakai library ini diberi `"use client"`.
- GSAP di React: pakai hook `useGSAP` dari `@gsap/react` (scope + cleanup otomatis), daftarkan plugin sekali: `gsap.registerPlugin(useGSAP, ScrollTrigger)`.
- Lenis: bungkus aplikasi dengan `ReactLenis` dari `lenis/react` di satu provider client (root).
  Jika memakai ScrollTrigger, sinkronkan: pada setiap scroll Lenis panggil `ScrollTrigger.update`, dan jalankan `lenis.raf` dari `gsap.ticker`.
- Animasi hanya pada `transform` dan `opacity` (hindari animasi `width/height/top/left`).
- Muat GSAP/ScrollTrigger hanya di halaman yang butuh (import dinamis untuk yang berat).

## Aksesibilitas dan performa

- Hormati `prefers-reduced-motion`: matikan Lenis, kurangi animasi jadi fade sederhana.
- Konten tidak boleh tersembunyi jika JS gagal/animasi belum jalan (jangan `opacity: 0` permanen di CSS).
- Tidak ada animasi berkedip lebih dari 3 kali per detik.
- Uji di perangkat lemah (PC lab): hindari banyak blur + animasi besar sekaligus.

## Satu momen utama

Setiap halaman ekspresif cukup punya **satu** momen yang diingat (misal hero masuk dengan
stagger, atau judul besar yang bergeser saat scroll). Sisanya tenang: hover halus dan transisi state.
